// HexMagic UI & Game Loop Controller
import { buildPreconDeck, fetchScryfallCard, getCachedImage, importMoxfieldList } from "./cards.js";
import { HexMagicEngine } from "./engine.js";
import { HexScene3D } from "./scene3d.js";

let engine = null;
let scene3d = null;
let selectedHandIdx = null;
let selectedUnitId = null;
let aiTimer = null;
let diceHideTimer = null;
let currentDeck1 = buildPreconDeck("Gruul Aggro");
let currentDeck2 = buildPreconDeck("Azorius Control");
let currentMode = "ai";

const $ = (id) => document.getElementById(id);

function initGame(deck1, deck2, mode) {
  if (aiTimer) clearTimeout(aiTimer);
  selectedHandIdx = null;
  selectedUnitId = null;
  engine = new HexMagicEngine(deck1, deck2, mode);
  $("victory-modal").classList.add("hidden");
  $("dice-tray").classList.add("hidden");
  $("inspector").classList.add("hidden");
  $("btn-mode").textContent = mode === "ai" ? "🤖 vs AI" : "👥 Hotseat";
  $("p2-name").textContent = mode === "ai" ? "AI Tower" : "P2 Tower";
  preloadVisibleImages();
  render();
}

function getViewingPlayer() {
  if (engine.mode === "ai") return 0;
  // In hotseat, if stack has priority for opponent, let them view their hand to cast Instants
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
    if (card && card.type !== "land") {
      const targets = engine.getValidSpellTargets(viewer, card);
      for (const t of targets) {
        if (t.c != null) {
          const mode = (card.type === "creature" || card.type === "planeswalker" || card.type === "artifact" || (card.type === "enchantment" && card.effect === "anthem"))
            ? "deploy" : "spell";
          hl[`${t.c},${t.r}`] = mode;
        }
      }
    }
    return hl;
  }

  // 2. Unit selected on board
  if (selectedUnitId !== null) {
    const u = engine.units.find(x => x.id === selectedUnitId);
    if (u) {
      hl[`${u.c},${u.r}`] = "selected";
      if (u.owner === engine.activePlayer && engine.stack.length === 0) {
        if (engine.phase === "MOVE") {
          for (const h of engine.getReachableHexes(u)) hl[`${h.c},${h.r}`] = "move";
        } else if (engine.phase === "COMBAT") {
          for (const t of engine.getAttackableTargets(u)) hl[`${t.c},${t.r}`] = "attack";
        }
      }
    }
  }
  return hl;
}

function showHint(msg) {
  const el = $("hint-banner");
  if (!msg) { el.classList.add("hidden"); return; }
  el.textContent = msg;
  el.classList.remove("hidden");
}

function render() {
  const p1 = engine.players[0];
  const p2 = engine.players[1];

  $("p1-hp").textContent = Math.max(0, p1.hp);
  $("p1-mana").textContent = `${p1.mana}/${p1.lands + p1.manaRocks}`;
  $("p2-hp").textContent = Math.max(0, p2.hp);
  $("p2-mana").textContent = `${p2.mana}/${p2.lands + p2.manaRocks}`;

  $("p1-pill").classList.toggle("active-turn", engine.activePlayer === 0);
  $("p2-pill").classList.toggle("active-turn", engine.activePlayer === 1);

  $("turn-label").textContent = `Turn ${engine.turn} · ${engine.players[engine.activePlayer].name}`;
  document.querySelectorAll("#phase-pills span").forEach(sp => {
    sp.classList.toggle("active", sp.dataset.p === engine.phase);
  });

  // Next phase button label
  const nextBtn = $("btn-next");
  if (engine.mode === "ai" && engine.activePlayer === 1) {
    nextBtn.textContent = "AI Thinking...";
    nextBtn.disabled = true;
  } else {
    nextBtn.disabled = false;
    nextBtn.textContent = engine.phase === "MAIN2" ? "End Turn ↻" : "Next Phase →";
  }

  // Stack panel
  const stackEl = $("stack-panel");
  if (engine.stack.length > 0) {
    stackEl.classList.remove("hidden");
    $("stack-items").innerHTML = engine.stack.slice().reverse().map((s, i) => `
      <div class="stack-item">
        <span>${i === 0 ? "▶ " : ""}${s.card.name}</span>
        <span style="color:#c084fc">${engine.players[s.caster].name}</span>
      </div>
    `).join("");
  } else {
    stackEl.classList.add("hidden");
  }

  // Log
  $("log-lines").innerHTML = engine.log.slice(0, 12).map(l => `<div>${l}</div>`).join("");

  // Contextual hint
  const viewer = getViewingPlayer();
  if (selectedHandIdx !== null) {
    const c = engine.players[viewer].hand[selectedHandIdx];
    showHint(c ? `Casting ${c.name}: Tap a highlighted hex to target (or tap card again to cancel).` : "");
  } else if (engine.stack.length > 0) {
    showHint("Spell on Stack! Respond with an Instant or tap Resolve Top.");
  } else if (engine.activePlayer === viewer && engine.phase === "MOVE") {
    showHint("Movement Phase: Tap a friendly unit, then tap a green hex (Move 2).");
  } else if (engine.activePlayer === viewer && engine.phase === "COMBAT") {
    showHint("Combat Phase: Tap a ready unit, then tap an orange target to roll d6s!");
  } else {
    showHint("");
  }

  renderHand();
  scene3d.syncState(engine, computeHighlights());

  // Victory check
  if (engine.winner !== null) {
    $("victory-title").textContent = `🏆 ${engine.players[engine.winner].name} Wins!`;
    $("victory-sub").textContent = `Enemy Tower destroyed on Turn ${engine.turn}.`;
    $("victory-modal").classList.remove("hidden");
  }
}

