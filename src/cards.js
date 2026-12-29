// Shardreach — Original Card Set & Procedural SVG Card Art for HexMagic

export const FACTIONS = {
  "Solari": {
    "id": "Solari",
    "deckName": "Solari — Dawnshield Phalanx",
    "tagline": "Disciplined shieldwall, empowering Pillars, Citadel-mending light, and winged paladins.",
    "color": "#f59e0b",
    "bg1": "#451a03",
    "bg2": "#b45309",
    "accent": "#fef3c7",
    "emblem": "☀️",
    "conduit": "Solar Conduit"
  },
  "Tideborn": {
    "id": "Tideborn",
    "deckName": "Tideborn — Aether Current",
    "tagline": "Weave counter-Surges, card draw, Volley spellcasters, and Blink teleportation for Wellspring control.",
    "color": "#0ea5e9",
    "bg1": "#082f49",
    "bg2": "#0369a1",
    "accent": "#e0f2fe",
    "emblem": "🌊",
    "conduit": "Tide Conduit"
  },
  "Hollow": {
    "id": "Hollow",
    "deckName": "Hollow — Nightveil Syndicate",
    "tagline": "Attrition and venom: Bane assassins, Leech soul-drainers, and surgical removal.",
    "color": "#a855f7",
    "bg1": "#2e1065",
    "bg2": "#6b21a8",
    "accent": "#f3e8ff",
    "emblem": "🌙",
    "conduit": "Hollow Conduit"
  },
  "Cinder": {
    "id": "Cinder",
    "deckName": "Cinder — Forgebreak Raiders",
    "tagline": "Relentless Swift raiders, direct-damage burn Surges, and Shove knockback to shatter blockers.",
    "color": "#ef4444",
    "bg1": "#450a0a",
    "bg2": "#b91c1c",
    "accent": "#fee2e2",
    "emblem": "🔥",
    "conduit": "Ember Conduit"
  },
  "Verdant": {
    "id": "Verdant",
    "deckName": "Verdant — Thornwood Stampede",
    "tagline": "Sparkweaver ramp, Snare marksmen, and towering Overrun beasts that crush through blockers.",
    "color": "#22c55e",
    "bg1": "#052e16",
    "bg2": "#15803d",
    "accent": "#dcfce7",
    "emblem": "🌿",
    "conduit": "Briar Conduit"
  }
};

export const KEYWORDS_INFO = {
  "soar": {
    "name": "Soar",
    "old": "Flying",
    "rule": "Moves over units and ignores Lock-In; only blocked by Soar, Snare, or a Citadel Garrison defender."
  },
  "snare": {
    "name": "Snare",
    "old": "Reach",
    "rule": "Can block and counter-strike Soar Champions from the ground."
  },
  "volley": {
    "name": "Volley",
    "old": "Ranged",
    "rule": "Attacks targets up to 2 hexes away (hits on 4+); can block attackers up to 2 hexes away."
  },
  "swift": {
    "name": "Swift",
    "old": "Haste",
    "rule": "Ignores Unsettled—can move and attack the turn it deploys."
  },
  "quickstrike": {
    "name": "Quickstrike",
    "old": "First Strike",
    "rule": "Rolls combat dice before the defender; if the defender falls, it deals no counter-damage."
  },
  "leech": {
    "name": "Leech",
    "old": "Lifelink",
    "rule": "Heals your Citadel equal to combat damage dealt (up to 20 HP)."
  },
  "bane": {
    "name": "Bane",
    "old": "Deathtouch",
    "rule": "Any combat damage dealt to a Champion immediately fells it."
  },
  "overrun": {
    "name": "Overrun",
    "old": "Trample",
    "rule": "Excess combat damage beyond a felled blocker's remaining Vitality hits the enemy Citadel."
  },
  "sentinel": {
    "name": "Sentinel",
    "old": "Vigilance",
    "rule": "Does not become Spent when attacking, staying Ready to block on the opponent's turn."
  },
  "aegis": {
    "name": "Aegis",
    "old": "Ward / Hexproof",
    "rule": "Cannot be targeted by enemy Surges, Rites, or Boons."
  },
  "bulwark": {
    "name": "Bulwark",
    "old": "Defender",
    "rule": "Move 0; an immovable defensive wall that locks down adjacent hexes."
  },
  "shove": {
    "name": "Shove",
    "old": "Push / Knockback (New)",
    "rule": "When this deals combat damage to a surviving enemy Champion, pushes it 1 hex directly away if empty."
  },
  "blink": {
    "name": "Blink",
    "old": "Teleport (New)",
    "rule": "Ignores Lock-In and teleports directly to any empty hex within its Move distance, hopping over units."
  },
  "sparkweaver": {
    "name": "Sparkweaver",
    "old": "Mana Dork",
    "rule": "Adds +1 bonus Spark at the start of each of your turns while on the board."
  },
  "insight": {
    "name": "Insight",
    "old": "Cantrip / ETB Draw",
    "rule": "When deployed, draw 1 card."
  },
  "intimidate": {
    "name": "Intimidate",
    "old": "Menace",
    "rule": "Only stops for Lock-In when stepping adjacent to 2 or more enemy Champions."
  }
};

export const CARD_TYPE_LABELS = {
  conduit: "Conduit",
  champion: "Champion",
  surge: "Surge",
  rite: "Rite",
  pillar: "Pillar",
  boon: "Boon",
};

export function getCardTypeLabel(type) {
  return CARD_TYPE_LABELS[type] || (type ? type.charAt(0).toUpperCase() + type.slice(1) : "Card");
}

export function formatKeywords(kws) {
  return (kws || []).map(k => KEYWORDS_INFO[k]?.name || k).join(", ");
}

