// HexMagic Tactical AI ("Vex")
// Supports playing either seat (playerIdx 0 or 1) for both live play and AI-vs-AI benchmarking.

import { COLS, ROWS, LEYLINES, hexDist, hexNeighbors } from "./engine.js";

// Exact expected damage of rolling `power` d6s hitting on `hitOn` (6s deal 2 dmg)
export function expectedD6Damage(power, hitOn) {
  if (power <= 0) return 0;
  // Val 6 deals 2; vals [hitOn..5] deal 1
  const singleHitCount = Math.max(0, 6 - hitOn); // count of faces in [hitOn..5]
  const evPerDie = (singleHitCount * 1 + 2) / 6;
  return power * evPerDie;
}

// Probability that rolling `power` d6s (hitOn, 6=2dmg) deals >= targetDmg (or >= 1 hit if deathtouch)
export function probKill(power, hitOn, neededDmg, isDeathtouch) {
  if (power <= 0) return 0;
  if (neededDmg <= 0) return 1;
  const pMiss = (hitOn - 1) / 6;
  if (isDeathtouch) {
    return 1 - Math.pow(pMiss, power);
  }
  const p1 = Math.max(0, 6 - hitOn) / 6;
  const p2 = 1 / 6;
  // DP over exact damage distribution (power is small, typically 1..10)
  const cap = Math.min(neededDmg, power * 2 + 1);
  let dp = new Float64Array(cap + 1);
  dp[0] = 1;
  for (let d = 0; d < power; d++) {
    const next = new Float64Array(cap + 1);
    for (let s = 0; s <= cap; s++) {
      const v = dp[s];
      if (v === 0) continue;
      next[s] += v * pMiss;
      next[Math.min(cap, s + 1)] += v * p1;
      next[Math.min(cap, s + 2)] += v * p2;
    }
    dp = next;
  }
  return dp[cap];
}

// Strategic value of a combatant unit on the board
export function unitValue(engine, u) {
  if (!u || !u.isCombatant) return 0.5;
  const p = engine.getUnitPower(u);
  const t = engine.getUnitToughness(u) - u.damage;
  const oppTower = engine.players[1 - u.owner].tower;
  const distToEnemyTower = hexDist(u, oppTower);

  let val = p * 1.45 + Math.max(0, t) * 0.95;
  if (u.card.type === "planeswalker") val += 4.5;
  if (u.keywords.includes("soar")) val += 1.6;
  if (u.keywords.includes("leech")) val += 1.5;
  if (u.keywords.includes("bane")) val += 2.2;
  if (u.keywords.includes("quickstrike")) val += 1.2;
  if (u.keywords.includes("volley") || u.range > 1) val += 1.4;
  if (u.keywords.includes("overrun")) val += 0.7;
  if (u.keywords.includes("sentinel")) val += 0.6;
  if (u.keywords.includes("aegis")) val += 1.3;
  if (u.keywords.includes("blink")) val += 1.2;
  if (u.keywords.includes("shove")) val += 0.8;
  if (u.keywords.includes("sparkweaver")) val += engine.players[u.owner].lands < 4 ? 1.5 : 0.3;
  if (u.keywords.includes("bulwark")) val = Math.max(1.8, t * 0.75);
  if (u.pacified) val *= 0.15;

  // Proximity threat bonus
  if (!u.keywords.includes("bulwark") && p > 0) {
    val += Math.max(0, 4 - distToEnemyTower) * 0.45;
  }
  return val;
}