function renderHand() {
  const viewer = getViewingPlayer();
  const p = engine.players[viewer];
  $("hand-title").textContent = `${p.name} Hand (${p.hand.length}) · Mana: ${p.mana}`;

  const wrap = $("hand-cards");
  wrap.innerHTML = "";
  p.hand.forEach((card, idx) => {
    const tile = document.createElement("div");
    tile.className = "card-tile";

    const canPlayLand = card.type === "land" && viewer === engine.activePlayer && !p.landPlayedThisTurn && (engine.phase === "MAIN1" || engine.phase === "MAIN2") && engine.stack.length === 0;
    const isInstant = card.type === "instant";
    const canCast = card.type !== "land" && p.mana >= card.cmc &&
      (isInstant || (viewer === engine.activePlayer && (engine.phase === "MAIN1" || engine.phase === "MAIN2") && engine.stack.length === 0)) &&
      engine.getValidSpellTargets(viewer, card).length > 0;

    if (canPlayLand || canCast) tile.classList.add("playable");
    if (selectedHandIdx === idx) tile.classList.add("selected");

    const imgUrl = getCachedImage(card.name);
    const pt = card.type === "creature" ? `${card.power}/${card.toughness}` : (card.type === "planeswalker" ? `PW ${card.loyalty}` : "");

    tile.innerHTML = `
      ${imgUrl ? `<img class="c-art" src="${imgUrl}" alt="" />` : ""}
      <div class="c-top">
        <div class="c-name">${card.name}</div>
        ${card.type !== "land" ? `<div class="c-cost">${card.cmc}</div>` : ""}
      </div>
      <div class="c-bot">
        <span class="c-type">${card.type}</span>
        ${pt ? `<span class="c-pt">${pt}</span>` : ""}
      </div>
    `;

    tile.addEventListener("click", () => onHandCardClick(idx));
    wrap.appendChild(tile);
  });
}

function showInspector(card, unit = null) {
  const insp = $("inspector");
  insp.classList.remove("hidden");
  const imgUrl = getCachedImage(card.name);
  $("insp-img-wrap").innerHTML = imgUrl ? `<img src="${imgUrl}" alt="${card.name}" />` : "";
  if (!imgUrl) {
    fetchScryfallCard(card.name).then(res => {
      if (res.imageUrl && !insp.classList.contains("hidden")) {
        $("insp-img-wrap").innerHTML = `<img src="${res.imageUrl}" alt="${card.name}" />`;
      }
    });
  }

  let statsHtml = `<strong>${card.name}</strong> (${card.type}, CMC ${card.cmc})<br/>`;
  if (unit && unit.isCombatant) {
    const p = engine.getUnitPower(unit), t = engine.getUnitToughness(unit);
    statsHtml += `P/T: ${p}/${t - unit.damage} · Move: ${unit.moveLeft}/${unit.move} · Range: ${unit.range}<br/>`;
    if (unit.keywords.length) statsHtml += `Keywords: ${unit.keywords.join(", ")}<br/>`;
    if (unit.sick) statsHtml += `<em>Summoning Sick</em><br/>`;
    if (unit.movedDist >= 2) statsHtml += `<span style="color:#facc15">⚡ CHARGED (2+ to hit!)</span><br/>`;
  } else {
    statsHtml += `${card.text || ""}`;
  }
  $("insp-meta").innerHTML = statsHtml;

  const act = $("insp-actions");
  act.innerHTML = "";
  if (unit && unit.owner === engine.activePlayer && !unit.sick && !unit.tapped && unit.keywords.includes("mana_dork")) {
    const btn = document.createElement("button");
    btn.className = "btn-mini";
    btn.textContent = "💧 Tap for +1 Mana";
    btn.onclick = () => { engine.tapManaDork(unit.id); render(); showInspector(card, unit); };
    act.appendChild(btn);
  }
}

