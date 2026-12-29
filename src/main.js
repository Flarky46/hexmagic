// HexMagic UI & Game Loop Controller (Play vs Vex)
import { PRESET_DECKS, DEFAULT_P1_DECK, DEFAULT_P2_DECK, FACTIONS, buildDeckFromList, getCachedImage, getCardTypeLabel, formatKeywords, generateSvgCardArt, BUILTIN_CARDS, registerCardArt } from "./cards.js";
import { CARD_ART } from "./cardArt.js";
import { sparkSources } from "./sparkView.js";
import { HexMagicEngine, LEYLINES } from "./engine.js";
import { HexScene3D, hexToWorld } from "./scene3d.js";
import { gameAudio } from "./audio.js";
import { TUTORIAL_STEPS, TUTORIAL_SEEN_KEY } from "./tutorial.js";
import { snapshotForNarration, narrateStep } from "./narration.js";

registerCardArt(CARD_ART);

let engine = null;
let scene3d = null;
let selectedHandIdx = null;
let previewHandIdx = null;
let selectedUnitId = null;
let aiTimer = null;
let undoStack = [];
let waitingForInstantResponse = null; // null | { kind: "stack" | "before_combat" }
let blockSel = null; // { kind: "blocker" | "attacker", id } during the declare-blockers step

let currentDeck1 = buildDeckFromList(PRESET_DECKS[DEFAULT_P1_DECK]);
let currentDeck2 = buildDeckFromList(PRESET_DECKS[DEFAULT_P2_DECK]);
let currentMode = "ai";

const $ = (id) => document.getElementById(id);

function clearUndo() {
  undoStack = [];
}

function pushUndo() {
  if (!engine || engine.winner !== null) return;
  if (engine.mode === "ai" && engine.activePlayer !== 0) return;
  undoStack.push(engine.snapshot());
  if (undoStack.length > 20) undoStack.shift();
}

function performUndo() {
  if (undoStack.length === 0 || !engine) return;
  if (aiTimer) clearTimeout(aiTimer);
  waitingForInstantResponse = null;
  selectedHandIdx = null;
  selectedUnitId = null;
  blockSel = null;
  const snap = undoStack.pop();
  engine.restore(snap);
  closeCardPreview();
  setInspectorVisible(false);
  render();
}

function initGame(deck1, deck2, mode) {
  if (aiTimer) clearTimeout(aiTimer);
  selectedHandIdx = null;
  selectedUnitId = null;
  waitingForInstantResponse = null;
  blockSel = null;
  clearUndo();
  engine = new HexMagicEngine(deck1, deck2, mode);
  resetOpponentFeed();
  $("victory-modal").classList.add("hidden");
  resetDiceTray();
  pendingVictory = false;
  pendingEndSound = null;
  setInspectorVisible(false);
  $("p1-name").textContent = mode === "ai" ? "You" : "Player 1";
  $("p2-name").textContent = mode === "ai" ? "Vex" : "Player 2";
  preloadVisibleImages();
  render();
}

function isBlockStep() {
  return !!engine && engine.winner === null && engine.phase === "COMBAT" && engine.combatStep() === "block";
}
function playerIsBlocking() {
  return isBlockStep() && !engine.defenderIsAi();
}
function declaredList() {
  return engine.declaredAttacks();
}

function getViewingPlayer() {
  if (playerIsBlocking()) return engine.defenderIdx();
  if (engine.mode === "ai") return 0;
  return engine.stack.length > 0 ? engine.priorityPlayer : engine.activePlayer;
}

function preloadVisibleImages() {
  const names = new Set();
  for (const p of engine.players) for (const c of p.hand) names.add(c.name);
  for (const u of engine.units) names.add(u.card.name);
  names.forEach(name => {
    if (!getCachedImage(name)) {
      fetchScryfallCard(name).then(() => renderHand());
    }
  });
}

function computeHighlights() {
  const hl = {};
  const viewer = getViewingPlayer();

  // 1. Card selected in hand -> highlight valid targets
  if (selectedHandIdx !== null) {
    const card = engine.players[viewer].hand[selectedHandIdx];
    if (card && card.type !== "conduit") {
      const targets = engine.getValidSpellTargets(viewer, card);
      for (const t of targets) {
        if (t.c != null) {
          const mode = (card.type === "champion" || card.type === "pillar")
            ? "deploy" : "spell";
          hl[`${t.c},${t.r}`] = mode;
        }
      }
    }
    return hl;
  }

  // 1b. Declare blockers step (the defender assigns blocks on the board)
  if (isBlockStep()) {
    const decls = declaredList();
    for (const d of decls) {
      const att = engine.units.find(x => x.id === d.attackerId);
      if (att) hl[`${att.c},${att.r}`] = "attacker";
      hl[`${d.target.c},${d.target.r}`] = "target";
      if (d.blockerId != null) {
        const b = engine.units.find(x => x.id === d.blockerId);
        if (b) hl[`${b.c},${b.r}`] = "blocking";
      }
    }
    if (playerIsBlocking()) {
      if (blockSel && blockSel.kind === "blocker") {
        const b = engine.units.find(x => x.id === blockSel.id);
        if (b) hl[`${b.c},${b.r}`] = "selected";
        for (const aid of engine.legalBlocksFor(blockSel.id)) {
          const att = engine.units.find(x => x.id === aid);
          if (att) hl[`${att.c},${att.r}`] = "blockable";
        }
      } else if (blockSel && blockSel.kind === "attacker") {
        const att = engine.units.find(x => x.id === blockSel.id);
        if (att) hl[`${att.c},${att.r}`] = "selected";
        for (const bid of engine.legalBlockersFor(blockSel.id)) {
          const b = engine.units.find(x => x.id === bid);
          if (b && !decls.some(d => d.blockerId === bid)) hl[`${b.c},${b.r}`] = "blocker";
        }
      } else {
        for (const u of engine.units) {
          if (u.owner !== engine.defenderIdx()) continue;
          if (decls.some(d => d.blockerId === u.id)) continue;
          if (engine.legalBlocksFor(u.id).length > 0) hl[`${u.c},${u.r}`] = "blocker";
        }
      }
    }
    return hl;
  }

  // 1c. Declared (not yet resolved) attacks: mark attackers and their targets
  if (engine.phase === "COMBAT" && engine.combatStep() === "declare") {
    for (const d of declaredList()) {
      const att = engine.units.find(x => x.id === d.attackerId);
      if (att) hl[`${att.c},${att.r}`] = "declared";
      if (!hl[`${d.target.c},${d.target.r}`]) hl[`${d.target.c},${d.target.r}`] = "target";
    }
  }

  // 2. Unit selected on board
  if (selectedUnitId !== null) {
    const u = engine.units.find(x => x.id === selectedUnitId);
    if (u) {
      hl[`${u.c},${u.r}`] = "selected";
      if (u.owner === engine.activePlayer && engine.stack.length === 0 && (engine.mode !== "ai" || u.owner === 0)) {
        if (engine.phase === "MOVE") {
          for (const h of engine.getReachableHexes(u)) hl[`${h.c},${h.r}`] = "move";
        } else if (engine.phase === "COMBAT") {
          for (const t of engine.getAttackableTargets(u)) hl[`${t.c},${t.r}`] = "attack";
        }
      }
    }
  }
  applyOpponentHighlights(hl);
  return hl;
}

function setHint(text, { urgent = false, actions = [] } = {}) {
  const el = $("hint-banner");
  const txt = $("hint-text");
  const act = $("hint-actions");
  if (!text) {
    el.classList.add("hidden");
    el.classList.remove("urgent");
    act.innerHTML = "";
    return;
  }
  txt.textContent = text;
  el.classList.toggle("urgent", urgent);
  act.innerHTML = "";
  for (const a of actions) {
    const btn = document.createElement("button");
    btn.className = a.cls || "btn-accent";
    btn.textContent = a.label;
    btn.addEventListener("click", a.onClick);
    act.appendChild(btn);
  }
  el.classList.remove("hidden");
}

function computeAutoHint() {
  if (engine.winner !== null) return null;

  // Priority 1: Instant response prompt during Vex's turn or Stack
  if (waitingForInstantResponse) {
    if (waitingForInstantResponse.kind === "stack" && engine.stack.length > 0) {
      const top = engine.stack[engine.stack.length - 1];
      return {
        text: `⚡ ${engine.players[top.caster].name} cast ${top.card.name}! Tap a glowing Surge to respond, or let it resolve.`,
        urgent: true,
        actions: [{ label: "✓ Let Resolve", cls: "btn-accent", onClick: passInstantResponse }],
      };
    }
    if (waitingForInstantResponse.kind === "before_combat") {
      return {
        text: "⚡ Vex is entering Combat! Tap a glowing Surge to respond, or continue.",
        urgent: true,
        actions: [{ label: "✓ Continue", cls: "btn-accent", onClick: passInstantResponse }],
      };
    }
  }

  // Priority 1b: Declare blockers (player is defending against Vex)
  if (playerIsBlocking()) {
    const decls = declaredList();
    const nBlocked = decls.filter(d => d.blockerId != null).length;
    const confirm = { label: nBlocked > 0 ? `✓ Confirm Blocks (${nBlocked})` : "✓ No Blocks", cls: "btn-accent", onClick: confirmPlayerBlocks };
    let text;
    if (blockSel && blockSel.kind === "blocker") {
      const b = engine.units.find(x => x.id === blockSel.id);
      text = `🛡 Tap a glowing attacker for ${b ? b.card.name : "this unit"} to block.`;
    } else if (blockSel && blockSel.kind === "attacker") {
      const a = engine.units.find(x => x.id === blockSel.id);
      text = `🛡 Tap a glowing unit to block ${a ? a.card.name : "this attacker"}.`;
    } else {
      text = `🛡 Vex declared ${decls.length} attack${decls.length === 1 ? "" : "s"}! Tap your glowing unit, then the attacker it blocks.`;
    }
    const actions = [confirm];
    if (blockSel) actions.push({ label: "Cancel", cls: "btn-mini", onClick: () => { blockSel = null; render(); } });
    return { text, urgent: true, actions };
  }

  // Priority 2: Card selected in hand
  const viewer = getViewingPlayer();
  if (selectedHandIdx !== null) {
    const card = engine.players[viewer].hand[selectedHandIdx];
    if (card) {
      const actions = [{ label: "Cancel", cls: "btn-mini", onClick: () => { selectedHandIdx = null; render(); } }];
      if (card.effect === "counter" || card.effect === "draw") {
        actions.unshift({
          label: `Cast ${card.name}`,
          cls: "btn-accent",
          onClick: () => confirmInstantOrSelfSpell(viewer, selectedHandIdx),
        });
        return { text: `Ready to cast ${card.name} (${card.cmc} Spark).`, actions };
      }
      const verb = (card.type === "champion" || card.type === "pillar") ? "deploy" : "target";
      return { text: `Tap a glowing hex on the board to ${verb} ${card.name}.`, actions };
    }
  }

  // Priority 3: Vex thinking -> say what Vex just did
  if (engine.mode === "ai" && engine.activePlayer === 1) {
    if (oppNow) return { text: `🤖 ${oppNow}` };
    return { text: `🤖 Vex is taking its ${engine.phase} phase...` };
  }

  // Priority 4: Stack waiting on Player 1's own spell
  if (engine.stack.length > 0) {
    const top = engine.stack[engine.stack.length - 1];
    return {
      text: `⚡ ${top.card.name} is on The Weave.`,
      actions: [{ label: "Resolve", cls: "btn-accent", onClick: resolveStackClick }],
    };
  }

  // Priority 5: Clear guided phase hints for Player 1
  if (engine.phase === "MAIN1" || engine.phase === "MAIN2") {
    const p = engine.players[viewer];
    const hasLand = !p.landPlayedThisTurn && p.hand.some(c => c.type === "conduit");
    if (hasLand) return { text: "Tap a glowing Conduit in your hand to play it, then cast spells or advance." };
    const canCast = p.hand.some(c => c.type !== "conduit" && c.cmc <= p.mana && engine.getValidSpellTargets(viewer, c).length > 0);
    if (canCast) return { text: "Tap a glowing card in your hand to cast it, or advance to the next phase." };
    return { text: engine.phase === "MAIN1" ? "Tap Move → to move your units." : "Tap End Turn → to pass to Vex." };
  }

  if (engine.phase === "MOVE") {
    if (selectedUnitId !== null) {
      const u = engine.units.find(x => x.id === selectedUnitId);
      if (u && u.owner === viewer) {
        return { text: `Tap a glowing blue hex to move ${u.card.name} (2 hexes = Charge 2+!).` };
      }
    }
    const readyMovers = engine.units.filter(u => u.owner === viewer && u.isCombatant && !u.sick && !u.tapped && !u.pacified && u.moveLeft > 0);
    if (readyMovers.length > 0) {
      return { text: `Tap a green-ringed unit on the board to move (${readyMovers.length} ready), or tap Combat →.` };
    }
    return { text: "No units left to move. Tap Combat → to attack!" };
  }

  if (engine.phase === "COMBAT") {
    const decls = engine.combatStep() === "declare" ? declaredList() : [];
    if (decls.length > 0 && engine.combatStep() === "declare") {
      const confirm = { label: `✓ Confirm Attackers (${decls.length})`, cls: "btn-accent", onClick: confirmPlayerAttackers };
      if (selectedUnitId !== null) {
        const u = engine.units.find(x => x.id === selectedUnitId);
        if (u && u.owner === viewer && decls.some(d => d.attackerId === u.id)) {
          return { text: `${u.card.name} is declared as an attacker.`, urgent: true, actions: [
            { label: "Undo this attack", cls: "btn-mini", onClick: () => { pushUndo(); engine.undeclareAttack(u.id); selectedUnitId = null; render(); } },
            confirm,
          ] };
        }
        if (u && u.owner === viewer && engine.getAttackableTargets(u).length > 0) {
          return { text: `Tap a red-highlighted target to attack with ${u.card.name}, or confirm your attackers.`, urgent: true, actions: [confirm] };
        }
      }
      return { text: `${decls.length} attack${decls.length === 1 ? "" : "s"} declared. Add more, or confirm attackers so blocks can be assigned.`, urgent: true, actions: [confirm] };
    }
    if (engine.combatStep() === "resolved") {
      return { text: "Combat resolved. Tap Main 2 → to continue." };
    }
    if (selectedUnitId !== null) {
      const u = engine.units.find(x => x.id === selectedUnitId);
      if (u && u.owner === viewer) {
        return { text: `Tap a red-highlighted target to attack with ${u.card.name}!` };
      }
    }
    const readyAtt = engine.units.filter(u => u.owner === viewer && u.isCombatant && !u.sick && !u.tapped && !u.pacified && !u.attacked && engine.getAttackableTargets(u).length > 0);
    if (readyAtt.length > 0) {
      return { text: `Tap a green-ringed unit to attack (${readyAtt.length} ready), or tap Main 2 →.` };
    }
    return { text: "No attacks available. Tap Main 2 → to continue." };
  }

  return null;
}