// Evaluate an attack by `att` on `target` (optional extraPower/extraTough for combat trick simulation)
export function evaluateAttack(engine, att, target, bonusP = 0, bonusT = 0) {
  const me = engine.players[att.owner];
  const opp = engine.players[1 - att.owner];
  const attPower = engine.getUnitPower(att) + bonusP;
  const attTough = engine.getUnitToughness(att) + bonusT - att.damage;
  const dist = hexDist(att, target);
  const isRanged = dist > 1;
  const charged = !isRanged && att.movedDist >= 2;
  const hitOn = isRanged ? 4 : (charged ? 2 : 3);
  const expDmg = expectedD6Damage(attPower, hitOn);

  if (target.kind === "tower") {
    const killsTower = probKill(attPower, hitOn, opp.hp, false);
    const lifelinkVal = att.keywords.includes("leech") && me.hp < 20 ? Math.min(20 - me.hp, expDmg) * 0.7 : 0;
    const score = expDmg * 2.4 + killsTower * 40 + lifelinkVal + (charged ? 1.2 : 0);
    return { score, expDmg, pKillDef: killsTower, pDieAtt: 0, killsTower };
  }

  const def = engine.units.find(x => x.id === target.unitId);
  if (!def) return { score: -999, expDmg: 0, pKillDef: 0, pDieAtt: 0 };

  const defPower = engine.getUnitPower(def);
  const defRemTough = engine.getUnitToughness(def) - def.damage;
  const isAttDT = att.keywords.includes("bane");
  const pKillDef = probKill(attPower, hitOn, defRemTough, isAttDT);

  const defGarrison = hexDist(att, opp.tower) === 1;
  const defCanCounter = dist === 1 && !def.pacified && defPower > 0 &&
    (!att.keywords.includes("soar") || def.keywords.includes("soar") || def.keywords.includes("snare") || def.range > 1 || defGarrison);

  let pDieAtt = 0;
  let expCounterDmg = 0;
  if (defCanCounter) {
    const rawPDie = probKill(defPower, 3, attTough, def.keywords.includes("bane"));
    const rawExpCounter = expectedD6Damage(defPower, 3);
    if (att.keywords.includes("quickstrike")) {
      pDieAtt = (1 - pKillDef) * rawPDie;
      expCounterDmg = (1 - pKillDef) * rawExpCounter;
    } else {
      pDieAtt = rawPDie;
      expCounterDmg = rawExpCounter;
    }
  }

  const defVal = unitValue(engine, def);
  const attVal = unitValue(engine, att);

  // Bonus for killing a defender threatening our tower or blocking our path to enemy tower
  const nearMyTower = hexDist(def, me.tower) <= 2 ? 2.5 : 0;
  const nearOppTower = hexDist(def, opp.tower) <= 1 ? 1.4 : 0;
  const lifelinkVal = att.keywords.includes("leech") && me.hp < 20 ? Math.min(20 - me.hp, expDmg) * 0.65 : 0;
  const oppLifelinkPenalty = defCanCounter && def.keywords.includes("leech") && opp.hp < 20 ? expCounterDmg * 0.5 : 0;
  const trampleVal = (att.keywords.includes("overrun") && hexDist(def, opp.tower) === 1)
    ? Math.max(0, expDmg - defRemTough) * 2.2 : 0;

  // Chip damage value if we survive and have other attackers/burn, tiny if unit heals at EOT
  const chipVal = (1 - pKillDef) * Math.min(expDmg, defRemTough) * 0.25;

  const score =
    pKillDef * (defVal + nearMyTower + nearOppTower)
    - pDieAtt * (attVal * 1.12)
    + chipVal + lifelinkVal + trampleVal - oppLifelinkPenalty;

  return { score, expDmg, pKillDef, pDieAtt, defVal, attVal, def };
}

// Compute ZOC/danger-aware shortest distance from every hex to a goal hex for a specific unit
function computeSafeDistances(engine, unit, goalHex) {
  const owner = unit.owner;
  const flying = unit.keywords.includes("soar");
  const menace = unit.keywords.includes("intimidate");
  const attFirstStrike = unit.keywords.includes("quickstrike");
  const attPower = engine.getUnitPower(unit);

  const dist = new Map();
  const key = (c, r) => `${c},${r}`;
  const pq = [{ c: goalHex.c, r: goalHex.r, cost: 0 }];
  dist.set(key(goalHex.c, goalHex.r), 0);

  // Precompute enemy threats
  const enemies = engine.units.filter(u => u.owner !== owner && u.isCombatant && !u.pacified);

  while (pq.length > 0) {
    pq.sort((a, b) => a.cost - b.cost);
    const cur = pq.shift();
    if (cur.cost > dist.get(key(cur.c, cur.r))) continue;

    for (const n of hexNeighbors(cur.c, cur.r)) {
      const occ = engine.getUnitAt(n.c, n.r);
      // Can't path through towers (except goal) or enemy units if not flying
      if (engine.isTowerHex(n.c, n.r) && !(n.c === goalHex.c && n.r === goalHex.r)) continue;
      if (occ && occ.owner !== owner && !flying) continue;

      let stepCost = 1.0;
      if (!flying) {
        let adjCount = 0;
        let dangerPenalty = 0;
        for (const e of enemies) {
          if (hexDist(e, n) === 1) {
            adjCount++;
            const eTough = engine.getUnitToughness(e) - e.damage;
            const ePow = engine.getUnitPower(e);
            if (e.keywords.includes("bane") && !attFirstStrike) {
              dangerPenalty += 3.2; // Strongly flank around Deathtouch!
            } else if (e.keywords.includes("bulwark") && eTough > attPower) {
              dangerPenalty += 2.6; // Flank around Walls!
            } else if (ePow >= engine.getUnitToughness(unit) && !attFirstStrike) {
              dangerPenalty += 1.6;
            } else {
              dangerPenalty += 0.65; // General ZOC drag
            }
          }
        }
        if (menace && adjCount === 1) dangerPenalty *= 0.35;
        stepCost += dangerPenalty;
      }

      const nc = cur.cost + stepCost;
      const k = key(n.c, n.r);
      if (!dist.has(k) || nc < dist.get(k)) {
        dist.set(k, nc);
        pq.push({ c: n.c, r: n.r, cost: nc });
      }
    }
  }
  return dist;
}

// Estimate how much immediate burn damage a player has in hand that can hit the enemy tower
function burnInHandForTower(engine, playerIdx) {
  const p = engine.players[playerIdx];
  const opp = engine.players[1 - playerIdx];
  if (!engine.inArcaneRelay(playerIdx, opp.tower)) return 0;
  let mana = p.mana;
  let total = 0;
  const burns = p.hand.filter(c => (c.effect === "burn" || c.effect === "drain")).sort((a, b) => (b.dmg / Math.max(1, b.cmc)) - (a.dmg / Math.max(1, a.cmc)));
  for (const b of burns) {
    if (b.cmc <= mana) {
      mana -= b.cmc;
      total += (b.dmg || 3);
    }
  }
  return total;
}

