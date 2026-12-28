// HexMagic Card Database, Scryfall Fetcher & Moxfield Deck Parser

export const BUILTIN_CARDS = {
  // Lands
  Forest: { name: "Forest", type: "land", cmc: 0, colors: ["G"], text: "Tap: Add {G}.", archetype: "land" },
  Mountain: { name: "Mountain", type: "land", cmc: 0, colors: ["R"], text: "Tap: Add {R}.", archetype: "land" },
  Island: { name: "Island", type: "land", cmc: 0, colors: ["U"], text: "Tap: Add {U}.", archetype: "land" },
  Plains: { name: "Plains", type: "land", cmc: 0, colors: ["W"], text: "Tap: Add {W}.", archetype: "land" },
  Swamp: { name: "Swamp", type: "land", cmc: 0, colors: ["B"], text: "Tap: Add {B}.", archetype: "land" },

  // Gruul Aggro
  "Llanowar Elves": { name: "Llanowar Elves", type: "creature", cmc: 1, power: 1, toughness: 1, keywords: ["mana_dork"], range: 1, move: 2, colors: ["G"], text: "Tap: Add {G}.", archetype: "mage" },
  "Goblin Guide": { name: "Goblin Guide", type: "creature", cmc: 1, power: 2, toughness: 2, keywords: ["haste"], range: 1, move: 2, colors: ["R"], text: "Haste", archetype: "warrior" },
  "Monastery Swiftspear": { name: "Monastery Swiftspear", type: "creature", cmc: 1, power: 1, toughness: 2, keywords: ["haste"], range: 1, move: 2, colors: ["R"], text: "Haste", archetype: "warrior" },
  "Elvish Archers": { name: "Elvish Archers", type: "creature", cmc: 2, power: 2, toughness: 1, keywords: ["first_strike", "ranged"], range: 2, move: 2, colors: ["G"], text: "First strike, Ranged (2)", archetype: "archer" },
  "Kird Ape": { name: "Kird Ape", type: "creature", cmc: 1, power: 2, toughness: 3, keywords: [], range: 1, move: 2, colors: ["R"], text: "2/3 Beast", archetype: "beast" },
  "Watchwolf": { name: "Watchwolf", type: "creature", cmc: 2, power: 3, toughness: 3, keywords: [], range: 1, move: 2, colors: ["G", "W"], text: "3/3 Wolf", archetype: "beast" },
  "Gruul Spellbreaker": { name: "Gruul Spellbreaker", type: "creature", cmc: 3, power: 3, toughness: 3, keywords: ["haste", "trample"], range: 1, move: 2, colors: ["R", "G"], text: "Haste, Trample", archetype: "beast" },
  "Shivan Dragon": { name: "Shivan Dragon", type: "creature", cmc: 6, power: 5, toughness: 5, keywords: ["flying"], range: 1, move: 3, colors: ["R"], text: "Flying (Move 3)", archetype: "flyer" },
  "Lightning Bolt": { name: "Lightning Bolt", type: "instant", cmc: 1, effect: "burn", dmg: 3, colors: ["R"], text: "Deal 3 damage to target unit or Tower (Arcane Relay).", archetype: "spell" },
  "Giant Growth": { name: "Giant Growth", type: "instant", cmc: 1, effect: "pump", bonus: 3, colors: ["G"], text: "Target friendly unit gets +3/+3 until end of turn.", archetype: "spell" },
  "Rancor": { name: "Rancor", type: "enchantment", cmc: 1, effect: "aura_pump", bonusP: 2, grants: ["trample"], colors: ["G"], text: "Aura: Target friendly unit gets +2/+0 and Trample.", archetype: "shrine" },

  // Azorius Control
  "Wall of Omens": { name: "Wall of Omens", type: "creature", cmc: 2, power: 0, toughness: 4, keywords: ["defender", "cantrip"], range: 1, move: 0, colors: ["W"], text: "Defender (Move 0). ETB: Draw a card.", archetype: "wall" },
  "Cloudkin Seer": { name: "Cloudkin Seer", type: "creature", cmc: 3, power: 2, toughness: 1, keywords: ["flying", "cantrip"], range: 1, move: 2, colors: ["U"], text: "Flying. ETB: Draw a card.", archetype: "flyer" },
  "Prodigal Sorcerer": { name: "Prodigal Sorcerer", type: "creature", cmc: 3, power: 1, toughness: 1, keywords: ["ranged"], range: 2, move: 2, colors: ["U"], text: "Ranged (2) Wizard", archetype: "mage" },
  "Serra Angel": { name: "Serra Angel", type: "creature", cmc: 5, power: 4, toughness: 4, keywords: ["flying", "vigilance"], range: 1, move: 2, colors: ["W"], text: "Flying, Vigilance", archetype: "flyer" },
  "Baneslayer Angel": { name: "Baneslayer Angel", type: "creature", cmc: 5, power: 5, toughness: 5, keywords: ["flying", "first_strike", "lifelink"], range: 1, move: 2, colors: ["W"], text: "Flying, First strike, Lifelink", archetype: "flyer" },
  "Opt": { name: "Opt", type: "instant", cmc: 1, effect: "draw", count: 1, colors: ["U"], text: "Draw a card.", archetype: "spell" },
  "Swords to Plowshares": { name: "Swords to Plowshares", type: "instant", cmc: 1, effect: "exile_creature", colors: ["W"], text: "Exile target enemy unit; its owner's Tower gains life equal to its power (max 20).", archetype: "spell" },
  "Counterspell": { name: "Counterspell", type: "instant", cmc: 2, effect: "counter", colors: ["U"], text: "Counter top spell on the Stack (Global range).", archetype: "spell" },
  "Pacifism": { name: "Pacifism", type: "enchantment", cmc: 2, effect: "pacify", colors: ["W"], text: "Aura: Target enemy unit cannot move or attack.", archetype: "shrine" },
  "Wrath of God": { name: "Wrath of God", type: "sorcery", cmc: 4, effect: "aoe_wrath", radius: 2, colors: ["W"], text: "Destroy all units within 2 hexes of target hex (Arcane Relay).", archetype: "spell" },
  "Glorious Anthem": { name: "Glorious Anthem", type: "enchantment", cmc: 3, effect: "anthem", colors: ["W"], text: "Shrine: Friendly units get +1/+1.", archetype: "shrine" },

  // Rakdos Midrange
  "Typhoid Rats": { name: "Typhoid Rats", type: "creature", cmc: 1, power: 1, toughness: 1, keywords: ["deathtouch"], range: 1, move: 2, colors: ["B"], text: "Deathtouch", archetype: "beast" },
  "Vampire Nighthawk": { name: "Vampire Nighthawk", type: "creature", cmc: 3, power: 2, toughness: 3, keywords: ["flying", "deathtouch", "lifelink"], range: 1, move: 2, colors: ["B"], text: "Flying, Deathtouch, Lifelink", archetype: "flyer" },
  "Murderous Rider": { name: "Murderous Rider", type: "creature", cmc: 3, power: 2, toughness: 3, keywords: ["lifelink"], range: 1, move: 2, colors: ["B"], text: "Lifelink", archetype: "warrior" },
  "Hellrider": { name: "Hellrider", type: "creature", cmc: 4, power: 3, toughness: 3, keywords: ["haste"], range: 1, move: 2, colors: ["R"], text: "Haste", archetype: "warrior" },
  "Shock": { name: "Shock", type: "instant", cmc: 1, effect: "burn", dmg: 2, colors: ["R"], text: "Deal 2 damage to target unit or Tower (Arcane Relay).", archetype: "spell" },
  "Doom Blade": { name: "Doom Blade", type: "instant", cmc: 2, effect: "destroy_creature", colors: ["B"], text: "Destroy target enemy unit (Arcane Relay).", archetype: "spell" },
  "Sol Ring": { name: "Sol Ring", type: "artifact", cmc: 1, effect: "mana_rock", manaAmt: 2, colors: [], text: "Relic: Grants +2 mana each turn.", archetype: "relic" },
  "Chandra, Torch of Defiance": { name: "Chandra, Torch of Defiance", type: "planeswalker", cmc: 4, loyalty: 4, power: 2, toughness: 4, range: 2, move: 1, keywords: ["ranged"], colors: ["R"], text: "Planeswalker (4 Loyalty). Forward deploy & Arcane Relay. Range 2.", archetype: "planeswalker" },
};