// ---------- Sound cues from game events (presentation only) ----------
let sndPrev = null;
let pendingEndSound = null;
function newLogLines(prev, cur) {
  // log is newest-first; find how many lines were added on top of the previous log
  for (let k = 0; k <= cur.length; k++) {
    const tail = cur.slice(k);
    if (tail.length <= prev.length && tail.every((l, i) => l === prev[i])) return cur.slice(0, k).reverse();
  }
  return [];
}
function playEndSound() {
  if (!pendingEndSound) return;
  const s = pendingEndSound;
  pendingEndSound = null;
  setTimeout(() => gameAudio.play(s), 350);
}
function observeSounds() {
  if (!engine) return;
  const restored = engine.restoredAt || 0;
  const fresh = !sndPrev || sndPrev.engine !== engine || sndPrev.restored !== restored;
  const log = engine.log.slice();
  if (fresh) {
    sndPrev = { engine, restored, log, winner: engine.winner };
    pendingEndSound = null;
    return;
  }
  const lines = newLogLines(sndPrev.log, log);
  sndPrev.log = log;
  for (const l of lines) {
    if (/ played .+ \(\d+ Conduits\)\.$/.test(l)) gameAudio.play("land");
    else if (/ cast .+ onto The Weave!$/.test(l)) gameAudio.play("cast");
    else if (/ deployed at /.test(l)) gameAudio.play("deploy");
    else if (/ countered /.test(l)) gameAudio.play("counter");
    else if (/ resolved as a 3D /.test(l) || / got \+/.test(l) || / enchanted /.test(l) || / was Pacified!$/.test(l)) gameAudio.play("spellResolve");
  }
  if (engine.winner !== null && sndPrev.winner === null) {
    const won = engine.mode === "ai" ? engine.winner === 0 : true;
    pendingEndSound = won ? "win" : "lose";
    if (!diceTrayBusy()) playEndSound();
  }
  sndPrev.winner = engine.winner;
}

function render() {
  observeSounds();
  updateOpponentFeedLifecycle();
  const p1 = engine.players[0];
  const p2 = engine.players[1];

  $("p1-hp").textContent = Math.max(0, p1.hp);
  $("p1-mana").textContent = p1.mana + "/" + sparkSources(p1).length;
  $("p2-hp").textContent = Math.max(0, p2.hp);
  $("p2-mana").textContent = p2.mana + "/" + sparkSources(p2).length;

  $("p1-pill").classList.toggle("active-turn", engine.activePlayer === 0);
  $("p2-pill").classList.toggle("active-turn", engine.activePlayer === 1);

  const p1Compact = $("p1-compact-name");
  const p2Compact = $("p2-compact-name");
  if (p1Compact) p1Compact.textContent = `${p1.name} · `;
  if (p2Compact) p2Compact.textContent = `${p2.name} · `;

  const turnWho = engine.mode === "ai"
    ? (engine.activePlayer === 0 ? "Your Turn" : "Vex")
    : engine.players[engine.activePlayer].name;
  $("turn-label").textContent = `Turn ${engine.turn} · ${turnWho}`;
  const phaseNames = { MAIN1: "Main 1", MOVE: "Move", COMBAT: "Combat", MAIN2: "Main 2" };
  const tc = $("turn-compact");
  if (tc) tc.textContent = `Turn ${engine.turn} · ${phaseNames[engine.phase] || engine.phase}`;
  document.querySelectorAll("#phase-pills span").forEach(sp => {
    sp.classList.toggle("active", sp.dataset.p === engine.phase);
  });

  // Undo button state (desktop + mobile menu)
  const undoDisabled = undoStack.length === 0 || (engine.mode === "ai" && engine.activePlayer === 1) || engine.winner !== null;
  $("btn-undo").disabled = undoDisabled;
  const mUndo = $("m-btn-undo");
  if (mUndo) mUndo.disabled = undoDisabled;

  // Next phase button label
  const nextBtn = $("btn-next");
  if (waitingForInstantResponse) {
    nextBtn.textContent = waitingForInstantResponse.kind === "stack" ? "✓ Let Resolve" : "✓ Continue";
    nextBtn.disabled = false;
  } else if (playerIsBlocking()) {
    const nBlocked = declaredList().filter(d => d.blockerId != null).length;
    nextBtn.textContent = nBlocked > 0 ? "✓ Confirm Blocks" : "✓ No Blocks";
    nextBtn.disabled = false;
  } else if (engine.phase === "COMBAT" && engine.combatStep() === "declare" && declaredList().length > 0 && !(engine.mode === "ai" && engine.activePlayer === 1)) {
    nextBtn.textContent = "✓ Confirm Attackers";
    nextBtn.disabled = false;
  } else if (engine.mode === "ai" && engine.activePlayer === 1) {
    nextBtn.textContent = "Vex...";
    nextBtn.disabled = true;
  } else {
    nextBtn.disabled = engine.winner !== null;
    const labels = { MAIN1: "Move →", MOVE: "Combat →", COMBAT: "Main 2 →", MAIN2: "End Turn →" };
    nextBtn.textContent = engine.stack.length > 0 ? "Resolve Weave" : (labels[engine.phase] || "Next →");
  }

  // Stack panel
  const sp = $("stack-panel");
  if (engine.stack.length > 0) {
    sp.classList.remove("hidden");
    $("stack-items").innerHTML = engine.stack.slice().reverse().map((it, idx) =>
      `<div class="stack-item">${getCachedImage(it.card.name) ? `<img class="stack-art" src="${getCachedImage(it.card.name)}" alt="" data-card-art="${escapeHtml(it.card.name)}" />` : ""}<strong>#${engine.stack.length - idx} ${it.card.name}</strong><br/><span style="color:#cbd5e1">${engine.players[it.caster].name}</span></div>`
    ).join("");
  } else {
    sp.classList.add("hidden");
  }

  // Readable Log
  $("log-lines").innerHTML = engine.log.slice(0, 40).map(l => `<div>${l}</div>`).join("");

  // Guided Hint Banner
  const hint = computeAutoHint();
  if (hint) setHint(hint.text, hint);
  else setHint("");

  // Hand & 3D Scene
  renderHand();
  scene3d.syncState(engine, computeHighlights());

  // Victory check
  if (engine.winner !== null) {
    if (aiTimer) clearTimeout(aiTimer);
    waitingForInstantResponse = null;
    const winP = engine.players[engine.winner];
    $("victory-title").textContent = engine.mode === "ai"
      ? (engine.winner === 0 ? "🏆 You Beat Vex!" : "🤖 Vex Wins!")
      : `🏆 ${winP.name} Wins!`;
    $("victory-sub").textContent = `Match finished on Turn ${engine.turn}. Your Citadel: ${Math.max(0, p1.hp)} HP · ${p2.name}'s Citadel: ${Math.max(0, p2.hp)} HP.`;
    if (diceTrayBusy()) pendingVictory = true;
    else $("victory-modal").classList.remove("hidden");
  }
}

function isCardPlayableNow(playerIdx, card) {
  if (engine.winner !== null) return false;
  const p = engine.players[playerIdx];
  if (card.type === "conduit") {
    return playerIdx === engine.activePlayer && (engine.phase === "MAIN1" || engine.phase === "MAIN2") && !p.landPlayedThisTurn && engine.stack.length === 0;
  }
  if (p.mana < card.cmc) return false;
  const isInstant = card.type === "surge" || (card.keywords || []).includes("flash");
  if (!isInstant) {
    if (playerIdx !== engine.activePlayer) return false;
    if (engine.phase !== "MAIN1" && engine.phase !== "MAIN2") return false;
    if (engine.stack.length > 0) return false;
  }
  return engine.getValidSpellTargets(playerIdx, card).length > 0;
}