// Choose the best hex to deploy a creature/planeswalker
function chooseDeployHex(engine, playerIdx, card, validHexes) {
  if (validHexes.length === 0) return null;
  const me = engine.players[playerIdx];
  const opp = engine.players[1 - playerIdx];
  const enemies = engine.units.filter(u => u.owner !== playerIdx && u.isCombatant && !u.pacified);
  const kws = card.keywords || [];
  const isDefender = kws.includes("bulwark") || kws.includes("bane");
  const isRangedOrSupport = (card.range || 1) > 1 || kws.includes("sparkweaver") || card.type === "planeswalker";
  const isFlying = kws.includes("soar");
  const hasHaste = kws.includes("swift");

  // Detect enemy flyers or threats near our tower
  const enemyFlyers = enemies.filter(e => e.keywords.includes("soar"));
  const threatsNearMyTower = enemies.filter(e => hexDist(e, me.tower) <= 3);

  let best = validHexes[0];
  let bestScore = -1e9;

  for (const h of validHexes) {
    let score = 0;
    const dOpp = hexDist(h, opp.tower);
    const dMe = hexDist(h, me.tower);

    if (isDefender) {
      // Block incoming threats or garrison our tower against flyers
      if (dMe === 1 && (enemyFlyers.length > 0 || threatsNearMyTower.length > 0)) score += 4.0;
      if (threatsNearMyTower.length > 0) {
        const minThreatDist = Math.min(...threatsNearMyTower.map(e => hexDist(h, e)));
        score += (4 - minThreatDist) * 2.2;
      } else {
        // Guard center road slightly forward
        score += (6 - dOpp) * 0.6 + (h.r === 2 ? 1.5 : 0);
      }
    } else if (isRangedOrSupport) {
      // Stay safe from enemy melee while advancing Arcane Relay / shooting lanes
      score += (6 - dOpp) * 1.1;
      for (const e of enemies) {
        const de = hexDist(h, e);
        if (de === 1) score -= 4.5;
        else if (de === 2 && (card.range || 1) >= 2) score += 1.8;
      }
      if (card.type === "planeswalker") score += (6 - dOpp) * 0.8; // forward base
    } else {
      // Aggressive / melee / flyer: push forward on the safest open flank
      score += (6 - dOpp) * 2.4;
      if (!isFlying) {
        // Prefer lane WITHOUT enemy walls or deathtouch
        for (const e of enemies) {
          const laneDiff = Math.abs(h.r - e.r);
          if (e.keywords.includes("bulwark") || e.keywords.includes("bane")) {
            if (laneDiff === 0) score -= 2.2;
            else if (laneDiff >= 2) score += 1.4;
          }
          if (!hasHaste && hexDist(h, e) === 1 && engine.getUnitPower(e) >= (card.toughness || 1)) {
            score -= 3.0; // Don't deploy sick unit right next to a killer
          }
        }
      }
      // Bonus for aligning with an unoccupied Leyline
      for (const ley of LEYLINES) {
        if (!engine.getUnitAt(ley.c, ley.r)) {
          score += Math.max(0, 3 - hexDist(h, ley)) * 0.7;
        }
      }
    }

    if (score > bestScore) {
      bestScore = score;
      best = h;
    }
  }
  return best;
}

