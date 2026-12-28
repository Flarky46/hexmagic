// Presentation-only narration of Gameboy's actions, so the player can follow the opponent's turn.
// Reads engine state before/after each AI step and turns the difference into plain sentences.
// It never changes rules, AI decisions, or game state.

import { hexDist, LEYLINES } from "./engine.js";

const strip = (l) => l.replace(/^\[T\d+\]\s*/, "");

export function newLogLines(prev, cur) {
  for (let k = 0; k <= cur.length; k++) {
    const tail = cur.slice(k);
    if (tail.length <= prev.length && tail.every((l, i) => l === prev[i])) return cur.slice(0, k).reverse();
  }
  return [];
}

export function snapshotForNarration(engine) {
  return {
    log: engine.log.slice(),
    units: engine.units.map(u => ({ id: u.id, name: u.card.name, owner: u.owner, c: u.c, r: u.r, tapped: u.tapped })),
    stack: engine.stack.map(s => ({ id: s.id, caster: s.caster, name: s.card.name, type: s.card.type, target: s.target ? { ...s.target } : null })),
    attacks: ((engine.combat && engine.combat.attacks) || []).map(a => ({ attackerId: a.attackerId, blockerId: a.blockerId, target: { ...a.target } })),
    active: engine.activePlayer,
    phase: engine.phase,
    turn: engine.turn,
    hp: engine.players.map(p => p.hp),
  };
}

function towerName(owner) { return owner === 0 ? "your Tower" : "Gameboy's Tower"; }

export function placeWords(engine, c, r) {
  const you = engine.players[0].tower, gb = engine.players[1].tower;
  if (c === you.c && r === you.r) return "on your Tower";
  if (c === gb.c && r === gb.r) return "on Gameboy's Tower";
  if (LEYLINES.some(l => l.c === c && l.r === r)) return "on a Leyline";
  const dy = hexDist({ c, r }, you), dg = hexDist({ c, r }, gb);
  if (dg === 1) return "right next to Gameboy's Tower";
  if (dy === 1) return "right next to your Tower";
  if (dg === 2) return "near Gameboy's Tower";
  if (dy === 2) return "near your Tower";
  return "in the middle of the board";
}

function findUnit(snaps, pred) {
  for (const s of snaps) { const u = s.find(pred); if (u) return u; }
  return null;
}

function spellTargetWords(engine, item, before, after) {
  const t = item && item.target;
  if (!t) return { words: "", hexes: [] };
  if (t.kind === "tower") return { words: "targeting " + towerName(t.owner ?? (t.c === engine.players[0].tower.c && t.r === engine.players[0].tower.r ? 0 : 1)), hexes: [[t.c, t.r]] };
  if (t.kind === "unit" || t.unitId != null) {
    const u = findUnit([after.units, before.units], x => x.id === t.unitId);
    const who = u ? (u.owner === 0 ? "your " : "its own ") + u.name : "a unit";
    return { words: "targeting " + who, hexes: [[t.c, t.r]] };
  }
  if (t.kind === "stack") {
    const below = before.stack[before.stack.length - 1];
    return { words: below ? "to counter " + below.name : "to counter a spell", hexes: [] };
  }
  if (t.kind === "hex" && (item.type === "creature" || item.type === "planeswalker" || item.type === "artifact" || item.type === "enchantment")) {
    return { words: "", hexes: [[t.c, t.r]] }; // where it lands is told when it resolves
  }
  if (t.kind === "hex") return { words: "aimed at a spot " + placeWords(engine, t.c, t.r), hexes: [[t.c, t.r]] };
  return { words: "", hexes: [] };
}