export const PRECON_DECKS = {
  "Gruul Aggro": [
    ["Forest", 11], ["Mountain", 11],
    ["Llanowar Elves", 4], ["Goblin Guide", 4], ["Monastery Swiftspear", 3],
    ["Kird Ape", 4], ["Elvish Archers", 4], ["Watchwolf", 4],
    ["Gruul Spellbreaker", 4], ["Shivan Dragon", 2],
    ["Lightning Bolt", 4], ["Giant Growth", 3], ["Rancor", 2],
  ],
  "Azorius Control": [
    ["Island", 12], ["Plains", 12],
    ["Wall of Omens", 4], ["Cloudkin Seer", 4], ["Prodigal Sorcerer", 4],
    ["Serra Angel", 3], ["Baneslayer Angel", 2],
    ["Opt", 4], ["Swords to Plowshares", 4], ["Counterspell", 4],
    ["Pacifism", 3], ["Wrath of God", 2], ["Glorious Anthem", 2],
  ],
  "Rakdos Midrange": [
    ["Swamp", 12], ["Mountain", 11],
    ["Typhoid Rats", 4], ["Goblin Guide", 4], ["Elvish Archers", 3],
    ["Vampire Nighthawk", 4], ["Murderous Rider", 4], ["Hellrider", 3],
    ["Chandra, Torch of Defiance", 2], ["Shivan Dragon", 2],
    ["Lightning Bolt", 4], ["Shock", 3], ["Doom Blade", 4],
  ],
};