// Choose best target for a spell; returns { target, value } or null if shouldn't cast now
function evaluateSpellInMain(engine, playerIdx, card, isMain2 = false) {
  const me = engine.players[playerIdx];
  const opp = engine.players[1 - playerIdx];
  const targets = engine.getValidSpellTargets(playerIdx, card);
  if (targets.length === 0) return null;

  // Never cast Counterspell proactively or Giant Growth blindly in Main phase
  if (card.effect === "counter") return null;
  if (card.effect === "pump") return null; // Save Giant Growth for COMBAT or Stack response!

  // Opt / Draw: prefer casting in MAIN1 if low on action or lands, or save for opp end step if holding counter
  if (card.effect === "draw") {
    const hasCounter = me.hand.some(c => c.effect === "counter");
    if (hasCounter && !isMain2 && me.mana <= 3) return null; // keep mana up for counter
    return { target: targets[0], value: 2.2 + (card.count || 1) * 1.4 };
  }

  // Creatures & Planeswalkers
  if (card.type === "champion") {
    const hex = chooseDeployHex(engine, playerIdx, card, targets);
    if (!hex) return null;
    const baseVal = (card.cmc || 1) * 2.0 + (card.power || 0) * 0.9 + (card.toughness || card.loyalty || 1) * 0.6
      + ((card.keywords || []).includes("swift") ? 1.8 : 0)
      + ((card.keywords || []).includes("soar") ? 1.5 : 0)
      + (card.type === "planeswalker" ? 3.5 : 0)
      + ((card.keywords || []).includes("sparkweaver") && me.lands <= 3 ? 2.5 : 0);
    // In MAIN1, prefer deploying haste/mana_dork/board presence; in MAIN2 deploy anything remaining
    return { target: hex, value: baseVal };
  }

  // Artifacts & Anthems
  if (card.type === "pillar") {
    const myCreatures = engine.units.filter(u => u.owner === playerIdx && u.isCombatant).length;
    // Place shrine/relic safely near our tower
    targets.sort((a, b) => hexDist(a, me.tower) - hexDist(b, me.tower));
    const val = card.effect === "mana_rock" ? 7.0 : (myCreatures >= 2 ? 4.5 + myCreatures * 1.5 : 2.5);
    return { target: targets[0], value: val };
  }

  // Aura pump (Rancor): put on best ready or evasive attacker
  if (card.effect === "aura_pump") {
    let bestT = null, bestV = -1e9;
    for (const t of targets) {
      const u = engine.units.find(x => x.id === t.unitId);
      if (!u || u.keywords.includes("bulwark") || u.pacified) continue;
      if (u.keywords.includes("sparkweaver") && targets.length > 1) continue;
      const v = (u.sick ? 1.5 : 4.0) + (u.keywords.includes("soar") ? 2.5 : 0) + engine.getUnitPower(u) * 0.7 + (u.range > 1 ? 1.2 : 0);
      if (v > bestV) { bestV = v; bestT = t; }
    }
    return bestT ? { target: bestT, value: bestV } : null;
  }

  // Burn (Lightning Bolt, Shock) — ONLY enemy units or enemy tower!
  if ((card.effect === "burn" || card.effect === "drain")) {
    const dmg = card.dmg || 3;
    // 1. Check lethal on enemy tower!
    const towerTgt = targets.find(t => t.kind === "tower" && t.owner === 1 - playerIdx);
    if (towerTgt && opp.hp <= dmg) {
      return { target: towerTgt, value: 100 };
    }
    // 2. Kill high-value enemy unit cleanly
    let bestT = null, bestV = -1e9;
    for (const t of targets) {
      if (t.kind !== "unit") continue;
      const u = engine.units.find(x => x.id === t.unitId);
      if (!u || u.owner === playerIdx) continue; // NEVER burn own unit!
      const remTough = engine.getUnitToughness(u) - u.damage;
      if (remTough <= dmg) {
        const uv = unitValue(engine, u);
        // Prefer killing high-threat or deathtouch/ranged/flyers/attackers near our tower
        const threatBonus = hexDist(u, me.tower) <= 2 ? 3.5 : 0;
        const v = uv + threatBonus + 1.5;
        if (v > bestV) { bestV = v; bestT = t; }
      }
    }
    if (bestT && bestV >= 4.2) return { target: bestT, value: bestV };

    // 3. Burn enemy tower if in Arcane Relay and we're pushing damage (or MAIN2 with spare mana)
    if (towerTgt && (opp.hp <= 9 || isMain2 || me.hand.length >= 5)) {
      return { target: towerTgt, value: 3.5 + dmg * 0.8 + (opp.hp <= 8 ? 3.0 : 0) };
    }
    // 4. Kill a minor enemy unit (like Llanowar Elves / Typhoid Rats) if nothing better
    if (bestT && bestV >= 2.8) return { target: bestT, value: bestV };
    return null;
  }

  // Hard removal (Swords to Plowshares, Doom Blade, Pacifism)
  if (card.effect === "exile_creature" || card.effect === "destroy_creature" || card.effect === "pacify" || card.effect === "burn_shove") {
    let bestT = null, bestV = -1e9;
    for (const t of targets) {
      const u = engine.units.find(x => x.id === t.unitId);
      if (!u || u.owner === playerIdx || u.pacified) continue;
      let v = unitValue(engine, u);
      if (hexDist(u, me.tower) <= 2) v += 4.0;
      if (u.keywords.includes("soar") || u.keywords.includes("bane") || u.keywords.includes("leech")) v += 1.5;
      if (card.effect === "exile_creature" && opp.hp < 20) {
        // Swords heals opponent by unit's power (capped at 20), slight penalty if opponent is low
        v -= Math.min(20 - opp.hp, engine.getUnitPower(u)) * 0.35;
      }
      if (v > bestV) { bestV = v; bestT = t; }
    }
    // Don't waste hard removal on a tiny 1/1 unless it's at our tower or we have plenty of removal
    const threshold = me.hp <= 8 ? 2.5 : 4.2;
    if (bestT && bestV >= threshold) return { target: bestT, value: bestV + 1.0 };
    return null;
  }

  // AoE Wrath of God: search ALL Arcane Relay hexes for max net value!
  if ((card.effect === "aoe_wrath" || card.effect === "aoe_burn")) {
    const radius = card.radius || 2;
    let bestT = null, bestNet = -1e9;
    for (const t of targets) {
      let enemyVal = 0, myVal = 0, enemyCnt = 0;
      for (const u of engine.units) {
        if (!u.isCombatant || hexDist(u, t) > radius) continue;
        if (u.owner !== playerIdx) { enemyVal += unitValue(engine, u); enemyCnt++; }
        else myVal += unitValue(engine, u);
      }
      const net = enemyVal - myVal * 1.15;
      if (enemyCnt >= 2 && net > bestNet) { bestNet = net; bestT = t; }
      else if (enemyCnt >= 1 && me.hp <= 7 && net > bestNet) { bestNet = net; bestT = t; }
    }
    if (bestT && bestNet >= 4.5) return { target: bestT, value: bestNet + 3.0 };
    return null;
  }

  return null;
}