const RAW_CARDS = [
  {
    "name": "Solar Conduit",
    "faction": "Solari",
    "type": "conduit",
    "cost": 0,
    "count": 14,
    "figure": "shrine",
    "text": "Play 1 Conduit per turn to increase your max Spark by +1.",
    "flavor": "Cut from sun-glass fallen from the Loom, it hums whenever dawn touches the mesas."
  },
  {
    "name": "Sunspire Recruit",
    "faction": "Solari",
    "type": "champion",
    "cost": 1,
    "count": 2,
    "power": 1,
    "toughness": 2,
    "move": 2,
    "range": 1,
    "keywords": [
      "sentinel"
    ],
    "figure": "warrior",
    "text": "Sentinel.",
    "flavor": "First onto the hex, last to lower a shield."
  },
  {
    "name": "Radiant Shieldbearer",
    "faction": "Solari",
    "type": "champion",
    "cost": 1,
    "count": 2,
    "power": 1,
    "toughness": 3,
    "move": 0,
    "range": 1,
    "keywords": [
      "bulwark"
    ],
    "figure": "wall",
    "text": "Bulwark (Move 0).",
    "flavor": "Where a Shieldbearer plants her kite, the border of Solari holds."
  },
  {
    "name": "Dawnblade Duelist",
    "faction": "Solari",
    "type": "champion",
    "cost": 2,
    "count": 2,
    "power": 2,
    "toughness": 2,
    "move": 2,
    "range": 1,
    "keywords": [
      "quickstrike"
    ],
    "figure": "knight",
    "text": "Quickstrike.",
    "flavor": "Her gilded saber flashes before the rival warhorn finishes its note."
  },
  {
    "name": "Aegis Bastion",
    "faction": "Solari",
    "type": "champion",
    "cost": 2,
    "count": 2,
    "power": 0,
    "toughness": 5,
    "move": 0,
    "range": 1,
    "keywords": [
      "bulwark",
      "insight"
    ],
    "figure": "wall",
    "text": "Bulwark (Move 0), Insight (Deploy: Draw 1 card).",
    "flavor": "Runed masonry that watches the pass and whispers warnings home."
  },
  {
    "name": "Skywatch Lancer",
    "faction": "Solari",
    "type": "champion",
    "cost": 2,
    "count": 2,
    "power": 2,
    "toughness": 1,
    "move": 2,
    "range": 1,
    "keywords": [
      "soar"
    ],
    "figure": "angel",
    "text": "Soar.",
    "flavor": "From three hexes above, every shieldwall looks like an open road."
  },
  {
    "name": "Sunbeam Ward",
    "faction": "Solari",
    "type": "surge",
    "cost": 1,
    "count": 2,
    "effect": "pump",
    "bonus": 2,
    "bonusT": 2,
    "figure": "spell",
    "text": "Target friendly Champion gets +2/+2 until end of turn.",
    "flavor": "A pillar of noon-light turns a glancing parry into a thunderous riposte."
  },
  {
    "name": "Banishing Ray",
    "faction": "Solari",
    "type": "surge",
    "cost": 2,
    "count": 2,
    "effect": "exile_creature",
    "figure": "spell",
    "text": "Remove target enemy Champion; its owner's Citadel heals HP equal to its Might (max 20).",
    "flavor": "Mercy is not weakness—it is simply removing the blade from the board."
  },
  {
    "name": "Vow of Stillness",
    "faction": "Solari",
    "type": "boon",
    "cost": 2,
    "count": 2,
    "effect": "pacify",
    "figure": "shrine",
    "text": "Boon: Target enemy Champion cannot move or attack.",
    "flavor": "Golden rings of light weigh heavier than iron chains."
  },
  {
    "name": "Pillar of the Dawn",
    "faction": "Solari",
    "type": "pillar",
    "cost": 4,
    "count": 2,
    "effect": "anthem",
    "figure": "shrine",
    "text": "Pillar: Friendly Champions get +1/+1.",
    "flavor": "While the obelisk shines, no banner of Solari falters."
  },
  {
    "name": "Oathbound Templar",
    "faction": "Solari",
    "type": "champion",
    "cost": 3,
    "count": 2,
    "power": 3,
    "toughness": 3,
    "move": 2,
    "range": 1,
    "keywords": [
      "sentinel",
      "shove"
    ],
    "figure": "knight",
    "text": "Sentinel, Shove.",
    "flavor": "One bash of his tower-shield clears the Wellspring for the Order."
  },
  {
    "name": "Halo Cleric",
    "faction": "Solari",
    "type": "champion",
    "cost": 3,
    "count": 2,
    "power": 2,
    "toughness": 2,
    "move": 2,
    "range": 2,
    "keywords": [
      "leech",
      "volley"
    ],
    "figure": "wizard",
    "text": "Leech, Volley (2).",
    "flavor": "Every lance of sunfire mends a crack in the Citadel's masonry."
  },
  {
    "name": "Solar Reckoning",
    "faction": "Solari",
    "type": "rite",
    "cost": 4,
    "count": 1,
    "effect": "aoe_wrath",
    "radius": 2,
    "figure": "spell",
    "text": "Destroy all Champions within 2 hexes of target hex (Signal Reach).",
    "flavor": "When the Solari toll the high bell, only scorched stone remains."
  },
  {
    "name": "Valkyrie of the Spire",
    "faction": "Solari",
    "type": "champion",
    "cost": 4,
    "count": 1,
    "power": 3,
    "toughness": 4,
    "move": 2,
    "range": 1,
    "keywords": [
      "soar",
      "sentinel"
    ],
    "figure": "angel",
    "text": "Soar, Sentinel.",
    "flavor": "She strikes from the clouds and still lands in time to guard the gate."
  },
  {
    "name": "Archon of First Light",
    "faction": "Solari",
    "type": "champion",
    "cost": 5,
    "count": 1,
    "power": 4,
    "toughness": 4,
    "move": 2,
    "range": 1,
    "keywords": [
      "soar",
      "quickstrike",
      "leech"
    ],
    "figure": "angel",
    "text": "Soar, Quickstrike, Leech.",
    "flavor": "Born when the Loom first fractured, she remembers the sky whole."
  },
  {
    "name": "Solstice Paragon",
    "faction": "Solari",
    "type": "champion",
    "cost": 5,
    "count": 1,
    "power": 5,
    "toughness": 4,
    "move": 2,
    "range": 1,
    "keywords": [
      "soar",
      "aegis"
    ],
    "figure": "angel",
    "text": "Soar, Aegis.",
    "flavor": "No curse or bolt can touch one wrapped in the zenith sun."
  },
  {
    "name": "Tide Conduit",
    "faction": "Tideborn",
    "type": "conduit",
    "cost": 0,
    "count": 14,
    "figure": "shrine",
    "text": "Play 1 Conduit per turn to increase your max Spark by +1.",
    "flavor": "Brine-etched slate that pulls Spark from the mist between hexes."
  },
  {
    "name": "Gale Skimmer",
    "faction": "Tideborn",
    "type": "champion",
    "cost": 1,
    "count": 2,
    "power": 2,
    "toughness": 1,
    "move": 2,
    "range": 1,
    "keywords": [
      "soar"
    ],
    "figure": "bird",
    "text": "Soar.",
    "flavor": "It rides the updrafts over contested Wellsprings before the battle lines form."
  },
  {
    "name": "Phase Runner",
    "faction": "Tideborn",
    "type": "champion",
    "cost": 1,
    "count": 2,
    "power": 2,
    "toughness": 1,
    "move": 2,
    "range": 1,
    "keywords": [
      "blink"
    ],
    "figure": "monk",
    "text": "Blink (Teleports over units and ignores Lock-In).",
    "flavor": "A ripple of sea-spray, and she is already behind your line."
  },
  {
    "name": "Aether Glimpse",
    "faction": "Tideborn",
    "type": "surge",
    "cost": 1,
    "count": 2,
    "effect": "draw",
    "countDraw": 1,
    "figure": "spell",
    "text": "Draw 1 card.",
    "flavor": "The Tideborn read the Weave three turns before anyone else feels the breeze."
  },
  {
    "name": "Mistweaver Adept",
    "faction": "Tideborn",
    "type": "champion",
    "cost": 2,
    "count": 2,
    "power": 2,
    "toughness": 2,
    "move": 2,
    "range": 2,
    "keywords": [
      "volley",
      "blink"
    ],
    "figure": "wizard",
    "text": "Volley (2), Blink.",
    "flavor": "Step into the fog, loose a bolt, vanish before the counter-charge."
  },
  {
    "name": "Reef Sentinel",
    "faction": "Tideborn",
    "type": "champion",
    "cost": 2,
    "count": 2,
    "power": 1,
    "toughness": 4,
    "move": 2,
    "range": 1,
    "keywords": [
      "snare",
      "shove"
    ],
    "figure": "warrior",
    "text": "Snare, Shove.",
    "flavor": "Coral harpoons drag flyers down and hurl raiders back a hex."
  },
  {
    "name": "Sever the Weave",
    "faction": "Tideborn",
    "type": "surge",
    "cost": 2,
    "count": 2,
    "effect": "counter",
    "figure": "spell",
    "text": "Counter the top spell on The Weave (Global range).",
    "flavor": "A flick of the wrist unravels a rival's finest Rite into harmless foam."
  },
  {
    "name": "Riptide Shove",
    "faction": "Tideborn",
    "type": "surge",
    "cost": 1,
    "count": 2,
    "effect": "burn_shove",
    "dmg": 3,
    "figure": "spell",
    "text": "Deal 3 damage to target enemy Champion and push it 1 hex away.",
    "flavor": "The undertow cares nothing for how firmly you braced your boots."
  },
  {
    "name": "Cloudstrider Mystic",
    "faction": "Tideborn",
    "type": "champion",
    "cost": 3,
    "count": 2,
    "power": 3,
    "toughness": 2,
    "move": 2,
    "range": 1,
    "keywords": [
      "soar",
      "insight"
    ],
    "figure": "bird",
    "text": "Soar, Insight (Deploy: Draw 1 card).",
    "flavor": "She gathers secrets from the high thermals where the Loom's shards drift."
  },
  {
    "name": "Frostbolt Arcanist",
    "faction": "Tideborn",
    "type": "champion",
    "cost": 3,
    "count": 2,
    "power": 3,
    "toughness": 2,
    "move": 2,
    "range": 2,
    "keywords": [
      "volley",
      "quickstrike"
    ],
    "figure": "wizard",
    "text": "Volley (2), Quickstrike.",
    "flavor": "Rime needles strike long before an arrow can leave the string."
  },
  {
    "name": "Tidebind Cage",
    "faction": "Tideborn",
    "type": "boon",
    "cost": 2,
    "count": 2,
    "effect": "pacify",
    "figure": "shrine",
    "text": "Boon: Target enemy Champion cannot move or attack.",
    "flavor": "Suspended in a sphere of still water, even a titan can only watch."
  },
  {
    "name": "Deepwell Obelisk",
    "faction": "Tideborn",
    "type": "pillar",
    "cost": 4,
    "count": 2,
    "effect": "anthem",
    "manaAmt": 1,
    "figure": "relic",
    "text": "Pillar: Friendly Champions get +1/+1.",
    "flavor": "Sunk deep into the hex-stone, it taps currents older than the five Orders."
  },
  {
    "name": "Tidal Insight",
    "faction": "Tideborn",
    "type": "surge",
    "cost": 3,
    "count": 1,
    "effect": "draw",
    "countDraw": 2,
    "figure": "spell",
    "text": "Draw 2 cards.",
    "flavor": "When the tide turns, it brings twice the answers."
  },
  {
    "name": "Tempest Drake",
    "faction": "Tideborn",
    "type": "champion",
    "cost": 4,
    "count": 1,
    "power": 4,
    "toughness": 4,
    "move": 2,
    "range": 1,
    "keywords": [
      "soar",
      "aegis"
    ],
    "figure": "dragon",
    "text": "Soar, Aegis.",
    "flavor": "Lightning slides harmlessly off its rain-slick scales."
  },
  {
    "name": "Tidal Sovereign",
    "faction": "Tideborn",
    "type": "champion",
    "cost": 5,
    "count": 1,
    "power": 4,
    "toughness": 5,
    "move": 2,
    "range": 1,
    "keywords": [
      "soar",
      "blink",
      "insight"
    ],
    "figure": "wizard",
    "text": "Soar, Blink, Insight (Deploy: Draw 1 card).",
    "flavor": "Wherever the sea-mist touches the board, the Sovereign already stands."
  },
  {
    "name": "Leviathan's Undertow",
    "faction": "Tideborn",
    "type": "rite",
    "cost": 4,
    "count": 1,
    "effect": "aoe_wrath",
    "radius": 2,
    "figure": "spell",
    "text": "Destroy all Champions within 2 hexes of target hex (Signal Reach).",
    "flavor": "A spiral of dark water swallows formation and flank alike."
  },
  {
    "name": "Hollow Conduit",
    "faction": "Hollow",
    "type": "conduit",
    "cost": 0,
    "count": 14,
    "figure": "shrine",
    "text": "Play 1 Conduit per turn to increase your max Spark by +1.",
    "flavor": "Obsidian veins that drink the shadow cast by every fallen Champion."
  },
  {
    "name": "Blight Skitterer",
    "faction": "Hollow",
    "type": "champion",
    "cost": 1,
    "count": 2,
    "power": 1,
    "toughness": 1,
    "move": 2,
    "range": 1,
    "keywords": [
      "bane"
    ],
    "figure": "rat",
    "text": "Bane (Any combat damage fells a Champion).",
    "flavor": "One scratch from its needle-fangs turns a colossus to ash."
  },
  {
    "name": "Dusk Stalker",
    "faction": "Hollow",
    "type": "champion",
    "cost": 1,
    "count": 2,
    "power": 2,
    "toughness": 1,
    "move": 2,
    "range": 1,
    "keywords": [
      "intimidate"
    ],
    "figure": "vampire",
    "text": "Intimidate (Only stopped by 2+ adjacent enemies).",
    "flavor": "Lone sentries step aside and pretend they never saw the cloak pass."
  },
  {
    "name": "Gloom Piercer",
    "faction": "Hollow",
    "type": "champion",
    "cost": 2,
    "count": 2,
    "power": 2,
    "toughness": 2,
    "move": 2,
    "range": 1,
    "keywords": [
      "leech"
    ],
    "figure": "vampire",
    "text": "Leech.",
    "flavor": "Every wound it carves pours fresh vigor back into the Hollow Citadel."
  },
  {
    "name": "Nightwing Leech",
    "faction": "Hollow",
    "type": "champion",
    "cost": 2,
    "count": 2,
    "power": 1,
    "toughness": 2,
    "move": 2,
    "range": 1,
    "keywords": [
      "soar",
      "leech"
    ],
    "figure": "batFlyer",
    "text": "Soar, Leech.",
    "flavor": "Silent wings circle the Wellsprings, sipping Spark and lifeblood alike."
  },
  {
    "name": "Soul Siphon",
    "faction": "Hollow",
    "type": "surge",
    "cost": 2,
    "count": 2,
    "effect": "drain",
    "dmg": 2,
    "heal": 1,
    "figure": "spell",
    "text": "Deal 2 damage to target Champion or Citadel; heal your Citadel 1 HP.",
    "flavor": "Nothing in Shardreach is ever lost—it merely changes Citadels."
  },
  {
    "name": "Grim Edict",
    "faction": "Hollow",
    "type": "rite",
    "cost": 3,
    "count": 2,
    "effect": "destroy_creature",
    "figure": "spell",
    "text": "Destroy target enemy Champion (Signal Reach).",
    "flavor": "The Syndicate writes a name in ash, and the board grows quieter."
  },
  {
    "name": "Venomous Fang",
    "faction": "Hollow",
    "type": "boon",
    "cost": 1,
    "count": 2,
    "effect": "aura_pump",
    "bonusP": 2,
    "bonusT": 0,
    "grants": [
      "bane"
    ],
    "figure": "shrine",
    "text": "Boon: Target friendly Champion gets +2/+0 and Bane.",
    "flavor": "A single drop of night-ichor makes even a recruit lethal to titans."
  },
  {
    "name": "Crypt Reaper",
    "faction": "Hollow",
    "type": "champion",
    "cost": 3,
    "count": 2,
    "power": 2,
    "toughness": 2,
    "move": 2,
    "range": 1,
    "keywords": [
      "soar",
      "bane",
      "leech"
    ],
    "figure": "batFlyer",
    "text": "Soar, Bane, Leech.",
    "flavor": "It descends without sound and rises heavier with stolen light."
  },
  {
    "name": "Shade Assassin",
    "faction": "Hollow",
    "type": "champion",
    "cost": 3,
    "count": 2,
    "power": 3,
    "toughness": 2,
    "move": 2,
    "range": 1,
    "keywords": [
      "blink",
      "quickstrike"
    ],
    "figure": "vampire",
    "text": "Blink, Quickstrike.",
    "flavor": "You hear the steel only after your shadow detaches from the stone."
  },
  {
    "name": "Dread Lancer",
    "faction": "Hollow",
    "type": "champion",
    "cost": 3,
    "count": 2,
    "power": 3,
    "toughness": 2,
    "move": 2,
    "range": 1,
    "keywords": [
      "intimidate",
      "leech"
    ],
    "figure": "rider",
    "text": "Intimidate, Leech.",
    "flavor": "Its pale steed leaves frost on the grass and dread in the ranks."
  },
  {
    "name": "Shrine of Ash",
    "faction": "Hollow",
    "type": "pillar",
    "cost": 4,
    "count": 2,
    "effect": "anthem",
    "figure": "shrine",
    "text": "Pillar: Friendly Champions get +1/+1.",
    "flavor": "Smoke rises from its brazier, sharpening every Syndicate blade."
  },
  {
    "name": "Void Severance",
    "faction": "Hollow",
    "type": "surge",
    "cost": 3,
    "count": 1,
    "effect": "destroy_creature",
    "figure": "spell",
    "text": "Destroy target enemy Champion (Signal Reach).",
    "flavor": "Even mid-charge, a thread of the Weave can simply be cut."
  },
  {
    "name": "Abyssal Wraith",
    "faction": "Hollow",
    "type": "champion",
    "cost": 4,
    "count": 1,
    "power": 4,
    "toughness": 3,
    "move": 2,
    "range": 1,
    "keywords": [
      "soar",
      "intimidate"
    ],
    "figure": "batFlyer",
    "text": "Soar, Intimidate.",
    "flavor": "A ragged curtain of night that drifts straight for the Citadel gates."
  },
  {
    "name": "Plague Sovereign",
    "faction": "Hollow",
    "type": "champion",
    "cost": 5,
    "count": 1,
    "power": 4,
    "toughness": 5,
    "move": 2,
    "range": 1,
    "keywords": [
      "bane",
      "leech",
      "aegis"
    ],
    "figure": "vampire",
    "text": "Bane, Leech, Aegis.",
    "flavor": "Spells shatter against its shroud while armies wither at its feet."
  },
  {
    "name": "Eclipse Collapse",
    "faction": "Hollow",
    "type": "rite",
    "cost": 5,
    "count": 1,
    "effect": "aoe_wrath",
    "radius": 2,
    "figure": "spell",
    "text": "Destroy all Champions within 2 hexes of target hex (Signal Reach).",
    "flavor": "For one breathless second, the sun blinks out and the hexes empty."
  },
  {
    "name": "Ember Conduit",
    "faction": "Cinder",
    "type": "conduit",
    "cost": 0,
    "count": 14,
    "figure": "shrine",
    "text": "Play 1 Conduit per turn to increase your max Spark by +1.",
    "flavor": "Cracked basalt glowing at the seams—hot enough to temper a blade."
  },
  {
    "name": "Ashblade Runner",
    "faction": "Cinder",
    "type": "champion",
    "cost": 1,
    "count": 2,
    "power": 2,
    "toughness": 2,
    "move": 2,
    "range": 1,
    "keywords": [
      "swift"
    ],
    "figure": "goblin",
    "text": "Swift.",
    "flavor": "Deployed at a sprint, swinging before the dust settles."
  },
  {
    "name": "Sparkbrand Raider",
    "faction": "Cinder",
    "type": "champion",
    "cost": 1,
    "count": 2,
    "power": 2,
    "toughness": 2,
    "move": 2,
    "range": 1,
    "keywords": [
      "swift",
      "quickstrike"
    ],
    "figure": "goblin",
    "text": "Swift, Quickstrike.",
    "flavor": "Cinder scouts measure victory in hexes crossed on turn one."
  },
  {
    "name": "Scorch Bolt",
    "faction": "Cinder",
    "type": "surge",
    "cost": 1,
    "count": 2,
    "effect": "burn",
    "dmg": 3,
    "figure": "spell",
    "text": "Deal 3 damage to target Champion or Citadel (Signal Reach).",
    "flavor": "Short, loud, and aimed right at the weakest joint in the armor."
  },
  {
    "name": "Cinder Hound",
    "faction": "Cinder",
    "type": "champion",
    "cost": 2,
    "count": 2,
    "power": 3,
    "toughness": 2,
    "move": 2,
    "range": 1,
    "keywords": [
      "swift"
    ],
    "figure": "wolf",
    "text": "Swift.",
    "flavor": "Its paws leave smoldering crescents across the grass."
  },
  {
    "name": "Molten Hurler",
    "faction": "Cinder",
    "type": "champion",
    "cost": 2,
    "count": 2,
    "power": 2,
    "toughness": 2,
    "move": 2,
    "range": 2,
    "keywords": [
      "volley"
    ],
    "figure": "archer",
    "text": "Volley (2).",
    "flavor": "Slag-stones lobbed two hexes over the shieldwall."
  },
  {
    "name": "Battering Rammer",
    "faction": "Cinder",
    "type": "champion",
    "cost": 2,
    "count": 2,
    "power": 2,
    "toughness": 3,
    "move": 2,
    "range": 1,
    "keywords": [
      "shove"
    ],
    "figure": "ape",
    "text": "Shove.",
    "flavor": "If the enemy won't step off the Wellspring, move them."
  },
  {
    "name": "Blaze Fury",
    "faction": "Cinder",
    "type": "surge",
    "cost": 1,
    "count": 2,
    "effect": "pump",
    "bonus": 3,
    "bonusT": 2,
    "figure": "spell",
    "text": "Target friendly Champion gets +3/+2 until end of turn.",
    "flavor": "Pour Spark onto steel and strike before it melts."
  },
  {
    "name": "Forgebreaker Brute",
    "faction": "Cinder",
    "type": "champion",
    "cost": 3,
    "count": 2,
    "power": 4,
    "toughness": 3,
    "move": 2,
    "range": 1,
    "keywords": [
      "swift",
      "overrun"
    ],
    "figure": "beast",
    "text": "Swift, Overrun.",
    "flavor": "Blockers are just kindling on the road to the Citadel."
  },
  {
    "name": "Magma Lancer",
    "faction": "Cinder",
    "type": "champion",
    "cost": 3,
    "count": 2,
    "power": 3,
    "toughness": 3,
    "move": 2,
    "range": 1,
    "keywords": [
      "quickstrike",
      "intimidate"
    ],
    "figure": "rider",
    "text": "Quickstrike, Intimidate.",
    "flavor": "A white-hot pike that parts hesitant ranks like dry brush."
  },
  {
    "name": "Molten Salvo",
    "faction": "Cinder",
    "type": "surge",
    "cost": 2,
    "count": 2,
    "effect": "burn",
    "dmg": 4,
    "figure": "spell",
    "text": "Deal 4 damage to target Champion or Citadel (Signal Reach).",
    "flavor": "When one spark isn't enough, empty the crucible."
  },
  {
    "name": "Crucible Banner",
    "faction": "Cinder",
    "type": "pillar",
    "cost": 3,
    "count": 2,
    "effect": "anthem",
    "figure": "shrine",
    "text": "Pillar: Friendly Champions get +1/+1.",
    "flavor": "Planted in the dirt, its iron standard roars like a bellows."
  },
  {
    "name": "Pyre Charger",
    "faction": "Cinder",
    "type": "champion",
    "cost": 4,
    "count": 1,
    "power": 4,
    "toughness": 4,
    "move": 2,
    "range": 1,
    "keywords": [
      "swift",
      "shove"
    ],
    "figure": "rider",
    "text": "Swift, Shove.",
    "flavor": "It hits the front line like an anvil dropped from a ridge."
  },
  {
    "name": "Volcanic Wyvern",
    "faction": "Cinder",
    "type": "champion",
    "cost": 5,
    "count": 1,
    "power": 5,
    "toughness": 5,
    "move": 3,
    "range": 1,
    "keywords": [
      "soar",
      "overrun"
    ],
    "figure": "dragon",
    "text": "Soar (Move 3), Overrun.",
    "flavor": "Cinder's skies belong to wings of ember and thunder."
  },
  {
    "name": "Caldera Titan",
    "faction": "Cinder",
    "type": "champion",
    "cost": 5,
    "count": 1,
    "power": 5,
    "toughness": 5,
    "move": 2,
    "range": 1,
    "keywords": [
      "overrun",
      "shove"
    ],
    "figure": "beast",
    "text": "Overrun, Shove.",
    "flavor": "Every footstep cracks a hex and sends defenders tumbling."
  },
  {
    "name": "Cinderstorm",
    "faction": "Cinder",
    "type": "rite",
    "cost": 4,
    "count": 1,
    "effect": "aoe_burn",
    "dmg": 4,
    "radius": 2,
    "figure": "spell",
    "text": "Deal 4 damage to all enemy Champions within 2 hexes of target hex (Signal Reach).",
    "flavor": "The sky splits red and rains glowing iron over the enemy flank."
  },
  {
    "name": "Briar Conduit",
    "faction": "Verdant",
    "type": "conduit",
    "cost": 0,
    "count": 14,
    "figure": "shrine",
    "text": "Play 1 Conduit per turn to increase your max Spark by +1.",
    "flavor": "Living roots braided around a Loom shard, pulsing with green vigor."
  },
  {
    "name": "Rootbound Tender",
    "faction": "Verdant",
    "type": "champion",
    "cost": 1,
    "count": 2,
    "power": 1,
    "toughness": 2,
    "move": 2,
    "range": 1,
    "keywords": [
      "sparkweaver"
    ],
    "figure": "elf",
    "text": "Sparkweaver (+1 bonus Spark at the start of your turn).",
    "flavor": "She coaxes extra Spark from stones the other Orders think barren."
  },
  {
    "name": "Mossback Cub",
    "faction": "Verdant",
    "type": "champion",
    "cost": 1,
    "count": 2,
    "power": 2,
    "toughness": 2,
    "move": 2,
    "range": 1,
    "keywords": [],
    "figure": "wolf",
    "text": "Sturdy vanguard beast.",
    "flavor": "Small only compared to what follows it out of the canopy."
  },
  {
    "name": "Canopy Marksman",
    "faction": "Verdant",
    "type": "champion",
    "cost": 2,
    "count": 2,
    "power": 2,
    "toughness": 2,
    "move": 2,
    "range": 2,
    "keywords": [
      "quickstrike",
      "volley",
      "snare"
    ],
    "figure": "archer",
    "text": "Quickstrike, Volley (2), Snare.",
    "flavor": "Neither flyer nor charger crosses the clearing unpierced."
  },
  {
    "name": "Timber Prowler",
    "faction": "Verdant",
    "type": "champion",
    "cost": 2,
    "count": 2,
    "power": 3,
    "toughness": 3,
    "move": 2,
    "range": 1,
    "keywords": [],
    "figure": "wolf",
    "text": "Fierce pack hunter.",
    "flavor": "Three hexes of silent moss, then a flash of teeth."
  },
  {
    "name": "Briar Might",
    "faction": "Verdant",
    "type": "surge",
    "cost": 1,
    "count": 2,
    "effect": "pump",
    "bonus": 3,
    "bonusT": 3,
    "figure": "spell",
    "text": "Target friendly Champion gets +3/+3 until end of turn.",
    "flavor": "Sap surges like thunder; bark hardens faster than iron."
  },
  {
    "name": "Thornhide Mantle",
    "faction": "Verdant",
    "type": "boon",
    "cost": 1,
    "count": 2,
    "effect": "aura_pump",
    "bonusP": 2,
    "bonusT": 1,
    "grants": [
      "overrun"
    ],
    "figure": "shrine",
    "text": "Boon: Target friendly Champion gets +2/+1 and Overrun.",
    "flavor": "Woven from living iron-thorns that split shields in two."
  },
  {
    "name": "Grove Channeler",
    "faction": "Verdant",
    "type": "champion",
    "cost": 2,
    "count": 2,
    "power": 1,
    "toughness": 3,
    "move": 2,
    "range": 1,
    "keywords": [
      "sparkweaver"
    ],
    "figure": "elf",
    "text": "Sparkweaver (+1 bonus Spark at the start of your turn).",
    "flavor": "Where two Channelers stand, a stampede is only a turn away."
  },
  {
    "name": "Bramble Warden",
    "faction": "Verdant",
    "type": "champion",
    "cost": 3,
    "count": 2,
    "power": 3,
    "toughness": 4,
    "move": 2,
    "range": 1,
    "keywords": [
      "snare",
      "shove"
    ],
    "figure": "centaur",
    "text": "Snare, Shove.",
    "flavor": "Vines yank flyers out of the air and hurl intruders off the Wellspring."
  },
  {
    "name": "Ironbark Charger",
    "faction": "Verdant",
    "type": "champion",
    "cost": 3,
    "count": 2,
    "power": 4,
    "toughness": 3,
    "move": 2,
    "range": 1,
    "keywords": [
      "overrun"
    ],
    "figure": "centaur",
    "text": "Overrun.",
    "flavor": "Built like a battering ram, and twice as stubborn."
  },
  {
    "name": "Heartwood Pillar",
    "faction": "Verdant",
    "type": "pillar",
    "cost": 2,
    "count": 1,
    "effect": "mana_rock",
    "manaAmt": 1,
    "figure": "relic",
    "text": "Pillar: Grants +1 bonus Spark each turn.",
    "flavor": "An ancient bough planted in battle-earth that blooms with pure Spark."
  },
  {
    "name": "Stalking Lynx",
    "faction": "Verdant",
    "type": "champion",
    "cost": 3,
    "count": 2,
    "power": 3,
    "toughness": 3,
    "move": 2,
    "range": 1,
    "keywords": [
      "swift",
      "aegis"
    ],
    "figure": "wolf",
    "text": "Swift, Aegis.",
    "flavor": "Too fast for the Weave, too wild for any cage."
  },
  {
    "name": "Canopy Colossus",
    "faction": "Verdant",
    "type": "champion",
    "cost": 4,
    "count": 1,
    "power": 5,
    "toughness": 5,
    "move": 2,
    "range": 1,
    "keywords": [
      "snare",
      "overrun"
    ],
    "figure": "ape",
    "text": "Snare, Overrun.",
    "flavor": "It swats wyverns from the sky and tramples shieldwalls on the same stride."
  },
  {
    "name": "Elder Hornbeast",
    "faction": "Verdant",
    "type": "champion",
    "cost": 5,
    "count": 1,
    "power": 5,
    "toughness": 6,
    "move": 2,
    "range": 1,
    "keywords": [
      "overrun",
      "shove"
    ],
    "figure": "beast",
    "text": "Overrun, Shove.",
    "flavor": "The oldest monarch of the Thornwood yields a hex to no one."
  },
  {
    "name": "Verdant Behemoth",
    "faction": "Verdant",
    "type": "champion",
    "cost": 6,
    "count": 1,
    "power": 6,
    "toughness": 6,
    "move": 2,
    "range": 1,
    "keywords": [
      "overrun",
      "aegis"
    ],
    "figure": "beast",
    "text": "Overrun, Aegis.",
    "flavor": "Spells bounce off its mossy hide like raindrops on a cliff."
  },
  {
    "name": "Grove Monolith",
    "faction": "Verdant",
    "type": "pillar",
    "cost": 3,
    "count": 2,
    "effect": "anthem",
    "figure": "shrine",
    "text": "Pillar: Friendly Champions get +1/+1.",
    "flavor": "Its moss-carved runes awaken the primal fury of every beast nearby."
  }
];