// Scryfall cache (card name -> { imageUrl, parsedCard })
const scryfallCache = new Map();

export function getCachedImage(name) {
  return scryfallCache.get(name.toLowerCase())?.imageUrl || null;
}

export async function fetchScryfallCard(name) {
  const key = name.toLowerCase().trim();
  if (scryfallCache.has(key)) return scryfallCache.get(key);
  try {
    const res = await fetch(`https://api.scryfall.com/cards/named?fuzzy=${encodeURIComponent(name)}`);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const imageUrl = data.image_uris?.normal || data.card_faces?.[0]?.image_uris?.normal || null;
    const parsed = scryfallToHexCard(data);
    const entry = { imageUrl, parsed, raw: data };
    scryfallCache.set(key, entry);
    return entry;
  } catch {
    const entry = { imageUrl: null, parsed: null };
    scryfallCache.set(key, entry);
    return entry;
  }
}

function scryfallToHexCard(data) {
  const name = data.name;
  if (BUILTIN_CARDS[name]) return { ...BUILTIN_CARDS[name], keywords: [...(BUILTIN_CARDS[name].keywords || [])] };
  const card = scryfallToHexCardInner(data);
  // Presentation-only: lets the 3D view pick a figure that matches the creature type.
  if (card && data.type_line) card.typeLine = data.type_line;
  return card;
}