// Choose best move destination for a single unit (or null to stay put)
export function chooseBestMove(engine, playerIdx, unit) {
  const reach = engine.getReachableHexes(unit);
  if (reach.length === 0) return null;

  const me = engine.players[playerIdx];
  const opp = engine.players[1 - playerIdx];
  const isRanged = unit.range > 1;
  const isFlying = unit.keywords.includes("soar");
  const attPower = engine.getUnitPower(unit);
  const attTough = engine.getUnitToughness(unit) - unit.damage;

  const enemies = engine.units.filter(u => u.owner !== playerIdx && u.isCombatant && !u.pacified);
  const threatsNearMyTower = enemies.filter(e => hexDist(e, me.tower) <= 2 && engine.getUnitPower(e) > 0);
  const enemyFlyersNearMyTower = enemies.filter(e => e.keywords.includes("soar") && hexDist(e, me.tower) <= 3);

  // Check if we are in defensive mode
  const needDefense = (threatsNearMyTower.length > 0 && me.hp <= 14) ||
    threatsNearMyTower.reduce((s, e) => s + engine.getUnitPower(e), 0) >= me.hp;

  // Check if we can push lethal on enemy tower
  const myReadyNearOpp = engine.units.filter(u => u.owner === playerIdx && u.isCombatant && !u.sick && !u.tapped && !u.pacified && hexDist(u, opp.tower) <= u.range + u.moveLeft);
  const potentialTowerDmg = myReadyNearOpp.reduce((s, u) => s + engine.getUnitPower(u), 0) + burnInHandForTower(engine, playerIdx);
  const pushLethal = potentialTowerDmg >= opp.hp;

  // Compute ZOC/danger-aware distance map to enemy tower
  const distToOppTower = computeSafeDistances(engine, unit, opp.tower);
  const key = (c, r) => `${c},${r}`;

  // Evaluate staying put vs every reachable hex
  const candidates = [{ c: unit.c, r: unit.r, dist: 0, stay: true }, ...reach.map(h => ({ ...h, stay: false }))];

  let best = candidates[0];
  let bestScore = -1e9;

  for (const cand of candidates) {
    let score = 0;
    const dOpp = hexDist(cand, opp.tower);
    const dMe = hexDist(cand, me.tower);
    const safeDistOpp = distToOppTower.get(key(cand.c, cand.r)) ?? (dOpp + 4);

    // 1. Can attack enemy tower from here!
    if (dOpp <= unit.range) {
      const charged = !isRanged && (unit.movedDist + cand.dist) >= 2;
      score += 18 + (pushLethal ? 25 : 0) + (charged ? 5.5 : 0);
      // Ranged units strongly prefer shooting tower from distance 2
      if (isRanged && dOpp === 2) score += 3.5;
    } else {
      // Progress along safe path toward enemy tower
      score -= safeDistOpp * 2.6;
      // Slight tie-breaker for raw hex distance
      score -= dOpp * 0.4;
    }

    // 2. Leyline control bonus!
    const onLeyline = LEYLINES.some(l => l.c === cand.c && l.r === cand.r);
    if (onLeyline) {
      score += me.lands < 6 ? 5.5 : 3.2;
      if (isRanged) score += 2.0; // Ranged units love holding leylines
    }

    // 3. Tower Defense & Garrison against Flyers
    if (needDefense && !pushLethal) {
      if (dMe === 1 && enemyFlyersNearMyTower.length > 0) score += 10.0; // Garrison intercept!
      for (const th of threatsNearMyTower) {
        const dt = hexDist(cand, th);
        if (dt <= unit.range) {
          // Simulate attacking this threat from cand
          const simUnit = { ...unit, c: cand.c, r: cand.r, movedDist: unit.movedDist + cand.dist };
          const ev = evaluateAttack(engine, simUnit, { kind: "unit", c: th.c, r: th.r, unitId: th.id });
          if (ev.score > -1.0) score += 7.5 + ev.score;
        } else if (dt === 1 && !isRanged) {
          score += 3.0; // ZOC block
        }
      }
    }

    // 4. Tactical positioning relative to enemy units
    let bestFavorableAttack = 0;
    for (const e of enemies) {
      const de = hexDist(cand, e);
      const ePow = engine.getUnitPower(e);
      const eTough = engine.getUnitToughness(e) - e.damage;

      if (de <= unit.range) {
        // Check if attacking e from cand is good
        const canHitFlyer = !e.keywords.includes("soar") || isFlying || isRanged || unit.keywords.includes("snare") || hexDist(e, me.tower) === 1;
        if (canHitFlyer) {
          const simUnit = { ...unit, c: cand.c, r: cand.r, movedDist: unit.movedDist + cand.dist };
          const ev = evaluateAttack(engine, simUnit, { kind: "unit", c: e.c, r: e.r, unitId: e.id });
          if (ev.score > bestFavorableAttack) bestFavorableAttack = ev.score;
        }
      }

      // Avoid ending adjacent to Deathtouch / Walls / big beaters when we can't favorably kill them!
      if (de === 1) {
        if (isRanged) {
          score -= 6.0; // Ranged units MUST kite!
        } else if (!isFlying) {
          if (e.keywords.includes("bane") && !unit.keywords.includes("quickstrike") && attPower > 1) {
            score -= 6.5; // Don't feed a real creature to Typhoid Rats!
          } else if (e.keywords.includes("bulwark") && eTough > attPower) {
            score -= 4.5; // Don't get stuck in a Wall of Omens!
          } else if (ePow >= attTough && !unit.keywords.includes("quickstrike") && bestFavorableAttack < 1.0) {
            score -= 2.5;
          }
        }
      }
    }

    // Add value of best favorable attack available from this hex (especially with Charge!)
    if (bestFavorableAttack > 1.2) {
      score += bestFavorableAttack * 1.15;
    }

    // Slight preference to move if tied, unless already on a Leyline or in tower range
    if (cand.stay && dOpp > unit.range && !onLeyline) score -= 0.15;

    if (score > bestScore) {
      bestScore = score;
      best = cand;
    }
  }

  if (best.stay) return null;
  return { c: best.c, r: best.r };
}