function renderHand() {
  const viewer = getViewingPlayer();
  const p = engine.players[viewer];
  const n = p.hand.length;
  renderSparkBar(viewer, p, n);

  const wrap = $("hand-cards");
  wrap.innerHTML = "";
  // Adaptive overlap on mobile so small hands stay airy and large hands fan cleanly
  const mobOverlap = n <= 3 ? "6px" : (n <= 5 ? "-14px" : (n <= 7 ? "-22px" : "-28px"));
  wrap.style.setProperty("--mob-overlap", mobOverlap);

  p.hand.forEach((card, idx) => {
    const playable = isCardPlayableNow(viewer, card);
    const tile = document.createElement("div");
    const isInstantHighlight = playable && waitingForInstantResponse && card.type === "surge";
    const isRaised = selectedHandIdx === idx || previewHandIdx === idx;
    tile.className = "card-tile"
      + (isInstantHighlight ? " instant-ready" : (playable ? " playable" : " unplayable"))
      + (isRaised ? " selected" : "");

    const rel = idx - (n - 1) / 2;
    const rot = Math.max(-14, Math.min(14, rel * (n > 5 ? 3.2 : 4.2)));
    const arcY = Math.min(16, Math.abs(rel) * Math.abs(rel) * 1.15);
    tile.style.setProperty("--fan-rot", rot.toFixed(2) + "deg");
    tile.style.setProperty("--fan-y", arcY.toFixed(1) + "px");
    tile.style.zIndex = isRaised ? String(50 + idx) : String(idx + 1);
    const fInfo = FACTIONS[card.faction];
    if (fInfo) tile.style.setProperty("--faction-color", fInfo.color);

    const imgUrl = getCachedImage(card.name);
    const ptHtml = card.type === "champion"
      ? `<span class="card-pt">${card.power}/${card.toughness}</span>`
      : (card.type === "planeswalker" ? `<span class="card-pt">PW ${card.loyalty || card.toughness}</span>` : "");

    tile.innerHTML = `
      <div class="card-top">
        <span class="card-name">${card.name}</span>
        ${card.type !== "conduit" ? `<span class="card-cmc">${card.cmc}</span>` : `<span class="card-cmc card-cmc-conduit" aria-label="Conduit">◆</span>`}
      </div>
      <div class="card-art-window">
        ${imgUrl ? `<img class="card-bg" src="${imgUrl}" alt="" data-card-art="${escapeHtml(card.name)}" draggable="false" />` : ""}
      </div>
      <div class="card-type">${getCardTypeLabel(card.type)}</div>
      <div class="card-foot">
        <span class="card-rules">${escapeHtml(card.text || "")}</span>
        ${ptHtml}
      </div>
    `;
    tile.addEventListener("click", () => onHandCardClick(idx));
    wrap.appendChild(tile);
  });
}

function paintSparkPips(container, player) {
  const sources = sparkSources(player);
  const used = Math.max(0, sources.length - (player.mana || 0));
  // Undo, turns and casting all derive spent pips from the current available Spark.
  const fallback = Object.values(FACTIONS).find(f => {
    const c = [...(player.deck || []), ...(player.hand || [])].find(x => x && x.faction);
    return c && c.faction === f.id;
  });
  sources.forEach((source, i) => {
    let el = container.children[i];
    const card = source.kind === "conduit" || source.kind === "pillar" ? BUILTIN_CARDS[source.name] : null;
    const faction = card ? FACTIONS[card.faction] : (source.kind === "conduit" ? fallback : null);
    const name = source.name || (source.kind === "conduit" ? "Conduit" : "Spark Pillar");
    const key = source.kind + "|" + name + "|" + (faction?.id || "");
    if (!el || el.dataset.key !== key) {
      const next = document.createElement("span");
      next.className = "spark-pip spark-" + source.kind;
      next.dataset.key = key;
      if (faction) next.style.setProperty("--spark-color", faction.color);
      if (card && source.kind === "conduit") {
        const img = getCachedImage(card.name);
        if (img) {
          next.innerHTML = `<img src="${img}" alt="" draggable="false" data-card-art="${escapeHtml(card.name)}" />`;
        } else next.textContent = faction?.emblem || "◆";
      } else {
        next.innerHTML = source.kind === "well"
          ? '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z" fill="currentColor"/></svg>'
          : source.kind === "weaver"
          ? '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 16C3 7 8 3 17 3c0 9-4 14-13 14M4 17l8-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
          : source.kind === "pillar"
          ? '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 4h10M7 5v10m6-10v10M4 16h12" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
          : "+";
      }
      if (el) el.replaceWith(next); else container.appendChild(next);
      el = next;
    }
    const spent = i < used;
    el.classList.toggle("is-used", spent);
    const label = `${name}: ${spent ? "used" : "available"}`;
    el.title = label;
    el.setAttribute("aria-label", label);
  });
  while (container.children.length > sources.length) container.lastElementChild.remove();
  container.classList.toggle("many", sources.length > 9);
  container.classList.toggle("very-many", sources.length > 14);
}

function renderSparkBar(viewer, p, n) {
  const title = $("hand-title");
  if (!title.querySelector(".spark-summary")) {
    title.innerHTML = `
      <span class="spark-summary"><span class="spark-hand"></span><strong class="spark-count"></strong></span>
      <span class="spark-pips" id="spark-pips" role="group" aria-label="Your Spark sources"></span>`;
  }
  const handName = viewer === 0 && engine.mode === "ai" ? "Hand" : p.name + "'s Hand";
  title.querySelector(".spark-hand").textContent = `${handName} ${n}`;
  const total = sparkSources(p).length;
  title.querySelector(".spark-count").textContent = `Spark ${p.mana}/${total}`;
  paintSparkPips(title.querySelector(".spark-pips"), p);

  let vex = $("vex-spark-pips");
  if (!vex) {
    vex = document.createElement("span");
    vex.id = "vex-spark-pips";
    vex.className = "spark-pips";
    vex.setAttribute("aria-label", "Opponent Spark sources");
    $("p2-pill").appendChild(vex);
  }
  paintSparkPips(vex, engine.players[1]);
  vex.classList.toggle("hidden", sparkSources(engine.players[1]).length === 0);
}

function confirmInstantOrSelfSpell(viewer, idx) {
  const card = engine.players[viewer].hand[idx];
  if (!card) return;
  if (card.effect === "counter") {
    pushUndo();
    const res = engine.castSpell(viewer, idx, { kind: "stack" });
    if (res.ok) {
      selectedHandIdx = null;
      afterPlayerCast();
    }
  } else if (card.effect === "draw") {
    pushUndo();
    const res = engine.castSpell(viewer, idx, { kind: "self", c: engine.players[viewer].tower.c, r: engine.players[viewer].tower.r });
    if (res.ok) {
      selectedHandIdx = null;
      afterPlayerCast();
    }
  }
}

function closeCardPreview() {
  previewHandIdx = null;
  const cp = $("card-preview");
  if (cp) cp.classList.add("hidden");
  document.body.classList.remove("preview-open");
}

function unplayableReason(viewer, card) {
  const p = engine.players[viewer];
  if (engine.mode === "ai" && engine.activePlayer === 1 && !waitingForInstantResponse) {
    return "Wait for your turn";
  }
  if (card.type === "conduit") {
    if (engine.phase !== "MAIN1" && engine.phase !== "MAIN2") return "Main Phase only";
    if (p.landPlayedThisTurn) return "Already played a Conduit";
    if (engine.stack.length > 0) return "Resolve The Weave first";
    return "Not playable now";
  }
  if (p.mana < card.cmc) return `Need ${card.cmc} Spark (have ${p.mana})`;
  const isInstant = card.type === "surge" || (card.keywords || []).includes("flash");
  if (!isInstant && engine.phase !== "MAIN1" && engine.phase !== "MAIN2") return "Main Phase only";
  if (!isInstant && engine.stack.length > 0) return "Resolve The Weave first";
  return "No valid targets";
}

function showCardPreview(card, idx) {
  const viewer = getViewingPlayer();
  previewHandIdx = idx;
  setInspectorVisible(false);

  const img = getCachedImage(card.name);
  $("cp-art-wrap").innerHTML = img
    ? `<img class="cp-art" src="${img}" alt="${escapeHtml(card.name)}" data-card-art="${escapeHtml(card.name)}" />`
    : `<div class="cp-art-fallback">${escapeHtml(card.name)}</div>`;
  $("cp-name").textContent = card.name;
  $("cp-cmc").textContent = card.type === "conduit" ? "CONDUIT" : String(card.cmc);
  const fInfo = FACTIONS[card.faction];
  const cpCard = document.querySelector("#card-preview .cp-card");
  if (cpCard && fInfo) {
    cpCard.style.borderColor = fInfo.color;
    cpCard.style.setProperty("--faction-color", fInfo.color);
  }
  const cpStats = $("cp-stats");
  cpStats.classList.toggle("hidden", card.type !== "champion");
  cpStats.innerHTML = card.type === "champion"
    ? `<span>Might / Vitality</span><strong>${card.power}/${card.toughness}</strong>` : "";
  const stats = card.type === "champion"
    ? ` · ${card.power}/${card.toughness} · Mv ${card.move ?? 2}${(card.range || 1) > 1 ? " · Rng " + card.range : ""}`
    : "";
  const kws = (card.keywords || []).length ? ` · ${formatKeywords(card.keywords)}` : "";
  $("cp-sub").textContent = `${fInfo ? fInfo.emblem + " " + card.faction + " · " : ""}${getCardTypeLabel(card.type).toUpperCase()}${stats}${kws}`;
  const flavorHtml = card.flavor ? `<div class="cp-flavor">“${escapeHtml(card.flavor)}”</div>` : "";
  $("cp-text").innerHTML = escapeHtml(card.text || "") + flavorHtml;

  const acts = $("cp-actions");
  acts.innerHTML = "";
  const canPlay = isCardPlayableNow(viewer, card) && !(engine.mode === "ai" && engine.activePlayer === 1 && !waitingForInstantResponse);

  if (canPlay) {
    const playBtn = document.createElement("button");
    playBtn.id = "cp-btn-play";
    playBtn.className = "btn-primary cp-play-btn";
    playBtn.type = "button";
    playBtn.textContent = card.type === "conduit" ? "▶ Play Conduit" : (card.type === "champion" ? "▶ Deploy Champion" : (card.type === "pillar" ? "▶ Erect Pillar" : "▶ Cast " + getCardTypeLabel(card.type)));
    playBtn.onclick = () => {
      closeCardPreview();
      if (card.type === "conduit") {
        pushUndo();
        const res = engine.playLand(viewer, idx);
        if (res.ok) {
          selectedHandIdx = null;
          render();
        }
      } else if (card.effect === "counter" || card.effect === "draw") {
        confirmInstantOrSelfSpell(viewer, idx);
      } else {
        selectedUnitId = null;
        selectedHandIdx = idx;
        render();
      }
    };
    acts.appendChild(playBtn);
  } else {
    const note = document.createElement("span");
    note.className = "cp-reason";
    note.textContent = unplayableReason(viewer, card);
    acts.appendChild(note);
  }

  const closeBtn = document.createElement("button");
  closeBtn.id = "cp-btn-close";
  closeBtn.className = "btn-cancel cp-close-btn";
  closeBtn.type = "button";
  closeBtn.textContent = "Close";
  closeBtn.onclick = () => {
    closeCardPreview();
    if (selectedHandIdx === idx) selectedHandIdx = null;
    render();
  };
  acts.appendChild(closeBtn);

  $("card-preview").classList.remove("hidden");
  document.body.classList.add("preview-open");
  renderHand();
}

function onHandCardClick(idx) {
  if (engine && engine.activePlayer === 0) playerActed();
  if (engine.winner !== null) return;
  const viewer = getViewingPlayer();
  const card = engine.players[viewer].hand[idx];
  if (!card) return;

  // Tapping the same card that is already previewed closes the preview (or cancels targeting)
  if (previewHandIdx === idx) {
    closeCardPreview();
    selectedHandIdx = null;
    render();
    return;
  }

  selectedUnitId = null;
  showCardPreview(card, idx);
}