export const BUILTIN_CARDS = {};
export const PRESET_DECKS = {};

for (const f of Object.values(FACTIONS)) {
  PRESET_DECKS[f.deckName] = [];
}

for (const c of RAW_CARDS) {
  const card = {
    ...c,
    cmc: c.cost,
    count: c.count,
    drawCount: c.countDraw,
    keywords: c.keywords ? [...c.keywords] : [],
  };
  BUILTIN_CARDS[card.name] = card;
  const f = FACTIONS[card.faction];
  if (f) PRESET_DECKS[f.deckName].push([card.count, card.name]);
}

export const DEFAULT_P1_DECK = FACTIONS.Solari.deckName;
export const DEFAULT_P2_DECK = FACTIONS.Cinder.deckName;

// ---------- Painted Card Art with SVG Fallback ----------
let CARD_ART = {};
export function registerCardArt(map) { CARD_ART = map; }
const artCache = new Map();

function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function figureSvg(card, accent, primary) {
  const f = card.figure || "warrior";
  if (card.type === "conduit") {
    return `
      <polygon points="150,42 192,102 150,162 108,102" fill="${primary}" stroke="${accent}" stroke-width="3.5" opacity="0.92"/>
      <polygon points="150,58 176,102 150,146 124,102" fill="${accent}" opacity="0.45"/>
      <polygon points="150,24 216,62 216,142 150,180 84,142 84,62" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="6 4" opacity="0.7"/>
      <circle cx="150" cy="102" r="14" fill="#ffffff" opacity="0.85"/>`;
  }
  if (card.type === "surge" || card.type === "rite") {
    const isAoe = card.effect === "aoe_wrath" || card.effect === "aoe_burn";
    if (isAoe) {
      return `
        <circle cx="150" cy="102" r="64" fill="none" stroke="${accent}" stroke-width="3" stroke-dasharray="10 5" opacity="0.8"/>
        <circle cx="150" cy="102" r="42" fill="${primary}" opacity="0.55"/>
        <polygon points="150,30 166,84 222,102 166,120 150,174 134,120 78,102 134,84" fill="${accent}" opacity="0.9"/>
        <circle cx="150" cy="102" r="14" fill="#fff"/>`;
    }
    return `
      <path d="M168,26 L112,106 L148,106 L130,178 L192,94 L154,94 Z" fill="${accent}" stroke="#fff" stroke-width="2" opacity="0.95"/>
      <circle cx="150" cy="102" r="56" fill="none" stroke="${primary}" stroke-width="3" opacity="0.65"/>`;
  }
  if (card.type === "pillar" || card.type === "boon") {
    return `
      <polygon points="150,32 174,64 168,166 132,166 126,64" fill="${primary}" stroke="${accent}" stroke-width="3"/>
      <polygon points="150,48 162,72 158,154 142,154 138,72" fill="${accent}" opacity="0.5"/>
      <rect x="114" y="160" width="72" height="14" rx="4" fill="${accent}" opacity="0.9"/>
      <circle cx="150" cy="86" r="11" fill="#fff" opacity="0.9"/>`;
  }
  switch (f) {
    case "angel":
    case "bird":
      return `
        <path d="M150,82 C110,44 62,56 54,94 C82,92 106,104 128,120 Z" fill="${accent}" opacity="0.9"/>
        <path d="M150,82 C190,44 238,56 246,94 C218,92 194,104 172,120 Z" fill="${accent}" opacity="0.9"/>
        <circle cx="150" cy="68" r="16" fill="#fff" opacity="0.95"/>
        <path d="M132,92 L168,92 L160,164 L140,164 Z" fill="${primary}" stroke="${accent}" stroke-width="2.5"/>
        <line x1="150" y1="36" x2="150" y2="170" stroke="#fff" stroke-width="3" opacity="0.7"/>`;
    case "dragon":
    case "batFlyer":
      return `
        <path d="M150,92 L66,44 L86,108 L56,126 L128,128 Z" fill="${primary}" stroke="${accent}" stroke-width="2.5"/>
        <path d="M150,92 L234,44 L214,108 L244,126 L172,128 Z" fill="${primary}" stroke="${accent}" stroke-width="2.5"/>
        <path d="M150,48 L170,84 L162,158 L138,158 L130,84 Z" fill="${accent}" opacity="0.92"/>
        <circle cx="143" cy="72" r="3.5" fill="#0f172a"/><circle cx="157" cy="72" r="3.5" fill="#0f172a"/>`;
    case "wall":
      return `
        <path d="M98,48 L202,48 L202,118 C202,148 150,174 150,174 C150,174 98,148 98,118 Z" fill="${primary}" stroke="${accent}" stroke-width="4"/>
        <path d="M116,64 L184,64 L184,114 C184,134 150,154 150,154 C150,154 116,134 116,114 Z" fill="${accent}" opacity="0.35"/>
        <line x1="150" y1="56" x2="150" y2="162" stroke="${accent}" stroke-width="4"/>
        <line x1="108" y1="102" x2="192" y2="102" stroke="${accent}" stroke-width="4"/>`;
    case "archer":
    case "elf":
      return `
        <path d="M118,40 C178,60 178,144 118,164" fill="none" stroke="${accent}" stroke-width="6" stroke-linecap="round"/>
        <line x1="118" y1="42" x2="118" y2="162" stroke="#fff" stroke-width="2" opacity="0.7"/>
        <line x1="94" y1="102" x2="206" y2="102" stroke="#fff" stroke-width="4"/>
        <polygon points="214,102 194,90 198,102 194,114" fill="${accent}"/>`;
    case "wizard":
      return `
        <polygon points="150,32 184,96 116,96" fill="${primary}" stroke="${accent}" stroke-width="3"/>
        <path d="M114,96 L186,96 L176,168 L124,168 Z" fill="${primary}" stroke="${accent}" stroke-width="2.5"/>
        <circle cx="150" cy="118" r="18" fill="${accent}" opacity="0.9"/>
        <circle cx="150" cy="118" r="9" fill="#fff"/>`;
    case "wolf":
    case "beast":
    case "ape":
    case "rat":
      return `
        <path d="M98,150 L108,84 L126,50 L144,74 L156,74 L174,50 L192,84 L202,150 L150,170 Z" fill="${primary}" stroke="${accent}" stroke-width="3"/>
        <polygon points="130,104 144,110 132,116" fill="#fff"/>
        <polygon points="170,104 156,110 168,116" fill="#fff"/>
        <polygon points="142,132 150,146 158,132" fill="${accent}"/>`;
    default: // knight, warrior, rider, goblin, monk, vampire, centaur
      return `
        <circle cx="150" cy="60" r="20" fill="${accent}" stroke="#fff" stroke-width="2"/>
        <path d="M112,92 L188,92 L176,166 L124,166 Z" fill="${primary}" stroke="${accent}" stroke-width="3"/>
        <line x1="186" y1="42" x2="178" y2="154" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
        <line x1="168" y1="122" x2="196" y2="122" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>`;
  }
}