// Decide whether AI should cast a combat trick (Giant Growth) or instant burn/removal during COMBAT before attacking
function tryCombatInstant(engine, playerIdx) {
  const me = engine.players[playerIdx];
  const opp = engine.players[1 - playerIdx];

  // 1. Check Giant Growth on a ready attacker!
  const pumpIdx = me.hand.findIndex(c => c.effect === "pump" && c.cmc <= me.mana);
  if (pumpIdx !== -1) {
    const pumpCard = me.hand[pumpIdx];
    const bonus = pumpCard.bonus || 2;
    const bonusT = pumpCard.bonusT ?? bonus;
    const readyAttackers = engine.units.filter(u =>
      u.owner === playerIdx && u.isCombatant && !u.sick && !u.tapped && !u.pacified && !u.attacked && engine.inArcaneRelay(playerIdx, u)
    );
    let bestU = null, bestGain = 0;
    for (const att of readyAttackers) {
      const tgts = engine.getAttackableTargets(att);
      for (const t of tgts) {
        const before = evaluateAttack(engine, att, t, 0, 0);
        const after = evaluateAttack(engine, att, t, bonus, bonus);
        const gain = after.score - Math.max(0, before.score);
        // Cast if it gives lethal on tower, flips a bad/even trade into a strong win, or pushes +3 on tower when opp is low
        const isTowerLethal = t.kind === "tower" && after.killsTower > 0.7 && before.killsTower < 0.6;
        const isGoodTowerPush = t.kind === "tower" && opp.hp <= 12;
        if (isTowerLethal) {
          return { handIdx: pumpIdx, target: { kind: "unit", c: att.c, r: att.r, unitId: att.id } };
        }
        if ((gain >= 4.2 || isGoodTowerPush) && gain > bestGain) {
          bestGain = gain;
          bestU = att;
        }
      }
    }
    if (bestU) {
      return { handIdx: pumpIdx, target: { kind: "unit", c: bestU.c, r: bestU.r, unitId: bestU.id } };
    }
  }

  return null;
}

// Respond to an opponent's spell on the Stack!
export function aiChooseStackResponse(engine, playerIdx) {
  if (engine.stack.length === 0) return null;
  const top = engine.stack[engine.stack.length - 1];
  if (top.caster === playerIdx) return null;

  const me = engine.players[playerIdx];
  const opp = engine.players[1 - playerIdx];
  const card = top.card;

  // 1. Counterspell: counter high-impact spells (Wrath, Planeswalkers, big creatures, lethal burn, removal on our good units, or cmc >= 2)
  const ctrIdx = me.hand.findIndex(c => c.effect === "counter" && c.cmc <= me.mana);
  if (ctrIdx !== -1) {
    let shouldCounter = false;
    if ((card.effect === "aoe_wrath" || card.effect === "aoe_burn")) shouldCounter = true;
    else if (card.type === "planeswalker") shouldCounter = true;
    else if ((card.effect === "burn" || card.effect === "drain") && top.target?.kind === "tower" && me.hp <= (card.dmg || 3) + 3) shouldCounter = true;
    else if (card.effect === "exile_creature" || card.effect === "destroy_creature" || card.effect === "pacify" || card.effect === "burn_shove") {
      const tgt = engine.units.find(u => u.id === top.target?.unitId);
      if (tgt && tgt.owner === playerIdx && unitValue(engine, tgt) >= 5.0) shouldCounter = true;
    } else if (card.cmc >= 3) shouldCounter = true;
    else if (card.cmc >= 2 && me.mana >= 3) shouldCounter = true;
    else if (card.effect === "counter") shouldCounter = true; // Counter war!

    if (shouldCounter) {
      return { handIdx: ctrIdx, target: { kind: "stack" } };
    }
  }

  // 2. Giant Growth to save a friendly unit from opponent's burn spell!
  if ((card.effect === "burn" || card.effect === "drain") && top.target?.kind === "unit") {
    const u = engine.units.find(x => x.id === top.target.unitId);
    if (u && u.owner === playerIdx && engine.inArcaneRelay(playerIdx, u)) {
      const remTough = engine.getUnitToughness(u) - u.damage;
      const dmg = card.dmg || 3;
      const pumpIdx = me.hand.findIndex(c => c.effect === "pump" && c.cmc <= me.mana && (remTough + (c.bonus || 3) > dmg));
      if (pumpIdx !== -1 && remTough <= dmg && unitValue(engine, u) >= 3.8) {
        return { handIdx: pumpIdx, target: { kind: "unit", c: u.c, r: u.r, unitId: u.id } };
      }
    }
  }

  // 3. Blowout instant removal/burn in response to opponent's Rancor or Giant Growth!
  if ((card.effect === "aura_pump" || card.effect === "pump") && top.target?.kind === "unit") {
    const u = engine.units.find(x => x.id === top.target.unitId);
    if (u && u.owner !== playerIdx && engine.inArcaneRelay(playerIdx, u) && !u.keywords.includes("aegis") && !u.keywords.includes("shroud")) {
      const remIdx = me.hand.findIndex(c =>
        c.type === "surge" && c.cmc <= me.mana &&
        (c.effect === "destroy_creature" || c.effect === "exile_creature" || ((c.effect === "burn" || c.effect === "drain") && (c.dmg || 3) >= (engine.getUnitToughness(u) - u.damage)))
      );
      if (remIdx !== -1) {
        return { handIdx: remIdx, target: { kind: "unit", c: u.c, r: u.r, unitId: u.id } };
      }
    }
  }

  return null;
}