function afterPlayerCast() {
  setInspectorVisible(false);
  // If we responded during Vex's turn, clear the response pause and let Vex possibly respond too
  if (waitingForInstantResponse) {
    const kind = waitingForInstantResponse.kind;
    waitingForInstantResponse = null;
    if (engine.mode === "ai" && engine.aiMayRespondToStack(1)) {
      clearUndo();
    }
    render();
    // Auto-resolve the stack if Player 1 has no more playable instants, then resume Vex
    scheduleStackOrAiResume(kind);
    return;
  }

  // Player 1's own turn: let Vex respond on stack if it wants
  if (engine.mode === "ai") {
    const beforeResp = snapshotForNarration(engine);
    const aiResponded = engine.aiMayRespondToStack(1);
    if (aiResponded) {
      noteOpponentStep(beforeResp, { defense: true });
      clearUndo();
      render();
      // If Player 1 can counter back or respond, pause; otherwise auto-resolve cleanly
      if (engine.getPlayableInstants(0).length > 0) {
        waitingForInstantResponse = { kind: "stack" };
        render();
      } else {
        aiTimer = setTimeout(() => {
          while (engine.stack.length > 0 && engine.winner === null) engine.resolveTopOfStack();
          render();
        }, 750);
      }
      return;
    }
    // No AI response: auto-resolve Player 1's spell smoothly after brief visual totem flash
    render();
    aiTimer = setTimeout(() => {
      if (engine.stack.length > 0 && engine.winner === null) {
        engine.resolveTopOfStack();
        render();
      }
    }, 420);
  } else {
    render();
  }
}

function scheduleStackOrAiResume(prevKind) {
  aiTimer = setTimeout(() => {
    while (engine.stack.length > 0 && engine.winner === null) {
      engine.resolveTopOfStack();
    }
    render();
    if (engine.winner === null && engine.mode === "ai" && engine.activePlayer === 1) {
      if (prevKind === "before_combat") {
        // Now actually enter Vex's combat phase
        scheduleAiTurn();
      } else {
        scheduleAiTurn();
      }
    }
  }, 650);
}

function passInstantResponse() {
  if (!waitingForInstantResponse) return;
  const kind = waitingForInstantResponse.kind;
  waitingForInstantResponse = null;
  selectedHandIdx = null;

  if (kind === "stack") {
    while (engine.stack.length > 0 && engine.winner === null) {
      engine.resolveTopOfStack();
    }
    render();
    if (engine.winner === null && engine.mode === "ai" && engine.activePlayer === 1) {
      scheduleAiTurn();
    }
  } else if (kind === "before_combat") {
    render();
    if (engine.winner === null && engine.mode === "ai" && engine.activePlayer === 1) {
      scheduleAiTurn();
    }
  }
}

function onHexClick(c, r) {
  if (engine && engine.activePlayer === 0) playerActed();
  if (engine.winner !== null) return;
  const viewer = getViewingPlayer();

  // 1. Casting a selected card onto a target hex
  if (selectedHandIdx !== null) {
    const card = engine.players[viewer].hand[selectedHandIdx];
    const targets = engine.getValidSpellTargets(viewer, card);
    const match = targets.find(t => t.c === c && t.r === r);
    if (match) {
      pushUndo();
      const res = engine.castSpell(viewer, selectedHandIdx, match);
      if (res.ok) {
        selectedHandIdx = null;
        afterPlayerCast();
      }
      return;
    } else {
      selectedHandIdx = null;
      render();
      return;
    }
  }

  // 1b. Declare blockers: defender taps its units and the attackers they block
  if (isBlockStep()) {
    if (playerIsBlocking()) onBlockHexClick(c, r);
    else {
      const u = engine.getUnitAt(c, r);
      if (u) showInspectorForUnit(u);
    }
    return;
  }

  // If Vex is thinking, allow inspecting units or Leylines only
  if (engine.mode === "ai" && engine.activePlayer === 1) {
    closeCardPreview();
    const u = engine.getUnitAt(c, r);
    if (u) showInspectorForUnit(u);
    else if (LEYLINES.some(l => l.c === c && l.r === r)) showInspectorForLeyline(c, r);
    return;
  }

  // 2. Unit action (Move / Attack)
  if (selectedUnitId !== null && engine.stack.length === 0) {
    const sel = engine.units.find(x => x.id === selectedUnitId);
    if (sel && sel.owner === engine.activePlayer) {
      if (engine.phase === "MOVE") {
        const reach = engine.getReachableHexes(sel).find(h => h.c === c && h.r === r);
        if (reach) {
          pushUndo();
          engine.moveUnit(sel.id, c, r);
          if (sel.moveLeft <= 0) selectedUnitId = null;
          render();
          return;
        }
      } else if (engine.phase === "COMBAT" && engine.combatStep() === "declare") {
        const tgt = engine.getAttackableTargets(sel).find(t => t.c === c && t.r === r);
        if (tgt) {
          pushUndo();
          engine.declareAttack(sel.id, tgt);
          selectedUnitId = null;
          setInspectorVisible(false);
          render();
          return;
        }
      }
    }
  }

  // 3. Select/inspect unit or Leyline on clicked hex
  closeCardPreview();
  const u = engine.getUnitAt(c, r);
  if (u) {
    selectedUnitId = u.id;
    showInspectorForUnit(u);
    render();
  } else if (LEYLINES.some(l => l.c === c && l.r === r)) {
    selectedUnitId = null;
    showInspectorForLeyline(c, r);
    render();
  } else {
    selectedUnitId = null;
    setInspectorVisible(false);
    render();
  }
}

function onBlockHexClick(c, r) {
  const defender = engine.defenderIdx();
  const decls = declaredList();
  const u = engine.getUnitAt(c, r);
  const declHere = u ? decls.find(d => d.attackerId === u.id) : null;

  if (blockSel && blockSel.kind === "blocker") {
    if (declHere && engine.legalBlocksFor(blockSel.id).includes(declHere.attackerId)) {
      engine.assignBlock(blockSel.id, declHere.attackerId);
      blockSel = null;
      render();
      return;
    }
  } else if (blockSel && blockSel.kind === "attacker") {
    if (u && u.owner === defender && engine.legalBlocksFor(u.id).includes(blockSel.id)) {
      engine.assignBlock(u.id, blockSel.id);
      blockSel = null;
      render();
      return;
    }
  }

  if (u && u.owner === defender) {
    const assigned = decls.find(d => d.blockerId === u.id);
    if (assigned && !(blockSel && blockSel.kind === "blocker" && blockSel.id === u.id)) {
      // Tapping an assigned blocker removes its block
      engine.unassignBlock(u.id);
      blockSel = null;
      render();
      return;
    }
    if (engine.legalBlocksFor(u.id).length > 0) {
      blockSel = (blockSel && blockSel.kind === "blocker" && blockSel.id === u.id) ? null : { kind: "blocker", id: u.id };
      showInspectorForUnit(u);
      render();
      return;
    }
  }

  if (declHere) {
    blockSel = (blockSel && blockSel.kind === "attacker" && blockSel.id === u.id) ? null : { kind: "attacker", id: declHere.attackerId };
    showInspectorForUnit(u);
    render();
    return;
  }

  blockSel = null;
  if (u) showInspectorForUnit(u);
  else setInspectorVisible(false);
  render();
}

function showRolls(rolls) {
  for (const roll of rolls || []) showDiceRoll(roll);
}

// Player (attacker) locks in declared attackers.
function confirmPlayerAttackers() {
  if (!engine || engine.phase !== "COMBAT" || engine.combatStep() !== "declare") return;
  if (engine.mode === "ai" && engine.activePlayer !== 0) return;
  if (engine.stack.length > 0) return;
  if (declaredList().length === 0) return;
  selectedUnitId = null;
  selectedHandIdx = null;
  setInspectorVisible(false);
  const beforeBlocks = snapshotForNarration(engine);
  const fin = engine.finishDeclarations();
  noteOpponentStep(beforeBlocks, { defense: true });
  if (!fin.waitingForBlocks) {
    clearUndo(); // Dice RNG revealed -> clear undo stack
  }
  render();
  if (!fin.waitingForBlocks) {
    showRolls(fin.rolls);
  }
}

// Player (defender) locks in blockers; combat resolves.
function confirmPlayerBlocks() {
  if (!playerIsBlocking()) return;
  blockSel = null;
  selectedUnitId = null;
  setInspectorVisible(false);
  const beforeResolve = snapshotForNarration(engine);
  const res = engine.confirmBlocks();
  noteOpponentStep(beforeResolve);
  clearUndo();
  render();
  showRolls(res.rolls);
  if (engine.winner === null && engine.mode === "ai" && engine.activePlayer === 1) scheduleAiTurn();
}

function setInspectorVisible(visible) {
  $("inspector").classList.toggle("hidden", !visible);
  document.body.classList.toggle("insp-open", !!visible);
}

function showInspectorForCard(card, handIdx = null) {
  const img = getCachedImage(card.name);
  $("insp-img-wrap").innerHTML = img ? `<img src="${img}" alt="${escapeHtml(card.name)}" data-card-art="${escapeHtml(card.name)}" />` : "";
  $("insp-meta").innerHTML = `<strong>${card.name}</strong> <span class="insp-sub">(${card.type}${card.cmc ? `, CMC ${card.cmc}` : ""})</span><br/><span class="insp-text">${card.text || ""}</span>`;

  const acts = $("insp-actions");
  acts.innerHTML = "";
  const viewer = getViewingPlayer();
  const canPlay = handIdx !== null && isCardPlayableNow(viewer, card) && !(engine.mode === "ai" && engine.activePlayer === 1 && !waitingForInstantResponse);

  if (canPlay && (card.effect === "counter" || card.effect === "draw")) {
    const castBtn = document.createElement("button");
    castBtn.className = "btn-primary btn-strip-act";
    castBtn.type = "button";
    castBtn.textContent = "Cast";
    castBtn.onclick = () => {
      confirmInstantOrSelfSpell(viewer, handIdx);
      setInspectorVisible(false);
    };
    acts.appendChild(castBtn);
  } else if (canPlay && card.type === "conduit") {
    const playBtn = document.createElement("button");
    playBtn.className = "btn-primary btn-strip-act";
    playBtn.type = "button";
    playBtn.textContent = "Play";
    playBtn.onclick = () => {
      pushUndo();
      const res = engine.playLand(viewer, handIdx);
      if (res.ok) {
        selectedHandIdx = null;
        setInspectorVisible(false);
        render();
      }
    };
    acts.appendChild(playBtn);
  }

  const cancelBtn = document.createElement("button");
  cancelBtn.className = "btn-cancel";
  cancelBtn.type = "button";
  cancelBtn.textContent = "Cancel";
  cancelBtn.onclick = () => {
    selectedHandIdx = null;
    setInspectorVisible(false);
    render();
  };
  acts.appendChild(cancelBtn);

  setInspectorVisible(true);
}

function showInspectorForUnit(u) {
  const img = getCachedImage(u.card.name);
  $("insp-img-wrap").innerHTML = img ? `<img src="${img}" alt="${escapeHtml(u.card.name)}" data-card-art="${escapeHtml(u.card.name)}" />` : "";
  const p = engine.getUnitPower(u), t = engine.getUnitToughness(u);
  const status = [
    u.sick ? "Unsettled" : "Ready",
    u.tapped ? "Spent" : null,
    u.pacified ? "Pacified" : null,
    u.movedDist >= 2 ? "CHARGED (2+)" : null,
  ].filter(Boolean).join(" · ");
  const onLey = u.isCombatant && LEYLINES.some(l => l.c === u.c && l.r === u.r);
  $("insp-meta").innerHTML = `
    <strong>${u.card.name}</strong> <span class="insp-sub">(${engine.players[u.owner].name})</span><br/>
    ${u.isCombatant ? `<strong>${p}/${t - u.damage}</strong> · Move ${u.moveLeft}/${u.move} · Range ${u.range} · ` : ""}<em>${status}</em>
    ${onLey ? '<br/><span class="insp-ley">💎 Holding Wellspring (+1 Spark at turn start)</span>' : ""}
  `;

  const acts = $("insp-actions");
  acts.innerHTML = "";
  if (u.owner === engine.activePlayer && (engine.mode !== "ai" || u.owner === 0) && !u.sick && !u.tapped && !u.pacified && false /* Sparkweaver auto-grants +1 Spark at turn start */ && (engine.phase === "MAIN1" || engine.phase === "MAIN2")) {
    const btn = document.createElement("button");
    btn.className = "btn-accent btn-strip-act";
    btn.type = "button";
    btn.textContent = "+1 Mana";
    btn.onclick = () => { pushUndo(); engine.tapManaDork(u.id); render(); showInspectorForUnit(u); };
    acts.appendChild(btn);
  }
  const closeBtn = document.createElement("button");
  closeBtn.className = "btn-cancel";
  closeBtn.type = "button";
  closeBtn.textContent = "Close";
  closeBtn.onclick = () => {
    selectedUnitId = null;
    setInspectorVisible(false);
    render();
  };
  acts.appendChild(closeBtn);
  setInspectorVisible(true);
}


