// HexMagic Core Game Engine (v4 Final Ruleset, 20 HP)
// Radius-3 symmetrical hexagon (37 hexes, columns 4-5-6-7-6-5-4), Towers at (3,0) and (3,6), 20 HP, Leylines at (1,3) & (5,3)
// d6 Power Pool: 3+ melee (2+ Charge!), 4+ ranged, 6s Crit for 2 dmg, Tower Garrison vs Flyers, Lifelink cap 20.

import { runSmartAiStep, aiChooseStackResponse, aiChooseOpponentTurnInstant } from "./ai.js";

export const COLS = 7;
export const ROWS = 7;
export const CENTER_HEX = { c: 3, r: 3 };
export const P1_TOWER = { c: 3, r: 0 };
export const P2_TOWER = { c: 3, r: 6 };
export const LEYLINES = [{ c: 1, r: 3 }, { c: 5, r: 3 }];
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

// Radius-3 hexagon centred on (3,3): columns of 4,5,6,7,6,5,4 = 37 hexes.
export function inBoard(c, r) {
  if (c < 0 || c >= COLS || r < 0 || r >= ROWS) return false;
  return hexDist({ c, r }, CENTER_HEX) <= 3;
}

export function hexNeighbors(c, r) {
  const even = (c & 1) === 0;
  const dirs = even
    ? [[1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [0, 1]]
    : [[1, 1], [1, 0], [0, -1], [-1, 0], [-1, 1], [0, 1]];
  const out = [];
  for (const [dc, dr] of dirs) {
    const nc = c + dc, nr = r + dr;
    if (inBoard(nc, nr)) out.push({ c: nc, r: nr });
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

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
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
      { id: 0, name: mode === "ai" ? "You" : "Player 1", hp: 20, tower: P1_TOWER, deck: shuffle(deck1), hand: [], graveyard: [], lands: 0, mana: 0, landPlayedThisTurn: false, anthems: 0, manaRocks: 0 },
      { id: 1, name: mode === "ai" ? "Vex" : "Player 2", hp: 20, tower: P2_TOWER, deck: shuffle(deck2), hand: [], graveyard: [], lands: 0, mana: 0, landPlayedThisTurn: false, anthems: 0, manaRocks: 0 },
    ];
    for (const p of this.players) {
      for (let i = 0; i < 7; i++) if (p.deck.length) p.hand.push(p.deck.pop());
    }

    this.units = []; // Creatures, Planeswalkers, Shrines, Relics on the board
    this.stack = []; // { id, caster, card, target }
    this.priorityPlayer = 0;
    this.log = [];
    this.lastDiceRoll = null; // For animated dice tray UI
    this.lastVfx = []; // { type: "burst"|"beam"|"hit", hex, color }
    this.fxSeq = 0;
    this.fxEvents = []; // Presentation-only animation cues (moves, hits, deaths). Never read by rules or AI.
    this.combat = { step: "declare", attacks: [] }; // Declare attackers -> declare blockers -> resolve
    this.lastCombatRolls = [];
    this.combatRollSeq = 0;

    this.addLog(`Match started vs ${this.players[1].name}! Destroy the enemy Citadel (20 HP).`);
    this.startTurn(true);
  }

  snapshot() {
    return deepClone({
      turn: this.turn,
      activePlayer: this.activePlayer,
      phase: this.phase,
      winner: this.winner,
      nextUid: this.nextUid,
      nextStackId: this.nextStackId,
      players: this.players,
      units: this.units,
      stack: this.stack,
      priorityPlayer: this.priorityPlayer,
      log: this.log,
      lastDiceRoll: this.lastDiceRoll,
      combat: this.combat,
    });
  }

  restore(snap) {
    const s = deepClone(snap);
    this.turn = s.turn;
    this.activePlayer = s.activePlayer;
    this.phase = s.phase;
    this.winner = s.winner;
    this.nextUid = s.nextUid;
    this.nextStackId = s.nextStackId;
    this.players = s.players;
    this.units = s.units;
    this.stack = s.stack;
    this.priorityPlayer = s.priorityPlayer;
    this.log = s.log;
    this.lastDiceRoll = s.lastDiceRoll;
    this.combat = s.combat || { step: "declare", attacks: [] };
    this.lastVfx = [];
    this.fxEvents = [];
    this.restoredAt = (this.restoredAt || 0) + 1; // UI uses this to skip animations after Undo
  }

  // Record a visual cue for the UI. Does not affect game state.
  pushFx(ev) {
    if (!this.fxEvents) this.fxEvents = [];
    this.fxEvents.push(ev);
    if (this.fxEvents.length > 80) this.fxEvents.shift();
  }

  addLog(msg) {
    this.log.unshift(`[T${this.turn}] ${msg}`);
    if (this.log.length > 60) this.log.pop();
  }

  isTowerHex(c, r) {
    return (c === P1_TOWER.c && r === P1_TOWER.r) || (c === P2_TOWER.c && r === P2_TOWER.r);
  }

  getUnitAt(c, r) {
    return this.units.find(u => u.c === c && u.r === r) || null;
  }

  isOccupied(c, r) {
    if (!inBoard(c, r)) return true;
    return this.isTowerHex(c, r) || !!this.getUnitAt(c, r);
  }

  adjacentEnemyCount(owner, c, r) {
    return this.units.filter(u => u.owner !== owner && u.isCombatant && !u.pacified && hexDist(u, { c, r }) === 1).length;
  }

  hasAdjacentEnemy(owner, c, r) {
    return this.adjacentEnemyCount(owner, c, r) > 0;
  }

  inArcaneRelay(owner, hex) {
    if (!hex || !inBoard(hex.c, hex.r)) return false;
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
        if (!inBoard(c, r)) continue;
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
    const flying = unit.keywords.includes("soar");
    if (unit.keywords.includes("blink")) {
      const blinkOut = [];
      for (let c = 0; c < COLS; c++) {
        for (let r = 0; r < ROWS; r++) {
          if (!inBoard(c, r) || this.isOccupied(c, r)) continue;
          const d = hexDist(unit, { c, r });
          if (d >= 1 && d <= unit.moveLeft) blinkOut.push({ c, r, dist: d });
        }
      }
      return blinkOut;
    }
    const menace = unit.keywords.includes("intimidate");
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

        const enemyAdjCount = this.adjacentEnemyCount(unit.owner, n.c, n.r);
        const stopsHere = !flying && (menace ? enemyAdjCount >= 2 : enemyAdjCount >= 1);

        if (!occ) out.push({ c: n.c, r: n.r, dist: nd });
        queue.push({ c: n.c, r: n.r, dist: nd, stopped: stopsHere });
      }
    }
    return out;
  }

  getAttackableTargets(unit) {
    if (this.combat && this.combat.step !== "declare") return [];
    if (!unit || !unit.isCombatant || unit.sick || unit.tapped || unit.pacified || unit.attacked) return [];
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
    const attFlying = unit.keywords.includes("soar");
    for (const e of this.units) {
      if (e.owner === owner || !e.isCombatant) continue;
      const d = hexDist(unit, e);
      if (d > unit.range) continue;
      const garrisonEngage = hexDist(e, this.players[owner].tower) === 1;
      if (e.keywords.includes("soar") && !attFlying && unit.range === 1 && !unit.keywords.includes("snare") && !garrisonEngage) continue;
      targets.push({ kind: "unit", c: e.c, r: e.r, unitId: e.id });
    }
    return targets;
  }

  getUnitPower(u) {
    return u.power + (u.tempBonus || 0) + (u.card.type === "champion" ? this.players[u.owner].anthems : 0);
  }

  getUnitToughness(u) {
    return u.toughness + (u.tempBonusT ?? u.tempBonus ?? 0) + (u.card.type === "champion" ? this.players[u.owner].anthems : 0);
  }

  getPlayableInstants(playerIdx) {
    if (this.winner !== null) return [];
    const p = this.players[playerIdx];
    const out = [];
    for (let i = 0; i < p.hand.length; i++) {
      const c = p.hand[i];
      if (c.type !== "surge" || c.cmc > p.mana) continue;
      const tgts = this.getValidSpellTargets(playerIdx, c);
      if (tgts.length > 0) out.push({ idx: i, card: c, targets: tgts });
    }
    return out;
  }

  startTurn(isFirstTurn = false) {
    const p = this.players[this.activePlayer];
    this.phase = "MAIN1";
    this.priorityPlayer = this.activePlayer;
    this.combat = { step: "declare", attacks: [] };
    p.landPlayedThisTurn = false;

    for (const u of this.units) {
      if (u.owner === this.activePlayer) {
        u.sick = false;
        u.tapped = false;
        u.moveLeft = u.move;
        u.movedDist = 0;
        u.attacked = false;
      }
      u.tempBonus = 0; u.tempBonusT = 0;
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
    const weaverSpark = this.units.filter(u => u.owner === this.activePlayer && u.isCombatant && !u.pacified && u.keywords.includes("sparkweaver")).length;
    p.mana = p.lands + p.manaRocks + leyMana + weaverSpark;
    // Display metadata only; these fields do not affect the rules.
    p.sparkWells = leyMana;
    p.sparkWeavers = weaverSpark;
    if (leyMana > 0) this.addLog(`${p.name} gained +${leyMana} Wellspring Spark!`);
  }

  playLand(playerIdx, handIdx) {
    if (this.winner !== null) return { ok: false, reason: "Game over" };
    if (playerIdx !== this.activePlayer || (this.phase !== "MAIN1" && this.phase !== "MAIN2")) return { ok: false, reason: "Conduits can only be played in your Main Phase." };
    if (this.stack.length > 0) return { ok: false, reason: "Resolve The Weave first." };
    const p = this.players[playerIdx];
    if (p.landPlayedThisTurn) return { ok: false, reason: "Already played a Conduit this turn." };
    const card = p.hand[handIdx];
    if (!card || card.type !== "conduit") return { ok: false, reason: "Not a Conduit." };

    p.hand.splice(handIdx, 1);
    p.conduitNames = [...(p.conduitNames || []), card.name];
    p.lands++;
    p.mana++;
    p.landPlayedThisTurn = true;
    this.addLog(`${p.name} played ${card.name} (${p.lands} Conduits).`);
    return { ok: true };
  }

  tapManaDork(unitId) {
    const u = this.units.find(x => x.id === unitId);
    if (!u || u.owner !== this.activePlayer || u.sick || u.tapped || u.pacified || !u.keywords.includes("sparkweaver")) return { ok: false };
    u.tapped = true;
    u.moveLeft = 0;
    this.players[u.owner].mana += 1;
    this.addLog(`${this.players[u.owner].name} channeled ${u.card.name} for +1 Spark.`);
    return { ok: true };
  }

  canTargetUnit(casterIdx, u) {
    if (!u.isCombatant) return false;
    if (!this.inArcaneRelay(casterIdx, u)) return false;
    if (u.keywords.includes("shroud")) return false;
    if (u.owner !== casterIdx && u.keywords.includes("aegis")) return false;
    return true;
  }

  getValidSpellTargets(playerIdx, card) {
    if (!card || card.type === "conduit") return [];
    if (card.effect === "counter") {
      return this.stack.length > 0 ? [{ kind: "stack" }] : [];
    }
    if (card.type === "champion" || card.type === "pillar") {
      return this.getDeploymentHexes(playerIdx).map(h => ({ kind: "hex", c: h.c, r: h.r }));
    }
    if (card.effect === "draw") return [{ kind: "self", c: this.players[playerIdx].tower.c, r: this.players[playerIdx].tower.r }];
    if (card.effect === "pump" || card.effect === "aura_pump") {
      return this.units.filter(u => u.owner === playerIdx && this.canTargetUnit(playerIdx, u)).map(u => ({ kind: "unit", c: u.c, r: u.r, unitId: u.id }));
    }
    if (card.effect === "exile_creature" || card.effect === "destroy_creature" || card.effect === "pacify" || card.effect === "burn_shove") {
      return this.units.filter(u => u.owner !== playerIdx && this.canTargetUnit(playerIdx, u)).map(u => ({ kind: "unit", c: u.c, r: u.r, unitId: u.id }));
    }
    if (card.effect === "burn" || card.effect === "drain") {
      const out = [];
      const opp = this.players[1 - playerIdx];
      if (this.inArcaneRelay(playerIdx, opp.tower)) out.push({ kind: "tower", c: opp.tower.c, r: opp.tower.r, owner: 1 - playerIdx });
      for (const u of this.units) {
        if (this.canTargetUnit(playerIdx, u)) out.push({ kind: "unit", c: u.c, r: u.r, unitId: u.id });
      }
      return out;
    }
    if (card.effect === "aoe_wrath" || card.effect === "aoe_burn") {
      const out = [];
      for (let c = 0; c < COLS; c++) {
        for (let r = 0; r < ROWS; r++) {
          if (!inBoard(c, r)) continue;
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
    if (!card || card.type === "conduit") return { ok: false, reason: "Invalid spell" };

    const isInstant = card.type === "surge" || (card.keywords || []).includes("flash");
    if (!isInstant) {
      if (playerIdx !== this.activePlayer) return { ok: false, reason: "Only Surges can be cast on the opponent's turn." };
      if (this.phase !== "MAIN1" && this.phase !== "MAIN2") return { ok: false, reason: "Cast non-Surges in your Main Phase." };
      if (this.stack.length > 0) return { ok: false, reason: "The Weave must be empty for non-Surges." };
    }
    if (p.mana < card.cmc) return { ok: false, reason: `Need ${card.cmc} Spark (have ${p.mana}).` };

    if (card.effect === "counter" && this.stack.length === 0) return { ok: false, reason: "No spell on The Weave to counter!" };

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
    this.addLog(`${p.name} cast ${card.name} → onto The Weave!`);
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
    } else if (card.type === "champion") {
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
          sick: !(card.keywords || []).includes("swift"),
          tapped: false,
          pacified: false,
          isCombatant: true,
          range: Math.min(card.range || 1, 2),
          move: card.move ?? (card.type === "planeswalker" ? 1 : 2),
          moveLeft: (card.keywords || []).includes("swift") ? (card.move ?? 2) : 0,
          movedDist: 0,
          attacked: false,
          keywords: [...(card.keywords || [])],
        };
        this.units.push(unit);
        this.addLog(`${card.name} deployed at (${hex.c + 1},${hex.r + 1}).`);
        this.lastVfx.push({ type: "burst", hex, color: caster === 0 ? 0x60a5fa : 0xf87171 });
        if (unit.keywords.includes("insight") && me.deck.length) {
          me.hand.push(me.deck.pop());
          this.addLog(`${me.name} drew a card from ${card.name}.`);
        }
      }
    } else if (card.type === "pillar") {
      const hex = target && !this.isOccupied(target.c, target.r) ? target : this.getDeploymentHexes(caster)[0];
      if (card.effect === "anthem") me.anthems++;
      if (card.effect === "mana_rock") { for (let i = 0; i < (card.manaAmt || 1); i++) (me.sparkRocks ||= []).push(card.name);
          me.manaRocks += (card.manaAmt || 1); me.mana += (card.manaAmt || 1); }
      if (hex) {
        this.units.push({
          id: this.nextUid++, owner: caster, card, c: hex.c, r: hex.r,
          power: 0, toughness: 99, damage: 0, tempBonus: 0, sick: false, tapped: false,
          pacified: false, isCombatant: false, range: 0, move: 0, moveLeft: 0, movedDist: 0, keywords: []
        });
      }
      this.addLog(`${card.name} erected as a Pillar!`);
    } else if (card.effect === "draw") {
      const nDraw = card.drawCount || card.countDraw || 1;
      for (let i = 0; i < nDraw; i++) if (me.deck.length) me.hand.push(me.deck.pop());
      this.addLog(`${me.name} resolved ${card.name} (drew ${nDraw}).`);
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
        if (card.bonusT) u.toughness += card.bonusT;
        for (const kw of (card.grants || [])) if (!u.keywords.includes(kw)) u.keywords.push(kw);
        this.addLog(`${card.name} empowered ${u.card.name} (+${card.bonusP || 2}/+${card.bonusT || 0})!`);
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
          const ownerP = this.players[u.owner];
          ownerP.hp = Math.min(20, ownerP.hp + heal);
        }
        this.units = this.units.filter(x => x.id !== u.id);
        this.players[u.owner].graveyard.push(u.card);
        this.pushFx({ type: "death", unitId: u.id, c: u.c, r: u.r, source: "spell" });
        this.addLog(`${card.name} removed ${u.card.name}!`);
        this.lastVfx.push({ type: "burst", hex: u, color: 0xfbbf24 });
      }
      me.graveyard.push(card);
    } else if (card.effect === "burn_shove") {
      const u = this.units.find(x => x.id === target?.unitId);
      if (u) {
        const dmg = card.dmg || 2;
        u.damage += dmg;
        this.lastVfx.push({ type: "burst", hex: u, color: 0x38bdf8 });
        const killed = u.damage >= this.getUnitToughness(u);
        this.pushFx({ type: "damage", kind: "unit", unitId: u.id, c: u.c, r: u.r, amount: dmg, source: "spell", spell: card.name, killed });
        if (killed) {
          this.units = this.units.filter(x => x.id !== u.id);
          this.pushFx({ type: "death", unitId: u.id, c: u.c, r: u.r, source: "spell" });
          this.players[u.owner].graveyard.push(u.card);
          this.addLog(`${card.name} dealt ${dmg} to ${u.card.name} (felled)!`);
        } else {
          this.addLog(`${card.name} dealt ${dmg} to ${u.card.name}.`);
          this.shoveUnitAway(u, me.tower);
        }
      }
      me.graveyard.push(card);
    } else if (card.effect === "aoe_burn") {
      const center = (target && inBoard(target.c, target.r)) ? target : CENTER_HEX;
      const radius = card.radius || 2;
      const dmg = card.dmg || 3;
      const victims = this.units.filter(u => u.isCombatant && u.owner !== caster && hexDist(u, center) <= radius);
      let felled = 0;
      for (const v of victims) {
        v.damage += dmg;
        const dead = v.damage >= this.getUnitToughness(v);
        this.pushFx({ type: "damage", kind: "unit", unitId: v.id, c: v.c, r: v.r, amount: dmg, source: "spell", spell: card.name, killed: dead });
        if (dead) {
          felled++;
          this.units = this.units.filter(x => x.id !== v.id);
          this.players[v.owner].graveyard.push(v.card);
          this.pushFx({ type: "death", unitId: v.id, c: v.c, r: v.r, source: "spell" });
        }
      }
      this.addLog(`${card.name} scorched radius ${radius} at (${center.c + 1},${center.r + 1}) — ${felled} Champions felled!`);
      this.lastVfx.push({ type: "burst", hex: center, color: 0xf97316 });
      me.graveyard.push(card);
    } else if (card.effect === "burn" || card.effect === "drain") {
      const dmg = card.dmg || 3;
      if (target?.kind === "tower") {
        const tgtPlayer = this.players[target.owner];
        tgtPlayer.hp -= dmg;
        this.pushFx({ type: "damage", kind: "tower", owner: tgtPlayer.id, c: tgtPlayer.tower.c, r: tgtPlayer.tower.r, amount: dmg, hpAfter: tgtPlayer.hp, source: "spell", spell: card.name });
        this.addLog(`${card.name} dealt ${dmg} damage to ${tgtPlayer.name}'s Citadel (${Math.max(0, tgtPlayer.hp)} HP)!`);
        this.lastVfx.push({ type: "burst", hex: tgtPlayer.tower, color: 0xf97316 });
        if (card.effect === "drain") me.hp = Math.min(20, me.hp + (card.heal || dmg));
        if (tgtPlayer.hp <= 0) this.winner = 1 - tgtPlayer.id;
      } else {
        const u = this.units.find(x => x.id === target?.unitId);
        if (u) {
          u.damage += dmg;
          this.lastVfx.push({ type: "burst", hex: u, color: 0xf97316 });
          const burnKilled = u.damage >= this.getUnitToughness(u);
          this.pushFx({ type: "damage", kind: "unit", unitId: u.id, c: u.c, r: u.r, amount: dmg, source: "spell", spell: card.name, killed: burnKilled });
          if (burnKilled) {
            this.units = this.units.filter(x => x.id !== u.id);
            this.pushFx({ type: "death", unitId: u.id, c: u.c, r: u.r, source: "spell" });
            this.players[u.owner].graveyard.push(u.card);
            this.addLog(`${card.name} burned ${u.card.name} for ${dmg} (destroyed)!`);
          } else {
            this.addLog(`${card.name} dealt ${dmg} to ${u.card.name}.`);
          }
          if (card.effect === "drain") me.hp = Math.min(20, me.hp + (card.heal || dmg));
        }
      }
      me.graveyard.push(card);
    } else if (card.effect === "aoe_wrath") {
      const center = (target && inBoard(target.c, target.r)) ? target : CENTER_HEX;
      const radius = card.radius || 2;
      const killed = this.units.filter(u => u.isCombatant && hexDist(u, center) <= radius);
      this.units = this.units.filter(u => !u.isCombatant || hexDist(u, center) > radius);
      for (const k of killed) {
        this.players[k.owner].graveyard.push(k.card);
        this.pushFx({ type: "death", unitId: k.id, c: k.c, r: k.r, source: "spell" });
      }
      this.addLog(`${card.name} blasted radius ${radius} at (${center.c + 1},${center.r + 1}) — ${killed.length} Champions felled!`);
      this.lastVfx.push({ type: "burst", hex: center, color: 0xffffff });
      me.graveyard.push(card);
    }

    if (this.stack.length === 0) this.priorityPlayer = this.activePlayer;
    return { ok: true, resolved: item };
  }


  shoveUnitAway(u, fromHex) {
    if (!u || !fromHex) return false;
    const curDist = hexDist(u, fromHex);
    const cands = hexNeighbors(u.c, u.r)
      .filter(n => !this.isOccupied(n.c, n.r) && hexDist(n, fromHex) > curDist)
      .sort((a, b) => hexDist(b, fromHex) - hexDist(a, fromHex));
    if (cands.length === 0) return false;
    const dest = cands[0];
    const prev = { c: u.c, r: u.r };
    u.c = dest.c;
    u.r = dest.r;
    this.pushFx({ type: "move", unitId: u.id, from: prev, to: dest });
    this.addLog(`${u.card.name} was shoved to (${dest.c + 1},${dest.r + 1})!`);
    return true;
  }

  moveUnit(unitId, destC, destR) {
    if (this.winner !== null || this.phase !== "MOVE" || this.stack.length > 0) return { ok: false };
    if (!inBoard(destC, destR)) return { ok: false, reason: "Hex off board" };
    const u = this.units.find(x => x.id === unitId);
    if (!u || u.owner !== this.activePlayer) return { ok: false };
    const reach = this.getReachableHexes(u).find(h => h.c === destC && h.r === destR);
    if (!reach) return { ok: false, reason: "Hex out of reach" };
    const fromHex = { c: u.c, r: u.r };

    u.c = destC;
    u.r = destR;
    u.moveLeft -= reach.dist;
    u.movedDist += reach.dist;
    this.pushFx({ type: "move", unitId: u.id, from: fromHex, to: { c: destC, r: destR } });
    // ZOC stop (Menace requires 2+ adjacent enemies; Flying ignores ZOC)
    if (!u.keywords.includes("soar")) {
      const adj = this.adjacentEnemyCount(u.owner, u.c, u.r);
      const stopped = u.keywords.includes("intimidate") ? adj >= 2 : adj >= 1;
      if (stopped) u.moveLeft = 0;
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

  // ---------- Declare attackers / declare blockers ----------
  combatStep() {
    if (!this.combat) this.combat = { step: "declare", attacks: [] };
    return this.combat.step;
  }

  defenderIdx() { return 1 - this.activePlayer; }

  declaredAttacks() {
    return (this.combat && this.combat.attacks) || [];
  }

  targetLabel(target) {
    if (target.kind === "tower") {
      const opp = this.players[target.owner];
      return opp.name === "You" ? "Your Citadel" : `${opp.name}'s Citadel`;
    }
    const u = this.units.find(x => x.id === target.unitId);
    return u ? u.card.name : "a fallen unit";
  }

  // Declare one attacker and its target. Nothing is rolled until blockers are assigned.
  declareAttack(unitId, target) {
    if (this.winner !== null || this.phase !== "COMBAT" || this.stack.length > 0) return { ok: false };
    if (this.combatStep() !== "declare") return { ok: false, reason: "Attackers are already declared." };
    const att = this.units.find(x => x.id === unitId);
    if (!att || att.owner !== this.activePlayer || att.sick || att.tapped || att.pacified || att.attacked) return { ok: false };
    const match = this.getAttackableTargets(att).find(t => t.kind === target.kind && t.c === target.c && t.r === target.r);
    if (!match) return { ok: false, reason: "Target out of range" };
    att.attacked = true; // locked in as an attacker
    const decl = { attackerId: att.id, target: { kind: match.kind, c: match.c, r: match.r, unitId: match.unitId ?? null, owner: match.owner ?? null }, blockerId: null };
    this.combat.attacks.push(decl);
    this.addLog(`${att.card.name} attacks ${this.targetLabel(decl.target)} (declared).`);
    return { ok: true };
  }

  undeclareAttack(unitId) {
    if (this.combatStep() !== "declare") return { ok: false };
    const i = this.combat.attacks.findIndex(a => a.attackerId === unitId);
    if (i < 0) return { ok: false };
    this.combat.attacks.splice(i, 1);
    const att = this.units.find(x => x.id === unitId);
    if (att) att.attacked = false;
    return { ok: true };
  }

  // Can `blocker` (a defending unit) block the declared attack `decl`?
  canBlock(blocker, decl) {
    if (!blocker || !decl) return false;
    const defender = this.defenderIdx();
    if (blocker.owner !== defender || !blocker.isCombatant || blocker.pacified || blocker.tapped) return false;
    if (blocker.card.type === "planeswalker") return false;
    const att = this.units.find(x => x.id === decl.attackerId);
    if (!att) return false;
    const d = hexDist(blocker, att);
    const rangedBlock = blocker.range > 1;
    if (!(d === 1 || (d === 2 && rangedBlock))) return false;
    if (att.keywords.includes("soar")) {
      const canCatchFlyers = blocker.keywords.includes("soar") || blocker.keywords.includes("snare");
      // Tower Garrison: ground defenders adjacent to their own Tower can intercept Flyers attacking that Tower.
      const garrison = decl.target.kind === "tower" && hexDist(blocker, this.players[defender].tower) === 1;
      if (!canCatchFlyers && !garrison) return false;
    }
    return true;
  }

  legalBlocksFor(blockerId) {
    const b = this.units.find(x => x.id === blockerId);
    if (!b) return [];
    return this.declaredAttacks().filter(d => this.canBlock(b, d)).map(d => d.attackerId);
  }

  legalBlockersFor(attackerId) {
    const d = this.declaredAttacks().find(a => a.attackerId === attackerId);
    if (!d) return [];
    return this.units.filter(u => this.canBlock(u, d)).map(u => u.id);
  }

  anyLegalBlock() {
    return this.declaredAttacks().some(d => this.units.some(u => this.canBlock(u, d)));
  }

  defenderIsAi() {
    return this.mode === "ai" && this.defenderIdx() === 1;
  }

  // Attacker locks in declarations. Returns { waitingForBlocks, rolls }.
  finishDeclarations() {
    if (this.phase !== "COMBAT" || this.combatStep() !== "declare") return { ok: false };
    if (this.combat.attacks.length === 0) return { ok: true, waitingForBlocks: false, rolls: [] };
    if (this.anyLegalBlock()) {
      if (this.defenderIsAi()) {
        this.combat.step = "block";
        this.aiAssignBlocks();
        return { ok: true, waitingForBlocks: false, rolls: this.resolveCombat() };
      }
      this.combat.step = "block";
      this.addLog(`${this.players[this.defenderIdx()].name}: assign blockers.`);
      return { ok: true, waitingForBlocks: true, rolls: [] };
    }
    return { ok: true, waitingForBlocks: false, rolls: this.resolveCombat() };
  }

  assignBlock(blockerId, attackerId) {
    if (this.combatStep() !== "block") return { ok: false };
    const b = this.units.find(x => x.id === blockerId);
    const d = this.declaredAttacks().find(a => a.attackerId === attackerId);
    if (!b || !d || !this.canBlock(b, d)) return { ok: false, reason: "That unit can't block that attacker." };
    for (const a of this.combat.attacks) if (a.blockerId === blockerId) a.blockerId = null; // one attacker per blocker
    d.blockerId = blockerId; // a new blocker replaces the previous one on this attacker
    return { ok: true };
  }

  unassignBlock(blockerId) {
    if (this.combatStep() !== "block") return { ok: false };
    let changed = false;
    for (const a of this.combat.attacks) if (a.blockerId === blockerId) { a.blockerId = null; changed = true; }
    return { ok: changed };
  }

  confirmBlocks() {
    if (this.combatStep() !== "block") return { ok: false, rolls: [] };
    return { ok: true, rolls: this.resolveCombat() };
  }

  // Vex's blocking choices: protect the Tower, and take good trades.
  aiAssignBlocks() {
    const defender = this.defenderIdx();
    const used = new Set();
    const decls = this.declaredAttacks().slice().sort((a, b) => (b.target.kind === "tower") - (a.target.kind === "tower"));
    for (const d of decls) {
      const att = this.units.find(x => x.id === d.attackerId);
      if (!att) continue;
      const cands = this.units.filter(u => !used.has(u.id) && this.canBlock(u, d));
      let best = null, bestScore = 0.2;
      for (const b of cands) {
        const bd = hexDist(att, b);
        const rangedHit = bd > 1;
        const hitOn = rangedHit ? 4 : (att.movedDist >= 2 ? 2 : 3);
        const attPow = this.getUnitPower(att);
        const expDmg = attPow * (7 - hitOn) / 6 + attPow / 6; // hits + crits
        const bTough = this.getUnitToughness(b) - b.damage;
        const bDies = att.keywords.includes("bane") ? expDmg > 0.3 : expDmg >= bTough;
        const bVal = (this.getUnitPower(b) + this.getUnitToughness(b)) / 2 + 0.5;
        const garrison = hexDist(att, this.players[defender].tower) === 1;
        const bCounters = bd === 1 && this.getUnitPower(b) > 0 &&
          (!att.keywords.includes("soar") || b.keywords.includes("soar") || b.keywords.includes("snare") || b.range > 1 || garrison);
        const expCounter = bCounters ? this.getUnitPower(b) * 4 / 6 + this.getUnitPower(b) / 6 : 0;
        const attDies = expCounter >= this.getUnitToughness(att) - att.damage;
        let score;
        if (d.target.kind === "tower") {
          const threat = Math.min(expDmg, this.players[defender].hp);
          score = threat * 2.2 - (bDies ? bVal * 0.8 : 0) + (attDies ? 1.5 : 0);
          if (expDmg >= this.players[defender].hp) score += 50; // never let the Tower fall if a block can stop it
        } else {
          const t = this.units.find(x => x.id === d.target.unitId);
          if (!t) continue;
          const tVal = (this.getUnitPower(t) + this.getUnitToughness(t)) / 2 + 0.5;
          const tDies = expDmg >= this.getUnitToughness(t) - t.damage;
          score = (tDies ? tVal * 1.2 : tVal * 0.3) - (bDies ? bVal : bVal * 0.15) + (attDies ? (this.getUnitPower(att) + this.getUnitToughness(att)) / 2 * 0.8 : 0);
        }
        if (score > bestScore) { bestScore = score; best = b; }
      }
      if (best) {
        d.blockerId = best.id;
        used.add(best.id);
      }
    }
  }

  // Resolve every declared attack (blocked ones are redirected onto their blocker).
  resolveCombat() {
    const rolls = [];
    const decls = this.combat.attacks.slice();
    for (const d of decls) {
      const att = this.units.find(x => x.id === d.attackerId);
      if (!att || this.winner !== null) continue;
      let target = d.target;
      let blockedBy = null;
      let declaredName = this.targetLabel(d.target);
      if (d.blockerId != null) {
        const b = this.units.find(x => x.id === d.blockerId);
        if (b) {
          blockedBy = b;
          target = { kind: "unit", c: b.c, r: b.r, unitId: b.id };
        }
      }
      if (target.kind === "unit" && !this.units.some(x => x.id === target.unitId)) {
        this.addLog(`${att.card.name}'s attack on ${declaredName} fizzled (target already destroyed).`);
        if (!att.keywords.includes("sentinel")) att.tapped = true;
        continue;
      }
      if (blockedBy) this.addLog(`🛡 ${blockedBy.card.name} blocks ${att.card.name}! The attack is redirected onto ${blockedBy.card.name}.`);
      const res = this.resolveAttack(att.id, target, { blocked: !!blockedBy, declaredName });
      if (res && res.roll) rolls.push(res.roll);
    }
    this.combat = { step: "resolved", attacks: [] };
    this.lastCombatRolls = rolls;
    this.combatRollSeq = (this.combatRollSeq || 0) + 1;
    return rolls;
  }

  // Immediate attack (declare + resolve with no blockers). Kept for compatibility.
  attackTarget(unitId, target) {
    const d = this.declareAttack(unitId, target);
    if (!d.ok) return d;
    const decl = this.combat.attacks.find(a => a.attackerId === unitId);
    const res = this.resolveAttack(unitId, decl ? decl.target : target, {});
    this.combat.attacks = this.combat.attacks.filter(a => a.attackerId !== unitId);
    return res;
  }

  resolveAttack(unitId, target, opts = {}) {
    const att = this.units.find(x => x.id === unitId);
    if (!att) return { ok: false };

    const me = this.players[att.owner];
    const opp = this.players[1 - att.owner];
    const attPower = this.getUnitPower(att);
    const attHex = { c: att.c, r: att.r };
    const attId = att.id;
    const dist = hexDist(att, target);
    const isRanged = dist > 1;
    const charged = !isRanged && att.movedDist >= 2;
    const hitOn = isRanged ? 4 : (charged ? 2 : 3);
    const attRoll = this.rollD6Pool(attPower, hitOn, att.keywords.includes("bane") && target.kind === "unit");

    if (!att.keywords.includes("sentinel")) att.tapped = true;
    att.attacked = true;

    let counterRoll = null;
    let targetName = "";
    let fxInfo = null;
    const attPow = this.getUnitPower(att);
    const attTough = this.getUnitToughness(att);
    const attHpBefore = Math.max(0, attTough - att.damage);
    let defPow = 0, defMaxHp = 20, defHpBefore = Math.max(0, opp.hp), defHpAfter = Math.max(0, opp.hp);
    if (target.kind === "tower") {
      targetName = (opp.name === "You" ? "Your Citadel" : `${opp.name}'s Citadel`);
      opp.hp -= attRoll.dmg;
      defHpAfter = Math.max(0, opp.hp);
      if (att.keywords.includes("leech")) me.hp = Math.min(20, me.hp + attRoll.dmg);
      this.lastVfx.push({ type: "burst", hex: opp.tower, color: 0xef4444 });
      fxInfo = { targetKind: "tower", targetOwner: opp.id, targetHex: { c: opp.tower.c, r: opp.tower.r }, targetUnitId: null, dmg: attRoll.dmg, hpAfter: opp.hp, defDied: false, counterDmg: null, attDied: false };
      this.addLog(`${att.card.name} ${charged ? "CHARGED " : ""}attacked ${targetName} for ${attRoll.dmg} dmg (${Math.max(0, opp.hp)} HP left)!`);
      if (opp.hp <= 0) {
        this.winner = att.owner;
        this.addLog(`🏆 ${me.name} destroyed the enemy Citadel and WINS!`);
      }
    } else {
      const def = this.units.find(x => x.id === target.unitId);
      if (!def) return { ok: false };
      targetName = def.card.name;
      if (att.keywords.includes("leech")) me.hp = Math.min(20, me.hp + attRoll.dmg);

      const defTough = this.getUnitToughness(def);
      defPow = this.getUnitPower(def);
      defMaxHp = defTough;
      defHpBefore = Math.max(0, defTough - def.damage);
      const defDead = attRoll.lethal || (def.damage + attRoll.dmg >= defTough);
      defHpAfter = defDead ? 0 : Math.max(0, defTough - (def.damage + attRoll.dmg));
      const excess = Math.max(0, (def.damage + attRoll.dmg) - defTough);

      // Melee counter-strike
      const defGarrison = hexDist(att, opp.tower) === 1;
      const defCanCounter = dist === 1 && !def.pacified && this.getUnitPower(def) > 0 &&
        (!att.keywords.includes("soar") || def.keywords.includes("soar") || def.keywords.includes("snare") || def.range > 1 || defGarrison);

      if (defCanCounter && !(att.keywords.includes("quickstrike") && defDead)) {
        counterRoll = this.rollD6Pool(this.getUnitPower(def), 3, def.keywords.includes("bane"));
        if (def.keywords.includes("leech")) opp.hp = Math.min(20, opp.hp + counterRoll.dmg);
        att.damage += counterRoll.dmg;
      }

      def.damage += attRoll.dmg;
      this.lastVfx.push({ type: "burst", hex: def, color: 0xf59e0b });
      fxInfo = { targetKind: "unit", targetOwner: def.owner, targetHex: { c: def.c, r: def.r }, targetUnitId: def.id, dmg: attRoll.dmg, lethal: attRoll.lethal, defDied: false, counterDmg: counterRoll ? counterRoll.dmg : null, attDied: false, trample: null };

      let msg = `${att.card.name} ${charged ? "CHARGED " : ""}hit ${def.card.name} for ${attRoll.dmg}${attRoll.lethal ? " (Bane!)" : ""}`;
      if (counterRoll) msg += ` | Counter: ${counterRoll.dmg}`;
      this.addLog(msg);

      if (!defDead && attRoll.dmg > 0 && att.keywords.includes("shove")) {
        this.shoveUnitAway(def, attHex);
      }
      if (defDead) {
        this.units = this.units.filter(x => x.id !== def.id);
        opp.graveyard.push(def.card);
        this.addLog(`${def.card.name} was felled!`);
        fxInfo.defDied = true;
        if (att.keywords.includes("overrun") && excess > 0 && hexDist(def, opp.tower) === 1) {
          opp.hp -= excess;
          fxInfo.trample = { owner: opp.id, c: opp.tower.c, r: opp.tower.r, amount: excess, hpAfter: opp.hp };
          this.addLog(`Overrun dealt ${excess} excess damage to ${opp.name}'s Citadel (${Math.max(0, opp.hp)} HP)!`);
          if (opp.hp <= 0) this.winner = att.owner;
        }
      }
      if (counterRoll && (counterRoll.lethal || att.damage >= this.getUnitToughness(att))) {
        this.units = this.units.filter(x => x.id !== att.id);
        me.graveyard.push(att.card);
        this.addLog(`${att.card.name} fell to the counter-strike!`);
        fxInfo.attDied = true;
      }
    }

    const attHpAfter = (counterRoll && (counterRoll.lethal || att.damage >= attTough)) ? 0 : Math.max(0, attTough - att.damage);
    this.lastDiceRoll = {
      attackerName: att.card.name,
      attackerOwner: att.owner,
      attackerPower: attPow,
      attackerMaxHp: attTough,
      attackerHpBefore: attHpBefore,
      attackerHpAfter: attHpAfter,
      targetName,
      targetKind: target.kind,
      targetOwner: opp.id,
      targetPower: defPow,
      targetMaxHp: defMaxHp,
      targetHpBefore: defHpBefore,
      targetHpAfter: defHpAfter,
      charged,
      isRanged,
      attRoll,
      counterRoll,
      blocked: !!opts.blocked,
      declaredTargetName: opts.blocked ? opts.declaredName : null,
      ts: Date.now(),
    };
    if (fxInfo) {
      this.lastDiceRoll.fxId = ++this.fxSeq;
      this.pushFx({ type: "attack", fxId: this.lastDiceRoll.fxId, attackerId: attId, attackerHex: attHex, attackerOwner: att.owner, ...fxInfo, crits: attRoll.crits, counterCrits: counterRoll ? counterRoll.crits : 0 }); // crit counts are presentation-only (sound choice)
    }
    return { ok: true, roll: this.lastDiceRoll };
  }

  nextPhase() {
    if (this.winner !== null) return;
    while (this.stack.length > 0) this.resolveTopOfStack();

    const idx = PHASES.indexOf(this.phase);
    if (idx < PHASES.length - 1) {
      this.phase = PHASES[idx + 1];
      if (this.phase === "COMBAT") this.combat = { step: "declare", attacks: [] };
      this.addLog(`— ${this.players[this.activePlayer].name}: ${this.phase} Phase —`);
    } else {
      // End step: heal surviving units, discard down to 7, pass turn
      for (const u of this.units) { u.damage = 0; u.tempBonus = 0; u.tempBonusT = 0; }
      const p = this.players[this.activePlayer];
      while (p.hand.length > 7) p.graveyard.push(p.hand.pop());

      this.activePlayer = 1 - this.activePlayer;
      if (this.activePlayer === 0) this.turn++;
      this.addLog(`=== Turn ${this.turn}: ${this.players[this.activePlayer].name} ===`);
      this.startTurn(false);
    }
  }

  // Smart AI hooks (defaulting to player 1 for vs-AI mode, or pass playerIdx for AI-vs-AI)
  aiMayRespondToStack(playerIdx = 1) {
    if (this.mode !== "ai" && playerIdx === 1) return false;
    const resp = aiChooseStackResponse(this, playerIdx);
    if (!resp) return false;
    this.castSpell(playerIdx, resp.handIdx, resp.target);
    return true;
  }

  aiMayCastOpponentTurnInstant(windowKind, playerIdx = 1) {
    if (this.mode !== "ai" && playerIdx === 1) return false;
    const resp = aiChooseOpponentTurnInstant(this, playerIdx, windowKind);
    if (!resp) return false;
    this.castSpell(playerIdx, resp.handIdx, resp.target);
    return true;
  }

  runAiPhaseStep(playerIdx = 1) {
    if (this.winner !== null || this.activePlayer !== playerIdx) return "done";
    return runSmartAiStep(this, playerIdx);
  }
}