// Opponent's turn instant window (called right before opponent's COMBAT or at end of opponent's MAIN2)
export function aiChooseOpponentTurnInstant(engine, playerIdx, windowKind) {
  if (engine.stack.length > 0 || engine.winner !== null) return null;
  const me = engine.players[playerIdx];
  const opp = engine.players[1 - playerIdx];
  if (me.mana <= 0) return null;

  // Before opponent's COMBAT: remove/burn a dangerous attacker threatening our tower or a key unit!
  if (windowKind === "before_combat") {
    const threats = engine.units
      .filter(u => u.owner !== playerIdx && u.isCombatant && !u.sick && !u.tapped && !u.pacified && engine.inArcaneRelay(playerIdx, u))
      .filter(u => !u.keywords.includes("aegis") && !u.keywords.includes("shroud"))
      .filter(u => hexDist(u, me.tower) <= u.range || u.movedDist >= 2)
      .sort((a, b) => unitValue(engine, b) - unitValue(engine, a));

    for (const th of threats) {
      const remTough = engine.getUnitToughness(th) - th.damage;
      const idx = me.hand.findIndex(c =>
        c.type === "surge" && c.cmc <= me.mana &&
        (
          ((c.effect === "burn" || c.effect === "drain") && (c.dmg || 3) >= remTough) ||
          ((c.effect === "destroy_creature" || c.effect === "exile_creature") && unitValue(engine, th) >= 4.2)
        )
      );
      if (idx !== -1) {
        return { handIdx: idx, target: { kind: "unit", c: th.c, r: th.r, unitId: th.id } };
      }
    }
  }

  // End of opponent's turn: spend leftover mana on Opt (draw) or lethal/tower burn!
  if (windowKind === "end_of_turn") {
    const optIdx = me.hand.findIndex(c => c.type === "surge" && c.effect === "draw" && c.cmc <= me.mana);
    if (optIdx !== -1) {
      return { handIdx: optIdx, target: { kind: "self", c: me.tower.c, r: me.tower.r } };
    }
    if (engine.inArcaneRelay(playerIdx, opp.tower)) {
      const burnIdx = me.hand.findIndex(c => c.type === "surge" && (c.effect === "burn" || c.effect === "drain") && c.cmc <= me.mana);
      if (burnIdx !== -1) {
        return { handIdx: burnIdx, target: { kind: "tower", c: opp.tower.c, r: opp.tower.r, owner: 1 - playerIdx } };
      }
    }
  }

  return null;
}

