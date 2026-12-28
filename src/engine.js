// HexMagic Core Game Engine (v4 Final Ruleset)
// 7x5 hex grid, Towers at (0,2) and (6,2), 20 HP, Leylines at (3,0) & (3,4)
// d6 Power Pool: 3+ melee (2+ Charge!), 4+ ranged, 6s Crit for 2 dmg, Tower Garrison vs Flyers, Lifelink cap 20.

export const COLS = 7;
export const ROWS = 5;
export const P1_TOWER = { c: 0, r: 2 };
export const P2_TOWER = { c: 6, r: 2 };
export const LEYLINES = [{ c: 3, r: 0 }, { c: 3, r: 4 }];
export const PHASES = ["MAIN1", "MOVE", "COMBAT", "MAIN2"];

export function offsetToCube(c, r) {
  const x = c;
  const z = r - ((c - (c & 1)) >> 1);
  const y = -x - z;
  return { x, y, z };
}

export function hexDist(a, b) {
  const ca = offsetToCube(a.c, a.r);
  const cb = offsetToCube(b.c, b.r);
  return Math.max(Math.abs(ca.x - cb.x), Math.abs(ca.y - cb.y), Math.abs(ca.z - cb.z));
}

export function hexNeighbors(c, r) {
  const even = (c & 1) === 0;
  const dirs = even
    ? [[1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [0, 1]]
    : [[1, 1], [1, 0], [0, -1], [-1, 0], [-1, 1], [0, 1]];
  const out = [];
  for (const [dc, dr] of dirs) {
    const nc = c + dc, nr = r + dr;
    if (nc >= 0 && nc < COLS && nr >= 0 && nr < ROWS) out.push({ c: nc, r: nr });
  }
  return out;
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export class HexMagicEngine {
  constructor(deck1, deck2, mode = "ai") {
    this.mode = mode; // "ai" | "hotseat"
    this.turn = 1;
    this.activePlayer = 0; // 0 or 1
    this.phase = "MAIN1";
    this.winner = null;
    this.nextUid = 1;
    this.nextStackId = 1;

    this.players = [
      { id: 0, name: "Player 1", hp: 20, tower: P1_TOWER, deck: shuffle(deck1), hand: [], graveyard: [], lands: 0, mana: 0, landPlayedThisTurn: false, anthems: 0, manaRocks: 0 },
      { id: 1, name: mode === "ai" ? "AI Opponent" : "Player 2", hp: 20, tower: P2_TOWER, deck: shuffle(deck2), hand: [], graveyard: [], lands: 0, mana: 0, landPlayedThisTurn: false, anthems: 0, manaRocks: 0 },
    ];
    for (const p of this.players) {
      for (let i = 0; i < 7; i++) if (p.deck.length) p.hand.push(p.deck.pop());
    }

    this.units = []; // Creatures, Planeswalkers, Shrines, Relics on the board
    this.stack = []; // { id, caster, card, targetHex, targetUnitId, targetTower }
    this.priorityPlayer = 0;
    this.log = [];
    this.lastDiceRoll = null; // For animated dice tray UI
    this.lastVfx = []; // { type: "burst"|"beam"|"hit", hex, color }

    this.addLog("Game started! Destroy the enemy Tower (20 HP).");
    this.startTurn(true);
  }

  addLog(msg) {
    this.log.unshift(`[T${this.turn}] ${msg}`);
    if (this.log.length > 40) this.log.pop();
  }

  isTowerHex(c, r) {
    return (c === P1_TOWER.c && r === P1_TOWER.r) || (c === P2_TOWER.c && r === P2_TOWER.r);
  }

  getUnitAt(c, r) {
    return this.units.find(u => u.c === c && u.r === r) || null;
  }

  isOccupied(c, r) {
    return this.isTowerHex(c, r) || !!this.getUnitAt(c, r);
  }

  hasAdjacentEnemy(owner, c, r) {
    return this.units.some(u => u.owner !== owner && u.isCombatant && !u.pacified && hexDist(u, { c, r }) === 1);
  }

  inArcaneRelay(owner, hex) {
    const tower = this.players[owner].tower;
    if (hexDist(tower, hex) <= 4) return true;
    return this.units.some(u => u.owner === owner && u.isCombatant && hexDist(u, hex) <= 3);
  }

  getDeploymentHexes(owner) {
    const tower = this.players[owner].tower;
    const pws = this.units.filter(u => u.owner === owner && u.card.type === "planeswalker");
    const out = [];
    for (let c = 0; c < COLS; c++) {
      for (let r = 0; r < ROWS; r++) {
        if (this.isOccupied(c, r)) continue;
        const nearTower = hexDist({ c, r }, tower) <= 2;
        const nearPw = pws.some(pw => hexDist({ c, r }, pw) === 1);
        if (nearTower || nearPw) out.push({ c, r });
      }
    }
    return out;
  }

  getReachableHexes(unit) {
    if (!unit || !unit.isCombatant || unit.sick || unit.tapped || unit.pacified || unit.moveLeft <= 0) return [];
    const flying = unit.keywords.includes("flying");
    const menace = unit.keywords.includes("menace");
    const out = [];
    const visited = new Map();
    const key = (c, r) => `${c},${r}`;
    const queue = [{ c: unit.c, r: unit.r, dist: 0, stopped: false }];
    visited.set(key(unit.c, unit.r), 0);

    // Disengage rule: if starting adjacent to enemy (and not flying), can only step 1 hex away
    const startedEngaged = !flying && this.hasAdjacentEnemy(unit.owner, unit.c, unit.r);
    const maxSteps = startedEngaged ? 1 : unit.moveLeft;

    while (queue.length > 0) {
      const cur = queue.shift();
      if (cur.dist >= maxSteps || cur.stopped) continue;
      for (const n of hexNeighbors(cur.c, cur.r)) {
        const occ = this.getUnitAt(n.c, n.r);
        if (this.isTowerHex(n.c, n.r)) continue;
        if (occ && occ.owner !== unit.owner && !flying) continue; // blocked by enemy
        const nd = cur.dist + 1;
        const k = key(n.c, n.r);
        if (visited.has(k) && visited.get(k) <= nd) continue;
        visited.set(k, nd);

        const enemyAdjCount = this.units.filter(u => u.owner !== unit.owner && u.isCombatant && !u.pacified && hexDist(u, n) === 1).length;
        const stopsHere = !flying && (menace ? enemyAdjCount >= 2 : enemyAdjCount >= 1);

        if (!occ) out.push({ c: n.c, r: n.r, dist: nd });
        queue.push({ c: n.c, r: n.r, dist: nd, stopped: stopsHere });
      }
    }
    return out;
  }

  getAttackableTargets(unit) {
    if (!unit || !unit.isCombatant || unit.sick || unit.tapped || unit.pacified) return [];
    const owner = unit.owner;
    const opp = this.players[1 - owner];
    const power = this.getUnitPower(unit);
    if (power <= 0) return [];

    const targets = [];
    // Enemy Tower
    if (hexDist(unit, opp.tower) <= unit.range) {
      targets.push({ kind: "tower", c: opp.tower.c, r: opp.tower.r, owner: 1 - owner });
    }
    // Enemy Units
    const attFlying = unit.keywords.includes("flying");
    for (const e of this.units) {
      if (e.owner === owner || !e.isCombatant) continue;
      const d = hexDist(unit, e);
      if (d > unit.range) continue;
      const garrisonEngage = hexDist(e, this.players[owner].tower) === 1;
      if (e.keywords.includes("flying") && !attFlying && unit.range === 1 && !unit.keywords.includes("reach") && !garrisonEngage) continue;
      targets.push({ kind: "unit", c: e.c, r: e.r, unitId: e.id });
    }
    return targets;
  }

  getUnitPower(u) {
    return u.power + (u.tempBonus || 0) + (u.card.type === "creature" ? this.players[u.owner].anthems : 0);
  }

  getUnitToughness(u) {
    return u.toughness + (u.tempBonus || 0) + (u.card.type === "creature" ? this.players[u.owner].anthems : 0);
  }

  startTurn(isFirstTurn = false) {
    const p = this.players[this.activePlayer];
    this.phase = "MAIN1";
    this.priorityPlayer = this.activePlayer;
    p.landPlayedThisTurn = false;

    for (const u of this.units) {
      if (u.owner === this.activePlayer) {
        u.sick = false;
        u.tapped = false;
        u.moveLeft = u.move;
        u.movedDist = 0;
        u.attacked = false;
      }
      u.tempBonus = 0;
    }

    // Draw (P1 skips T1)
    if (!(isFirstTurn && this.activePlayer === 0)) {
      if (p.deck.length === 0) {
        this.winner = 1 - this.activePlayer;
        this.addLog(`${p.name} decked out! ${this.players[this.winner].name} wins!`);
        return;
      }
      p.hand.push(p.deck.pop());
    }

    // Compute starting mana: lands + mana rocks + leylines
    let leyMana = 0;
    for (const ley of LEYLINES) {
      if (this.units.some(u => u.owner === this.activePlayer && u.isCombatant && u.c === ley.c && u.r === ley.r)) leyMana++;
    }
    p.mana = p.lands + p.manaRocks + leyMana;
    if (leyMana > 0) this.addLog(`${p.name} gained +${leyMana} Leyline mana!`);
  }

  playLand(playerIdx, handIdx) {
    if (this.winner !== null) return { ok: false, reason: "Game over" };
    if (playerIdx !== this.activePlayer || (this.phase !== "MAIN1" && this.phase !== "MAIN2")) return { ok: false, reason: "Lands can only be played in your Main Phase." };
    if (this.stack.length > 0) return { ok: false, reason: "Resolve the Stack first." };
    const p = this.players[playerIdx];
    if (p.landPlayedThisTurn) return { ok: false, reason: "Already played a land this turn." };
    const card = p.hand[handIdx];
    if (!card || card.type !== "land") return { ok: false, reason: "Not a land." };

    p.hand.splice(handIdx, 1);
    p.lands++;
    p.mana++;
    p.landPlayedThisTurn = true;
    this.addLog(`${p.name} played ${card.name} (${p.lands} lands).`);
    return { ok: true };
  }

  tapManaDork(unitId) {
    const u = this.units.find(x => x.id === unitId);
    if (!u || u.owner !== this.activePlayer || u.sick || u.tapped || !u.keywords.includes("mana_dork")) return { ok: false };
    u.tapped = true;
    u.moveLeft = 0;
    this.players[u.owner].mana += 1;
    this.addLog(`${this.players[u.owner].name} tapped ${u.card.name} for +1 mana.`);
    return { ok: true };
  }

  getValidSpellTargets(playerIdx, card) {
    if (!card || card.type === "land") return [];
    if (card.effect === "counter") {
      return this.stack.length > 0 ? [{ kind: "stack" }] : [];
    }
    if (card.type === "creature" || card.type === "planeswalker" || card.type === "artifact" || (card.type === "enchantment" && card.effect === "anthem")) {
      return this.getDeploymentHexes(playerIdx).map(h => ({ kind: "hex", c: h.c, r: h.r }));
    }
    if (card.effect === "draw") return [{ kind: "self", c: this.players[playerIdx].tower.c, r: this.players[playerIdx].tower.r }];
    if (card.effect === "pump" || card.effect === "aura_pump") {
      return this.units.filter(u => u.owner === playerIdx && u.isCombatant && this.inArcaneRelay(playerIdx, u)).map(u => ({ kind: "unit", c: u.c, r: u.r, unitId: u.id }));
    }
    if (card.effect === "exile_creature" || card.effect === "destroy_creature" || card.effect === "pacify") {
      return this.units.filter(u => u.owner !== playerIdx && u.isCombatant && this.inArcaneRelay(playerIdx, u)).map(u => ({ kind: "unit", c: u.c, r: u.r, unitId: u.id }));
    }
    if (card.effect === "burn") {
      const out = [];
      const opp = this.players[1 - playerIdx];
      if (this.inArcaneRelay(playerIdx, opp.tower)) out.push({ kind: "tower", c: opp.tower.c, r: opp.tower.r, owner: 1 - playerIdx });
      for (const u of this.units) {
        if (u.isCombatant && this.inArcaneRelay(playerIdx, u)) out.push({ kind: "unit", c: u.c, r: u.r, unitId: u.id });
      }
      return out;
    }
    if (card.effect === "aoe_wrath") {
      const out = [];
      for (let c = 0; c < COLS; c++) {
        for (let r = 0; r < ROWS; r++) {
          if (this.inArcaneRelay(playerIdx, { c, r })) out.push({ kind: "hex", c, r });
        }
      }
      return out;
    }
    return [];
  }

  castSpell(playerIdx, handIdx, target) {
    if (this.winner !== null) return { ok: false, reason: "Game over" };
    const p = this.players[playerIdx];
    const card = p.hand[handIdx];
    if (!card || card.type === "land") return { ok: false, reason: "Invalid spell" };

    const isInstant = card.type === "instant";
    if (!isInstant) {
      if (playerIdx !== this.activePlayer) return { ok: false, reason: "Only Instants can be cast on opponent's turn." };
      if (this.phase !== "MAIN1" && this.phase !== "MAIN2") return { ok: false, reason: "Cast non-Instants in Main Phase." };
      if (this.stack.length > 0) return { ok: false, reason: "Stack must be empty for non-Instants." };
    }
    if (p.mana < card.cmc) return { ok: false, reason: `Need ${card.cmc} mana (have ${p.mana}).` };

    if (card.effect === "counter" && this.stack.length === 0) return { ok: false, reason: "No spell on the Stack to counter!" };

    p.hand.splice(handIdx, 1);
    p.mana -= card.cmc;

    const item = {
      id: this.nextStackId++,
      caster: playerIdx,
      card,
      target: target || { kind: "self", c: p.tower.c, r: p.tower.r },
    };
    this.stack.push(item);
    this.priorityPlayer = 1 - playerIdx;
    this.addLog(`${p.name} cast ${card.name} → placed on the Stack!`);
    return { ok: true, item };
  }

  resolveTopOfStack() {
    if (this.stack.length === 0 || this.winner !== null) return { ok: false };
    const item = this.stack.pop();
    const { caster, card, target } = item;
    const me = this.players[caster];
    const opp = this.players[1 - caster];

    if (card.effect === "counter") {
      if (this.stack.length > 0) {
        const countered = this.stack.pop();
        this.players[countered.caster].graveyard.push(countered.card);
        this.addLog(`${card.name} countered ${countered.card.name}!`);
        this.lastVfx.push({ type: "burst", hex: countered.target, color: 0x38bdf8 });
      }
      me.graveyard.push(card);
    } else if (card.type === "creature" || card.type === "planeswalker") {
      const hex = target && !this.isOccupied(target.c, target.r) ? target : this.getDeploymentHexes(caster)[0];
      if (hex) {
        const unit = {
          id: this.nextUid++,
          owner: caster,
          card,
          c: hex.c,
          r: hex.r,
          power: card.power ?? 1,
          toughness: card.toughness ?? (card.loyalty || 1),
          damage: 0,
          tempBonus: 0,
          sick: !(card.keywords || []).includes("haste"),
          tapped: false,
          pacified: false,
          isCombatant: true,
          range: Math.min(card.range || 1, 2),
          move: card.move ?? (card.type === "planeswalker" ? 1 : 2),
          moveLeft: (card.keywords || []).includes("haste") ? (card.move ?? 2) : 0,
          movedDist: 0,
          attacked: false,
          keywords: [...(card.keywords || [])],
        };
        this.units.push(unit);
        this.addLog(`${card.name} deployed at (${hex.c + 1},${hex.r + 1}).`);
        this.lastVfx.push({ type: "burst", hex, color: caster === 0 ? 0x60a5fa : 0xf87171 });
        if (unit.keywords.includes("cantrip") && me.deck.length) {
          me.hand.push(me.deck.pop());
          this.addLog(`${me.name} drew a card from ${card.name}.`);
        }
      }
    } else if (card.type === "artifact" || (card.type === "enchantment" && card.effect === "anthem")) {
      const hex = target && !this.isOccupied(target.c, target.r) ? target : this.getDeploymentHexes(caster)[0];
      if (card.effect === "anthem") me.anthems++;
      if (card.effect === "mana_rock") { me.manaRocks += (card.manaAmt || 1); me.mana += (card.manaAmt || 1); }
      if (hex) {
        this.units.push({
          id: this.nextUid++, owner: caster, card, c: hex.c, r: hex.r,
          power: 0, toughness: 99, damage: 0, tempBonus: 0, sick: false, tapped: false,
          pacified: false, isCombatant: false, range: 0, move: 0, moveLeft: 0, movedDist: 0, keywords: []
        });
      }
      this.addLog(`${card.name} resolved as a 3D ${card.type === "artifact" ? "Relic" : "Shrine"}!`);
    } else if (card.effect === "draw") {
      for (let i = 0; i < (card.count || 1); i++) if (me.deck.length) me.hand.push(me.deck.pop());
      this.addLog(`${me.name} resolved ${card.name} (drew ${card.count || 1}).`);
      me.graveyard.push(card);
    } else if (card.effect === "pump") {
      const u = this.units.find(x => x.id === target?.unitId);
      if (u) {
        u.tempBonus = (u.tempBonus || 0) + (card.bonus || 3);
        this.addLog(`${u.card.name} got +${card.bonus || 3}/+${card.bonus || 3}!`);
        this.lastVfx.push({ type: "burst", hex: u, color: 0x4ade80 });
      }
      me.graveyard.push(card);
    } else if (card.effect === "aura_pump") {
      const u = this.units.find(x => x.id === target?.unitId);
      if (u) {
        u.power += (card.bonusP || 2);
        for (const kw of (card.grants || [])) if (!u.keywords.includes(kw)) u.keywords.push(kw);
        this.addLog(`${card.name} enchanted ${u.card.name} (+${card.bonusP || 2}/+0)!`);
        this.lastVfx.push({ type: "burst", hex: u, color: 0xfacc15 });
      }
    } else if (card.effect === "pacify") {
      const u = this.units.find(x => x.id === target?.unitId);
      if (u) {
        u.pacified = true;
        this.addLog(`${u.card.name} was Pacified!`);
        this.lastVfx.push({ type: "burst", hex: u, color: 0xe2e8f0 });
      }
    } else if (card.effect === "exile_creature" || card.effect === "destroy_creature") {
      const u = this.units.find(x => x.id === target?.unitId);
      if (u) {
        if (card.effect === "exile_creature") {
          const heal = this.getUnitPower(u);
          opp.hp = Math.min(20, opp.hp + heal);
        }
        this.units = this.units.filter(x => x.id !== u.id);
        this.players[u.owner].graveyard.push(u.card);
        this.addLog(`${card.name} removed ${u.card.name}!`);
        this.lastVfx.push({ type: "burst", hex: u, color: 0xfbbf24 });
      }
      me.graveyard.push(card);
    } else if (card.effect === "burn") {
      const dmg = card.dmg || 3;
      if (target?.kind === "tower") {
        const tgtPlayer = this.players[target.owner];
        tgtPlayer.hp -= dmg;
        this.addLog(`${card.name} dealt ${dmg} damage to ${tgtPlayer.name}'s Tower (${tgtPlayer.hp} HP)!`);
        this.lastVfx.push({ type: "burst", hex: tgtPlayer.tower, color: 0xf97316 });
        if (tgtPlayer.hp <= 0) this.winner = 1 - tgtPlayer.id;
      } else {
        const u = this.units.find(x => x.id === target?.unitId);
        if (u) {
          u.damage += dmg;
          this.lastVfx.push({ type: "burst", hex: u, color: 0xf97316 });
          if (u.damage >= this.getUnitToughness(u)) {
            this.units = this.units.filter(x => x.id !== u.id);
            this.players[u.owner].graveyard.push(u.card);
            this.addLog(`${card.name} burned ${u.card.name} for ${dmg} (destroyed)!`);
          } else {
            this.addLog(`${card.name} dealt ${dmg} to ${u.card.name}.`);
          }
        }
      }
      me.graveyard.push(card);
    } else if (card.effect === "aoe_wrath") {
      const center = target || { c: 3, r: 2 };
      const radius = card.radius || 2;
      const killed = this.units.filter(u => u.isCombatant && hexDist(u, center) <= radius);
      this.units = this.units.filter(u => !u.isCombatant || hexDist(u, center) > radius);
      for (const k of killed) this.players[k.owner].graveyard.push(k.card);
      this.addLog(`${card.name} blasted radius ${radius} at (${center.c + 1},${center.r + 1}) — ${killed.length} units destroyed!`);
      this.lastVfx.push({ type: "burst", hex: center, color: 0xffffff });
      me.graveyard.push(card);
    }

    if (this.stack.length === 0) this.priorityPlayer = this.activePlayer;
    return { ok: true, resolved: item };
  }

  moveUnit(unitId, destC, destR) {
    if (this.winner !== null || this.phase !== "MOVE" || this.stack.length > 0) return { ok: false };
    const u = this.units.find(x => x.id === unitId);
    if (!u || u.owner !== this.activePlayer) return { ok: false };
    const reach = this.getReachableHexes(u).find(h => h.c === destC && h.r === destR);
    if (!reach) return { ok: false, reason: "Hex out of reach" };

    u.c = destC;
    u.r = destR;
    u.moveLeft -= reach.dist;
    u.movedDist += reach.dist;
    // ZOC stop
    if (!u.keywords.includes("flying") && this.hasAdjacentEnemy(u.owner, u.c, u.r)) {
      u.moveLeft = 0;
    }
    this.addLog(`${u.card.name} moved to (${destC + 1},${destR + 1})${u.movedDist >= 2 ? " [CHARGED!]" : ""}.`);
    return { ok: true };
  }

  rollD6Pool(power, hitOn, isDeathtouch) {
    const dice = [];
    let dmg = 0, hits = 0, crits = 0;
    for (let i = 0; i < power; i++) {
      const val = 1 + Math.floor(Math.random() * 6);
      const crit = val === 6;
      const hit = val >= hitOn;
      if (crit) { dmg += 2; hits++; crits++; }
      else if (hit) { dmg += 1; hits++; }
      dice.push({ val, hit, crit });
    }
    return { dice, dmg, hits, crits, hitOn, lethal: isDeathtouch && hits > 0 };
  }

  attackTarget(unitId, target) {
    if (this.winner !== null || this.phase !== "COMBAT" || this.stack.length > 0) return { ok: false };
    const att = this.units.find(x => x.id === unitId);
    if (!att || att.owner !== this.activePlayer || att.sick || att.tapped || att.pacified) return { ok: false };

    const valid = this.getAttackableTargets(att);
    const match = valid.find(t => t.kind === target.kind && t.c === target.c && t.r === target.r);
    if (!match) return { ok: false, reason: "Target out of range" };

    const me = this.players[att.owner];
    const opp = this.players[1 - att.owner];
    const attPower = this.getUnitPower(att);
    const dist = hexDist(att, target);
    const isRanged = dist > 1;
    const charged = !isRanged && att.movedDist >= 2;
    const hitOn = isRanged ? 4 : (charged ? 2 : 3);
    const attRoll = this.rollD6Pool(attPower, hitOn, att.keywords.includes("deathtouch") && target.kind === "unit");

    if (!att.keywords.includes("vigilance")) att.tapped = true;
    att.attacked = true;

    let counterRoll = null;
    let targetName = "";

    if (target.kind === "tower") {
      targetName = `${opp.name}'s Tower`;
      opp.hp -= attRoll.dmg;
      if (att.keywords.includes("lifelink")) me.hp = Math.min(20, me.hp + attRoll.dmg);
      this.lastVfx.push({ type: "burst", hex: opp.tower, color: 0xef4444 });
      this.addLog(`${att.card.name} ${charged ? "CHARGED " : ""}attacked ${targetName} for ${attRoll.dmg} dmg (${opp.hp} HP left)!`);
      if (opp.hp <= 0) {
        this.winner = att.owner;
        this.addLog(`🏆 ${me.name} destroyed the enemy Tower and WINS!`);
      }
    } else {
      const def = this.units.find(x => x.id === target.unitId);
      if (!def) return { ok: false };
      targetName = def.card.name;
      if (att.keywords.includes("lifelink")) me.hp = Math.min(20, me.hp + attRoll.dmg);

      const defTough = this.getUnitToughness(def);
      const defDead = attRoll.lethal || (def.damage + attRoll.dmg >= defTough);
      const excess = Math.max(0, (def.damage + attRoll.dmg) - defTough);

      // Melee counter-strike
      const defGarrison = hexDist(att, opp.tower) === 1;
      const defCanCounter = dist === 1 && !def.pacified && this.getUnitPower(def) > 0 &&
        (!att.keywords.includes("flying") || def.keywords.includes("flying") || def.keywords.includes("reach") || def.range > 1 || defGarrison);

      if (defCanCounter && !(att.keywords.includes("first_strike") && defDead)) {
        counterRoll = this.rollD6Pool(this.getUnitPower(def), 3, def.keywords.includes("deathtouch"));
        if (def.keywords.includes("lifelink")) opp.hp = Math.min(20, opp.hp + counterRoll.dmg);
        att.damage += counterRoll.dmg;
      }

      def.damage += attRoll.dmg;
      this.lastVfx.push({ type: "burst", hex: def, color: 0xf59e0b });

      let msg = `${att.card.name} ${charged ? "CHARGED " : ""}hit ${def.card.name} for ${attRoll.dmg}${attRoll.lethal ? " (Deathtouch!)" : ""}`;
      if (counterRoll) msg += ` | Counter: ${counterRoll.dmg}`;
      this.addLog(msg);

      if (defDead) {
        this.units = this.units.filter(x => x.id !== def.id);
        opp.graveyard.push(def.card);
        this.addLog(`${def.card.name} was destroyed!`);
        if (att.keywords.includes("trample") && excess > 0 && hexDist(def, opp.tower) === 1) {
          opp.hp -= excess;
          this.addLog(`Trample dealt ${excess} excess damage to ${opp.name}'s Tower (${opp.hp} HP)!`);
          if (opp.hp <= 0) this.winner = att.owner;
        }
      }
      if (counterRoll && (counterRoll.lethal || att.damage >= this.getUnitToughness(att))) {
        this.units = this.units.filter(x => x.id !== att.id);
        me.graveyard.push(att.card);
        this.addLog(`${att.card.name} fell to the counter-strike!`);
      }
    }

    this.lastDiceRoll = {
      attackerName: att.card.name,
      targetName,
      charged,
      isRanged,
      attRoll,
      counterRoll,
      ts: Date.now(),
    };
    return { ok: true, roll: this.lastDiceRoll };
  }

  nextPhase() {
    if (this.winner !== null) return;
    while (this.stack.length > 0) this.resolveTopOfStack();

    const idx = PHASES.indexOf(this.phase);
    if (idx < PHASES.length - 1) {
      this.phase = PHASES[idx + 1];
      this.addLog(`— ${this.players[this.activePlayer].name}: ${this.phase} Phase —`);
    } else {
      // End step: heal surviving units, discard down to 7, pass turn
      for (const u of this.units) { u.damage = 0; u.tempBonus = 0; }
      const p = this.players[this.activePlayer];
      while (p.hand.length > 7) p.graveyard.push(p.hand.pop());

      this.activePlayer = 1 - this.activePlayer;
      if (this.activePlayer === 0) this.turn++;
      this.addLog(`=== Turn ${this.turn}: ${this.players[this.activePlayer].name} ===`);
      this.startTurn(false);
    }
  }

  // Simple AI step (called asynchronously with short delays so player watches AI play!)
  aiMayRespondToStack() {
    if (this.mode !== "ai" || this.stack.length === 0) return false;
    const top = this.stack[this.stack.length - 1];
    if (top.caster === 1) return false;
    const ai = this.players[1];
    const ctrIdx = ai.hand.findIndex(c => c.effect === "counter" && c.cmc <= ai.mana);
    if (ctrIdx !== -1 && top.card.cmc >= 2) {
      this.castSpell(1, ctrIdx, { kind: "stack" });
      return true;
    }
    return false;
  }

  runAiPhaseStep() {
    if (this.winner !== null || this.activePlayer !== 1 || this.mode !== "ai") return "done";
    const ai = this.players[1];
    const human = this.players[0];

    if (this.stack.length > 0) {
      this.resolveTopOfStack();
      return "step";
    }

    if (this.phase === "MAIN1") {
      // 1. Play land
      const landIdx = ai.hand.findIndex(c => c.type === "land");
      if (landIdx !== -1 && !ai.landPlayedThisTurn) {
        this.playLand(1, landIdx);
        return "step";
      }
      // 2. Tap mana dorks
      const dork = this.units.find(u => u.owner === 1 && !u.sick && !u.tapped && u.keywords.includes("mana_dork"));
      if (dork) {
        this.tapManaDork(dork.id);
        return "step";
      }
      // 3. Cast highest-value playable card
      const holdCounter = ai.hand.some(c => c.effect === "counter") && ai.lands >= 3 ? 2 : 0;
      const spendable = Math.max(0, ai.mana - holdCounter);
      const candidates = ai.hand
        .map((c, idx) => ({ c, idx }))
        .filter(({ c }) => c.type !== "land" && c.effect !== "counter" && c.cmc <= spendable)
        .sort((a, b) => b.c.cmc - a.c.cmc);

      for (const { c, idx } of candidates) {
        const targets = this.getValidSpellTargets(1, c);
        if (targets.length === 0) continue;
        // Pick smartest target
        let chosenTarget = targets[0];
        if (c.type === "creature" || c.type === "planeswalker") {
          targets.sort((a, b) => hexDist(a, human.tower) - hexDist(b, human.tower));
          chosenTarget = targets[0];
        } else if (c.effect === "burn") {
          const towerTgt = targets.find(t => t.kind === "tower");
          chosenTarget = towerTgt || targets[0];
        } else if (c.effect === "aoe_wrath") {
          if (this.units.filter(u => u.owner === 0 && u.isCombatant).length < 2) continue;
          const enemy = this.units.find(u => u.owner === 0 && u.isCombatant && this.inArcaneRelay(1, u));
          if (!enemy) continue;
          chosenTarget = { kind: "hex", c: enemy.c, r: enemy.r };
        }
        this.castSpell(1, idx, chosenTarget);
        return "cast"; // pause briefly so human can respond with an Instant!
      }
      this.nextPhase();
      return "step";
    }

    if (this.phase === "MOVE") {
      const mover = this.units.find(u => u.owner === 1 && u.isCombatant && !u.sick && !u.tapped && !u.pacified && u.moveLeft > 0);
      if (mover) {
        if (hexDist(mover, human.tower) <= mover.range) {
          mover.moveLeft = 0;
          return "step";
        }
        const reach = this.getReachableHexes(mover);
        if (reach.length > 0) {
          reach.sort((a, b) => hexDist(a, human.tower) - hexDist(b, human.tower));
          if (hexDist(reach[0], human.tower) < hexDist(mover, human.tower)) {
            this.moveUnit(mover.id, reach[0].c, reach[0].r);
            mover.moveLeft = 0;
            return "step";
          }
        }
        mover.moveLeft = 0;
        return "step";
      }
      this.nextPhase();
      return "step";
    }

    if (this.phase === "COMBAT") {
      const att = this.units.find(u => u.owner === 1 && u.isCombatant && !u.sick && !u.tapped && !u.pacified && !u.attacked && this.getAttackableTargets(u).length > 0);
      if (att) {
        const tgts = this.getAttackableTargets(att);
        const towerTgt = tgts.find(t => t.kind === "tower");
        this.attackTarget(att.id, towerTgt || tgts[0]);
        return "step";
      }
      this.nextPhase();
      return "step";
    }

    if (this.phase === "MAIN2") {
      this.nextPhase();
      return "done";
    }
    return "done";
  }
}