function showInspectorForLeyline(c, r) {
  const occ = engine.units.find(u => u.isCombatant && u.c === c && u.r === r);
  const who = occ ? `Controlled by ${engine.players[occ.owner].name} (+1 Spark at turn start)` : "Uncontrolled — move a Champion here to claim it!";
  $("insp-img-wrap").innerHTML = '<div class="insp-ley-icon">💎</div>';
  $("insp-meta").innerHTML = `
    <strong>💎 Wellspring (Spark Well)</strong><br/>
    Stand a Champion here at the start of your turn for <strong>+1 bonus Spark</strong> (+2 for both).<br/>
    <span class="insp-ley">${who}</span>
  `;
  const acts = $("insp-actions");
  acts.innerHTML = "";
  const closeBtn = document.createElement("button");
  closeBtn.className = "btn-cancel";
  closeBtn.type = "button";
  closeBtn.textContent = "Close";
  closeBtn.onclick = () => { setInspectorVisible(false); render(); };
  acts.appendChild(closeBtn);
  setInspectorVisible(true);
}

// ---------- Animated dice tray & Pokemon-style Battle Camera ----------
// Shows the d6 Power Pool rolling (tumbling faces) for about a second, then settles on the real results.
const DICE_ROLL_MS = 850;
const DICE_COUNTER_ROLL_MS = 750;
const DICE_HOLD_MS = 1250;
let diceQueue = [];
let diceActive = null; // { roll, timers: [], settledAttack, settledCounter, battleCam }

function dicePipHtml(v) {
  const map = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  const on = new Set(map[v] || []);
  let h = "";
  for (let i = 0; i < 9; i++) h += '<i class="' + (on.has(i) ? "on" : "") + '"></i>';
  return h;
}

function diceFacesHtml(r, settled) {
  return r.dice.map((d) => {
    const face = settled ? d.val : 1 + Math.floor(Math.random() * 6);
    const cls = settled ? (d.crit ? "crit" : d.hit ? "hit" : "miss") : "rolling";
    const label = settled ? (d.crit ? "SHATTER" : d.hit ? "HIT" : "MISS") : "&nbsp;";
    return '<span class="die-wrap"><span class="die ' + cls + '"><span class="pips">' + dicePipHtml(face) + '</span><b>' + face + '</b></span><span class="die-label ' + (settled ? cls : "") + '">' + label + '</span></span>';
  }).join("");
}

function battlePillsHtml(r) {
  if (!r || !r.dice || r.dice.length === 0) return "";
  return r.dice.map((d) => {
    const cls = d.crit ? "crit" : (d.hit ? "hit" : "miss");
    const tag = d.crit ? "SHATTER" : (d.hit ? "HIT" : "MISS");
    return '<span class="b-pill ' + cls + '"><strong>' + d.val + '</strong> ' + tag + '</span>';
  }).join("");
}

function thresholdWords(roll) {
  if (roll.isRanged) return "Ranged · Hits on 4+";
  if (roll.charged) return "Charge! Melee · Hits on 2+";
  return "Melee · Hits on 3+";
}

function resultWords(r) {
  const n = r.dice.length;
  if (n === 0) return "No dice (0 Power)";
  const hits = r.hits || 0;
  let t = hits + " of " + n + " hit · <strong>" + r.dmg + " damage</strong>";
  if (r.crits) t += " · " + r.crits + " Shatter" + (r.crits > 1 ? "s" : "") + " (6 = 2 dmg)";
  if (r.lethal) t += " · ☠ Deathtouch!";
  return t;
}

function renderBattlePlate(elId, name, owner, power, hp, maxHp, badge = "") {
  const el = $(elId);
  if (!el) return;
  const pct = maxHp > 0 ? Math.max(0, Math.min(100, Math.round((hp / maxHp) * 100))) : 0;
  const ownerCls = owner === 0 ? "p-you" : "p-vex";
  const ownerTxt = owner === 0 ? (engine.mode === "ai" ? "YOU" : "P1") : (engine.mode === "ai" ? "VEX" : "P2");
  el.className = "battle-plate " + ownerCls;
  const battleArt = getCachedImage(name);
  el.classList.toggle("has-art", !!battleArt);
  el.innerHTML =
    (battleArt ? '<img class="bp-art" src="' + battleArt + '" alt="" data-card-art="' + escapeHtml(name) + '" />' : '') +
    '<div class="bp-top"><span class="bp-who">' + ownerTxt + '</span>' + (badge ? '<span class="bp-badge">' + escapeHtml(badge) + '</span>' : '') + '</div>' +
    '<div class="bp-name">' + escapeHtml(name) + '</div>' +
    '<div class="bp-bar-wrap"><div class="bp-bar" style="width:' + pct + '%"></div></div>' +
    '<div class="bp-stats"><span>♥ ' + Math.max(0, hp) + '/' + maxHp + '</span>' + (power > 0 ? '<span>⚔ ' + power + '</span>' : '') + '</div>';
}

function diceTrayBusy() {
  return !!diceActive || diceQueue.length > 0;
}

function showDiceRoll(roll) {
  if (!roll) return;
  diceQueue.push(roll);
  if (!diceActive) playNextDice();
}

function clearDiceTimers(a) {
  if (!a) return;
  for (const t of a.timers) { clearInterval(t); clearTimeout(t); }
  a.timers = [];
}

function battleDeathNames(roll) {
  const p = scene3d && roll.fxId != null ? scene3d.pendingAttacks.get(roll.fxId) : null;
  const ev = p ? p.ev : null;
  const names = [];
  if (ev ? ev.defDied : (roll.targetKind === "unit" && roll.targetHpAfter <= 0)) names.push(roll.targetName);
  else if (roll.targetKind === "tower" && roll.targetHpAfter <= 0) names.push(roll.targetName);
  if (ev ? ev.attDied : (roll.counterRoll && roll.attackerHpAfter <= 0)) names.push(roll.attackerName);
  return names;
}

function showBattleDestroyed(roll, deaths) {
  const p = scene3d && roll.fxId != null ? scene3d.pendingAttacks.get(roll.fxId) : null;
  const ev = p ? p.ev : (activeBattleEvent(roll));
  if (scene3d && ev) scene3d.releaseBattleDeaths(ev);
  $("battle-result").textContent = "☠ " + deaths.map(n => n + " was destroyed").join(" · ");
  $("battle-pills").innerHTML = "";
  if (deaths.includes(roll.targetName)) {
    renderBattlePlate("battle-def-plate", roll.targetName, roll.targetOwner ?? (1 - roll.attackerOwner), roll.targetPower ?? 0, 0, roll.targetMaxHp ?? 20, "☠ DESTROYED");
  }
  if (roll.counterRoll && deaths.includes(roll.attackerName) && roll.attackerHpAfter <= 0) {
    const attBadge = roll.charged ? "CHARGE 2+" : (roll.isRanged ? "RANGED 4+" : "ATTACK");
    renderBattlePlate("battle-att-plate", roll.attackerName, roll.attackerOwner, roll.attackerPower ?? roll.attRoll.dice.length, 0, roll.attackerMaxHp ?? 1, "☠ DESTROYED");
  }
}

function activeBattleEvent(roll) {
  return diceActive && diceActive.roll === roll ? diceActive.battleEv : null;
}

function drainBattlePlate(id, name, owner, power, hp, maxHp, badge) {
  const el = $(id);
  const old = el ? el.querySelector(".bp-bar") : null;
  const from = old ? old.style.width : null;
  renderBattlePlate(id, name, owner, power, hp, maxHp, badge);
  const bar = el ? el.querySelector(".bp-bar") : null;
  if (!bar || from == null) return;
  const to = bar.style.width;
  bar.style.transition = "none";
  bar.style.width = from;
  void bar.offsetWidth;
  bar.style.transition = "width 0.55s ease-out 0.16s";
  bar.style.width = to;
}