// Run ONE atomic AI decision step for `playerIdx` on their own turn
export function runSmartAiStep(engine, playerIdx) {
  if (engine.winner !== null || engine.activePlayer !== playerIdx) return "done";
  const me = engine.players[playerIdx];
  const opp = engine.players[1 - playerIdx];

  if (engine.stack.length > 0) {
    engine.resolveTopOfStack();
    return "step";
  }

  // --- MAIN1 & MAIN2 ---
  if (engine.phase === "MAIN1" || engine.phase === "MAIN2") {
    const isMain2 = engine.phase === "MAIN2";

    // 1. Play land first
    if (!me.landPlayedThisTurn) {
      const landIdx = me.hand.findIndex(c => c.type === "conduit");
      if (landIdx !== -1) {
        engine.playLand(playerIdx, landIdx);
        return "step";
      }
    }

    // Check how much mana to hold for Counterspell or Giant Growth
    const hasCounter = me.hand.some(c => c.effect === "counter") && me.lands >= 3 && me.hp > 6;
    // Only hold 1 mana for Giant Growth if a ready friendly unit can actually reach an enemy or the enemy tower this turn
    const hasPump = !isMain2 && me.hand.some(c => c.effect === "pump") &&
      engine.units.some(u => {
        if (u.owner !== playerIdx || !u.isCombatant || u.sick || u.tapped || u.pacified) return false;
        const maxReach = u.range + u.moveLeft;
        if (hexDist(u, opp.tower) <= maxReach) return true;
        return engine.units.some(e => e.owner !== playerIdx && e.isCombatant && hexDist(u, e) <= maxReach);
      });
    const reserve = (hasCounter ? 2 : 0) + (hasPump ? 1 : 0);

    // 2. Smart mana dork tapping: only tap if doing so unlocks a castable spell!
    const readyDorks = []; // Sparkweaver grants +1 Spark automatically at start of turn
    const maxPotentialMana = me.mana + readyDorks.length;

    // Evaluate all castable spells within spendable mana
    const evalBestSpell = (availMana) => {
      let best = null;
      for (let i = 0; i < me.hand.length; i++) {
        const c = me.hand[i];
        if (c.type === "conduit" || c.cmc > availMana) continue;
        const res = evaluateSpellInMain(engine, playerIdx, c, isMain2);
        if (res && (!best || res.value > best.value)) {
          best = { idx: i, card: c, ...res };
        }
      }
      return best;
    };

    // First check lethal burn ignoring reserve!
    const lethalCheck = evalBestSpell(maxPotentialMana);
    const spendable = (lethalCheck && lethalCheck.value >= 90) ? me.mana : Math.max(0, me.mana - reserve);
    const bestNow = evalBestSpell(spendable);

    // Check if tapping a mana dork unlocks a meaningfully better spell
    if (readyDorks.length > 0) {
      const spendableWithDorks = (lethalCheck && lethalCheck.value >= 90) ? maxPotentialMana : Math.max(0, maxPotentialMana - reserve);
      const bestWithDork = evalBestSpell(spendableWithDorks);
      if (bestWithDork && (!bestNow || bestWithDork.value > bestNow.value + 0.5) && bestWithDork.card.cmc > spendable) {
        engine.tapManaDork(readyDorks[0].id);
        return "step";
      }
    }

    if (bestNow) {
      engine.castSpell(playerIdx, bestNow.idx, bestNow.target);
      return "cast";
    }

    engine.nextPhase();
    return isMain2 ? "done" : "step";
  }

  // --- MOVE PHASE ---
  if (engine.phase === "MOVE") {
    // Process ready movers in smart order: flyers & ranged first, then highest power melee
    const movers = engine.units
      .filter(u => u.owner === playerIdx && u.isCombatant && !u.sick && !u.tapped && !u.pacified && u.moveLeft > 0)
      .sort((a, b) => {
        const score = u => (u.keywords.includes("soar") ? 20 : 0) + (u.range > 1 ? 10 : 0) + engine.getUnitPower(u);
        return score(b) - score(a);
      });

    if (movers.length > 0) {
      const mover = movers[0];
      const dest = chooseBestMove(engine, playerIdx, mover);
      if (dest) {
        engine.moveUnit(mover.id, dest.c, dest.r);
      }
      mover.moveLeft = 0; // Mark done moving for this phase
      return "step";
    }

    engine.nextPhase();
    return "step";
  }

  // --- COMBAT PHASE ---
  if (engine.phase === "COMBAT") {
    const step = engine.combatStep();
    if (step === "block") return "blocks"; // waiting for the defender to assign blockers
    if (step === "resolved") {
      engine.nextPhase();
      return "step";
    }

    // 1. Check for combat trick (Giant Growth) before swinging!
    const trick = tryCombatInstant(engine, playerIdx);
    if (trick) {
      engine.castSpell(playerIdx, trick.handIdx, trick.target);
      return "cast";
    }

    // 2. Declare attackers one at a time (ranged first, then first strike, then highest power)
    const attackers = engine.units
      .filter(u => u.owner === playerIdx && u.isCombatant && !u.sick && !u.tapped && !u.pacified && !u.attacked)
      .sort((a, b) => {
        const ord = u => (u.range > 1 ? 30 : 0) + (u.keywords.includes("quickstrike") ? 15 : 0) + engine.getUnitPower(u);
        return ord(b) - ord(a);
      });

    for (const att of attackers) {
      const tgts = engine.getAttackableTargets(att);
      if (tgts.length === 0) { att.attacked = true; continue; }

      let bestT = null, bestScore = -1e9;
      for (const t of tgts) {
        const ev = evaluateAttack(engine, att, t);
        if (ev.score > bestScore) { bestScore = ev.score; bestT = t; }
      }

      // Only attack if the expected value is positive (or slightly negative when desperate)
      const minScore = (me.hp <= 6 && bestT?.kind === "unit") ? -1.5 : 0.25;
      if (bestT && bestScore >= minScore) {
        engine.declareAttack(att.id, bestT);
        return "step";
      } else {
        att.attacked = true; // Intentionally hold back rather than suicide into a wall/deathtouch!
      }
    }

    // 3. All attackers declared: defender assigns blockers (or the step is skipped), then dice resolve.
    if (engine.declaredAttacks().length > 0) {
      const fin = engine.finishDeclarations();
      if (fin.waitingForBlocks) return "blocks";
      return "step";
    }

    engine.nextPhase();
    return "step";
  }

  return "done";
}