function showDiceTray(roll) {
  const el = $("dice-tray");
  const fmtDie = (d) => `<div class="die ${d.crit ? "crit" : d.hit ? "hit" : ""}">${d.val}${d.crit ? "★" : ""}</div>`;
  let html = `
    <div class="dice-title">🎲 ${roll.attackerName} → ${roll.targetName} ${roll.charged ? "⚡ CHARGE (2+)" : roll.isRanged ? "◎ RANGED (4+)" : "(3+)"}</div>
    <div class="dice-row">${roll.attRoll.dice.map(fmtDie).join("")}</div>
    <div class="dice-sub"><strong>${roll.attRoll.dmg} Damage</strong> (${roll.attRoll.hits} hits${roll.attRoll.crits ? `, ${roll.attRoll.crits} crit!` : ""})</div>
  `;
  if (roll.counterRoll) {
    html += `
      <div class="dice-sub" style="margin-top:6px;color:#fca5a5">Counter-Strike (3+):</div>
      <div class="dice-row">${roll.counterRoll.dice.map(fmtDie).join("")}</div>
      <div class="dice-sub"><strong>${roll.counterRoll.dmg} Counter Damage</strong></div>
    `;
  }
  el.innerHTML = html;
  el.classList.remove("hidden");
  if (diceHideTimer) clearTimeout(diceHideTimer);
  diceHideTimer = setTimeout(() => el.classList.add("hidden"), 4500);
}

function onHandCardClick(idx) {
  const viewer = getViewingPlayer();
  const card = engine.players[viewer].hand[idx];
  if (!card) return;
  showInspector(card);

  if (card.type === "land") {
    const res = engine.playLand(viewer, idx);
    if (!res.ok) showHint(res.reason);
    selectedHandIdx = null;
    render();
    return;
  }

  // Toggle selection
  if (selectedHandIdx === idx) {
    selectedHandIdx = null;
    render();
    return;
  }

  // Immediate self/stack spells (Counterspell, Opt)
  if (card.effect === "counter" || card.effect === "draw") {
    const res = engine.castSpell(viewer, idx, { kind: card.effect === "counter" ? "stack" : "self" });
    if (!res.ok) { showHint(res.reason); return; }
    selectedHandIdx = null;
    engine.aiMayRespondToStack();
    render();
    return;
  }

  const targets = engine.getValidSpellTargets(viewer, card);
  if (targets.length === 0) {
    showHint(`No valid target in Arcane Relay / Deployment Zone for ${card.name}.`);
    return;
  }
  selectedUnitId = null;
  selectedHandIdx = idx;
  render();
}

function onHexClick(c, r) {
  if (engine.winner !== null) return;
  const viewer = getViewingPlayer();

  // 1. Casting a selected spell from hand
  if (selectedHandIdx !== null) {
    const card = engine.players[viewer].hand[selectedHandIdx];
    const targets = engine.getValidSpellTargets(viewer, card);
    const match = targets.find(t => t.c === c && t.r === r);
    if (match) {
      const res = engine.castSpell(viewer, selectedHandIdx, match);
      if (!res.ok) showHint(res.reason);
      else engine.aiMayRespondToStack();
      selectedHandIdx = null;
      render();
      return;
    } else {
      selectedHandIdx = null;
      render();
      return;
    }
  }

  // 2. Unit action (Move or Attack)
  if (selectedUnitId !== null && engine.activePlayer === viewer && engine.stack.length === 0) {
    const u = engine.units.find(x => x.id === selectedUnitId);
    if (u && u.owner === viewer) {
      if (engine.phase === "MOVE") {
        const mv = engine.moveUnit(u.id, c, r);
        if (mv.ok) {
          if (u.moveLeft <= 0) selectedUnitId = null;
          render();
          return;
        }
      } else if (engine.phase === "COMBAT") {
        const tgts = engine.getAttackableTargets(u);
        const hitTgt = tgts.find(t => t.c === c && t.r === r);
        if (hitTgt) {
          const res = engine.attackTarget(u.id, hitTgt);
          if (res.ok && res.roll) showDiceTray(res.roll);
          selectedUnitId = null;
          render();
          return;
        }
      }
    }
  }

  // 3. Select/inspect unit on hex
  const unit = engine.getUnitAt(c, r);
  if (unit) {
    selectedUnitId = unit.id;
    showInspector(unit.card, unit);
  } else {
    selectedUnitId = null;
    $("inspector").classList.add("hidden");
  }
  render();
}