function playNextDice() {
  const tray = $("dice-tray");
  const bhud = $("battle-hud");
  if (diceQueue.length === 0) {
    diceActive = null;
    return;
  }
  closeCardPreview();
  setInspectorVisible(false);

  const roll = diceQueue.shift();
  const useBattleCam = !!(roll.fxId != null && scene3d && scene3d.enterBattleCamera(roll.fxId));
  const a = { roll, timers: [], settledAttack: false, settledCounter: false, battleCam: useBattleCam };
  if (useBattleCam) {
    const pending = scene3d.pendingAttacks.get(roll.fxId);
    a.battleEv = pending ? pending.ev : null;
  }
  diceActive = a;
  const who = roll.attackerOwner === 0 ? (engine.mode === "ai" ? "You" : "Player 1") : (engine.mode === "ai" ? "Vex" : "Player 2");
  const hasCounter = !!roll.counterRoll;

  if (useBattleCam && bhud) {
    tray.classList.add("hidden");
    document.body.classList.remove("dice-open");
    document.body.classList.add("battle-open");
    bhud.classList.remove("hidden");
    bhud.classList.toggle("ai-roll", roll.attackerOwner === 1);

    const attBadge = roll.charged ? "CHARGE 2+" : (roll.isRanged ? "RANGED 4+" : "ATTACK");
    const defBadge = roll.blocked ? "🛡 BLOCKED" : (roll.targetKind === "tower" ? "CITADEL" : "DEFENDER");
    renderBattlePlate("battle-att-plate", roll.attackerName, roll.attackerOwner, roll.attackerPower ?? roll.attRoll.dice.length, roll.attackerHpBefore ?? 1, roll.attackerMaxHp ?? 1, attBadge);
    renderBattlePlate("battle-def-plate", roll.targetName, roll.targetOwner ?? (1 - roll.attackerOwner), roll.targetPower ?? 0, roll.targetHpBefore ?? 20, roll.targetMaxHp ?? 20, defBadge);

    $("battle-thresh").textContent = roll.attackerName + " → " + roll.targetName + " · " + thresholdWords(roll) + " · 6 = Shatter (2 dmg)";
    $("battle-result").textContent = roll.attackerName + " attacks " + roll.targetName;
    $("battle-pills").innerHTML = "";
    const skipBtn = $("btn-battle-skip");
    if (skipBtn) skipBtn.textContent = "Skip ⏭";
    scene3d.clearBattleDice();

    // Sequential beats: zoom, introduce, roll, read the dice, hit, destroyed (if any), return.
    const T = hasCounter
      ? { zoom: 650, intro: 400, roll: 850, result: 500, hit: 600, cRoll: 700, cResult: 450, cHit: 550, death: 750, back: 650 }
      : { zoom: 750, intro: 600, roll: 1250, result: 800, hit: 1000, cRoll: 0, cResult: 0, cHit: 0, death: 850, back: 700 };
    scene3d.battleCam.returnMs = T.back;
    const deaths = battleDeathNames(roll);

    const beats = [
      [T.zoom, () => { $("battle-result").textContent = roll.attackerName + " attacks " + roll.targetName; }],
      [T.intro, () => {
        $("battle-result").textContent = "Rolling 3D dice…";
        scene3d.rollBattleDice(roll.attRoll.dice, false, T.roll);
        gameAudio.play("diceRoll", { dur: T.roll });
      }],
      [T.roll, () => {
        scene3d.skipBattleDice();
        a.settledAttack = true;
        $("battle-result").innerHTML = resultWords(roll.attRoll);
        $("battle-pills").innerHTML = battlePillsHtml(roll.attRoll);
        gameAudio.play("diceSettle");
      }],
      [T.result, () => {
        $("battle-result").innerHTML = roll.attRoll.dmg > 0
          ? escapeHtml(roll.attackerName) + " hits for <strong>" + roll.attRoll.dmg + " damage</strong>"
          : escapeHtml(roll.attackerName) + " misses";
        drainBattlePlate("battle-def-plate", roll.targetName, roll.targetOwner ?? (1 - roll.attackerOwner), roll.targetPower ?? 0, roll.targetHpAfter ?? 0, roll.targetMaxHp ?? 20, defBadge);
        if (roll.fxId != null && scene3d) scene3d.onAttackDiceSettled(roll.fxId);
      }],
    ];
    if (hasCounter) {
      beats.push(
        [T.hit, () => {
          $("battle-thresh").textContent = "Counter-strike: " + roll.targetName + " → " + roll.attackerName + " · Melee · Hits on 3+";
          $("battle-result").textContent = "Rolling counter-strike…";
          $("battle-pills").innerHTML = "";
          scene3d.rollBattleDice(roll.counterRoll.dice, true, T.cRoll);
          gameAudio.play("diceRoll", { dur: T.cRoll });
        }],
        [T.cRoll, () => {
          scene3d.skipBattleDice();
          a.settledCounter = true;
          $("battle-result").innerHTML = "Counter: " + resultWords(roll.counterRoll);
          $("battle-pills").innerHTML = battlePillsHtml(roll.counterRoll);
          gameAudio.play("diceSettle");
        }],
        [T.cResult, () => {
          $("battle-result").innerHTML = roll.counterRoll.dmg > 0
            ? escapeHtml(roll.targetName) + " strikes back for <strong>" + roll.counterRoll.dmg + " damage</strong>"
            : escapeHtml(roll.targetName) + "'s counter-strike misses";
          drainBattlePlate("battle-att-plate", roll.attackerName, roll.attackerOwner, roll.attackerPower ?? roll.attRoll.dice.length, roll.attackerHpAfter ?? 0, roll.attackerMaxHp ?? 1, attBadge);
          if (roll.fxId != null && scene3d) scene3d.onCounterDiceSettled(roll.fxId);
        }]
      );
    }
    const lastHit = hasCounter ? T.cHit : T.hit;
    const finish = () => {
      a.finalResult = true;
      if (skipBtn) skipBtn.textContent = diceQueue.length > 0 ? "Next ⏭" : "Done ✓";
    };
    if (deaths.length) {
      beats.push([lastHit, () => {
        showBattleDestroyed(roll, deaths);
        finish();
      }]);
      beats.push([T.death, () => endDice(a, false)]);
    } else {
      // No death follows: the hit is the final beat, so a tap during it continues.
      const last = beats[beats.length - 1];
      const hit = last[1];
      last[1] = () => { hit(); finish(); };
      beats.push([lastHit, () => endDice(a, false)]);
    }

    let bi = 0;
    const runBeat = () => {
      if (diceActive !== a || bi >= beats.length) return;
      const [ms, fn] = beats[bi++];
      a.timers.push(setTimeout(() => {
        if (diceActive !== a) return;
        fn();
        if (diceActive === a) runBeat();
      }, ms));
    };
    runBeat();
    return;
  }

  // Fallback compact tray if battle cam was not available
  tray.className = "rolling-tray" + (roll.attackerOwner === 1 ? " ai-roll" : "");
  document.body.classList.add("dice-open");
  tray.innerHTML =
    '<div class="dice-who">' + who + ' attacks</div>' +
    '<div class="dice-title">' + roll.attackerName + ' → ' + roll.targetName + (roll.blocked ? ' 🛡 blocked' + (roll.declaredTargetName ? ' (was → ' + roll.declaredTargetName + ')' : '') : '') + '</div>' +
    '<div class="dice-thresh">' + thresholdWords(roll) + ' · 1d6 per Power · 6 = crit (2 dmg)</div>' +
    '<div class="dice-cols"><div class="dice-col">' +
    '<div class="dice-row" id="dice-att-row">' + diceFacesHtml(roll.attRoll, false) + '</div>' +
    '<div class="dice-sub" id="dice-att-res">Rolling…</div>' +
    '</div>' +
    (hasCounter ? '<div class="dice-counter dice-col hidden" id="dice-counter-block">' +
      '<div class="dice-sub dice-counter-head">Counter-strike: ' + roll.targetName + ' · Melee, hits on 3+</div>' +
      '<div class="dice-row" id="dice-ctr-row">' + diceFacesHtml(roll.counterRoll, false) + '</div>' +
      '<div class="dice-sub" id="dice-ctr-res">Rolling…</div>' +
    '</div>' : "") +
    '</div>' +
    '<div class="dice-dismiss">Tap to dismiss</div>';

  const cycle = (rowId, r) => {
    const row = $(rowId);
    if (row) row.innerHTML = diceFacesHtml(r, false);
  };
  gameAudio.play("diceRoll", { dur: DICE_ROLL_MS });
  const cyc1 = setInterval(() => cycle("dice-att-row", roll.attRoll), 90);
  a.timers.push(cyc1);

  a.timers.push(setTimeout(() => {
    clearInterval(cyc1);
    const row = $("dice-att-row");
    if (row) row.innerHTML = diceFacesHtml(roll.attRoll, true);
    const res = $("dice-att-res");
    if (res) res.innerHTML = resultWords(roll.attRoll);
    tray.classList.add("settled");
    a.settledAttack = true;
    gameAudio.play("diceSettle");
    if (roll.fxId != null && scene3d) scene3d.onAttackDiceSettled(roll.fxId);

    if (hasCounter) {
      a.timers.push(setTimeout(() => {
        const blk = $("dice-counter-block");
        if (blk) blk.classList.remove("hidden");
        const cyc2 = setInterval(() => cycle("dice-ctr-row", roll.counterRoll), 90);
        a.timers.push(cyc2);
        gameAudio.play("diceRoll", { dur: DICE_COUNTER_ROLL_MS });
        a.timers.push(setTimeout(() => {
          clearInterval(cyc2);
          const crow = $("dice-ctr-row");
          if (crow) crow.innerHTML = diceFacesHtml(roll.counterRoll, true);
          const cres = $("dice-ctr-res");
          if (cres) cres.innerHTML = "Counter: " + resultWords(roll.counterRoll);
          a.settledCounter = true;
          gameAudio.play("diceSettle");
          if (roll.fxId != null && scene3d) scene3d.onCounterDiceSettled(roll.fxId);
          scheduleDiceEnd(a);
        }, DICE_COUNTER_ROLL_MS));
      }, 300));
    } else {
      scheduleDiceEnd(a);
    }
  }, DICE_ROLL_MS));
}

function scheduleDiceEnd(a) {
  a.timers.push(setTimeout(() => endDice(a, false), DICE_HOLD_MS));
}

// Finish the current fight: make sure board impacts play, hide or advance to next fight, return camera cleanly.
function endDice(a, hideNow) {
  if (!a || diceActive !== a) return;
  clearDiceTimers(a);
  const roll = a.roll;
  if (roll.fxId != null && scene3d) scene3d.finishAttackFx(roll.fxId);
  if (a.battleCam && scene3d && a.battleEv) scene3d.releaseBattleDeaths(a.battleEv);
  diceActive = null;
  if (hideNow || diceQueue.length === 0) {
    $("dice-tray").classList.add("hidden");
    document.body.classList.remove("dice-open");
    const bhud = $("battle-hud");
    if (bhud) bhud.classList.add("hidden");
    document.body.classList.remove("battle-open");
    if (scene3d) scene3d.exitBattleCamera(false);
  }
  if (diceQueue.length > 0) {
    setTimeout(() => { if (!diceActive) playNextDice(); }, 220);
  } else {
    flushVictory();
    playEndSound();
  }
}

function dismissDiceTray() {
  const a = diceActive;
  if (!a) {
    $("dice-tray").classList.add("hidden");
    document.body.classList.remove("dice-open");
    const bhud = $("battle-hud");
    if (bhud) bhud.classList.add("hidden");
    document.body.classList.remove("battle-open");
    if (scene3d) scene3d.exitBattleCamera(false);
    return;
  }
  // First tap while the fight is still playing skips straight to the settled result.
  if (a.battleCam ? !a.finalResult : (!a.settledAttack || (a.roll.counterRoll && !a.settledCounter))) {
    skipDiceToResult(a);
    return;
  }
  endDice(a, diceQueue.length === 0);
}

function skipDiceToResult(a) {
  clearDiceTimers(a);
  const roll = a.roll;
  a.settledAttack = true;
  if (roll.counterRoll) a.settledCounter = true;

  if (a.battleCam) {
    a.finalResult = true;
    if (scene3d) {
      const ct = scene3d.battleCam.camTween;
      if (ct) {
        ct.update(1);
        scene3d.battleCam.camTween = null;
        if (ct.done) ct.done();
      }
      if (!scene3d.battleDice.length) scene3d.rollBattleDice(roll.attRoll.dice, false, DICE_ROLL_MS);
      scene3d.skipBattleDice();
    }
    const attBadge = roll.charged ? "CHARGE 2+" : (roll.isRanged ? "RANGED 4+" : "ATTACK");
    const defBadge = roll.blocked ? "🛡 BLOCKED" : (roll.targetKind === "tower" ? "CITADEL" : "DEFENDER");
    renderBattlePlate("battle-def-plate", roll.targetName, roll.targetOwner ?? (1 - roll.attackerOwner), roll.targetPower ?? 0, roll.targetHpAfter ?? 0, roll.targetMaxHp ?? 20, defBadge);
    if (roll.counterRoll) {
      renderBattlePlate("battle-att-plate", roll.attackerName, roll.attackerOwner, roll.attackerPower ?? roll.attRoll.dice.length, roll.attackerHpAfter ?? 0, roll.attackerMaxHp ?? 1, attBadge);
      $("battle-result").innerHTML = resultWords(roll.attRoll) + " · Counter: " + resultWords(roll.counterRoll);
      $("battle-pills").innerHTML = battlePillsHtml(roll.attRoll);
    } else {
      $("battle-result").innerHTML = resultWords(roll.attRoll);
      $("battle-pills").innerHTML = battlePillsHtml(roll.attRoll);
    }
    const skipBtn = $("btn-battle-skip");
    if (skipBtn) skipBtn.textContent = diceQueue.length > 0 ? "Next ⏭" : "Done ✓";
  } else {
    const tray = $("dice-tray");
    const row = $("dice-att-row");
    if (row) row.innerHTML = diceFacesHtml(roll.attRoll, true);
    const res = $("dice-att-res");
    if (res) res.innerHTML = resultWords(roll.attRoll);
    tray.classList.add("settled");
    if (roll.counterRoll) {
      const blk = $("dice-counter-block");
      if (blk) blk.classList.remove("hidden");
      const crow = $("dice-ctr-row");
      if (crow) crow.innerHTML = diceFacesHtml(roll.counterRoll, true);
      const cres = $("dice-ctr-res");
      if (cres) cres.innerHTML = "Counter: " + resultWords(roll.counterRoll);
    }
  }
  if (roll.fxId != null && scene3d) scene3d.finishAttackFx(roll.fxId);
  if (a.battleCam && scene3d && a.battleEv) {
    scene3d.releaseBattleDeaths(a.battleEv);
    const deaths = [];
    if (a.battleEv.defDied || (roll.targetKind === "tower" && roll.targetHpAfter <= 0)) deaths.push(roll.targetName);
    if (a.battleEv.attDied) deaths.push(roll.attackerName);
    if (deaths.length) {
      $("battle-result").innerHTML += " · ☠ " + deaths.map(n => escapeHtml(n) + " was destroyed").join(" · ");
    }
  }
  gameAudio.play("diceSettle");
  scheduleDiceEnd(a);
}