function scryfallToHexCardInner(data) {

  const tl = (data.type_line || "").toLowerCase();
  const oracle = (data.oracle_text || "").toLowerCase();
  const cmc = Math.max(0, Math.round(data.cmc || 0));
  const colors = data.colors || [];

  if (tl.includes("land")) {
    return { name, type: "land", cmc: 0, colors, text: data.oracle_text || "Land", archetype: "land" };
  }

  if (tl.includes("planeswalker")) {
    const loy = parseInt(data.loyalty, 10) || 4;
    return {
      name, type: "planeswalker", cmc, loyalty: loy, power: 2, toughness: loy,
      range: 2, move: 1, keywords: ["ranged"], colors, text: data.oracle_text || "Planeswalker", archetype: "planeswalker"
    };
  }

  if (tl.includes("creature")) {
    const power = Math.max(0, parseInt(data.power, 10) || 1);
    const toughness = Math.max(1, parseInt(data.toughness, 10) || 1);
    const kws = [];
    for (const kw of ["flying", "reach", "haste", "vigilance", "first strike", "deathtouch", "lifelink", "trample", "defender", "hexproof", "shroud", "menace", "flash"]) {
      if (oracle.includes(kw) || (data.keywords || []).some(k => k.toLowerCase() === kw)) {
        kws.push(kw.replace(" ", "_"));
      }
    }
    const isRanged = kws.includes("reach") || /archer|ranger|wizard|shaman|warlock|druid|sniper|artificer/.test(tl) || /\{t\}:.*deals? \d+ damage/.test(oracle);
    if (isRanged && !kws.includes("ranged")) kws.push("ranged");
    if (/\{t\}: add \{/.test(oracle)) kws.push("mana_dork");
    if (/when .* enters.* draw a card/.test(oracle)) kws.push("cantrip");

    let archetype = "warrior";
    if (kws.includes("defender")) archetype = "wall";
    else if (kws.includes("flying")) archetype = "flyer";
    else if (isRanged) archetype = /archer|ranger/.test(tl) ? "archer" : "mage";
    else if (/beast|dragon|wolf|ape|rat|wurm|giant|golem|demon|hydra/.test(tl) || toughness >= 4) archetype = "beast";

    return {
      name, type: "creature", cmc, power, toughness,
      keywords: kws,
      range: isRanged ? 2 : 1,
      move: kws.includes("defender") ? 0 : (kws.includes("flying") && power >= 5 ? 3 : 2),
      colors, text: data.oracle_text || "", archetype
    };
  }

  if (tl.includes("instant") || tl.includes("sorcery")) {
    const type = tl.includes("instant") ? "instant" : "sorcery";
    let effect = "burn", dmg = Math.max(2, Math.min(5, cmc + 1)), count = 1, radius = 2, bonus = 3;
    if (oracle.includes("counter target")) effect = "counter";
    else if (oracle.includes("destroy all") || oracle.includes("exile all")) { effect = "aoe_wrath"; radius = 2; }
    else if (oracle.includes("exile target")) effect = "exile_creature";
    else if (oracle.includes("destroy target")) effect = "destroy_creature";
    else if (oracle.includes("draw")) {
      effect = "draw";
      const m = oracle.match(/draw (two|three|\d+)/);
      count = m ? (m[1] === "two" ? 2 : m[1] === "three" ? 3 : parseInt(m[1], 10) || 1) : 1;
    } else if (/gets? \+(\d+)\/\+/.test(oracle)) {
      effect = "pump";
      bonus = parseInt(oracle.match(/\+(\d+)\/\+/)[1], 10) || 2;
    } else {
      const m = oracle.match(/deals? (\d+) damage/);
      dmg = m ? parseInt(m[1], 10) : Math.max(2, cmc);
    }
    return { name, type, cmc, effect, dmg, count, radius, bonus, colors, text: data.oracle_text || "", archetype: "spell" };
  }

  if (tl.includes("enchantment")) {
    let effect = "anthem";
    if (oracle.includes("can't attack")) effect = "pacify";
    else if (tl.includes("aura")) effect = "aura_pump";
    return { name, type: "enchantment", cmc, effect, bonusP: 2, grants: ["trample"], colors, text: data.oracle_text || "", archetype: "shrine" };
  }

  // Artifact
  const isManaRock = /add \{/.test(oracle);
  return {
    name, type: "artifact", cmc,
    effect: isManaRock ? "mana_rock" : "anthem",
    manaAmt: oracle.includes("{c}{c}") ? 2 : 1,
    colors, text: data.oracle_text || "", archetype: "relic"
  };
}

export function buildPreconDeck(name) {
  const list = PRECON_DECKS[name] || PRECON_DECKS["Gruul Aggro"];
  const deck = [];
  for (const [cardName, qty] of list) {
    const base = BUILTIN_CARDS[cardName];
    for (let i = 0; i < qty; i++) {
      deck.push({ ...base, keywords: [...(base.keywords || [])] });
    }
  }
  return deck;
}

// Parse Moxfield / MTGO / Arena pasted decklist
export async function importMoxfieldList(rawText, onProgress) {
  const lines = rawText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const entries = [];
  for (const line of lines) {
    if (new RegExp("^(sideboard|maybeboard|commander|deck|//|#)", "i").test(line)) {
      if (/^sideboard/i.test(line)) break;
      continue;
    }
    // Match "4 Lightning Bolt (2X2) 117 *F*" or "1x Sol Ring"
    const m = line.match(/^(\d+)x?\s+(.+)$/i);
    if (!m) continue;
    const qty = Math.min(20, parseInt(m[1], 10));
    let cardName = m[2]
      .replace(/\s*\([A-Za-z0-9]+\).*$/, "") // strip set code + collector number
      .replace(/\s*\*[A-Z]+\*.*$/, "")
      .trim();
    if (cardName) entries.push({ qty, cardName });
  }

  const deck = [];
  const uniqueNames = [...new Set(entries.map(e => e.cardName))];
  const resolved = new Map();

  for (let i = 0; i < uniqueNames.length; i++) {
    const name = uniqueNames[i];
    if (onProgress) onProgress(i + 1, uniqueNames.length, name);
    if (BUILTIN_CARDS[name]) {
      resolved.set(name, BUILTIN_CARDS[name]);
      // Trigger image fetch in background
      fetchScryfallCard(name);
    } else {
      const sf = await fetchScryfallCard(name);
      if (sf.parsed) {
        resolved.set(name, sf.parsed);
      } else {
        // Fallback generic creature so import never fails
        resolved.set(name, {
          name, type: "creature", cmc: 2, power: 2, toughness: 2,
          keywords: [], range: 1, move: 2, colors: [], text: "Imported proxy creature (2/2).", archetype: "warrior"
        });
      }
      // Small polite delay for Scryfall rate limits
      await new Promise(r => setTimeout(r, 65));
    }
  }

  for (const { qty, cardName } of entries) {
    const card = resolved.get(cardName);
    if (!card) continue;
    for (let i = 0; i < qty; i++) deck.push({ ...card, keywords: [...(card.keywords || [])] });
  }
  return deck;
}


// Detect a Moxfield deck URL and extract its public ID
export function extractMoxfieldId(text) {
  const m = text.trim().match(/moxfield\.com\/decks\/([A-Za-z0-9_-]+)/i);
  return m ? m[1] : null;
}

// Try fetching a Moxfield deck by URL; if Moxfield blocks browser CORS/403, throw a helpful error
export async function importMoxfieldUrl(url, onProgress) {
  const deckId = extractMoxfieldId(url);
  if (!deckId) throw new Error("Not a valid Moxfield deck URL.");
  if (onProgress) onProgress(0, 1, "Checking Moxfield URL...");
  // Moxfield's API blocks direct browser requests (HTTP 403 / no CORS header).
  // Fail cleanly with instructions to paste the exported list instead of logging a browser CORS error.
  const e = new Error(
    "Moxfield blocks direct URL fetches from browser apps (no CORS access). Open your deck on Moxfield → More → Export → Copy for MTGO/Arena, then paste the card list here instead."
  );
  e.code = "MOXFIELD_BLOCKED";
  throw e;

  // Convert Moxfield JSON mainboard/commanders into text lines and reuse importMoxfieldList
  const lines = [];
  const boards = [data?.boards?.mainboard?.cards, data?.boards?.commanders?.cards, data?.mainboard, data?.commanders];
  for (const b of boards) {
    if (!b || typeof b !== "object") continue;
    for (const entry of Object.values(b)) {
      const qty = entry?.quantity || 1;
      const name = entry?.card?.name;
      if (name) lines.push(`${qty} ${name}`);
    }
  }
  if (lines.length === 0) throw new Error("No cards found in Moxfield deck response.");
  return importMoxfieldList(lines.join("\n"), onProgress);
}

// Unified importer: accepts either a Moxfield URL or a pasted Moxfield/Arena/MTGO decklist
export async function importDeckInput(rawText, onProgress) {
  const trimmed = (rawText || "").trim();
  if (!trimmed) return null;
  if (extractMoxfieldId(trimmed) && !trimmed.includes("\n")) {
    return importMoxfieldUrl(trimmed, onProgress);
  }
  return importMoxfieldList(trimmed, onProgress);
}