function scheduleAiIfNeeded() {
  if (aiTimer) clearTimeout(aiTimer);
  if (engine.winner !== null || engine.mode !== "ai" || engine.activePlayer !== 1) return;
  aiTimer = setTimeout(() => {
    const res = engine.runAiPhaseStep();
    if (engine.lastDiceRoll && Date.now() - engine.lastDiceRoll.ts < 300) {
      showDiceTray(engine.lastDiceRoll);
    }
    preloadVisibleImages();
    render();
    if (engine.winner === null && engine.activePlayer === 1) {
      // Slightly longer pause when AI puts a spell on the stack so player can respond!
      aiTimer = setTimeout(scheduleAiIfNeeded, res === "cast" ? 950 : 480);
    }
  }, 420);
}

// Wire buttons
window.addEventListener("DOMContentLoaded", () => {
  scene3d = new HexScene3D($("canvas-wrap"), onHexClick);

  $("btn-next").addEventListener("click", () => {
    selectedHandIdx = null;
    selectedUnitId = null;
    engine.nextPhase();
    preloadVisibleImages();
    render();
    scheduleAiIfNeeded();
  });

  $("btn-resolve-stack").addEventListener("click", () => {
    engine.resolveTopOfStack();
    preloadVisibleImages();
    render();
    scheduleAiIfNeeded();
  });

  $("btn-mode").addEventListener("click", () => {
    currentMode = currentMode === "ai" ? "hotseat" : "ai";
    initGame(currentDeck1, currentDeck2, currentMode);
  });

  $("btn-cam").addEventListener("click", () => {
    scene3d.resetCamera(window.innerWidth < window.innerHeight);
  });

  $("btn-toggle-hand").addEventListener("click", () => {
    const d = $("hand-drawer");
    d.classList.toggle("collapsed");
    $("btn-toggle-hand").textContent = d.classList.contains("collapsed") ? "▲ Show" : "▼ Hide";
  });

  $("btn-close-insp").addEventListener("click", () => {
    $("inspector").classList.add("hidden");
  });

  $("btn-decks").addEventListener("click", () => $("deck-modal").classList.remove("hidden"));
  $("btn-rules").addEventListener("click", () => $("rules-modal").classList.remove("hidden"));
  $("btn-rematch").addEventListener("click", () => initGame(currentDeck1, currentDeck2, currentMode));

  document.querySelectorAll("[data-close]").forEach(btn => {
    btn.addEventListener("click", () => $(btn.dataset.close).classList.add("hidden"));
  });

  $("btn-start-decks").addEventListener("click", async () => {
    const status = $("import-status");
    const btn = $("btn-start-decks");
    btn.disabled = true;
    try {
      const p1Txt = $("txt-p1-import").value.trim();
      const p2Txt = $("txt-p2-import").value.trim();
      if (p1Txt) {
        currentDeck1 = await importMoxfieldList(p1Txt, (i, n, name) => {
          status.textContent = `Importing P1 (${i}/${n}): ${name}...`;
        });
      } else {
        currentDeck1 = buildPreconDeck($("sel-p1-deck").value);
      }
      if (p2Txt) {
        currentDeck2 = await importMoxfieldList(p2Txt, (i, n, name) => {
          status.textContent = `Importing P2 (${i}/${n}): ${name}...`;
        });
      } else {
        currentDeck2 = buildPreconDeck($("sel-p2-deck").value);
      }
      if (currentDeck1.length < 7 || currentDeck2.length < 7) {
        status.textContent = "Each deck needs at least 7 cards.";
        btn.disabled = false;
        return;
      }
      status.textContent = "";
      $("deck-modal").classList.add("hidden");
      initGame(currentDeck1, currentDeck2, currentMode);
    } catch (e) {
      status.textContent = "Import error: " + e.message;
    } finally {
      btn.disabled = false;
    }
  });

  initGame(currentDeck1, currentDeck2, currentMode);
});