function resetDiceTray() {
  if (diceActive) {
    clearDiceTimers(diceActive);
    if (diceActive.battleCam && scene3d && diceActive.battleEv) scene3d.releaseBattleDeaths(diceActive.battleEv);
  }
  diceActive = null;
  diceQueue = [];
  $("dice-tray").classList.add("hidden");
  document.body.classList.remove("dice-open");
  const bhud = $("battle-hud");
  if (bhud) bhud.classList.add("hidden");
  document.body.classList.remove("battle-open");
  if (scene3d) scene3d.exitBattleCamera(true);
}

let pendingVictory = false;
function flushVictory() {
  if (!pendingVictory) return;
  pendingVictory = false;
  if (engine && engine.winner !== null) $("victory-modal").classList.remove("hidden");
}

function resolveStackClick() {
  if (waitingForInstantResponse) {
    passInstantResponse();
    return;
  }
  engine.resolveTopOfStack();
  render();
  if (engine.mode === "ai" && engine.activePlayer === 1 && engine.winner === null) {
    scheduleAiTurn();
  }
}

let aiRollSeqSeen = 0;
function scheduleAiTurn(delayMs) {
  if (aiTimer) clearTimeout(aiTimer);
  if (engine.winner !== null || engine.mode !== "ai" || engine.activePlayer !== 1) return;

  aiTimer = setTimeout(() => {
    if (engine.winner !== null || engine.activePlayer !== 1) return;
    if (diceTrayBusy() && !waitingForInstantResponse) { scheduleAiTurn(); return; }
    clearUndo();
    const prevPhase = engine.phase;
    const prevDiceTs = engine.lastDiceRoll?.ts || 0;
    const before = snapshotForNarration(engine);
    const res = engine.runAiPhaseStep(1);
    const note = noteOpponentStep(before);
    const pendingRolls = ((engine.combatRollSeq || 0) !== aiRollSeqSeen)
      ? ((aiRollSeqSeen = engine.combatRollSeq || 0), (engine.lastCombatRolls || []))
      : (engine.lastDiceRoll && engine.lastDiceRoll.ts !== prevDiceTs ? [engine.lastDiceRoll] : []);
    if (pendingRolls.length > 0) {
      render();
      showRolls(pendingRolls);
    }
    if (res === "blocks") {
      blockSel = null;
      render();
      return; // Pause: the player assigns blockers and confirms
    }

    // 1. Vex cast a spell -> check if Player 1 has a playable Instant!
    if (res === "cast" && engine.stack.length > 0) {
      render();
      if (engine.getPlayableInstants(0).length > 0) {
        waitingForInstantResponse = { kind: "stack" };
        render();
        return; // Pause for Player 1 to respond or tap Let Resolve!
      }
      // Player 1 has no playable instant -> resolve smoothly after a short beat
      aiTimer = setTimeout(() => {
        if (engine.stack.length > 0 && engine.winner === null) {
          const beforeResolve = snapshotForNarration(engine);
          engine.resolveTopOfStack();
          noteOpponentStep(beforeResolve);
          render();
        }
        if (engine.winner === null && engine.activePlayer === 1) scheduleAiTurn(oppNextDelay());
      }, OPP_READ_MS);
      return;
    }

    // 2. Vex just finished MOVE and entered COMBAT -> offer Player 1 an Instant window if they have one!
    if (prevPhase === "MOVE" && engine.phase === "COMBAT" && engine.winner === null) {
      if (engine.getPlayableInstants(0).length > 0) {
        waitingForInstantResponse = { kind: "before_combat" };
        render();
        return;
      }
    }

    render();
    if (engine.winner === null && engine.activePlayer === 1) {
      scheduleAiTurn(oppNextDelay());
    } else if (engine.winner === null && engine.activePlayer === 0) {
      preloadVisibleImages();
      render();
    }
  }, delayMs ?? OPP_START_MS);
}

// Wire up UI events
function updateSoundButton() {
  const b = $("btn-sound");
  if (b) {
    b.innerHTML = gameAudio.muted ? "🔇<span class=\"snd-word\"> Muted</span>" : "🔊<span class=\"snd-word\"> Sound</span>";
    b.classList.toggle("muted", gameAudio.muted);
    b.setAttribute("aria-pressed", gameAudio.muted ? "true" : "false");
    b.title = gameAudio.muted ? "Sound is off. Tap to turn music and effects on" : "Sound is on. Tap to mute music and effects";
  }
  const mb = $("m-btn-sound");
  if (mb) {
    mb.textContent = gameAudio.muted ? "🔇 Muted" : "🔊 Sound";
    mb.setAttribute("aria-pressed", gameAudio.muted ? "true" : "false");
  }
}

window.addEventListener("DOMContentLoaded", () => {
  scene3d = new HexScene3D($("canvas-wrap"), onHexClick);

  // Browsers only allow audio after a user gesture: start music + effects on the first tap/click/key.
  const unlockAudio = () => { gameAudio.unlock(); };
  window.addEventListener("pointerdown", unlockAudio, { capture: true, passive: true });
  window.addEventListener("touchend", unlockAudio, { capture: true, passive: true });
  window.addEventListener("keydown", unlockAudio, { capture: true });
  updateSoundButton();
  const toggleSound = (e) => {
    e.stopPropagation();
    gameAudio.unlock();
    gameAudio.toggleMute();
    updateSoundButton();
  };
  $("btn-sound").addEventListener("click", toggleSound);

  // Mobile menu wiring
  const menuBtn = $("btn-menu");
  const mobileMenu = $("mobile-menu");
  const setMenuOpen = (open) => {
    if (!mobileMenu || !menuBtn) return;
    mobileMenu.classList.toggle("hidden", !open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  };
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setMenuOpen(mobileMenu.classList.contains("hidden"));
    });
    document.addEventListener("click", (e) => {
      if (!mobileMenu.classList.contains("hidden") && !mobileMenu.contains(e.target) && e.target !== menuBtn) {
        setMenuOpen(false);
      }
    });
    $("m-btn-undo").addEventListener("click", () => { performUndo(); setMenuOpen(false); });
    $("m-btn-log").addEventListener("click", () => { $("log-drawer").classList.toggle("hidden"); setMenuOpen(false); });
    $("m-btn-decks").addEventListener("click", () => { $("btn-decks").click(); setMenuOpen(false); });
    $("m-btn-rules").addEventListener("click", () => { $("btn-rules").click(); setMenuOpen(false); });
    $("m-btn-tutorial").addEventListener("click", () => { setMenuOpen(false); openTutorial("menu"); });
    $("m-btn-sound").addEventListener("click", (e) => { toggleSound(e); setMenuOpen(false); });
    $("m-btn-cam").addEventListener("click", () => { scene3d.resetCamera(); setMenuOpen(false); });
  }

  // Helper for automated UI verification (maps hex coords to screen coords for real mouse clicks)
  window.__hexmagic = {
    getEngine: () => engine,
    audio: () => gameAudio.debug(),
    scene: () => scene3d,
    hexToScreen: (c, r) => {
      const v = hexToWorld(c, r);
      v.y = 0.14;
      v.project(scene3d.camera);
      const rect = scene3d.renderer.domElement.getBoundingClientRect();
      return {
        x: rect.left + ((v.x + 1) / 2) * rect.width,
        y: rect.top + ((-v.y + 1) / 2) * rect.height,
      };
    },
  };

  $("btn-next").addEventListener("click", () => {
    if (engine && engine.activePlayer === 0 && !playerIsBlocking()) playerActed();
    if (waitingForInstantResponse) {
      passInstantResponse();
      return;
    }
    if (engine.winner !== null) return;
    if (playerIsBlocking()) {
      confirmPlayerBlocks();
      return;
    }
    if (engine.phase === "COMBAT" && engine.combatStep() === "declare" && declaredList().length > 0 && !(engine.mode === "ai" && engine.activePlayer === 1)) {
      confirmPlayerAttackers();
      return;
    }
    selectedHandIdx = null;
    selectedUnitId = null;
    setInspectorVisible(false);
    if (engine.stack.length > 0) {
      resolveStackClick();
      return;
    }

    const prevPhase = engine.phase;
    pushUndo();

    // Before Player 1's COMBAT, let Vex cast an instant removal/burn if it wants!
    if (engine.mode === "ai" && engine.activePlayer === 0 && prevPhase === "MOVE") {
      engine.nextPhase(); // enters COMBAT
      if (engine.aiMayCastOpponentTurnInstant("before_combat", 1)) {
        clearUndo();
        render();
        if (engine.getPlayableInstants(0).length > 0) {
          waitingForInstantResponse = { kind: "stack" };
          render();
        } else {
          aiTimer = setTimeout(() => {
            while (engine.stack.length > 0 && engine.winner === null) engine.resolveTopOfStack();
            render();
          }, 700);
        }
        return;
      }
      render();
      return;
    }

    // End of Player 1's turn (MAIN2 -> Vex): let Vex cast end-of-turn instant (Opt / Burn)
    if (engine.mode === "ai" && engine.activePlayer === 0 && prevPhase === "MAIN2") {
      if (engine.aiMayCastOpponentTurnInstant("end_of_turn", 1)) {
        clearUndo();
        while (engine.stack.length > 0 && engine.winner === null) engine.resolveTopOfStack();
      }
      clearUndo();
      engine.nextPhase();
      render();
      if (engine.winner === null && engine.activePlayer === 1) {
        scheduleAiTurn();
      }
      return;
    }

    engine.nextPhase();
    render();
    if (engine.mode === "ai" && engine.activePlayer === 1 && engine.winner === null) {
      clearUndo();
      scheduleAiTurn();
    }
  });

  $("btn-resolve-stack").addEventListener("click", resolveStackClick);
  $("btn-undo").addEventListener("click", performUndo);
  $("btn-cam").addEventListener("click", () => scene3d.resetCamera());
  $("dice-tray").addEventListener("click", dismissDiceTray);
  if ($("btn-battle-skip")) $("btn-battle-skip").addEventListener("click", (e) => { e.stopPropagation(); dismissDiceTray(); });
  if ($("battle-bar")) $("battle-bar").addEventListener("click", dismissDiceTray);
  if ($("cp-backdrop")) $("cp-backdrop").addEventListener("click", () => { closeCardPreview(); render(); });

  $("btn-log").addEventListener("click", () => $("log-drawer").classList.toggle("hidden"));
  $("btn-close-log").addEventListener("click", () => $("log-drawer").classList.add("hidden"));

  $("btn-toggle-hand").addEventListener("click", () => {
    const d = $("hand-drawer");
    d.classList.toggle("collapsed");
    $("btn-toggle-hand").textContent = d.classList.contains("collapsed") ? "▲ Show" : "▼ Hide";
  });

  $("btn-close-insp").addEventListener("click", () => $("inspector").classList.add("hidden"));
  $("btn-decks").addEventListener("click", () => {
    $("sel-mode").value = currentMode;
    $("import-status").textContent = "";
    $("import-status").classList.remove("err");
    $("deck-modal").classList.remove("hidden");
  });
  $("btn-rules").addEventListener("click", () => $("rules-modal").classList.remove("hidden"));
  $("btn-tutorial").addEventListener("click", () => openTutorial("menu"));
  setupLaunchScreens();
  $("btn-rematch").addEventListener("click", () => initGame(currentDeck1, currentDeck2, currentMode));
  $("btn-change-decks").addEventListener("click", () => {
    $("victory-modal").classList.add("hidden");
    $("deck-modal").classList.remove("hidden");
  });

  document.querySelectorAll("[data-close]").forEach(btn => {
    btn.addEventListener("click", () => $(btn.dataset.close).classList.add("hidden"));
  });

  const syncDeckDesc = () => {
    const f1 = Object.values(FACTIONS).find(f => f.deckName === $("sel-p1-deck").value);
    const f2 = Object.values(FACTIONS).find(f => f.deckName === $("sel-p2-deck").value);
    if ($("p1-deck-desc") && f1) $("p1-deck-desc").textContent = f1.tagline;
    if ($("p2-deck-desc") && f2) $("p2-deck-desc").textContent = f2.tagline;
  };
  $("sel-p1-deck").addEventListener("change", syncDeckDesc);
  $("sel-p2-deck").addEventListener("change", syncDeckDesc);

  $("btn-start-decks").addEventListener("click", () => {
    currentMode = $("sel-mode").value;
    currentDeck1 = buildDeckFromList(PRESET_DECKS[$("sel-p1-deck").value] || PRESET_DECKS[DEFAULT_P1_DECK]);
    currentDeck2 = buildDeckFromList(PRESET_DECKS[$("sel-p2-deck").value] || PRESET_DECKS[DEFAULT_P2_DECK]);
    $("deck-modal").classList.add("hidden");
    initGame(currentDeck1, currentDeck2, currentMode);
  });

  initGame(currentDeck1, currentDeck2, currentMode);
  document.body.classList.add("splash-open");
});