// Returns { events: [{ text, hexes: [[c,r]], kind }], meaningful: bool }
export function narrateStep(engine, before, opts = {}) {
  const after = snapshotForNarration(engine);
  const lines = newLogLines(before.log, after.log).map(strip);
  const events = [];
  const both = [after.units, before.units];
  const unitByName = (name, owner) => findUnit(both, u => u.name === name && (owner == null || u.owner === owner));
  const hx = (u) => (u ? [[u.c, u.r]] : []);

  let lastBy = before.active === 1 ? "gb" : "you";
  for (const raw of lines) {
    const l = raw;
    let m;
    if ((m = l.match(/^(.+) played (.+) \((\d+) lands\)\.$/))) {
      if (m[1] !== "Gameboy") continue;
      events.push({ by: "gb", text: "Gameboy played a land: " + m[2] + " (" + m[3] + " land" + (m[3] === "1" ? "" : "s") + " now).", hexes: [], kind: "land" });
    } else if ((m = l.match(/^Gameboy tapped (.+) for \+1 mana\.$/))) {
      const u = unitByName(m[1], 1);
      events.push({ by: "gb", text: "Gameboy tapped " + m[1] + " for +1 mana.", hexes: hx(u), kind: "mana" });
    } else if ((m = l.match(/^(.+) cast (.+) → on the Stack!$/))) {
      if (m[1] !== "Gameboy") continue;
      const item = after.stack.find(s => s.caster === 1 && s.name === m[2]) || before.stack.find(s => s.caster === 1 && s.name === m[2]);
      const tw = spellTargetWords(engine, item, before, after);
      events.push({ by: "gb", text: "Gameboy cast " + m[2] + (tw.words ? " " + tw.words : "") + ".", hexes: tw.hexes, kind: "cast" });
    } else if ((m = l.match(/^(.+) countered (.+)!$/))) {
      events.push({ by: "gb", text: m[1] + " countered " + m[2] + ", so " + m[2] + " did nothing.", hexes: [], kind: "spell" });
    } else if ((m = l.match(/^(.+) deployed at \((\d+),(\d+)\)\.$/))) {
      const c = +m[2] - 1, r = +m[3] - 1;
      const u = after.units.find(x => x.c === c && x.r === r);
      if (u && u.owner !== 1) continue;
      events.push({ by: "gb", text: "Gameboy deployed " + m[1] + " " + placeWords(engine, c, r) + ".", hexes: [[c, r]], kind: "deploy" });
    } else if ((m = l.match(/^Gameboy drew a card from (.+)\.$/))) {
      events.push({ by: "gb", text: "Gameboy drew a card from " + m[1] + ".", hexes: [], kind: "minor" });
    } else if ((m = l.match(/^(.+) resolved as a 3D (Relic|Shrine)!$/))) {
      const u = after.units.find(x => x.name === m[1] && x.owner === 1);
      if (!u && !before.stack.some(s => s.name === m[1] && s.caster === 1)) continue;
      events.push({ by: "gb", text: "Gameboy put " + m[1] + " (" + m[2] + ") on the board" + (u ? " " + placeWords(engine, u.c, u.r) : "") + ".", hexes: hx(u), kind: "deploy" });
    } else if ((m = l.match(/^(.+) resolved (.+) \(drew (\d+)\)\.$/))) {
      if (m[1] !== "Gameboy") continue;
      events.push({ by: "gb", text: m[2] + " resolved: Gameboy drew " + m[3] + " card" + (m[3] === "1" ? "" : "s") + ".", hexes: [], kind: "spell" });
    } else if ((m = l.match(/^(.+) got \+(\d+)\/\+(\d+)!$/))) {
      const u = unitByName(m[1]);
      events.push({ by: "gb", text: m[1] + " got +" + m[2] + "/+" + m[3] + ".", hexes: hx(u), kind: "spell" });
    } else if ((m = l.match(/^(.+) enchanted (.+) \(/))) {
      const u = unitByName(m[2]);
      events.push({ by: "gb", text: m[1] + " enchanted " + m[2] + ".", hexes: hx(u), kind: "spell" });
    } else if ((m = l.match(/^(.+) was Pacified!$/))) {
      const u = unitByName(m[1]);
      events.push({ by: "gb", text: m[1] + " was Pacified and can't attack or block.", hexes: hx(u), kind: "spell" });
    } else if ((m = l.match(/^(.+) removed (.+)!$/))) {
      const u = before.units.find(x => x.name === m[2]);
      events.push({ by: "gb", text: m[1] + " removed " + m[2] + " from the board.", hexes: hx(u), kind: "spell" });
    } else if ((m = l.match(/^(.+) dealt (\d+) damage to (.+)'s Tower \((\d+) HP\)!$/))) {
      const owner = m[3] === "You" ? 0 : 1;
      const tw = engine.players[owner].tower;
      events.push({ by: "gb", text: m[1] + " dealt " + m[2] + " damage to " + towerName(owner) + " (" + m[4] + " HP left).", hexes: [[tw.c, tw.r]], kind: "damage" });
    } else if ((m = l.match(/^(.+) burned (.+) for (\d+) \(destroyed\)!$/))) {
      const u = before.units.find(x => x.name === m[2]);
      events.push({ by: "gb", text: m[1] + " burned " + m[2] + " for " + m[3] + " and destroyed it.", hexes: hx(u), kind: "damage" });
    } else if ((m = l.match(/^(.+) dealt (\d+) to (.+)\.$/))) {
      const u = unitByName(m[3]);
      events.push({ by: "gb", text: m[1] + " dealt " + m[2] + " damage to " + m[3] + ".", hexes: hx(u), kind: "damage" });
    } else if ((m = l.match(/^(.+) blasted radius (\d+) at \((\d+),(\d+)\) — (\d+) units destroyed!$/))) {
      const c = +m[3] - 1, r = +m[4] - 1;
      events.push({ by: "gb", text: m[1] + " blasted the area " + placeWords(engine, c, r) + ": " + m[5] + " unit" + (m[5] === "1" ? "" : "s") + " destroyed.", hexes: [[c, r]], kind: "damage" });
    } else if ((m = l.match(/^(.+) moved to \((\d+),(\d+)\)( \[CHARGED!\])?\.$/))) {
      const c = +m[2] - 1, r = +m[3] - 1;
      const now = after.units.find(x => x.c === c && x.r === r && x.name === m[1]);
      if (now && now.owner !== 1) continue;
      const prev = now ? before.units.find(x => x.id === now.id) : before.units.find(x => x.name === m[1] && x.owner === 1);
      const from = prev ? placeWords(engine, prev.c, prev.r) : null;
      const to = placeWords(engine, c, r);
      const spot = (w) => w.startsWith("near ") ? "a spot " + w : (w.startsWith("on ") ? "a hex " + w : (w.startsWith("in ") ? w.slice(3) : w));
      let text = "Gameboy moved " + m[1] + (from && from !== to ? " from " + spot(from) : "") + " to " + spot(to) + ".";
      if (m[4]) text += " It charged!";
      const hexes = [[c, r]];
      if (prev) hexes.push([prev.c, prev.r]);
      events.push({ by: "gb", text, hexes, from: prev ? [prev.c, prev.r] : null, kind: "move" });
    } else if ((m = l.match(/^(.+) attacks (.+) \(declared\)\.$/))) {
      const d = after.attacks.find(a => { const u = after.units.find(x => x.id === a.attackerId); return u && u.name === m[1]; });
      const att = unitByName(m[1]);
      if (att && att.owner !== 1 && before.active !== 1) continue;
      const tgt = m[2] === "Your Tower" ? "your Tower" : m[2];
      const hexes = hx(att);
      if (d) hexes.push([d.target.c, d.target.r]);
      events.push({ by: "gb", text: "Gameboy's " + m[1] + " declared an attack on " + tgt + ".", hexes, kind: "attack" });
    } else if (/assign blockers\.$/.test(l)) {
      // the hint banner covers this prompt
    } else if ((m = l.match(/^(.+)'s attack on (.+) fizzled/))) {
      events.push({ by: before.active === 1 ? "gb" : "you", text: m[1] + "'s attack on " + m[2] + " fizzled because the target was already destroyed.", hexes: [], kind: "minor" });
    } else if ((m = l.match(/^🛡 (.+) blocks (.+)!/))) {
      const b = unitByName(m[1]);
      const a = unitByName(m[2]);
      const who = b && b.owner === 1 ? "Gameboy's " : "Your ";
      events.push({ by: (b && b.owner === 1) ? "gb" : "you", text: who + m[1] + " blocks " + m[2] + ", so the attack hits " + m[1] + " instead.", hexes: [...hx(b), ...hx(a)], kind: "block" });
    } else if ((m = l.match(/^(.+?) (CHARGED )?attacked (.+) for (\d+) dmg \((\d+) HP left\)!$/))) {
      const att = unitByName(m[1]);
      const tgt = m[3] === "Your Tower" ? "your Tower" : m[3];
      const hexes = hx(att);
      const tw = m[3] === "Your Tower" ? engine.players[0].tower : (m[3] === "Gameboy's Tower" ? engine.players[1].tower : null);
      if (tw) hexes.push([tw.c, tw.r]);
      const ownerWord = att ? (att.owner === 1 ? "Gameboy's " : "Your ") : "";
      events.push({ by: att ? (att.owner === 1 ? "gb" : "you") : "gb", text: ownerWord + m[1] + (m[2] ? " charged and" : "") + " hit " + tgt + " for " + m[4] + " damage (" + m[5] + " HP left).", hexes, kind: "damage" });
    } else if ((m = l.match(/^(.+?) (CHARGED )?hit (.+) for (\d+)( \(Deathtouch!\))?( \| Counter: (\d+))?$/))) {
      const att = unitByName(m[1]);
      const def = unitByName(m[3]);
      const ownerWord = att ? (att.owner === 1 ? "Gameboy's " : "Your ") : "";
      let text = ownerWord + m[1] + (m[2] ? " charged and" : "") + " hit " + m[3] + " for " + m[4] + " damage" + (m[5] ? " (Deathtouch)" : "") + ".";
      if (m[7] != null) text += " " + m[3] + " struck back for " + m[7] + ".";
      events.push({ by: att ? (att.owner === 1 ? "gb" : "you") : "gb", text, hexes: [...hx(att), ...hx(def)], kind: "damage" });
    } else if ((m = l.match(/^(.+) was destroyed!$/))) {
      events.push({ by: lastBy, text: m[1] + " was destroyed.", hexes: [], kind: "damage" });
    } else if ((m = l.match(/^(.+) fell to the counter-strike!$/))) {
      events.push({ by: lastBy, text: m[1] + " was destroyed by the counter-strike.", hexes: [], kind: "damage" });
    } else if ((m = l.match(/^Trample dealt (\d+) excess damage to (.+)'s Tower \((\d+) HP\)!$/))) {
      events.push({ by: lastBy, text: "Trample dealt " + m[1] + " extra damage to " + (m[2] === "You" ? "your" : m[2] + "'s") + " Tower (" + m[3] + " HP left).", hexes: [], kind: "damage" });
    } else if ((m = l.match(/^Gameboy gained \+(\d+) Leyline mana!$/))) {
      events.push({ by: "gb", text: "Gameboy gained +" + m[1] + " mana from a Leyline.", hexes: LEYLINES.map(x => [x.c, x.r]), kind: "minor" });
    } else if (/WINS!|decked out/.test(l)) {
      events.push({ by: /^You /.test(l.replace(/🏆\s*/, "")) ? "you" : "gb", text: l.replace(/🏆\s*/, ""), hexes: [], kind: "damage" });
    }
    // phase and turn markers are skipped on purpose
  }
  // follow-up lines (destroyed, trample) belong to whoever made the attack just before them
  {
    let owner = before.active === 1 ? "gb" : "you";
    for (const e of events) {
      if (e.kind === "block") continue;
      if (/ was destroyed/.test(e.text) || /^Trample/.test(e.text)) { e.by = owner; continue; }
      if (e.kind === "damage" || e.kind === "attack") owner = e.by;
    }
  }
  const meaningful = events.some(e => e.kind !== "minor");
  return { events, meaningful, after, phaseChanged: after.phase !== before.phase || after.active !== before.active };
}