export function generateCardArt(card) {
  if (!card) return null;
  if (Object.hasOwn(CARD_ART, card.name)) return CARD_ART[card.name];
  return generateSvgCardArt(card);
}

export function generateSvgCardArt(card) {
  if (!card) return null;
  if (artCache.has(card.name)) return artCache.get(card.name);
  const f = FACTIONS[card.faction] || FACTIONS.Solari;
  const h = hashStr(card.name);
  const rot = (h % 6) * 60;
  const cx = 150 + ((h % 31) - 15);
  const cy = 96 + (((h >> 4) % 21) - 10);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 204" width="300" height="204">
    <defs>
      <radialGradient id="g" cx="50%" cy="42%" r="68%">
        <stop offset="0%" stop-color="${f.bg2}"/>
        <stop offset="100%" stop-color="${f.bg1}"/>
      </radialGradient>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${f.color}" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="${f.color}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="300" height="204" fill="url(#g)"/>
    <g opacity="0.16" stroke="${f.accent}" stroke-width="1.2" fill="none">
      <polygon points="150,12 228,57 228,147 150,192 72,147 72,57" transform="rotate(${rot} 150 102)"/>
      <polygon points="150,36 208,70 208,134 150,168 92,134 92,70"/>
      <polygon points="48,18 90,42 90,90 48,114 6,90 6,42"/>
      <polygon points="252,90 294,114 294,162 252,186 210,162 210,114"/>
    </g>
    <circle cx="${cx}" cy="${cy}" r="76" fill="url(#glow)"/>
    ${figureSvg(card, f.accent, f.color)}
  </svg>`;

  const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  artCache.set(card.name, url);
  return url;
}

export function getCachedImage(name) {
  const card = BUILTIN_CARDS[name];
  return card ? generateCardArt(card) : null;
}

export async function prefetchDeckImages(deck) {
  for (const c of deck) generateCardArt(c);
}

export function buildDeckFromList(entries) {
  const deck = [];
  for (const [qty, name] of entries) {
    const def = BUILTIN_CARDS[name];
    if (!def) continue;
    for (let i = 0; i < qty; i++) {
      deck.push({ ...def, keywords: [...(def.keywords || [])] });
    }
  }
  return deck;
}