// ===== Home splash screen + launch tutorial =====
// The splash shows every time the page loads. Pressing Start Game hides it and,
// the first time only, opens the tutorial (unless it was already opened from the splash).
let tutorialIdx = 0;
let tutorialOpenedFromSplash = false;

function tutorialSeen() {
  try { return localStorage.getItem(TUTORIAL_SEEN_KEY) === "1"; } catch (e) { return false; }
}
function markTutorialSeen() {
  try { localStorage.setItem(TUTORIAL_SEEN_KEY, "1"); } catch (e) { /* storage unavailable */ }
}
function splashVisible() {
  const s = $("splash");
  return !!s && !s.classList.contains("gone");
}

function renderTutorialStep() {
  const steps = TUTORIAL_STEPS;
  tutorialIdx = Math.max(0, Math.min(tutorialIdx, steps.length - 1));
  const st = steps[tutorialIdx];
  $("tut-icon").textContent = st.icon || "";
  $("tut-title").textContent = st.title || "";
  $("tut-text").textContent = st.text || "";
  $("tut-count").textContent = `${tutorialIdx + 1} / ${steps.length}`;
  $("tut-dots").innerHTML = steps.map((_, i) => `<i class="${i === tutorialIdx ? "on" : ""}"></i>`).join("");
  $("tut-back").disabled = tutorialIdx === 0;
  const last = tutorialIdx === steps.length - 1;
  $("tut-next").textContent = last ? (splashVisible() ? "▶ Start Game" : "✓ Let's Play") : "Next →";
}

// from: "launch" (after Start, first time) | "splash" (How to Play) | "menu" (replay)
function openTutorial(from) {
  tutorialOpenedFromSplash = from === "splash";
  tutorialIdx = 0;
  renderTutorialStep();
  $("tutorial").classList.remove("hidden");
}

function closeTutorial() {
  $("tutorial").classList.add("hidden");
  markTutorialSeen();
}

function hideSplash() {
  const s = $("splash");
  if (!s || s.classList.contains("gone")) return;
  s.classList.add("leaving");
  setTimeout(() => { s.classList.add("gone"); s.classList.remove("leaving"); document.body.classList.remove("splash-open"); }, 280);
}

function startFromSplash() {
  const firstTime = !tutorialSeen();
  hideSplash();
  if (firstTime) openTutorial("launch");
}

function setupLaunchScreens() {
  $("splash-start").addEventListener("click", startFromSplash);
  $("splash-tutorial").addEventListener("click", () => openTutorial("splash"));
  $("tut-back").addEventListener("click", () => { tutorialIdx--; renderTutorialStep(); });
  $("tut-skip").addEventListener("click", () => closeTutorial());
  $("tut-next").addEventListener("click", () => {
    if (tutorialIdx < TUTORIAL_STEPS.length - 1) {
      tutorialIdx++;
      renderTutorialStep();
      return;
    }
    // Finished the last step
    const startNow = tutorialOpenedFromSplash && splashVisible();
    closeTutorial();
    if (startNow) hideSplash();
  });
  window.addEventListener("keydown", (e) => {
    if ($("tutorial").classList.contains("hidden")) return;
    if (e.key === "Escape") closeTutorial();
    else if (e.key === "ArrowRight") $("tut-next").click();
    else if (e.key === "ArrowLeft" && tutorialIdx > 0) $("tut-back").click();
  });
}


// ---------- Vex action narration (presentation only) ----------
// Each meaningful Vex action stays on screen about 2 seconds, the hint banner says what it just did,
// the hexes involved glow gold/pink, and a short list of this turn's Vex actions stays up
// until the player starts doing things on their own turn.
const OPP_READ_MS = 2000;   // pause after a meaningful action (land, spell, deploy, move, attack, damage)
const OPP_MINOR_MS = 1300;  // pause after a small note (phase change, leyline mana)
const OPP_QUIET_MS = 450;   // steps where nothing visible happened
const OPP_START_MS = 800;   // beat before Vex's first action
let oppNow = "";
let oppFeed = [];          // [{ text, kind }]
let oppHighlights = [];    // [{ c, r, mode }]
let oppLastNote = null;    // { meaningful, events }
let oppFeedVisible = false;
let oppTurnActive = false;
let oppRecap = false;      // Vex's turn ended; keep the list until the player acts
let oppEngineSeen = null;

function resetOpponentFeed() {
  oppNow = "";
  oppFeed = [];
  oppHighlights = [];
  oppLastNote = null;
  oppFeedVisible = false;
  oppTurnActive = false;
  oppRecap = false;
  renderOpponentFeed();
}

function noteOpponentStep(before, opts = {}) {
  if (!engine || !before || engine.mode !== "ai") return null;
  const note = narrateStep(engine, before, opts);
  oppLastNote = note;
  // The list only ever shows Vex's own actions (including blocks Vex makes).
  const evs = note.events.filter(e => e.by !== "you");
  if (opts.defense) {
    // Vex acting on the player's turn (blocking, responding with an instant)
    if (evs.length === 0) return note;
  }
  if (evs.length > 0) {
    for (const e of evs) oppFeed.push(e);
    if (oppFeed.length > 30) oppFeed = oppFeed.slice(-30);
    // The banner shows only the newest action (a hit plus its "destroyed" line); the list keeps them all.
    oppNow = evs.slice(-2).map(e => e.text).join(" ");
    if (oppNow.length > 150) oppNow = evs[evs.length - 1].text;
    const hls = [];
    for (const e of evs) {
      (e.hexes || []).forEach((h, i) => {
        if (!h || h[0] == null) return;
        let mode = "opp";
        if (e.kind === "move" && e.from && i === 1) mode = "oppfrom";
        if ((e.kind === "attack" || e.kind === "cast") && i > 0) mode = "opptarget";
        if (e.kind === "block" && i > 0) mode = "opptarget";
        hls.push({ c: h[0], r: h[1], mode });
      });
    }
    oppHighlights = hls;
    oppFeedVisible = true;
    if (engine.activePlayer === 1) oppTurnActive = true;
    else oppRecap = true;
  } else if (note.after.active !== before.active) {
    // turn changed
  }
  return note;
}

function oppNextDelay() {
  const n = oppLastNote;
  if (!n) return OPP_READ_MS;
  if (n.events.length === 0) {
    // phase change or nothing visible
    return n.after && n.phaseChanged ? OPP_MINOR_MS : OPP_QUIET_MS;
  }
  if (n.events.some(e => e.kind === "damage")) return OPP_MINOR_MS; // dice tray already holds the result ~4.5 s
  return n.meaningful ? OPP_READ_MS : OPP_MINOR_MS;
}

function applyOpponentHighlights(hl) {
  if (!oppFeedVisible || oppHighlights.length === 0) return;
  for (const h of oppHighlights) {
    const key = `${h.c},${h.r}`;
    if (playerIsBlocking() && hl[key]) continue; // keep the block-assignment colours while the player picks blockers
    hl[key] = h.mode;
  }
}

function opponentFeedShouldShow() {
  if (!engine || engine.mode !== "ai") return false;
  if (!oppFeedVisible || oppFeed.length === 0) return false;
  return true;
}

function renderOpponentFeed() {
  const el = $("opp-feed");
  if (!el) return;
  const show = opponentFeedShouldShow();
  el.classList.toggle("hidden", !show);
  if (!show) return;
  const title = $("opp-feed-title");
  const onOppTurn = engine.activePlayer === 1;
  title.textContent = onOppTurn ? "🤖 Vex's turn" : "🤖 Vex's last actions";
  const list = $("opp-feed-list");
  // Show the newest actions, and only whole entries: drop older ones until everything fits (never cut a line).
  let count = Math.min(oppFeed.length, 6);
  const more = $("opp-feed-more");
  const paint = () => {
    const items = oppFeed.slice(-count);
    list.innerHTML = items.map((e, i) => `<li class="${i === items.length - 1 ? "latest" : ""} k-${e.kind}">${escapeHtml(e.text)}</li>`).join("");
    const hiddenN = oppFeed.length - count;
    if (more) {
      more.textContent = hiddenN > 0 ? `+${hiddenN} earlier` : "";
      more.classList.toggle("hidden", hiddenN === 0);
    }
  };
  paint();
  while (count > 1 && list.scrollHeight > list.clientHeight + 1) { count--; paint(); }
}

// If a painted image cannot be loaded, retain the original SVG artwork.
document.addEventListener("error", (event) => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement) || !img.dataset.cardArt || img.dataset.fallback) return;
  const card = BUILTIN_CARDS[img.dataset.cardArt];
  if (!card) return;
  img.dataset.fallback = "1";
  img.src = generateSvgCardArt(card);
}, true);

function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
}

// Called on every render: notice turn changes and hide the recap once the player acts.
let oppActiveSeen = null;
function updateOpponentFeedLifecycle() {
  if (!engine) return;
  if (oppEngineSeen !== engine) { oppEngineSeen = engine; oppActiveSeen = engine.activePlayer; }
  if (engine.activePlayer !== oppActiveSeen) {
    if (engine.activePlayer === 1) {
      // Vex's turn begins: fresh list for this turn
      oppFeed = [];
      oppNow = "";
      oppHighlights = [];
      oppFeedVisible = false;
      oppRecap = false;
      oppTurnActive = true;
    } else {
      // Vex's turn ended: keep the list up as a recap until the player acts
      oppTurnActive = false;
      if (oppFeed.length > 0) { oppRecap = true; oppFeedVisible = true; }
      oppHighlights = [];
    }
    oppActiveSeen = engine.activePlayer;
  }
  renderOpponentFeed();
}

function playerActed() {
  if (oppRecap && engine && engine.activePlayer === 0) {
    oppFeedVisible = false;
    oppHighlights = [];
    oppRecap = false;
    renderOpponentFeed();
  }
}
