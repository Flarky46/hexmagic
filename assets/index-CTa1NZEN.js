(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const vn={Solari:{id:"Solari",deckName:"Solari — Dawnshield Phalanx",tagline:"Disciplined shieldwall, empowering Pillars, Citadel-mending light, and winged paladins.",color:"#f59e0b",bg1:"#451a03",bg2:"#b45309",accent:"#fef3c7",emblem:"☀️",conduit:"Solar Conduit"},Tideborn:{id:"Tideborn",deckName:"Tideborn — Aether Current",tagline:"Weave counter-Surges, card draw, Volley spellcasters, and Blink teleportation for Wellspring control.",color:"#0ea5e9",bg1:"#082f49",bg2:"#0369a1",accent:"#e0f2fe",emblem:"🌊",conduit:"Tide Conduit"},Hollow:{id:"Hollow",deckName:"Hollow — Nightveil Syndicate",tagline:"Attrition and venom: Bane assassins, Leech soul-drainers, and surgical removal.",color:"#a855f7",bg1:"#2e1065",bg2:"#6b21a8",accent:"#f3e8ff",emblem:"🌙",conduit:"Hollow Conduit"},Cinder:{id:"Cinder",deckName:"Cinder — Forgebreak Raiders",tagline:"Relentless Swift raiders, direct-damage burn Surges, and Shove knockback to shatter blockers.",color:"#ef4444",bg1:"#450a0a",bg2:"#b91c1c",accent:"#fee2e2",emblem:"🔥",conduit:"Ember Conduit"},Verdant:{id:"Verdant",deckName:"Verdant — Thornwood Stampede",tagline:"Sparkweaver ramp, Snare marksmen, and towering Overrun beasts that crush through blockers.",color:"#22c55e",bg1:"#052e16",bg2:"#15803d",accent:"#dcfce7",emblem:"🌿",conduit:"Briar Conduit"}},Bu={soar:{name:"Soar",old:"Flying",rule:"Moves over units and ignores Lock-In; only blocked by Soar, Snare, or a Citadel Garrison defender."},snare:{name:"Snare",old:"Reach",rule:"Can block and counter-strike Soar Champions from the ground."},volley:{name:"Volley",old:"Ranged",rule:"Attacks targets up to 2 hexes away (hits on 4+); can block attackers up to 2 hexes away."},swift:{name:"Swift",old:"Haste",rule:"Ignores Unsettled—can move and attack the turn it deploys."},quickstrike:{name:"Quickstrike",old:"First Strike",rule:"Rolls combat dice before the defender; if the defender falls, it deals no counter-damage."},leech:{name:"Leech",old:"Lifelink",rule:"Heals your Citadel equal to combat damage dealt (up to 20 HP)."},bane:{name:"Bane",old:"Deathtouch",rule:"Any combat damage dealt to a Champion immediately fells it."},overrun:{name:"Overrun",old:"Trample",rule:"Excess combat damage beyond a felled blocker's remaining Vitality hits the enemy Citadel."},sentinel:{name:"Sentinel",old:"Vigilance",rule:"Does not become Spent when attacking, staying Ready to block on the opponent's turn."},aegis:{name:"Aegis",old:"Ward / Hexproof",rule:"Cannot be targeted by enemy Surges, Rites, or Boons."},bulwark:{name:"Bulwark",old:"Defender",rule:"Move 0; an immovable defensive wall that locks down adjacent hexes."},shove:{name:"Shove",old:"Push / Knockback (New)",rule:"When this deals combat damage to a surviving enemy Champion, pushes it 1 hex directly away if empty."},blink:{name:"Blink",old:"Teleport (New)",rule:"Ignores Lock-In and teleports directly to any empty hex within its Move distance, hopping over units."},sparkweaver:{name:"Sparkweaver",old:"Mana Dork",rule:"Adds +1 bonus Spark at the start of each of your turns while on the board."},insight:{name:"Insight",old:"Cantrip / ETB Draw",rule:"When deployed, draw 1 card."},intimidate:{name:"Intimidate",old:"Menace",rule:"Only stops for Lock-In when stepping adjacent to 2 or more enemy Champions."}},zu={conduit:"Conduit",champion:"Champion",surge:"Surge",rite:"Rite",pillar:"Pillar",boon:"Boon"};function xo(i){return zu[i]||(i?i.charAt(0).toUpperCase()+i.slice(1):"Card")}function Hu(i){return(i||[]).map(t=>{var e;return((e=Bu[t])==null?void 0:e.name)||t}).join(", ")}const Vu=[{name:"Solar Conduit",faction:"Solari",type:"conduit",cost:0,count:14,figure:"shrine",text:"Play 1 Conduit per turn to increase your max Spark by +1.",flavor:"Cut from sun-glass fallen from the Loom, it hums whenever dawn touches the mesas."},{name:"Sunspire Recruit",faction:"Solari",type:"champion",cost:1,count:2,power:1,toughness:2,move:2,range:1,keywords:["sentinel"],figure:"warrior",text:"Sentinel.",flavor:"First onto the hex, last to lower a shield."},{name:"Radiant Shieldbearer",faction:"Solari",type:"champion",cost:1,count:2,power:1,toughness:3,move:0,range:1,keywords:["bulwark"],figure:"wall",text:"Bulwark (Move 0).",flavor:"Where a Shieldbearer plants her kite, the border of Solari holds."},{name:"Dawnblade Duelist",faction:"Solari",type:"champion",cost:2,count:2,power:2,toughness:2,move:2,range:1,keywords:["quickstrike"],figure:"knight",text:"Quickstrike.",flavor:"Her gilded saber flashes before the rival warhorn finishes its note."},{name:"Aegis Bastion",faction:"Solari",type:"champion",cost:2,count:2,power:0,toughness:5,move:0,range:1,keywords:["bulwark","insight"],figure:"wall",text:"Bulwark (Move 0), Insight (Deploy: Draw 1 card).",flavor:"Runed masonry that watches the pass and whispers warnings home."},{name:"Skywatch Lancer",faction:"Solari",type:"champion",cost:2,count:2,power:2,toughness:1,move:2,range:1,keywords:["soar"],figure:"angel",text:"Soar.",flavor:"From three hexes above, every shieldwall looks like an open road."},{name:"Sunbeam Ward",faction:"Solari",type:"surge",cost:1,count:2,effect:"pump",bonus:2,bonusT:2,figure:"spell",text:"Target friendly Champion gets +2/+2 until end of turn.",flavor:"A pillar of noon-light turns a glancing parry into a thunderous riposte."},{name:"Banishing Ray",faction:"Solari",type:"surge",cost:2,count:2,effect:"exile_creature",figure:"spell",text:"Remove target enemy Champion; its owner's Citadel heals HP equal to its Might (max 20).",flavor:"Mercy is not weakness—it is simply removing the blade from the board."},{name:"Vow of Stillness",faction:"Solari",type:"boon",cost:2,count:2,effect:"pacify",figure:"shrine",text:"Boon: Target enemy Champion cannot move or attack.",flavor:"Golden rings of light weigh heavier than iron chains."},{name:"Pillar of the Dawn",faction:"Solari",type:"pillar",cost:4,count:2,effect:"anthem",figure:"shrine",text:"Pillar: Friendly Champions get +1/+1.",flavor:"While the obelisk shines, no banner of Solari falters."},{name:"Oathbound Templar",faction:"Solari",type:"champion",cost:3,count:2,power:3,toughness:3,move:2,range:1,keywords:["sentinel","shove"],figure:"knight",text:"Sentinel, Shove.",flavor:"One bash of his tower-shield clears the Wellspring for the Order."},{name:"Halo Cleric",faction:"Solari",type:"champion",cost:3,count:2,power:2,toughness:2,move:2,range:2,keywords:["leech","volley"],figure:"wizard",text:"Leech, Volley (2).",flavor:"Every lance of sunfire mends a crack in the Citadel's masonry."},{name:"Solar Reckoning",faction:"Solari",type:"rite",cost:4,count:1,effect:"aoe_wrath",radius:2,figure:"spell",text:"Destroy all Champions within 2 hexes of target hex (Signal Reach).",flavor:"When the Solari toll the high bell, only scorched stone remains."},{name:"Valkyrie of the Spire",faction:"Solari",type:"champion",cost:4,count:1,power:3,toughness:4,move:2,range:1,keywords:["soar","sentinel"],figure:"angel",text:"Soar, Sentinel.",flavor:"She strikes from the clouds and still lands in time to guard the gate."},{name:"Archon of First Light",faction:"Solari",type:"champion",cost:5,count:1,power:4,toughness:4,move:2,range:1,keywords:["soar","quickstrike","leech"],figure:"angel",text:"Soar, Quickstrike, Leech.",flavor:"Born when the Loom first fractured, she remembers the sky whole."},{name:"Solstice Paragon",faction:"Solari",type:"champion",cost:5,count:1,power:5,toughness:4,move:2,range:1,keywords:["soar","aegis"],figure:"angel",text:"Soar, Aegis.",flavor:"No curse or bolt can touch one wrapped in the zenith sun."},{name:"Tide Conduit",faction:"Tideborn",type:"conduit",cost:0,count:14,figure:"shrine",text:"Play 1 Conduit per turn to increase your max Spark by +1.",flavor:"Brine-etched slate that pulls Spark from the mist between hexes."},{name:"Gale Skimmer",faction:"Tideborn",type:"champion",cost:1,count:2,power:2,toughness:1,move:2,range:1,keywords:["soar"],figure:"bird",text:"Soar.",flavor:"It rides the updrafts over contested Wellsprings before the battle lines form."},{name:"Phase Runner",faction:"Tideborn",type:"champion",cost:1,count:2,power:2,toughness:1,move:2,range:1,keywords:["blink"],figure:"monk",text:"Blink (Teleports over units and ignores Lock-In).",flavor:"A ripple of sea-spray, and she is already behind your line."},{name:"Aether Glimpse",faction:"Tideborn",type:"surge",cost:1,count:2,effect:"draw",countDraw:1,figure:"spell",text:"Draw 1 card.",flavor:"The Tideborn read the Weave three turns before anyone else feels the breeze."},{name:"Mistweaver Adept",faction:"Tideborn",type:"champion",cost:2,count:2,power:2,toughness:2,move:2,range:2,keywords:["volley","blink"],figure:"wizard",text:"Volley (2), Blink.",flavor:"Step into the fog, loose a bolt, vanish before the counter-charge."},{name:"Reef Sentinel",faction:"Tideborn",type:"champion",cost:2,count:2,power:1,toughness:4,move:2,range:1,keywords:["snare","shove"],figure:"warrior",text:"Snare, Shove.",flavor:"Coral harpoons drag flyers down and hurl raiders back a hex."},{name:"Sever the Weave",faction:"Tideborn",type:"surge",cost:2,count:2,effect:"counter",figure:"spell",text:"Counter the top spell on The Weave (Global range).",flavor:"A flick of the wrist unravels a rival's finest Rite into harmless foam."},{name:"Riptide Shove",faction:"Tideborn",type:"surge",cost:1,count:2,effect:"burn_shove",dmg:3,figure:"spell",text:"Deal 3 damage to target enemy Champion and push it 1 hex away.",flavor:"The undertow cares nothing for how firmly you braced your boots."},{name:"Cloudstrider Mystic",faction:"Tideborn",type:"champion",cost:3,count:2,power:3,toughness:2,move:2,range:1,keywords:["soar","insight"],figure:"bird",text:"Soar, Insight (Deploy: Draw 1 card).",flavor:"She gathers secrets from the high thermals where the Loom's shards drift."},{name:"Frostbolt Arcanist",faction:"Tideborn",type:"champion",cost:3,count:2,power:3,toughness:2,move:2,range:2,keywords:["volley","quickstrike"],figure:"wizard",text:"Volley (2), Quickstrike.",flavor:"Rime needles strike long before an arrow can leave the string."},{name:"Tidebind Cage",faction:"Tideborn",type:"boon",cost:2,count:2,effect:"pacify",figure:"shrine",text:"Boon: Target enemy Champion cannot move or attack.",flavor:"Suspended in a sphere of still water, even a titan can only watch."},{name:"Deepwell Obelisk",faction:"Tideborn",type:"pillar",cost:4,count:2,effect:"anthem",manaAmt:1,figure:"relic",text:"Pillar: Friendly Champions get +1/+1.",flavor:"Sunk deep into the hex-stone, it taps currents older than the five Orders."},{name:"Tidal Insight",faction:"Tideborn",type:"surge",cost:3,count:1,effect:"draw",countDraw:2,figure:"spell",text:"Draw 2 cards.",flavor:"When the tide turns, it brings twice the answers."},{name:"Tempest Drake",faction:"Tideborn",type:"champion",cost:4,count:1,power:4,toughness:4,move:2,range:1,keywords:["soar","aegis"],figure:"dragon",text:"Soar, Aegis.",flavor:"Lightning slides harmlessly off its rain-slick scales."},{name:"Tidal Sovereign",faction:"Tideborn",type:"champion",cost:5,count:1,power:4,toughness:5,move:2,range:1,keywords:["soar","blink","insight"],figure:"wizard",text:"Soar, Blink, Insight (Deploy: Draw 1 card).",flavor:"Wherever the sea-mist touches the board, the Sovereign already stands."},{name:"Leviathan's Undertow",faction:"Tideborn",type:"rite",cost:4,count:1,effect:"aoe_wrath",radius:2,figure:"spell",text:"Destroy all Champions within 2 hexes of target hex (Signal Reach).",flavor:"A spiral of dark water swallows formation and flank alike."},{name:"Hollow Conduit",faction:"Hollow",type:"conduit",cost:0,count:14,figure:"shrine",text:"Play 1 Conduit per turn to increase your max Spark by +1.",flavor:"Obsidian veins that drink the shadow cast by every fallen Champion."},{name:"Blight Skitterer",faction:"Hollow",type:"champion",cost:1,count:2,power:1,toughness:1,move:2,range:1,keywords:["bane"],figure:"rat",text:"Bane (Any combat damage fells a Champion).",flavor:"One scratch from its needle-fangs turns a colossus to ash."},{name:"Dusk Stalker",faction:"Hollow",type:"champion",cost:1,count:2,power:2,toughness:1,move:2,range:1,keywords:["intimidate"],figure:"vampire",text:"Intimidate (Only stopped by 2+ adjacent enemies).",flavor:"Lone sentries step aside and pretend they never saw the cloak pass."},{name:"Gloom Piercer",faction:"Hollow",type:"champion",cost:2,count:2,power:2,toughness:2,move:2,range:1,keywords:["leech"],figure:"vampire",text:"Leech.",flavor:"Every wound it carves pours fresh vigor back into the Hollow Citadel."},{name:"Nightwing Leech",faction:"Hollow",type:"champion",cost:2,count:2,power:1,toughness:2,move:2,range:1,keywords:["soar","leech"],figure:"batFlyer",text:"Soar, Leech.",flavor:"Silent wings circle the Wellsprings, sipping Spark and lifeblood alike."},{name:"Soul Siphon",faction:"Hollow",type:"surge",cost:2,count:2,effect:"drain",dmg:2,heal:1,figure:"spell",text:"Deal 2 damage to target Champion or Citadel; heal your Citadel 1 HP.",flavor:"Nothing in Shardreach is ever lost—it merely changes Citadels."},{name:"Grim Edict",faction:"Hollow",type:"rite",cost:3,count:2,effect:"destroy_creature",figure:"spell",text:"Destroy target enemy Champion (Signal Reach).",flavor:"The Syndicate writes a name in ash, and the board grows quieter."},{name:"Venomous Fang",faction:"Hollow",type:"boon",cost:1,count:2,effect:"aura_pump",bonusP:2,bonusT:0,grants:["bane"],figure:"shrine",text:"Boon: Target friendly Champion gets +2/+0 and Bane.",flavor:"A single drop of night-ichor makes even a recruit lethal to titans."},{name:"Crypt Reaper",faction:"Hollow",type:"champion",cost:3,count:2,power:2,toughness:2,move:2,range:1,keywords:["soar","bane","leech"],figure:"batFlyer",text:"Soar, Bane, Leech.",flavor:"It descends without sound and rises heavier with stolen light."},{name:"Shade Assassin",faction:"Hollow",type:"champion",cost:3,count:2,power:3,toughness:2,move:2,range:1,keywords:["blink","quickstrike"],figure:"vampire",text:"Blink, Quickstrike.",flavor:"You hear the steel only after your shadow detaches from the stone."},{name:"Dread Lancer",faction:"Hollow",type:"champion",cost:3,count:2,power:3,toughness:2,move:2,range:1,keywords:["intimidate","leech"],figure:"rider",text:"Intimidate, Leech.",flavor:"Its pale steed leaves frost on the grass and dread in the ranks."},{name:"Shrine of Ash",faction:"Hollow",type:"pillar",cost:4,count:2,effect:"anthem",figure:"shrine",text:"Pillar: Friendly Champions get +1/+1.",flavor:"Smoke rises from its brazier, sharpening every Syndicate blade."},{name:"Void Severance",faction:"Hollow",type:"surge",cost:3,count:1,effect:"destroy_creature",figure:"spell",text:"Destroy target enemy Champion (Signal Reach).",flavor:"Even mid-charge, a thread of the Weave can simply be cut."},{name:"Abyssal Wraith",faction:"Hollow",type:"champion",cost:4,count:1,power:4,toughness:3,move:2,range:1,keywords:["soar","intimidate"],figure:"batFlyer",text:"Soar, Intimidate.",flavor:"A ragged curtain of night that drifts straight for the Citadel gates."},{name:"Plague Sovereign",faction:"Hollow",type:"champion",cost:5,count:1,power:4,toughness:5,move:2,range:1,keywords:["bane","leech","aegis"],figure:"vampire",text:"Bane, Leech, Aegis.",flavor:"Spells shatter against its shroud while armies wither at its feet."},{name:"Eclipse Collapse",faction:"Hollow",type:"rite",cost:5,count:1,effect:"aoe_wrath",radius:2,figure:"spell",text:"Destroy all Champions within 2 hexes of target hex (Signal Reach).",flavor:"For one breathless second, the sun blinks out and the hexes empty."},{name:"Ember Conduit",faction:"Cinder",type:"conduit",cost:0,count:14,figure:"shrine",text:"Play 1 Conduit per turn to increase your max Spark by +1.",flavor:"Cracked basalt glowing at the seams—hot enough to temper a blade."},{name:"Ashblade Runner",faction:"Cinder",type:"champion",cost:1,count:2,power:2,toughness:2,move:2,range:1,keywords:["swift"],figure:"goblin",text:"Swift.",flavor:"Deployed at a sprint, swinging before the dust settles."},{name:"Sparkbrand Raider",faction:"Cinder",type:"champion",cost:1,count:2,power:2,toughness:2,move:2,range:1,keywords:["swift","quickstrike"],figure:"goblin",text:"Swift, Quickstrike.",flavor:"Cinder scouts measure victory in hexes crossed on turn one."},{name:"Scorch Bolt",faction:"Cinder",type:"surge",cost:1,count:2,effect:"burn",dmg:3,figure:"spell",text:"Deal 3 damage to target Champion or Citadel (Signal Reach).",flavor:"Short, loud, and aimed right at the weakest joint in the armor."},{name:"Cinder Hound",faction:"Cinder",type:"champion",cost:2,count:2,power:3,toughness:2,move:2,range:1,keywords:["swift"],figure:"wolf",text:"Swift.",flavor:"Its paws leave smoldering crescents across the grass."},{name:"Molten Hurler",faction:"Cinder",type:"champion",cost:2,count:2,power:2,toughness:2,move:2,range:2,keywords:["volley"],figure:"archer",text:"Volley (2).",flavor:"Slag-stones lobbed two hexes over the shieldwall."},{name:"Battering Rammer",faction:"Cinder",type:"champion",cost:2,count:2,power:2,toughness:3,move:2,range:1,keywords:["shove"],figure:"ape",text:"Shove.",flavor:"If the enemy won't step off the Wellspring, move them."},{name:"Blaze Fury",faction:"Cinder",type:"surge",cost:1,count:2,effect:"pump",bonus:3,bonusT:2,figure:"spell",text:"Target friendly Champion gets +3/+2 until end of turn.",flavor:"Pour Spark onto steel and strike before it melts."},{name:"Forgebreaker Brute",faction:"Cinder",type:"champion",cost:3,count:2,power:4,toughness:3,move:2,range:1,keywords:["swift","overrun"],figure:"beast",text:"Swift, Overrun.",flavor:"Blockers are just kindling on the road to the Citadel."},{name:"Magma Lancer",faction:"Cinder",type:"champion",cost:3,count:2,power:3,toughness:3,move:2,range:1,keywords:["quickstrike","intimidate"],figure:"rider",text:"Quickstrike, Intimidate.",flavor:"A white-hot pike that parts hesitant ranks like dry brush."},{name:"Molten Salvo",faction:"Cinder",type:"surge",cost:2,count:2,effect:"burn",dmg:4,figure:"spell",text:"Deal 4 damage to target Champion or Citadel (Signal Reach).",flavor:"When one spark isn't enough, empty the crucible."},{name:"Crucible Banner",faction:"Cinder",type:"pillar",cost:3,count:2,effect:"anthem",figure:"shrine",text:"Pillar: Friendly Champions get +1/+1.",flavor:"Planted in the dirt, its iron standard roars like a bellows."},{name:"Pyre Charger",faction:"Cinder",type:"champion",cost:4,count:1,power:4,toughness:4,move:2,range:1,keywords:["swift","shove"],figure:"rider",text:"Swift, Shove.",flavor:"It hits the front line like an anvil dropped from a ridge."},{name:"Volcanic Wyvern",faction:"Cinder",type:"champion",cost:5,count:1,power:5,toughness:5,move:3,range:1,keywords:["soar","overrun"],figure:"dragon",text:"Soar (Move 3), Overrun.",flavor:"Cinder's skies belong to wings of ember and thunder."},{name:"Caldera Titan",faction:"Cinder",type:"champion",cost:5,count:1,power:5,toughness:5,move:2,range:1,keywords:["overrun","shove"],figure:"beast",text:"Overrun, Shove.",flavor:"Every footstep cracks a hex and sends defenders tumbling."},{name:"Cinderstorm",faction:"Cinder",type:"rite",cost:4,count:1,effect:"aoe_burn",dmg:4,radius:2,figure:"spell",text:"Deal 4 damage to all enemy Champions within 2 hexes of target hex (Signal Reach).",flavor:"The sky splits red and rains glowing iron over the enemy flank."},{name:"Briar Conduit",faction:"Verdant",type:"conduit",cost:0,count:14,figure:"shrine",text:"Play 1 Conduit per turn to increase your max Spark by +1.",flavor:"Living roots braided around a Loom shard, pulsing with green vigor."},{name:"Rootbound Tender",faction:"Verdant",type:"champion",cost:1,count:2,power:1,toughness:2,move:2,range:1,keywords:["sparkweaver"],figure:"elf",text:"Sparkweaver (+1 bonus Spark at the start of your turn).",flavor:"She coaxes extra Spark from stones the other Orders think barren."},{name:"Mossback Cub",faction:"Verdant",type:"champion",cost:1,count:2,power:2,toughness:2,move:2,range:1,keywords:[],figure:"wolf",text:"Sturdy vanguard beast.",flavor:"Small only compared to what follows it out of the canopy."},{name:"Canopy Marksman",faction:"Verdant",type:"champion",cost:2,count:2,power:2,toughness:2,move:2,range:2,keywords:["quickstrike","volley","snare"],figure:"archer",text:"Quickstrike, Volley (2), Snare.",flavor:"Neither flyer nor charger crosses the clearing unpierced."},{name:"Timber Prowler",faction:"Verdant",type:"champion",cost:2,count:2,power:3,toughness:3,move:2,range:1,keywords:[],figure:"wolf",text:"Fierce pack hunter.",flavor:"Three hexes of silent moss, then a flash of teeth."},{name:"Briar Might",faction:"Verdant",type:"surge",cost:1,count:2,effect:"pump",bonus:3,bonusT:3,figure:"spell",text:"Target friendly Champion gets +3/+3 until end of turn.",flavor:"Sap surges like thunder; bark hardens faster than iron."},{name:"Thornhide Mantle",faction:"Verdant",type:"boon",cost:1,count:2,effect:"aura_pump",bonusP:2,bonusT:1,grants:["overrun"],figure:"shrine",text:"Boon: Target friendly Champion gets +2/+1 and Overrun.",flavor:"Woven from living iron-thorns that split shields in two."},{name:"Grove Channeler",faction:"Verdant",type:"champion",cost:2,count:2,power:1,toughness:3,move:2,range:1,keywords:["sparkweaver"],figure:"elf",text:"Sparkweaver (+1 bonus Spark at the start of your turn).",flavor:"Where two Channelers stand, a stampede is only a turn away."},{name:"Bramble Warden",faction:"Verdant",type:"champion",cost:3,count:2,power:3,toughness:4,move:2,range:1,keywords:["snare","shove"],figure:"centaur",text:"Snare, Shove.",flavor:"Vines yank flyers out of the air and hurl intruders off the Wellspring."},{name:"Ironbark Charger",faction:"Verdant",type:"champion",cost:3,count:2,power:4,toughness:3,move:2,range:1,keywords:["overrun"],figure:"centaur",text:"Overrun.",flavor:"Built like a battering ram, and twice as stubborn."},{name:"Heartwood Pillar",faction:"Verdant",type:"pillar",cost:2,count:1,effect:"mana_rock",manaAmt:1,figure:"relic",text:"Pillar: Grants +1 bonus Spark each turn.",flavor:"An ancient bough planted in battle-earth that blooms with pure Spark."},{name:"Stalking Lynx",faction:"Verdant",type:"champion",cost:3,count:2,power:3,toughness:3,move:2,range:1,keywords:["swift","aegis"],figure:"wolf",text:"Swift, Aegis.",flavor:"Too fast for the Weave, too wild for any cage."},{name:"Canopy Colossus",faction:"Verdant",type:"champion",cost:4,count:1,power:5,toughness:5,move:2,range:1,keywords:["snare","overrun"],figure:"ape",text:"Snare, Overrun.",flavor:"It swats wyverns from the sky and tramples shieldwalls on the same stride."},{name:"Elder Hornbeast",faction:"Verdant",type:"champion",cost:5,count:1,power:5,toughness:6,move:2,range:1,keywords:["overrun","shove"],figure:"beast",text:"Overrun, Shove.",flavor:"The oldest monarch of the Thornwood yields a hex to no one."},{name:"Verdant Behemoth",faction:"Verdant",type:"champion",cost:6,count:1,power:6,toughness:6,move:2,range:1,keywords:["overrun","aegis"],figure:"beast",text:"Overrun, Aegis.",flavor:"Spells bounce off its mossy hide like raindrops on a cliff."},{name:"Grove Monolith",faction:"Verdant",type:"pillar",cost:3,count:2,effect:"anthem",figure:"shrine",text:"Pillar: Friendly Champions get +1/+1.",flavor:"Its moss-carved runes awaken the primal fury of every beast nearby."}],dr={},ui={};for(const i of Object.values(vn))ui[i.deckName]=[];for(const i of Vu){const t={...i,cmc:i.cost,count:i.count,drawCount:i.countDraw,keywords:i.keywords?[...i.keywords]:[]};dr[t.name]=t;const e=vn[t.faction];e&&ui[e.deckName].push([t.count,t.name])}const Th=vn.Solari.deckName,Ah=vn.Cinder.deckName;let yo={};function Gu(i){yo=i}const Ea=new Map;function Wu(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return Math.abs(t)}function Xu(i,t,e){const n=i.figure||"warrior";if(i.type==="conduit")return`
      <polygon points="150,42 192,102 150,162 108,102" fill="${e}" stroke="${t}" stroke-width="3.5" opacity="0.92"/>
      <polygon points="150,58 176,102 150,146 124,102" fill="${t}" opacity="0.45"/>
      <polygon points="150,24 216,62 216,142 150,180 84,142 84,62" fill="none" stroke="${t}" stroke-width="2" stroke-dasharray="6 4" opacity="0.7"/>
      <circle cx="150" cy="102" r="14" fill="#ffffff" opacity="0.85"/>`;if(i.type==="surge"||i.type==="rite")return i.effect==="aoe_wrath"||i.effect==="aoe_burn"?`
        <circle cx="150" cy="102" r="64" fill="none" stroke="${t}" stroke-width="3" stroke-dasharray="10 5" opacity="0.8"/>
        <circle cx="150" cy="102" r="42" fill="${e}" opacity="0.55"/>
        <polygon points="150,30 166,84 222,102 166,120 150,174 134,120 78,102 134,84" fill="${t}" opacity="0.9"/>
        <circle cx="150" cy="102" r="14" fill="#fff"/>`:`
      <path d="M168,26 L112,106 L148,106 L130,178 L192,94 L154,94 Z" fill="${t}" stroke="#fff" stroke-width="2" opacity="0.95"/>
      <circle cx="150" cy="102" r="56" fill="none" stroke="${e}" stroke-width="3" opacity="0.65"/>`;if(i.type==="pillar"||i.type==="boon")return`
      <polygon points="150,32 174,64 168,166 132,166 126,64" fill="${e}" stroke="${t}" stroke-width="3"/>
      <polygon points="150,48 162,72 158,154 142,154 138,72" fill="${t}" opacity="0.5"/>
      <rect x="114" y="160" width="72" height="14" rx="4" fill="${t}" opacity="0.9"/>
      <circle cx="150" cy="86" r="11" fill="#fff" opacity="0.9"/>`;switch(n){case"angel":case"bird":return`
        <path d="M150,82 C110,44 62,56 54,94 C82,92 106,104 128,120 Z" fill="${t}" opacity="0.9"/>
        <path d="M150,82 C190,44 238,56 246,94 C218,92 194,104 172,120 Z" fill="${t}" opacity="0.9"/>
        <circle cx="150" cy="68" r="16" fill="#fff" opacity="0.95"/>
        <path d="M132,92 L168,92 L160,164 L140,164 Z" fill="${e}" stroke="${t}" stroke-width="2.5"/>
        <line x1="150" y1="36" x2="150" y2="170" stroke="#fff" stroke-width="3" opacity="0.7"/>`;case"dragon":case"batFlyer":return`
        <path d="M150,92 L66,44 L86,108 L56,126 L128,128 Z" fill="${e}" stroke="${t}" stroke-width="2.5"/>
        <path d="M150,92 L234,44 L214,108 L244,126 L172,128 Z" fill="${e}" stroke="${t}" stroke-width="2.5"/>
        <path d="M150,48 L170,84 L162,158 L138,158 L130,84 Z" fill="${t}" opacity="0.92"/>
        <circle cx="143" cy="72" r="3.5" fill="#0f172a"/><circle cx="157" cy="72" r="3.5" fill="#0f172a"/>`;case"wall":return`
        <path d="M98,48 L202,48 L202,118 C202,148 150,174 150,174 C150,174 98,148 98,118 Z" fill="${e}" stroke="${t}" stroke-width="4"/>
        <path d="M116,64 L184,64 L184,114 C184,134 150,154 150,154 C150,154 116,134 116,114 Z" fill="${t}" opacity="0.35"/>
        <line x1="150" y1="56" x2="150" y2="162" stroke="${t}" stroke-width="4"/>
        <line x1="108" y1="102" x2="192" y2="102" stroke="${t}" stroke-width="4"/>`;case"archer":case"elf":return`
        <path d="M118,40 C178,60 178,144 118,164" fill="none" stroke="${t}" stroke-width="6" stroke-linecap="round"/>
        <line x1="118" y1="42" x2="118" y2="162" stroke="#fff" stroke-width="2" opacity="0.7"/>
        <line x1="94" y1="102" x2="206" y2="102" stroke="#fff" stroke-width="4"/>
        <polygon points="214,102 194,90 198,102 194,114" fill="${t}"/>`;case"wizard":return`
        <polygon points="150,32 184,96 116,96" fill="${e}" stroke="${t}" stroke-width="3"/>
        <path d="M114,96 L186,96 L176,168 L124,168 Z" fill="${e}" stroke="${t}" stroke-width="2.5"/>
        <circle cx="150" cy="118" r="18" fill="${t}" opacity="0.9"/>
        <circle cx="150" cy="118" r="9" fill="#fff"/>`;case"wolf":case"beast":case"ape":case"rat":return`
        <path d="M98,150 L108,84 L126,50 L144,74 L156,74 L174,50 L192,84 L202,150 L150,170 Z" fill="${e}" stroke="${t}" stroke-width="3"/>
        <polygon points="130,104 144,110 132,116" fill="#fff"/>
        <polygon points="170,104 156,110 168,116" fill="#fff"/>
        <polygon points="142,132 150,146 158,132" fill="${t}"/>`;default:return`
        <circle cx="150" cy="60" r="20" fill="${t}" stroke="#fff" stroke-width="2"/>
        <path d="M112,92 L188,92 L176,166 L124,166 Z" fill="${e}" stroke="${t}" stroke-width="3"/>
        <line x1="186" y1="42" x2="178" y2="154" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
        <line x1="168" y1="122" x2="196" y2="122" stroke="${t}" stroke-width="5" stroke-linecap="round"/>`}}function $u(i){return i?Object.hasOwn(yo,i.name)?yo[i.name]:Rh(i):null}function Rh(i){if(!i)return null;if(Ea.has(i.name))return Ea.get(i.name);const t=vn[i.faction]||vn.Solari,e=Wu(i.name),n=e%6*60,s=150+(e%31-15),r=96+((e>>4)%21-10),a=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 204" width="300" height="204">
    <defs>
      <radialGradient id="g" cx="50%" cy="42%" r="68%">
        <stop offset="0%" stop-color="${t.bg2}"/>
        <stop offset="100%" stop-color="${t.bg1}"/>
      </radialGradient>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${t.color}" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="${t.color}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="300" height="204" fill="url(#g)"/>
    <g opacity="0.16" stroke="${t.accent}" stroke-width="1.2" fill="none">
      <polygon points="150,12 228,57 228,147 150,192 72,147 72,57" transform="rotate(${n} 150 102)"/>
      <polygon points="150,36 208,70 208,134 150,168 92,134 92,70"/>
      <polygon points="48,18 90,42 90,90 48,114 6,90 6,42"/>
      <polygon points="252,90 294,114 294,162 252,186 210,162 210,114"/>
    </g>
    <circle cx="${s}" cy="${r}" r="76" fill="url(#glow)"/>
    ${Xu(i,t.accent,t.color)}
  </svg>`,o="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(a);return Ea.set(i.name,o),o}function gi(i){const t=dr[i];return t?$u(t):null}function na(i){const t=[];for(const[e,n]of i){const s=dr[n];if(s)for(let r=0;r<e;r++)t.push({...s,keywords:[...s.keywords||[]]})}return t}const Yu=""+new URL("solar_conduit-LCobiKwY.webp",import.meta.url).href,qu=""+new URL("sunspire_recruit-DEaetzVq.webp",import.meta.url).href,ju=""+new URL("radiant_shieldbearer-vnBxqxpk.webp",import.meta.url).href,Ku=""+new URL("dawnblade_duelist-CaOaZOFL.webp",import.meta.url).href,Zu=""+new URL("aegis_bastion-DwJLbuWl.webp",import.meta.url).href,Ju=""+new URL("skywatch_lancer-DQDAXO8S.webp",import.meta.url).href,Qu=""+new URL("sunbeam_ward-Bw58l3ah.webp",import.meta.url).href,td=""+new URL("banishing_ray-DJKs4cun.webp",import.meta.url).href,ed=""+new URL("vow_of_stillness-pQ2Iex9M.webp",import.meta.url).href,nd=""+new URL("pillar_of_the_dawn-DOiz24v0.webp",import.meta.url).href,id=""+new URL("oathbound_templar-CRsJ7Q-R.webp",import.meta.url).href,sd=""+new URL("halo_cleric-CwaeEsmm.webp",import.meta.url).href,rd=""+new URL("solar_reckoning-DO9B8lx7.webp",import.meta.url).href,ad=""+new URL("valkyrie_of_the_spire-1aoKM-L7.webp",import.meta.url).href,od=""+new URL("archon_of_first_light-BKMGUQqs.webp",import.meta.url).href,ld=""+new URL("solstice_paragon-DBrSQc2s.webp",import.meta.url).href,cd=""+new URL("tide_conduit-BMXG-jhC.webp",import.meta.url).href,hd=""+new URL("gale_skimmer-DlhIykIJ.webp",import.meta.url).href,ud=""+new URL("phase_runner-BzZfNEQV.webp",import.meta.url).href,dd=""+new URL("aether_glimpse-CY3HiJui.webp",import.meta.url).href,fd=""+new URL("mistweaver_adept-DqiOLsvf.webp",import.meta.url).href,pd=""+new URL("reef_sentinel-DbVAc2CW.webp",import.meta.url).href,md=""+new URL("sever_the_weave-DdrTzTQj.webp",import.meta.url).href,gd=""+new URL("riptide_shove-x_qOnlST.webp",import.meta.url).href,_d=""+new URL("cloudstrider_mystic-cSAZSI9Q.webp",import.meta.url).href,vd=""+new URL("frostbolt_arcanist-z_mSmjRu.webp",import.meta.url).href,xd=""+new URL("tidebind_cage-CvgLhjOO.webp",import.meta.url).href,yd=""+new URL("deepwell_obelisk-_bHrtfAn.webp",import.meta.url).href,bd=""+new URL("tidal_insight-Be7wZ49V.webp",import.meta.url).href,wd=""+new URL("tempest_drake-DNZeek0L.webp",import.meta.url).href,Md=""+new URL("tidal_sovereign-yLvZVyoF.webp",import.meta.url).href,Sd=""+new URL("leviathan_s_undertow-BmfCmpIX.webp",import.meta.url).href,Ed=""+new URL("hollow_conduit-hGpY6EmJ.webp",import.meta.url).href,Td=""+new URL("blight_skitterer-BGNBOnYN.webp",import.meta.url).href,Ad=""+new URL("dusk_stalker-MhuTjVbJ.webp",import.meta.url).href,Rd=""+new URL("gloom_piercer-BHfSFgVe.webp",import.meta.url).href,Cd=""+new URL("nightwing_leech-DsL-p3Lz.webp",import.meta.url).href,Pd=""+new URL("soul_siphon-BHYJwDIN.webp",import.meta.url).href,Ld=""+new URL("grim_edict-zSab95BR.webp",import.meta.url).href,kd=""+new URL("venomous_fang-Bb1sFkPt.webp",import.meta.url).href,Dd=""+new URL("crypt_reaper-CCws3v13.webp",import.meta.url).href,Id=""+new URL("shade_assassin-BOb2hzvX.webp",import.meta.url).href,Ud=""+new URL("dread_lancer-ByK8A790.webp",import.meta.url).href,Nd=""+new URL("shrine_of_ash-C4UNeOp4.webp",import.meta.url).href,Fd=""+new URL("void_severance-DmqqTNZk.webp",import.meta.url).href,Od=""+new URL("abyssal_wraith-BXA1zTa9.webp",import.meta.url).href,Bd=""+new URL("plague_sovereign-jtZQ3pJN.webp",import.meta.url).href,zd=""+new URL("eclipse_collapse-C33WMUAK.webp",import.meta.url).href,Hd=""+new URL("ember_conduit-CtLwOKWy.webp",import.meta.url).href,Vd=""+new URL("ashblade_runner-DpxUozcZ.webp",import.meta.url).href,Gd=""+new URL("sparkbrand_raider-DW9dLupn.webp",import.meta.url).href,Wd=""+new URL("scorch_bolt-CUqhZ002.webp",import.meta.url).href,Xd=""+new URL("cinder_hound-4_lmx0xG.webp",import.meta.url).href,$d=""+new URL("molten_hurler-Bw9YQdfL.webp",import.meta.url).href,Yd=""+new URL("battering_rammer-CMAUfjEE.webp",import.meta.url).href,qd=""+new URL("blaze_fury-B_4R9VrV.webp",import.meta.url).href,jd=""+new URL("forgebreaker_brute-u0tC0uM3.webp",import.meta.url).href,Kd=""+new URL("magma_lancer-D9g0SoU2.webp",import.meta.url).href,Zd=""+new URL("molten_salvo-CY9jrCNh.webp",import.meta.url).href,Jd=""+new URL("crucible_banner-D1FbeTRt.webp",import.meta.url).href,Qd=""+new URL("pyre_charger-BcAMVEKU.webp",import.meta.url).href,tf=""+new URL("volcanic_wyvern-Dha0EIFe.webp",import.meta.url).href,ef=""+new URL("caldera_titan-C_gIfv7_.webp",import.meta.url).href,nf=""+new URL("cinderstorm-Bm-g2S4-.webp",import.meta.url).href,sf=""+new URL("briar_conduit-CCs5zljj.webp",import.meta.url).href,rf=""+new URL("rootbound_tender-Be2sHle_.webp",import.meta.url).href,af=""+new URL("mossback_cub-BeDpWe3H.webp",import.meta.url).href,of=""+new URL("canopy_marksman-vkbVPB0H.webp",import.meta.url).href,lf=""+new URL("timber_prowler-hYy6uKIS.webp",import.meta.url).href,cf=""+new URL("briar_might-DLFixL9N.webp",import.meta.url).href,hf=""+new URL("thornhide_mantle-BnHbdwhC.webp",import.meta.url).href,uf=""+new URL("grove_channeler-BwV-yfu9.webp",import.meta.url).href,df=""+new URL("bramble_warden-DaEaNNvc.webp",import.meta.url).href,ff=""+new URL("ironbark_charger-CieZi6ws.webp",import.meta.url).href,pf=""+new URL("heartwood_pillar-BOngsYTc.webp",import.meta.url).href,mf=""+new URL("stalking_lynx-Re8ipWqC.webp",import.meta.url).href,gf=""+new URL("canopy_colossus-BtA8zXdT.webp",import.meta.url).href,_f=""+new URL("elder_hornbeast-XkUDAMLN.webp",import.meta.url).href,vf=""+new URL("verdant_behemoth-zMffYH2y.webp",import.meta.url).href,xf=""+new URL("grove_monolith-DPIxBJfm.webp",import.meta.url).href,yf={"Solar Conduit":Yu,"Sunspire Recruit":qu,"Radiant Shieldbearer":ju,"Dawnblade Duelist":Ku,"Aegis Bastion":Zu,"Skywatch Lancer":Ju,"Sunbeam Ward":Qu,"Banishing Ray":td,"Vow of Stillness":ed,"Pillar of the Dawn":nd,"Oathbound Templar":id,"Halo Cleric":sd,"Solar Reckoning":rd,"Valkyrie of the Spire":ad,"Archon of First Light":od,"Solstice Paragon":ld,"Tide Conduit":cd,"Gale Skimmer":hd,"Phase Runner":ud,"Aether Glimpse":dd,"Mistweaver Adept":fd,"Reef Sentinel":pd,"Sever the Weave":md,"Riptide Shove":gd,"Cloudstrider Mystic":_d,"Frostbolt Arcanist":vd,"Tidebind Cage":xd,"Deepwell Obelisk":yd,"Tidal Insight":bd,"Tempest Drake":wd,"Tidal Sovereign":Md,"Leviathan's Undertow":Sd,"Hollow Conduit":Ed,"Blight Skitterer":Td,"Dusk Stalker":Ad,"Gloom Piercer":Rd,"Nightwing Leech":Cd,"Soul Siphon":Pd,"Grim Edict":Ld,"Venomous Fang":kd,"Crypt Reaper":Dd,"Shade Assassin":Id,"Dread Lancer":Ud,"Shrine of Ash":Nd,"Void Severance":Fd,"Abyssal Wraith":Od,"Plague Sovereign":Bd,"Eclipse Collapse":zd,"Ember Conduit":Hd,"Ashblade Runner":Vd,"Sparkbrand Raider":Gd,"Scorch Bolt":Wd,"Cinder Hound":Xd,"Molten Hurler":$d,"Battering Rammer":Yd,"Blaze Fury":qd,"Forgebreaker Brute":jd,"Magma Lancer":Kd,"Molten Salvo":Zd,"Crucible Banner":Jd,"Pyre Charger":Qd,"Volcanic Wyvern":tf,"Caldera Titan":ef,Cinderstorm:nf,"Briar Conduit":sf,"Rootbound Tender":rf,"Mossback Cub":af,"Canopy Marksman":of,"Timber Prowler":lf,"Briar Might":cf,"Thornhide Mantle":hf,"Grove Channeler":uf,"Bramble Warden":df,"Ironbark Charger":ff,"Heartwood Pillar":pf,"Stalking Lynx":mf,"Canopy Colossus":gf,"Elder Hornbeast":_f,"Verdant Behemoth":vf,"Grove Monolith":xf};function rr(i){const t=[],e=i.conduitNames||[];for(let s=0;s<(i.lands||0);s++)t.push({kind:"conduit",name:e[s]||null});const n=i.sparkRocks||[];for(let s=0;s<(i.manaRocks||0);s++)t.push({kind:"pillar",name:n[s]||null});for(let s=0;s<(i.sparkWells||0);s++)t.push({kind:"well",name:"Wellspring"});for(let s=0;s<(i.sparkWeavers||0);s++)t.push({kind:"weaver",name:"Sparkweaver"});for(;t.length<(i.mana||0);)t.push({kind:"extra",name:"Extra Spark"});return t}function Kl(i,t){if(i<=0)return 0;const n=(Math.max(0,6-t)*1+2)/6;return i*n}function Ta(i,t,e,n){if(i<=0)return 0;if(e<=0)return 1;const s=(t-1)/6;if(n)return 1-Math.pow(s,i);const r=Math.max(0,6-t)/6,a=1/6,o=Math.min(e,i*2+1);let l=new Float64Array(o+1);l[0]=1;for(let c=0;c<i;c++){const h=new Float64Array(o+1);for(let u=0;u<=o;u++){const d=l[u];d!==0&&(h[u]+=d*s,h[Math.min(o,u+1)]+=d*r,h[Math.min(o,u+2)]+=d*a)}l=h}return l[o]}function En(i,t){if(!t||!t.isCombatant)return .5;const e=i.getUnitPower(t),n=i.getUnitToughness(t)-t.damage,s=i.players[1-t.owner].tower,r=bt(t,s);let a=e*1.45+Math.max(0,n)*.95;return t.card.type==="planeswalker"&&(a+=4.5),t.keywords.includes("soar")&&(a+=1.6),t.keywords.includes("leech")&&(a+=1.5),t.keywords.includes("bane")&&(a+=2.2),t.keywords.includes("quickstrike")&&(a+=1.2),(t.keywords.includes("volley")||t.range>1)&&(a+=1.4),t.keywords.includes("overrun")&&(a+=.7),t.keywords.includes("sentinel")&&(a+=.6),t.keywords.includes("aegis")&&(a+=1.3),t.keywords.includes("blink")&&(a+=1.2),t.keywords.includes("shove")&&(a+=.8),t.keywords.includes("sparkweaver")&&(a+=i.players[t.owner].lands<4?1.5:.3),t.keywords.includes("bulwark")&&(a=Math.max(1.8,n*.75)),t.pacified&&(a*=.15),!t.keywords.includes("bulwark")&&e>0&&(a+=Math.max(0,4-r)*.45),a}function ar(i,t,e,n=0,s=0){const r=i.players[t.owner],a=i.players[1-t.owner],o=i.getUnitPower(t)+n,l=i.getUnitToughness(t)+s-t.damage,c=bt(t,e),h=c>1,u=!h&&t.movedDist>=2,d=h?4:u?2:3,f=Kl(o,d);if(e.kind==="tower"){const G=Ta(o,d,a.hp,!1),tt=t.keywords.includes("leech")&&r.hp<20?Math.min(20-r.hp,f)*.7:0;return{score:f*2.4+G*40+tt+(u?1.2:0),expDmg:f,pKillDef:G,pDieAtt:0,killsTower:G}}const g=i.units.find(G=>G.id===e.unitId);if(!g)return{score:-999,expDmg:0,pKillDef:0,pDieAtt:0};const _=i.getUnitPower(g),m=i.getUnitToughness(g)-g.damage,p=t.keywords.includes("bane"),x=Ta(o,d,m,p),b=bt(t,a.tower)===1,y=c===1&&!g.pacified&&_>0&&(!t.keywords.includes("soar")||g.keywords.includes("soar")||g.keywords.includes("snare")||g.range>1||b);let C=0,T=0;if(y){const G=Ta(_,3,l,g.keywords.includes("bane")),tt=Kl(_,3);t.keywords.includes("quickstrike")?(C=(1-x)*G,T=(1-x)*tt):(C=G,T=tt)}const A=En(i,g),P=En(i,t),M=bt(g,r.tower)<=2?2.5:0,v=bt(g,a.tower)<=1?1.4:0,L=t.keywords.includes("leech")&&r.hp<20?Math.min(20-r.hp,f)*.65:0,z=y&&g.keywords.includes("leech")&&a.hp<20?T*.5:0,F=t.keywords.includes("overrun")&&bt(g,a.tower)===1?Math.max(0,f-m)*2.2:0,X=(1-x)*Math.min(f,m)*.25;return{score:x*(A+M+v)-C*(P*1.12)+X+L+F-z,expDmg:f,pKillDef:x,pDieAtt:C,defVal:A,attVal:P,def:g}}function bf(i,t,e){const n=t.owner,s=t.keywords.includes("soar"),r=t.keywords.includes("intimidate"),a=t.keywords.includes("quickstrike"),o=i.getUnitPower(t),l=new Map,c=(d,f)=>`${d},${f}`,h=[{c:e.c,r:e.r,cost:0}];l.set(c(e.c,e.r),0);const u=i.units.filter(d=>d.owner!==n&&d.isCombatant&&!d.pacified);for(;h.length>0;){h.sort((f,g)=>f.cost-g.cost);const d=h.shift();if(!(d.cost>l.get(c(d.c,d.r))))for(const f of wo(d.c,d.r)){const g=i.getUnitAt(f.c,f.r);if(i.isTowerHex(f.c,f.r)&&!(f.c===e.c&&f.r===e.r)||g&&g.owner!==n&&!s)continue;let _=1;if(!s){let x=0,b=0;for(const y of u)if(bt(y,f)===1){x++;const C=i.getUnitToughness(y)-y.damage,T=i.getUnitPower(y);y.keywords.includes("bane")&&!a?b+=3.2:y.keywords.includes("bulwark")&&C>o?b+=2.6:T>=i.getUnitToughness(t)&&!a?b+=1.6:b+=.65}r&&x===1&&(b*=.35),_+=b}const m=d.cost+_,p=c(f.c,f.r);(!l.has(p)||m<l.get(p))&&(l.set(p,m),h.push({c:f.c,r:f.r,cost:m}))}}return l}function wf(i,t){const e=i.players[t],n=i.players[1-t];if(!i.inArcaneRelay(t,n.tower))return 0;let s=e.mana,r=0;const a=e.hand.filter(o=>o.effect==="burn"||o.effect==="drain").sort((o,l)=>l.dmg/Math.max(1,l.cmc)-o.dmg/Math.max(1,o.cmc));for(const o of a)o.cmc<=s&&(s-=o.cmc,r+=o.dmg||3);return r}function Mf(i,t,e,n){if(n.length===0)return null;const s=i.players[t],r=i.players[1-t],a=i.units.filter(m=>m.owner!==t&&m.isCombatant&&!m.pacified),o=e.keywords||[],l=o.includes("bulwark")||o.includes("bane"),c=(e.range||1)>1||o.includes("sparkweaver")||e.type==="planeswalker",h=o.includes("soar"),u=o.includes("swift"),d=a.filter(m=>m.keywords.includes("soar")),f=a.filter(m=>bt(m,s.tower)<=3);let g=n[0],_=-1e9;for(const m of n){let p=0;const x=bt(m,r.tower),b=bt(m,s.tower);if(l)if(b===1&&(d.length>0||f.length>0)&&(p+=4),f.length>0){const y=Math.min(...f.map(C=>bt(m,C)));p+=(4-y)*2.2}else p+=(6-x)*.6+(m.r===2?1.5:0);else if(c){p+=(6-x)*1.1;for(const y of a){const C=bt(m,y);C===1?p-=4.5:C===2&&(e.range||1)>=2&&(p+=1.8)}e.type==="planeswalker"&&(p+=(6-x)*.8)}else{if(p+=(6-x)*2.4,!h)for(const y of a){const C=Math.abs(m.r-y.r);(y.keywords.includes("bulwark")||y.keywords.includes("bane"))&&(C===0?p-=2.2:C>=2&&(p+=1.4)),!u&&bt(m,y)===1&&i.getUnitPower(y)>=(e.toughness||1)&&(p-=3)}for(const y of jn)i.getUnitAt(y.c,y.r)||(p+=Math.max(0,3-bt(m,y))*.7)}p>_&&(_=p,g=m)}return g}function Sf(i,t,e,n=!1){const s=i.players[t],r=i.players[1-t],a=i.getValidSpellTargets(t,e);if(a.length===0||e.effect==="counter"||e.effect==="pump")return null;if(e.effect==="draw")return s.hand.some(l=>l.effect==="counter")&&!n&&s.mana<=3?null:{target:a[0],value:2.2+(e.count||1)*1.4};if(e.type==="champion"){const o=Mf(i,t,e,a);if(!o)return null;const l=(e.cmc||1)*2+(e.power||0)*.9+(e.toughness||e.loyalty||1)*.6+((e.keywords||[]).includes("swift")?1.8:0)+((e.keywords||[]).includes("soar")?1.5:0)+(e.type==="planeswalker"?3.5:0)+((e.keywords||[]).includes("sparkweaver")&&s.lands<=3?2.5:0);return{target:o,value:l}}if(e.type==="pillar"){const o=i.units.filter(c=>c.owner===t&&c.isCombatant).length;a.sort((c,h)=>bt(c,s.tower)-bt(h,s.tower));const l=e.effect==="mana_rock"?7:o>=2?4.5+o*1.5:2.5;return{target:a[0],value:l}}if(e.effect==="aura_pump"){let o=null,l=-1e9;for(const c of a){const h=i.units.find(d=>d.id===c.unitId);if(!h||h.keywords.includes("bulwark")||h.pacified||h.keywords.includes("sparkweaver")&&a.length>1)continue;const u=(h.sick?1.5:4)+(h.keywords.includes("soar")?2.5:0)+i.getUnitPower(h)*.7+(h.range>1?1.2:0);u>l&&(l=u,o=c)}return o?{target:o,value:l}:null}if(e.effect==="burn"||e.effect==="drain"){const o=e.dmg||3,l=a.find(u=>u.kind==="tower"&&u.owner===1-t);if(l&&r.hp<=o)return{target:l,value:100};let c=null,h=-1e9;for(const u of a){if(u.kind!=="unit")continue;const d=i.units.find(g=>g.id===u.unitId);if(!d||d.owner===t)continue;if(i.getUnitToughness(d)-d.damage<=o){const g=En(i,d),_=bt(d,s.tower)<=2?3.5:0,m=g+_+1.5;m>h&&(h=m,c=u)}}return c&&h>=4.2?{target:c,value:h}:l&&(r.hp<=9||n||s.hand.length>=5)?{target:l,value:3.5+o*.8+(r.hp<=8?3:0)}:c&&h>=2.8?{target:c,value:h}:null}if(e.effect==="exile_creature"||e.effect==="destroy_creature"||e.effect==="pacify"||e.effect==="burn_shove"){let o=null,l=-1e9;for(const h of a){const u=i.units.find(f=>f.id===h.unitId);if(!u||u.owner===t||u.pacified)continue;let d=En(i,u);bt(u,s.tower)<=2&&(d+=4),(u.keywords.includes("soar")||u.keywords.includes("bane")||u.keywords.includes("leech"))&&(d+=1.5),e.effect==="exile_creature"&&r.hp<20&&(d-=Math.min(20-r.hp,i.getUnitPower(u))*.35),d>l&&(l=d,o=h)}const c=s.hp<=8?2.5:4.2;return o&&l>=c?{target:o,value:l+1}:null}if(e.effect==="aoe_wrath"||e.effect==="aoe_burn"){const o=e.radius||2;let l=null,c=-1e9;for(const h of a){let u=0,d=0,f=0;for(const _ of i.units)!_.isCombatant||bt(_,h)>o||(_.owner!==t?(u+=En(i,_),f++):d+=En(i,_));const g=u-d*1.15;(f>=2&&g>c||f>=1&&s.hp<=7&&g>c)&&(c=g,l=h)}return l&&c>=4.5?{target:l,value:c+3}:null}return null}function Ef(i,t,e){const n=i.getReachableHexes(e);if(n.length===0)return null;const s=i.players[t],r=i.players[1-t],a=e.range>1,o=e.keywords.includes("soar"),l=i.getUnitPower(e),c=i.getUnitToughness(e)-e.damage,h=i.units.filter(T=>T.owner!==t&&T.isCombatant&&!T.pacified),u=h.filter(T=>bt(T,s.tower)<=2&&i.getUnitPower(T)>0),d=h.filter(T=>T.keywords.includes("soar")&&bt(T,s.tower)<=3),f=u.length>0&&s.hp<=14||u.reduce((T,A)=>T+i.getUnitPower(A),0)>=s.hp,m=i.units.filter(T=>T.owner===t&&T.isCombatant&&!T.sick&&!T.tapped&&!T.pacified&&bt(T,r.tower)<=T.range+T.moveLeft).reduce((T,A)=>T+i.getUnitPower(A),0)+wf(i,t)>=r.hp,p=bf(i,e,r.tower),x=(T,A)=>`${T},${A}`,b=[{c:e.c,r:e.r,dist:0,stay:!0},...n.map(T=>({...T,stay:!1}))];let y=b[0],C=-1e9;for(const T of b){let A=0;const P=bt(T,r.tower),M=bt(T,s.tower),v=p.get(x(T.c,T.r))??P+4;if(P<=e.range){const F=!a&&e.movedDist+T.dist>=2;A+=18+(m?25:0)+(F?5.5:0),a&&P===2&&(A+=3.5)}else A-=v*2.6,A-=P*.4;const L=jn.some(F=>F.c===T.c&&F.r===T.r);if(L&&(A+=s.lands<6?5.5:3.2,a&&(A+=2)),f&&!m){M===1&&d.length>0&&(A+=10);for(const F of u){const X=bt(T,F);if(X<=e.range){const j={...e,c:T.c,r:T.r,movedDist:e.movedDist+T.dist},G=ar(i,j,{kind:"unit",c:F.c,r:F.r,unitId:F.id});G.score>-1&&(A+=7.5+G.score)}else X===1&&!a&&(A+=3)}}let z=0;for(const F of h){const X=bt(T,F),j=i.getUnitPower(F),G=i.getUnitToughness(F)-F.damage;if(X<=e.range&&(!F.keywords.includes("soar")||o||a||e.keywords.includes("snare")||bt(F,s.tower)===1)){const $={...e,c:T.c,r:T.r,movedDist:e.movedDist+T.dist},at=ar(i,$,{kind:"unit",c:F.c,r:F.r,unitId:F.id});at.score>z&&(z=at.score)}X===1&&(a?A-=6:o||(F.keywords.includes("bane")&&!e.keywords.includes("quickstrike")&&l>1?A-=6.5:F.keywords.includes("bulwark")&&G>l?A-=4.5:j>=c&&!e.keywords.includes("quickstrike")&&z<1&&(A-=2.5)))}z>1.2&&(A+=z*1.15),T.stay&&P>e.range&&!L&&(A-=.15),A>C&&(C=A,y=T)}return y.stay?null:{c:y.c,r:y.r}}function Tf(i,t){const e=i.players[t],n=i.players[1-t],s=e.hand.findIndex(r=>r.effect==="pump"&&r.cmc<=e.mana);if(s!==-1){const r=e.hand[s],a=r.bonus||2;r.bonusT;const o=i.units.filter(h=>h.owner===t&&h.isCombatant&&!h.sick&&!h.tapped&&!h.pacified&&!h.attacked&&i.inArcaneRelay(t,h));let l=null,c=0;for(const h of o){const u=i.getAttackableTargets(h);for(const d of u){const f=ar(i,h,d,0,0),g=ar(i,h,d,a,a),_=g.score-Math.max(0,f.score),m=d.kind==="tower"&&g.killsTower>.7&&f.killsTower<.6,p=d.kind==="tower"&&n.hp<=12;if(m)return{handIdx:s,target:{kind:"unit",c:h.c,r:h.r,unitId:h.id}};(_>=4.2||p)&&_>c&&(c=_,l=h)}}if(l)return{handIdx:s,target:{kind:"unit",c:l.c,r:l.r,unitId:l.id}}}return null}function Af(i,t){var a,o,l;if(i.stack.length===0)return null;const e=i.stack[i.stack.length-1];if(e.caster===t)return null;const n=i.players[t];i.players[1-t];const s=e.card,r=n.hand.findIndex(c=>c.effect==="counter"&&c.cmc<=n.mana);if(r!==-1){let c=!1;if(s.effect==="aoe_wrath"||s.effect==="aoe_burn")c=!0;else if(s.type==="planeswalker")c=!0;else if((s.effect==="burn"||s.effect==="drain")&&((a=e.target)==null?void 0:a.kind)==="tower"&&n.hp<=(s.dmg||3)+3)c=!0;else if(s.effect==="exile_creature"||s.effect==="destroy_creature"||s.effect==="pacify"||s.effect==="burn_shove"){const h=i.units.find(u=>{var d;return u.id===((d=e.target)==null?void 0:d.unitId)});h&&h.owner===t&&En(i,h)>=5&&(c=!0)}else(s.cmc>=3||s.cmc>=2&&n.mana>=3||s.effect==="counter")&&(c=!0);if(c)return{handIdx:r,target:{kind:"stack"}}}if((s.effect==="burn"||s.effect==="drain")&&((o=e.target)==null?void 0:o.kind)==="unit"){const c=i.units.find(h=>h.id===e.target.unitId);if(c&&c.owner===t&&i.inArcaneRelay(t,c)){const h=i.getUnitToughness(c)-c.damage,u=s.dmg||3,d=n.hand.findIndex(f=>f.effect==="pump"&&f.cmc<=n.mana&&h+(f.bonus||3)>u);if(d!==-1&&h<=u&&En(i,c)>=3.8)return{handIdx:d,target:{kind:"unit",c:c.c,r:c.r,unitId:c.id}}}}if((s.effect==="aura_pump"||s.effect==="pump")&&((l=e.target)==null?void 0:l.kind)==="unit"){const c=i.units.find(h=>h.id===e.target.unitId);if(c&&c.owner!==t&&i.inArcaneRelay(t,c)&&!c.keywords.includes("aegis")&&!c.keywords.includes("shroud")){const h=n.hand.findIndex(u=>u.type==="surge"&&u.cmc<=n.mana&&(u.effect==="destroy_creature"||u.effect==="exile_creature"||(u.effect==="burn"||u.effect==="drain")&&(u.dmg||3)>=i.getUnitToughness(c)-c.damage));if(h!==-1)return{handIdx:h,target:{kind:"unit",c:c.c,r:c.r,unitId:c.id}}}}return null}function Rf(i,t,e){if(i.stack.length>0||i.winner!==null)return null;const n=i.players[t],s=i.players[1-t];if(n.mana<=0)return null;if(e==="before_combat"){const r=i.units.filter(a=>a.owner!==t&&a.isCombatant&&!a.sick&&!a.tapped&&!a.pacified&&i.inArcaneRelay(t,a)).filter(a=>!a.keywords.includes("aegis")&&!a.keywords.includes("shroud")).filter(a=>bt(a,n.tower)<=a.range||a.movedDist>=2).sort((a,o)=>En(i,o)-En(i,a));for(const a of r){const o=i.getUnitToughness(a)-a.damage,l=n.hand.findIndex(c=>c.type==="surge"&&c.cmc<=n.mana&&((c.effect==="burn"||c.effect==="drain")&&(c.dmg||3)>=o||(c.effect==="destroy_creature"||c.effect==="exile_creature")&&En(i,a)>=4.2));if(l!==-1)return{handIdx:l,target:{kind:"unit",c:a.c,r:a.r,unitId:a.id}}}}if(e==="end_of_turn"){const r=n.hand.findIndex(a=>a.type==="surge"&&a.effect==="draw"&&a.cmc<=n.mana);if(r!==-1)return{handIdx:r,target:{kind:"self",c:n.tower.c,r:n.tower.r}};if(i.inArcaneRelay(t,s.tower)){const a=n.hand.findIndex(o=>o.type==="surge"&&(o.effect==="burn"||o.effect==="drain")&&o.cmc<=n.mana);if(a!==-1)return{handIdx:a,target:{kind:"tower",c:s.tower.c,r:s.tower.r,owner:1-t}}}}return null}function Cf(i,t){if(i.winner!==null||i.activePlayer!==t)return"done";const e=i.players[t],n=i.players[1-t];if(i.stack.length>0)return i.resolveTopOfStack(),"step";if(i.phase==="MAIN1"||i.phase==="MAIN2"){const s=i.phase==="MAIN2";if(!e.landPlayedThisTurn){const g=e.hand.findIndex(_=>_.type==="conduit");if(g!==-1)return i.playLand(t,g),"step"}const r=e.hand.some(g=>g.effect==="counter")&&e.lands>=3&&e.hp>6,a=!s&&e.hand.some(g=>g.effect==="pump")&&i.units.some(g=>{if(g.owner!==t||!g.isCombatant||g.sick||g.tapped||g.pacified)return!1;const _=g.range+g.moveLeft;return bt(g,n.tower)<=_?!0:i.units.some(m=>m.owner!==t&&m.isCombatant&&bt(g,m)<=_)}),o=(r?2:0)+(a?1:0),l=[],c=e.mana+l.length,h=g=>{let _=null;for(let m=0;m<e.hand.length;m++){const p=e.hand[m];if(p.type==="conduit"||p.cmc>g)continue;const x=Sf(i,t,p,s);x&&(!_||x.value>_.value)&&(_={idx:m,card:p,...x})}return _},u=h(c),d=u&&u.value>=90?e.mana:Math.max(0,e.mana-o),f=h(d);if(l.length>0){const g=u&&u.value>=90?c:Math.max(0,c-o),_=h(g);if(_&&(!f||_.value>f.value+.5)&&_.card.cmc>d)return i.tapManaDork(l[0].id),"step"}return f?(i.castSpell(t,f.idx,f.target),"cast"):(i.nextPhase(),s?"done":"step")}if(i.phase==="MOVE"){const s=i.units.filter(r=>r.owner===t&&r.isCombatant&&!r.sick&&!r.tapped&&!r.pacified&&r.moveLeft>0).sort((r,a)=>{const o=l=>(l.keywords.includes("soar")?20:0)+(l.range>1?10:0)+i.getUnitPower(l);return o(a)-o(r)});if(s.length>0){const r=s[0],a=Ef(i,t,r);return a&&i.moveUnit(r.id,a.c,a.r),r.moveLeft=0,"step"}return i.nextPhase(),"step"}if(i.phase==="COMBAT"){const s=i.combatStep();if(s==="block")return"blocks";if(s==="resolved")return i.nextPhase(),"step";const r=Tf(i,t);if(r)return i.castSpell(t,r.handIdx,r.target),"cast";const a=i.units.filter(o=>o.owner===t&&o.isCombatant&&!o.sick&&!o.tapped&&!o.pacified&&!o.attacked).sort((o,l)=>{const c=h=>(h.range>1?30:0)+(h.keywords.includes("quickstrike")?15:0)+i.getUnitPower(h);return c(l)-c(o)});for(const o of a){const l=i.getAttackableTargets(o);if(l.length===0){o.attacked=!0;continue}let c=null,h=-1e9;for(const d of l){const f=ar(i,o,d);f.score>h&&(h=f.score,c=d)}const u=e.hp<=6&&(c==null?void 0:c.kind)==="unit"?-1.5:.25;if(c&&h>=u)return i.declareAttack(o.id,c),"step";o.attacked=!0}return i.declaredAttacks().length>0?i.finishDeclarations().waitingForBlocks?"blocks":"step":(i.nextPhase(),"step")}return"done"}const er=7,nr=7,bo={c:3,r:3},ir={c:3,r:0},sr={c:3,r:6},jn=[{c:1,r:3},{c:5,r:3}],Aa=["MAIN1","MOVE","COMBAT","MAIN2"];function Zl(i,t){const e=i,n=t-(i-(i&1)>>1),s=-e-n;return{x:e,y:s,z:n}}function bt(i,t){const e=Zl(i.c,i.r),n=Zl(t.c,t.r);return Math.max(Math.abs(e.x-n.x),Math.abs(e.y-n.y),Math.abs(e.z-n.z))}function Ln(i,t){return i<0||i>=er||t<0||t>=nr?!1:bt({c:i,r:t},bo)<=3}function wo(i,t){const n=(i&1)===0?[[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[0,1]]:[[1,1],[1,0],[0,-1],[-1,0],[-1,1],[0,1]],s=[];for(const[r,a]of n){const o=i+r,l=t+a;Ln(o,l)&&s.push({c:o,r:l})}return s}function Jl(i){const t=i.slice();for(let e=t.length-1;e>0;e--){const n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function Ql(i){return JSON.parse(JSON.stringify(i))}class Pf{constructor(t,e,n="ai"){this.mode=n,this.turn=1,this.activePlayer=0,this.phase="MAIN1",this.winner=null,this.nextUid=1,this.nextStackId=1,this.players=[{id:0,name:n==="ai"?"You":"Player 1",hp:20,tower:ir,deck:Jl(t),hand:[],graveyard:[],lands:0,mana:0,landPlayedThisTurn:!1,anthems:0,manaRocks:0},{id:1,name:n==="ai"?"Vex":"Player 2",hp:20,tower:sr,deck:Jl(e),hand:[],graveyard:[],lands:0,mana:0,landPlayedThisTurn:!1,anthems:0,manaRocks:0}];for(const s of this.players)for(let r=0;r<7;r++)s.deck.length&&s.hand.push(s.deck.pop());this.units=[],this.stack=[],this.priorityPlayer=0,this.log=[],this.lastDiceRoll=null,this.lastVfx=[],this.fxSeq=0,this.fxEvents=[],this.combat={step:"declare",attacks:[]},this.lastCombatRolls=[],this.combatRollSeq=0,this.addLog(`Match started vs ${this.players[1].name}! Destroy the enemy Citadel (20 HP).`),this.startTurn(!0)}snapshot(){return Ql({turn:this.turn,activePlayer:this.activePlayer,phase:this.phase,winner:this.winner,nextUid:this.nextUid,nextStackId:this.nextStackId,players:this.players,units:this.units,stack:this.stack,priorityPlayer:this.priorityPlayer,log:this.log,lastDiceRoll:this.lastDiceRoll,combat:this.combat})}restore(t){const e=Ql(t);this.turn=e.turn,this.activePlayer=e.activePlayer,this.phase=e.phase,this.winner=e.winner,this.nextUid=e.nextUid,this.nextStackId=e.nextStackId,this.players=e.players,this.units=e.units,this.stack=e.stack,this.priorityPlayer=e.priorityPlayer,this.log=e.log,this.lastDiceRoll=e.lastDiceRoll,this.combat=e.combat||{step:"declare",attacks:[]},this.lastVfx=[],this.fxEvents=[],this.restoredAt=(this.restoredAt||0)+1}pushFx(t){this.fxEvents||(this.fxEvents=[]),this.fxEvents.push(t),this.fxEvents.length>80&&this.fxEvents.shift()}addLog(t){this.log.unshift(`[T${this.turn}] ${t}`),this.log.length>60&&this.log.pop()}isTowerHex(t,e){return t===ir.c&&e===ir.r||t===sr.c&&e===sr.r}getUnitAt(t,e){return this.units.find(n=>n.c===t&&n.r===e)||null}isOccupied(t,e){return Ln(t,e)?this.isTowerHex(t,e)||!!this.getUnitAt(t,e):!0}adjacentEnemyCount(t,e,n){return this.units.filter(s=>s.owner!==t&&s.isCombatant&&!s.pacified&&bt(s,{c:e,r:n})===1).length}hasAdjacentEnemy(t,e,n){return this.adjacentEnemyCount(t,e,n)>0}inArcaneRelay(t,e){if(!e||!Ln(e.c,e.r))return!1;const n=this.players[t].tower;return bt(n,e)<=4?!0:this.units.some(s=>s.owner===t&&s.isCombatant&&bt(s,e)<=3)}getDeploymentHexes(t){const e=this.players[t].tower,n=this.units.filter(r=>r.owner===t&&r.card.type==="planeswalker"),s=[];for(let r=0;r<er;r++)for(let a=0;a<nr;a++){if(!Ln(r,a)||this.isOccupied(r,a))continue;const o=bt({c:r,r:a},e)<=2,l=n.some(c=>bt({c:r,r:a},c)===1);(o||l)&&s.push({c:r,r:a})}return s}getReachableHexes(t){if(!t||!t.isCombatant||t.sick||t.tapped||t.pacified||t.moveLeft<=0)return[];const e=t.keywords.includes("soar");if(t.keywords.includes("blink")){const h=[];for(let u=0;u<er;u++)for(let d=0;d<nr;d++){if(!Ln(u,d)||this.isOccupied(u,d))continue;const f=bt(t,{c:u,r:d});f>=1&&f<=t.moveLeft&&h.push({c:u,r:d,dist:f})}return h}const n=t.keywords.includes("intimidate"),s=[],r=new Map,a=(h,u)=>`${h},${u}`,o=[{c:t.c,r:t.r,dist:0,stopped:!1}];r.set(a(t.c,t.r),0);const c=!e&&this.hasAdjacentEnemy(t.owner,t.c,t.r)?1:t.moveLeft;for(;o.length>0;){const h=o.shift();if(!(h.dist>=c||h.stopped))for(const u of wo(h.c,h.r)){const d=this.getUnitAt(u.c,u.r);if(this.isTowerHex(u.c,u.r)||d&&d.owner!==t.owner&&!e)continue;const f=h.dist+1,g=a(u.c,u.r);if(r.has(g)&&r.get(g)<=f)continue;r.set(g,f);const _=this.adjacentEnemyCount(t.owner,u.c,u.r),m=!e&&(n?_>=2:_>=1);d||s.push({c:u.c,r:u.r,dist:f}),o.push({c:u.c,r:u.r,dist:f,stopped:m})}}return s}getAttackableTargets(t){if(this.combat&&this.combat.step!=="declare")return[];if(!t||!t.isCombatant||t.sick||t.tapped||t.pacified||t.attacked)return[];const e=t.owner,n=this.players[1-e];if(this.getUnitPower(t)<=0)return[];const r=[];bt(t,n.tower)<=t.range&&r.push({kind:"tower",c:n.tower.c,r:n.tower.r,owner:1-e});const a=t.keywords.includes("soar");for(const o of this.units){if(o.owner===e||!o.isCombatant||bt(t,o)>t.range)continue;const c=bt(o,this.players[e].tower)===1;o.keywords.includes("soar")&&!a&&t.range===1&&!t.keywords.includes("snare")&&!c||r.push({kind:"unit",c:o.c,r:o.r,unitId:o.id})}return r}getUnitPower(t){return t.power+(t.tempBonus||0)+(t.card.type==="champion"?this.players[t.owner].anthems:0)}getUnitToughness(t){return t.toughness+(t.tempBonusT??t.tempBonus??0)+(t.card.type==="champion"?this.players[t.owner].anthems:0)}getPlayableInstants(t){if(this.winner!==null)return[];const e=this.players[t],n=[];for(let s=0;s<e.hand.length;s++){const r=e.hand[s];if(r.type!=="surge"||r.cmc>e.mana)continue;const a=this.getValidSpellTargets(t,r);a.length>0&&n.push({idx:s,card:r,targets:a})}return n}startTurn(t=!1){const e=this.players[this.activePlayer];this.phase="MAIN1",this.priorityPlayer=this.activePlayer,this.combat={step:"declare",attacks:[]},e.landPlayedThisTurn=!1;for(const r of this.units)r.owner===this.activePlayer&&(r.sick=!1,r.tapped=!1,r.moveLeft=r.move,r.movedDist=0,r.attacked=!1),r.tempBonus=0,r.tempBonusT=0;if(!(t&&this.activePlayer===0)){if(e.deck.length===0){this.winner=1-this.activePlayer,this.addLog(`${e.name} decked out! ${this.players[this.winner].name} wins!`);return}e.hand.push(e.deck.pop())}let n=0;for(const r of jn)this.units.some(a=>a.owner===this.activePlayer&&a.isCombatant&&a.c===r.c&&a.r===r.r)&&n++;const s=this.units.filter(r=>r.owner===this.activePlayer&&r.isCombatant&&!r.pacified&&r.keywords.includes("sparkweaver")).length;e.mana=e.lands+e.manaRocks+n+s,e.sparkWells=n,e.sparkWeavers=s,n>0&&this.addLog(`${e.name} gained +${n} Wellspring Spark!`)}playLand(t,e){if(this.winner!==null)return{ok:!1,reason:"Game over"};if(t!==this.activePlayer||this.phase!=="MAIN1"&&this.phase!=="MAIN2")return{ok:!1,reason:"Conduits can only be played in your Main Phase."};if(this.stack.length>0)return{ok:!1,reason:"Resolve The Weave first."};const n=this.players[t];if(n.landPlayedThisTurn)return{ok:!1,reason:"Already played a Conduit this turn."};const s=n.hand[e];return!s||s.type!=="conduit"?{ok:!1,reason:"Not a Conduit."}:(n.hand.splice(e,1),n.conduitNames=[...n.conduitNames||[],s.name],n.lands++,n.mana++,n.landPlayedThisTurn=!0,this.addLog(`${n.name} played ${s.name} (${n.lands} Conduits).`),{ok:!0})}tapManaDork(t){const e=this.units.find(n=>n.id===t);return!e||e.owner!==this.activePlayer||e.sick||e.tapped||e.pacified||!e.keywords.includes("sparkweaver")?{ok:!1}:(e.tapped=!0,e.moveLeft=0,this.players[e.owner].mana+=1,this.addLog(`${this.players[e.owner].name} channeled ${e.card.name} for +1 Spark.`),{ok:!0})}canTargetUnit(t,e){return!(!e.isCombatant||!this.inArcaneRelay(t,e)||e.keywords.includes("shroud")||e.owner!==t&&e.keywords.includes("aegis"))}getValidSpellTargets(t,e){if(!e||e.type==="conduit")return[];if(e.effect==="counter")return this.stack.length>0?[{kind:"stack"}]:[];if(e.type==="champion"||e.type==="pillar")return this.getDeploymentHexes(t).map(n=>({kind:"hex",c:n.c,r:n.r}));if(e.effect==="draw")return[{kind:"self",c:this.players[t].tower.c,r:this.players[t].tower.r}];if(e.effect==="pump"||e.effect==="aura_pump")return this.units.filter(n=>n.owner===t&&this.canTargetUnit(t,n)).map(n=>({kind:"unit",c:n.c,r:n.r,unitId:n.id}));if(e.effect==="exile_creature"||e.effect==="destroy_creature"||e.effect==="pacify"||e.effect==="burn_shove")return this.units.filter(n=>n.owner!==t&&this.canTargetUnit(t,n)).map(n=>({kind:"unit",c:n.c,r:n.r,unitId:n.id}));if(e.effect==="burn"||e.effect==="drain"){const n=[],s=this.players[1-t];this.inArcaneRelay(t,s.tower)&&n.push({kind:"tower",c:s.tower.c,r:s.tower.r,owner:1-t});for(const r of this.units)this.canTargetUnit(t,r)&&n.push({kind:"unit",c:r.c,r:r.r,unitId:r.id});return n}if(e.effect==="aoe_wrath"||e.effect==="aoe_burn"){const n=[];for(let s=0;s<er;s++)for(let r=0;r<nr;r++)Ln(s,r)&&this.inArcaneRelay(t,{c:s,r})&&n.push({kind:"hex",c:s,r});return n}return[]}castSpell(t,e,n){if(this.winner!==null)return{ok:!1,reason:"Game over"};const s=this.players[t],r=s.hand[e];if(!r||r.type==="conduit")return{ok:!1,reason:"Invalid spell"};if(!(r.type==="surge"||(r.keywords||[]).includes("flash"))){if(t!==this.activePlayer)return{ok:!1,reason:"Only Surges can be cast on the opponent's turn."};if(this.phase!=="MAIN1"&&this.phase!=="MAIN2")return{ok:!1,reason:"Cast non-Surges in your Main Phase."};if(this.stack.length>0)return{ok:!1,reason:"The Weave must be empty for non-Surges."}}if(s.mana<r.cmc)return{ok:!1,reason:`Need ${r.cmc} Spark (have ${s.mana}).`};if(r.effect==="counter"&&this.stack.length===0)return{ok:!1,reason:"No spell on The Weave to counter!"};s.hand.splice(e,1),s.mana-=r.cmc;const o={id:this.nextStackId++,caster:t,card:r,target:n||{kind:"self",c:s.tower.c,r:s.tower.r}};return this.stack.push(o),this.priorityPlayer=1-t,this.addLog(`${s.name} cast ${r.name} → onto The Weave!`),{ok:!0,item:o}}resolveTopOfStack(){if(this.stack.length===0||this.winner!==null)return{ok:!1};const t=this.stack.pop(),{caster:e,card:n,target:s}=t,r=this.players[e];if(this.players[1-e],n.effect==="counter"){if(this.stack.length>0){const a=this.stack.pop();this.players[a.caster].graveyard.push(a.card),this.addLog(`${n.name} countered ${a.card.name}!`),this.lastVfx.push({type:"burst",hex:a.target,color:3718648})}r.graveyard.push(n)}else if(n.type==="champion"){const a=s&&!this.isOccupied(s.c,s.r)?s:this.getDeploymentHexes(e)[0];if(a){const o={id:this.nextUid++,owner:e,card:n,c:a.c,r:a.r,power:n.power??1,toughness:n.toughness??(n.loyalty||1),damage:0,tempBonus:0,sick:!(n.keywords||[]).includes("swift"),tapped:!1,pacified:!1,isCombatant:!0,range:Math.min(n.range||1,2),move:n.move??(n.type==="planeswalker"?1:2),moveLeft:(n.keywords||[]).includes("swift")?n.move??2:0,movedDist:0,attacked:!1,keywords:[...n.keywords||[]]};this.units.push(o),this.addLog(`${n.name} deployed at (${a.c+1},${a.r+1}).`),this.lastVfx.push({type:"burst",hex:a,color:e===0?6333946:16281969}),o.keywords.includes("insight")&&r.deck.length&&(r.hand.push(r.deck.pop()),this.addLog(`${r.name} drew a card from ${n.name}.`))}}else if(n.type==="pillar"){const a=s&&!this.isOccupied(s.c,s.r)?s:this.getDeploymentHexes(e)[0];if(n.effect==="anthem"&&r.anthems++,n.effect==="mana_rock"){for(let o=0;o<(n.manaAmt||1);o++)(r.sparkRocks||(r.sparkRocks=[])).push(n.name);r.manaRocks+=n.manaAmt||1,r.mana+=n.manaAmt||1}a&&this.units.push({id:this.nextUid++,owner:e,card:n,c:a.c,r:a.r,power:0,toughness:99,damage:0,tempBonus:0,sick:!1,tapped:!1,pacified:!1,isCombatant:!1,range:0,move:0,moveLeft:0,movedDist:0,keywords:[]}),this.addLog(`${n.name} erected as a Pillar!`)}else if(n.effect==="draw"){const a=n.drawCount||n.countDraw||1;for(let o=0;o<a;o++)r.deck.length&&r.hand.push(r.deck.pop());this.addLog(`${r.name} resolved ${n.name} (drew ${a}).`),r.graveyard.push(n)}else if(n.effect==="pump"){const a=this.units.find(o=>o.id===(s==null?void 0:s.unitId));a&&(a.tempBonus=(a.tempBonus||0)+(n.bonus||3),this.addLog(`${a.card.name} got +${n.bonus||3}/+${n.bonus||3}!`),this.lastVfx.push({type:"burst",hex:a,color:4906624})),r.graveyard.push(n)}else if(n.effect==="aura_pump"){const a=this.units.find(o=>o.id===(s==null?void 0:s.unitId));if(a){a.power+=n.bonusP||2,n.bonusT&&(a.toughness+=n.bonusT);for(const o of n.grants||[])a.keywords.includes(o)||a.keywords.push(o);this.addLog(`${n.name} empowered ${a.card.name} (+${n.bonusP||2}/+${n.bonusT||0})!`),this.lastVfx.push({type:"burst",hex:a,color:16436245})}}else if(n.effect==="pacify"){const a=this.units.find(o=>o.id===(s==null?void 0:s.unitId));a&&(a.pacified=!0,this.addLog(`${a.card.name} was Pacified!`),this.lastVfx.push({type:"burst",hex:a,color:14870768}))}else if(n.effect==="exile_creature"||n.effect==="destroy_creature"){const a=this.units.find(o=>o.id===(s==null?void 0:s.unitId));if(a){if(n.effect==="exile_creature"){const o=this.getUnitPower(a),l=this.players[a.owner];l.hp=Math.min(20,l.hp+o)}this.units=this.units.filter(o=>o.id!==a.id),this.players[a.owner].graveyard.push(a.card),this.pushFx({type:"death",unitId:a.id,c:a.c,r:a.r,source:"spell"}),this.addLog(`${n.name} removed ${a.card.name}!`),this.lastVfx.push({type:"burst",hex:a,color:16498468})}r.graveyard.push(n)}else if(n.effect==="burn_shove"){const a=this.units.find(o=>o.id===(s==null?void 0:s.unitId));if(a){const o=n.dmg||2;a.damage+=o,this.lastVfx.push({type:"burst",hex:a,color:3718648});const l=a.damage>=this.getUnitToughness(a);this.pushFx({type:"damage",kind:"unit",unitId:a.id,c:a.c,r:a.r,amount:o,source:"spell",spell:n.name,killed:l}),l?(this.units=this.units.filter(c=>c.id!==a.id),this.pushFx({type:"death",unitId:a.id,c:a.c,r:a.r,source:"spell"}),this.players[a.owner].graveyard.push(a.card),this.addLog(`${n.name} dealt ${o} to ${a.card.name} (felled)!`)):(this.addLog(`${n.name} dealt ${o} to ${a.card.name}.`),this.shoveUnitAway(a,r.tower))}r.graveyard.push(n)}else if(n.effect==="aoe_burn"){const a=s&&Ln(s.c,s.r)?s:bo,o=n.radius||2,l=n.dmg||3,c=this.units.filter(u=>u.isCombatant&&u.owner!==e&&bt(u,a)<=o);let h=0;for(const u of c){u.damage+=l;const d=u.damage>=this.getUnitToughness(u);this.pushFx({type:"damage",kind:"unit",unitId:u.id,c:u.c,r:u.r,amount:l,source:"spell",spell:n.name,killed:d}),d&&(h++,this.units=this.units.filter(f=>f.id!==u.id),this.players[u.owner].graveyard.push(u.card),this.pushFx({type:"death",unitId:u.id,c:u.c,r:u.r,source:"spell"}))}this.addLog(`${n.name} scorched radius ${o} at (${a.c+1},${a.r+1}) — ${h} Champions felled!`),this.lastVfx.push({type:"burst",hex:a,color:16347926}),r.graveyard.push(n)}else if(n.effect==="burn"||n.effect==="drain"){const a=n.dmg||3;if((s==null?void 0:s.kind)==="tower"){const o=this.players[s.owner];o.hp-=a,this.pushFx({type:"damage",kind:"tower",owner:o.id,c:o.tower.c,r:o.tower.r,amount:a,hpAfter:o.hp,source:"spell",spell:n.name}),this.addLog(`${n.name} dealt ${a} damage to ${o.name}'s Citadel (${Math.max(0,o.hp)} HP)!`),this.lastVfx.push({type:"burst",hex:o.tower,color:16347926}),n.effect==="drain"&&(r.hp=Math.min(20,r.hp+(n.heal||a))),o.hp<=0&&(this.winner=1-o.id)}else{const o=this.units.find(l=>l.id===(s==null?void 0:s.unitId));if(o){o.damage+=a,this.lastVfx.push({type:"burst",hex:o,color:16347926});const l=o.damage>=this.getUnitToughness(o);this.pushFx({type:"damage",kind:"unit",unitId:o.id,c:o.c,r:o.r,amount:a,source:"spell",spell:n.name,killed:l}),l?(this.units=this.units.filter(c=>c.id!==o.id),this.pushFx({type:"death",unitId:o.id,c:o.c,r:o.r,source:"spell"}),this.players[o.owner].graveyard.push(o.card),this.addLog(`${n.name} burned ${o.card.name} for ${a} (destroyed)!`)):this.addLog(`${n.name} dealt ${a} to ${o.card.name}.`),n.effect==="drain"&&(r.hp=Math.min(20,r.hp+(n.heal||a)))}}r.graveyard.push(n)}else if(n.effect==="aoe_wrath"){const a=s&&Ln(s.c,s.r)?s:bo,o=n.radius||2,l=this.units.filter(c=>c.isCombatant&&bt(c,a)<=o);this.units=this.units.filter(c=>!c.isCombatant||bt(c,a)>o);for(const c of l)this.players[c.owner].graveyard.push(c.card),this.pushFx({type:"death",unitId:c.id,c:c.c,r:c.r,source:"spell"});this.addLog(`${n.name} blasted radius ${o} at (${a.c+1},${a.r+1}) — ${l.length} Champions felled!`),this.lastVfx.push({type:"burst",hex:a,color:16777215}),r.graveyard.push(n)}return this.stack.length===0&&(this.priorityPlayer=this.activePlayer),{ok:!0,resolved:t}}shoveUnitAway(t,e){if(!t||!e)return!1;const n=bt(t,e),s=wo(t.c,t.r).filter(o=>!this.isOccupied(o.c,o.r)&&bt(o,e)>n).sort((o,l)=>bt(l,e)-bt(o,e));if(s.length===0)return!1;const r=s[0],a={c:t.c,r:t.r};return t.c=r.c,t.r=r.r,this.pushFx({type:"move",unitId:t.id,from:a,to:r}),this.addLog(`${t.card.name} was shoved to (${r.c+1},${r.r+1})!`),!0}moveUnit(t,e,n){if(this.winner!==null||this.phase!=="MOVE"||this.stack.length>0)return{ok:!1};if(!Ln(e,n))return{ok:!1,reason:"Hex off board"};const s=this.units.find(o=>o.id===t);if(!s||s.owner!==this.activePlayer)return{ok:!1};const r=this.getReachableHexes(s).find(o=>o.c===e&&o.r===n);if(!r)return{ok:!1,reason:"Hex out of reach"};const a={c:s.c,r:s.r};if(s.c=e,s.r=n,s.moveLeft-=r.dist,s.movedDist+=r.dist,this.pushFx({type:"move",unitId:s.id,from:a,to:{c:e,r:n}}),!s.keywords.includes("soar")){const o=this.adjacentEnemyCount(s.owner,s.c,s.r);(s.keywords.includes("intimidate")?o>=2:o>=1)&&(s.moveLeft=0)}return this.addLog(`${s.card.name} moved to (${e+1},${n+1})${s.movedDist>=2?" [CHARGED!]":""}.`),{ok:!0}}rollD6Pool(t,e,n){const s=[];let r=0,a=0,o=0;for(let l=0;l<t;l++){const c=1+Math.floor(Math.random()*6),h=c===6,u=c>=e;h?(r+=2,a++,o++):u&&(r+=1,a++),s.push({val:c,hit:u,crit:h})}return{dice:s,dmg:r,hits:a,crits:o,hitOn:e,lethal:n&&a>0}}combatStep(){return this.combat||(this.combat={step:"declare",attacks:[]}),this.combat.step}defenderIdx(){return 1-this.activePlayer}declaredAttacks(){return this.combat&&this.combat.attacks||[]}targetLabel(t){if(t.kind==="tower"){const n=this.players[t.owner];return n.name==="You"?"Your Citadel":`${n.name}'s Citadel`}const e=this.units.find(n=>n.id===t.unitId);return e?e.card.name:"a fallen unit"}declareAttack(t,e){if(this.winner!==null||this.phase!=="COMBAT"||this.stack.length>0)return{ok:!1};if(this.combatStep()!=="declare")return{ok:!1,reason:"Attackers are already declared."};const n=this.units.find(a=>a.id===t);if(!n||n.owner!==this.activePlayer||n.sick||n.tapped||n.pacified||n.attacked)return{ok:!1};const s=this.getAttackableTargets(n).find(a=>a.kind===e.kind&&a.c===e.c&&a.r===e.r);if(!s)return{ok:!1,reason:"Target out of range"};n.attacked=!0;const r={attackerId:n.id,target:{kind:s.kind,c:s.c,r:s.r,unitId:s.unitId??null,owner:s.owner??null},blockerId:null};return this.combat.attacks.push(r),this.addLog(`${n.card.name} attacks ${this.targetLabel(r.target)} (declared).`),{ok:!0}}undeclareAttack(t){if(this.combatStep()!=="declare")return{ok:!1};const e=this.combat.attacks.findIndex(s=>s.attackerId===t);if(e<0)return{ok:!1};this.combat.attacks.splice(e,1);const n=this.units.find(s=>s.id===t);return n&&(n.attacked=!1),{ok:!0}}canBlock(t,e){if(!t||!e)return!1;const n=this.defenderIdx();if(t.owner!==n||!t.isCombatant||t.pacified||t.tapped||t.card.type==="planeswalker")return!1;const s=this.units.find(o=>o.id===e.attackerId);if(!s)return!1;const r=bt(t,s),a=t.range>1;if(!(r===1||r===2&&a))return!1;if(s.keywords.includes("soar")){const o=t.keywords.includes("soar")||t.keywords.includes("snare"),l=e.target.kind==="tower"&&bt(t,this.players[n].tower)===1;if(!o&&!l)return!1}return!0}legalBlocksFor(t){const e=this.units.find(n=>n.id===t);return e?this.declaredAttacks().filter(n=>this.canBlock(e,n)).map(n=>n.attackerId):[]}legalBlockersFor(t){const e=this.declaredAttacks().find(n=>n.attackerId===t);return e?this.units.filter(n=>this.canBlock(n,e)).map(n=>n.id):[]}anyLegalBlock(){return this.declaredAttacks().some(t=>this.units.some(e=>this.canBlock(e,t)))}defenderIsAi(){return this.mode==="ai"&&this.defenderIdx()===1}finishDeclarations(){return this.phase!=="COMBAT"||this.combatStep()!=="declare"?{ok:!1}:this.combat.attacks.length===0?{ok:!0,waitingForBlocks:!1,rolls:[]}:this.anyLegalBlock()?this.defenderIsAi()?(this.combat.step="block",this.aiAssignBlocks(),{ok:!0,waitingForBlocks:!1,rolls:this.resolveCombat()}):(this.combat.step="block",this.addLog(`${this.players[this.defenderIdx()].name}: assign blockers.`),{ok:!0,waitingForBlocks:!0,rolls:[]}):{ok:!0,waitingForBlocks:!1,rolls:this.resolveCombat()}}assignBlock(t,e){if(this.combatStep()!=="block")return{ok:!1};const n=this.units.find(r=>r.id===t),s=this.declaredAttacks().find(r=>r.attackerId===e);if(!n||!s||!this.canBlock(n,s))return{ok:!1,reason:"That unit can't block that attacker."};for(const r of this.combat.attacks)r.blockerId===t&&(r.blockerId=null);return s.blockerId=t,{ok:!0}}unassignBlock(t){if(this.combatStep()!=="block")return{ok:!1};let e=!1;for(const n of this.combat.attacks)n.blockerId===t&&(n.blockerId=null,e=!0);return{ok:e}}confirmBlocks(){return this.combatStep()!=="block"?{ok:!1,rolls:[]}:{ok:!0,rolls:this.resolveCombat()}}aiAssignBlocks(){const t=this.defenderIdx(),e=new Set,n=this.declaredAttacks().slice().sort((s,r)=>(r.target.kind==="tower")-(s.target.kind==="tower"));for(const s of n){const r=this.units.find(c=>c.id===s.attackerId);if(!r)continue;const a=this.units.filter(c=>!e.has(c.id)&&this.canBlock(c,s));let o=null,l=.2;for(const c of a){const h=bt(r,c),d=h>1?4:r.movedDist>=2?2:3,f=this.getUnitPower(r),g=f*(7-d)/6+f/6,_=this.getUnitToughness(c)-c.damage,m=r.keywords.includes("bane")?g>.3:g>=_,p=(this.getUnitPower(c)+this.getUnitToughness(c))/2+.5,x=bt(r,this.players[t].tower)===1,C=(h===1&&this.getUnitPower(c)>0&&(!r.keywords.includes("soar")||c.keywords.includes("soar")||c.keywords.includes("snare")||c.range>1||x)?this.getUnitPower(c)*4/6+this.getUnitPower(c)/6:0)>=this.getUnitToughness(r)-r.damage;let T;if(s.target.kind==="tower")T=Math.min(g,this.players[t].hp)*2.2-(m?p*.8:0)+(C?1.5:0),g>=this.players[t].hp&&(T+=50);else{const A=this.units.find(v=>v.id===s.target.unitId);if(!A)continue;const P=(this.getUnitPower(A)+this.getUnitToughness(A))/2+.5;T=(g>=this.getUnitToughness(A)-A.damage?P*1.2:P*.3)-(m?p:p*.15)+(C?(this.getUnitPower(r)+this.getUnitToughness(r))/2*.8:0)}T>l&&(l=T,o=c)}o&&(s.blockerId=o.id,e.add(o.id))}}resolveCombat(){const t=[],e=this.combat.attacks.slice();for(const n of e){const s=this.units.find(c=>c.id===n.attackerId);if(!s||this.winner!==null)continue;let r=n.target,a=null,o=this.targetLabel(n.target);if(n.blockerId!=null){const c=this.units.find(h=>h.id===n.blockerId);c&&(a=c,r={kind:"unit",c:c.c,r:c.r,unitId:c.id})}if(r.kind==="unit"&&!this.units.some(c=>c.id===r.unitId)){this.addLog(`${s.card.name}'s attack on ${o} fizzled (target already destroyed).`),s.keywords.includes("sentinel")||(s.tapped=!0);continue}a&&this.addLog(`🛡 ${a.card.name} blocks ${s.card.name}! The attack is redirected onto ${a.card.name}.`);const l=this.resolveAttack(s.id,r,{blocked:!!a,declaredName:o});l&&l.roll&&t.push(l.roll)}return this.combat={step:"resolved",attacks:[]},this.lastCombatRolls=t,this.combatRollSeq=(this.combatRollSeq||0)+1,t}attackTarget(t,e){const n=this.declareAttack(t,e);if(!n.ok)return n;const s=this.combat.attacks.find(a=>a.attackerId===t),r=this.resolveAttack(t,s?s.target:e,{});return this.combat.attacks=this.combat.attacks.filter(a=>a.attackerId!==t),r}resolveAttack(t,e,n={}){const s=this.units.find(v=>v.id===t);if(!s)return{ok:!1};const r=this.players[s.owner],a=this.players[1-s.owner],o=this.getUnitPower(s),l={c:s.c,r:s.r},c=s.id,h=bt(s,e),u=h>1,d=!u&&s.movedDist>=2,f=u?4:d?2:3,g=this.rollD6Pool(o,f,s.keywords.includes("bane")&&e.kind==="unit");s.keywords.includes("sentinel")||(s.tapped=!0),s.attacked=!0;let _=null,m="",p=null;const x=this.getUnitPower(s),b=this.getUnitToughness(s),y=Math.max(0,b-s.damage);let C=0,T=20,A=Math.max(0,a.hp),P=Math.max(0,a.hp);if(e.kind==="tower")m=a.name==="You"?"Your Citadel":`${a.name}'s Citadel`,a.hp-=g.dmg,P=Math.max(0,a.hp),s.keywords.includes("leech")&&(r.hp=Math.min(20,r.hp+g.dmg)),this.lastVfx.push({type:"burst",hex:a.tower,color:15680580}),p={targetKind:"tower",targetOwner:a.id,targetHex:{c:a.tower.c,r:a.tower.r},targetUnitId:null,dmg:g.dmg,hpAfter:a.hp,defDied:!1,counterDmg:null,attDied:!1},this.addLog(`${s.card.name} ${d?"CHARGED ":""}attacked ${m} for ${g.dmg} dmg (${Math.max(0,a.hp)} HP left)!`),a.hp<=0&&(this.winner=s.owner,this.addLog(`🏆 ${r.name} destroyed the enemy Citadel and WINS!`));else{const v=this.units.find(tt=>tt.id===e.unitId);if(!v)return{ok:!1};m=v.card.name,s.keywords.includes("leech")&&(r.hp=Math.min(20,r.hp+g.dmg));const L=this.getUnitToughness(v);C=this.getUnitPower(v),T=L,A=Math.max(0,L-v.damage);const z=g.lethal||v.damage+g.dmg>=L;P=z?0:Math.max(0,L-(v.damage+g.dmg));const F=Math.max(0,v.damage+g.dmg-L),X=bt(s,a.tower)===1;h===1&&!v.pacified&&this.getUnitPower(v)>0&&(!s.keywords.includes("soar")||v.keywords.includes("soar")||v.keywords.includes("snare")||v.range>1||X)&&!(s.keywords.includes("quickstrike")&&z)&&(_=this.rollD6Pool(this.getUnitPower(v),3,v.keywords.includes("bane")),v.keywords.includes("leech")&&(a.hp=Math.min(20,a.hp+_.dmg)),s.damage+=_.dmg),v.damage+=g.dmg,this.lastVfx.push({type:"burst",hex:v,color:16096779}),p={targetKind:"unit",targetOwner:v.owner,targetHex:{c:v.c,r:v.r},targetUnitId:v.id,dmg:g.dmg,lethal:g.lethal,defDied:!1,counterDmg:_?_.dmg:null,attDied:!1,trample:null};let G=`${s.card.name} ${d?"CHARGED ":""}hit ${v.card.name} for ${g.dmg}${g.lethal?" (Bane!)":""}`;_&&(G+=` | Counter: ${_.dmg}`),this.addLog(G),!z&&g.dmg>0&&s.keywords.includes("shove")&&this.shoveUnitAway(v,l),z&&(this.units=this.units.filter(tt=>tt.id!==v.id),a.graveyard.push(v.card),this.addLog(`${v.card.name} was felled!`),p.defDied=!0,s.keywords.includes("overrun")&&F>0&&bt(v,a.tower)===1&&(a.hp-=F,p.trample={owner:a.id,c:a.tower.c,r:a.tower.r,amount:F,hpAfter:a.hp},this.addLog(`Overrun dealt ${F} excess damage to ${a.name}'s Citadel (${Math.max(0,a.hp)} HP)!`),a.hp<=0&&(this.winner=s.owner))),_&&(_.lethal||s.damage>=this.getUnitToughness(s))&&(this.units=this.units.filter(tt=>tt.id!==s.id),r.graveyard.push(s.card),this.addLog(`${s.card.name} fell to the counter-strike!`),p.attDied=!0)}const M=_&&(_.lethal||s.damage>=b)?0:Math.max(0,b-s.damage);return this.lastDiceRoll={attackerName:s.card.name,attackerOwner:s.owner,attackerPower:x,attackerMaxHp:b,attackerHpBefore:y,attackerHpAfter:M,targetName:m,targetKind:e.kind,targetOwner:a.id,targetPower:C,targetMaxHp:T,targetHpBefore:A,targetHpAfter:P,charged:d,isRanged:u,attRoll:g,counterRoll:_,blocked:!!n.blocked,declaredTargetName:n.blocked?n.declaredName:null,ts:Date.now()},p&&(this.lastDiceRoll.fxId=++this.fxSeq,this.pushFx({type:"attack",fxId:this.lastDiceRoll.fxId,attackerId:c,attackerHex:l,attackerOwner:s.owner,...p,crits:g.crits,counterCrits:_?_.crits:0})),{ok:!0,roll:this.lastDiceRoll}}nextPhase(){if(this.winner!==null)return;for(;this.stack.length>0;)this.resolveTopOfStack();const t=Aa.indexOf(this.phase);if(t<Aa.length-1)this.phase=Aa[t+1],this.phase==="COMBAT"&&(this.combat={step:"declare",attacks:[]}),this.addLog(`— ${this.players[this.activePlayer].name}: ${this.phase} Phase —`);else{for(const n of this.units)n.damage=0,n.tempBonus=0,n.tempBonusT=0;const e=this.players[this.activePlayer];for(;e.hand.length>7;)e.graveyard.push(e.hand.pop());this.activePlayer=1-this.activePlayer,this.activePlayer===0&&this.turn++,this.addLog(`=== Turn ${this.turn}: ${this.players[this.activePlayer].name} ===`),this.startTurn(!1)}}aiMayRespondToStack(t=1){if(this.mode!=="ai"&&t===1)return!1;const e=Af(this,t);return e?(this.castSpell(t,e.handIdx,e.target),!0):!1}aiMayCastOpponentTurnInstant(t,e=1){if(this.mode!=="ai"&&e===1)return!1;const n=Rf(this,e,t);return n?(this.castSpell(e,n.handIdx,n.target),!0):!1}runAiPhaseStep(t=1){return this.winner!==null||this.activePlayer!==t?"done":Cf(this,t)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xl="172",xs={ROTATE:0,DOLLY:1,PAN:2},gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Lf=0,tc=1,kf=2,Ch=1,Ph=2,Wn=3,Kn=0,rn=1,Ae=2,di=0,ys=1,or=2,ec=3,nc=4,Df=5,Li=100,If=101,Uf=102,Nf=103,Ff=104,Of=200,Bf=201,zf=202,Hf=203,Mo=204,So=205,Vf=206,Gf=207,Wf=208,Xf=209,$f=210,Yf=211,qf=212,jf=213,Kf=214,Eo=0,To=1,Ao=2,As=3,Ro=4,Co=5,Po=6,Lo=7,Lh=0,Zf=1,Jf=2,fi=0,Qf=1,tp=2,ep=3,np=4,ip=5,sp=6,rp=7,kh=300,Rs=301,Cs=302,ko=303,Do=304,pa=306,ia=1e3,Ii=1001,Io=1002,Rn=1003,ap=1004,vr=1005,In=1006,Ra=1007,Ui=1008,Zn=1009,Dh=1010,Ih=1011,lr=1012,yl=1013,Oi=1014,$n=1015,fr=1016,bl=1017,wl=1018,Ps=1020,Uh=35902,Nh=1021,Fh=1022,Tn=1023,Oh=1024,Bh=1025,bs=1026,Ls=1027,zh=1028,Ml=1029,Hh=1030,Sl=1031,El=1033,jr=33776,Kr=33777,Zr=33778,Jr=33779,Uo=35840,No=35841,Fo=35842,Oo=35843,Bo=36196,zo=37492,Ho=37496,Vo=37808,Go=37809,Wo=37810,Xo=37811,$o=37812,Yo=37813,qo=37814,jo=37815,Ko=37816,Zo=37817,Jo=37818,Qo=37819,tl=37820,el=37821,Qr=36492,nl=36494,il=36495,Vh=36283,sl=36284,rl=36285,al=36286,op=3200,lp=3201,Gh=0,cp=1,hi="",ze="srgb",ks="srgb-linear",sa="linear",le="srgb",ji=7680,ic=519,hp=512,up=513,dp=514,Wh=515,fp=516,pp=517,mp=518,gp=519,ol=35044,sc="300 es",Yn=2e3,ra=2001;class Gi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ta=Math.PI/180,ll=180/Math.PI;function pi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function _p(i,t){return(i%t+t)%t}function Ca(i,t,e){return(1-e)*i+e*t}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const vp={DEG2RAD:ta};class Mt{constructor(t=0,e=0){Mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bt{constructor(t,e,n,s,r,a,o,l,c){Bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],x=s[1],b=s[4],y=s[7],C=s[2],T=s[5],A=s[8];return r[0]=a*_+o*x+l*C,r[3]=a*m+o*b+l*T,r[6]=a*p+o*y+l*A,r[1]=c*_+h*x+u*C,r[4]=c*m+h*b+u*T,r[7]=c*p+h*y+u*A,r[2]=d*_+f*x+g*C,r[5]=d*m+f*b+g*T,r[8]=d*p+f*y+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Pa.makeScale(t,e)),this}rotate(t){return this.premultiply(Pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Pa=new Bt;function Xh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xp(){const i=aa("canvas");return i.style.display="block",i}const rc={};function ps(i){i in rc||(rc[i]=!0,console.warn(i))}function yp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function bp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function wp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ac=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mp(){const i={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?sa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ks]:{primaries:t,whitePoint:n,transfer:sa,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:le,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}const ee=Mp();function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ki;class Sp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ki===void 0&&(Ki=aa("canvas")),Ki.width=t.width,Ki.height=t.height;const n=Ki.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=aa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ep=0;class $h{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(La(s[a].image)):r.push(La(s[a]))}else r=La(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function La(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Tp=0;class Je extends Gi{constructor(t=Je.DEFAULT_IMAGE,e=Je.DEFAULT_MAPPING,n=Ii,s=Ii,r=In,a=Ui,o=Tn,l=Zn,c=Je.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=pi(),this.name="",this.source=new $h(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ia:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ia:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=kh;Je.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,s=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,y=(f+1)/2,C=(p+1)/2,T=(h+d)/4,A=(u+_)/4,P=(g+m)/4;return b>y&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=A/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=P/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=A/r,s=P/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ap extends Gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Je(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new $h(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bi extends Ap{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Yh extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rp extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*_,x=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const C=Math.sqrt(b),T=Math.atan2(C,p*x);m=Math.sin(m*T)/C,o=Math.sin(o*T)/C}const y=o*x;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+_*y,m===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ka.copy(this).projectOnVector(t),this.sub(ka)}reflect(t){return this.sub(ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ka=new k,lc=new Fn;class Fs{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(t.matrixWorld),this.union(xr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),yr.subVectors(this.max,Hs),Zi.subVectors(t.a,Hs),Ji.subVectors(t.b,Hs),Qi.subVectors(t.c,Hs),ti.subVectors(Ji,Zi),ei.subVectors(Qi,Ji),Mi.subVectors(Zi,Qi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-Mi.z,Mi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,Mi.z,0,-Mi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-Mi.y,Mi.x,0];return!Da(e,Zi,Ji,Qi,yr)||(e=[1,0,0,0,1,0,0,0,1],!Da(e,Zi,Ji,Qi,yr))?!1:(br.crossVectors(ti,ei),e=[br.x,br.y,br.z],Da(e,Zi,Ji,Qi,yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Bn=[new k,new k,new k,new k,new k,new k,new k,new k],wn=new k,xr=new Fs,Zi=new k,Ji=new k,Qi=new k,ti=new k,ei=new k,Mi=new k,Hs=new k,yr=new k,br=new k,Si=new k;function Da(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);const o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=t.dot(Si),c=e.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Cp=new Fs,Vs=new k,Ia=new k;class ma{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Cp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);const e=Vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(Ia)),this.expandByPoint(Vs.copy(t.center).sub(Ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zn=new k,Ua=new k,wr=new k,ni=new k,Na=new k,Mr=new k,Fa=new k;class ga{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ua.copy(t).add(e).multiplyScalar(.5),wr.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(Ua);const r=t.distanceTo(e)*.5,a=-this.direction.dot(wr),o=ni.dot(this.direction),l=-ni.dot(wr),c=ni.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ua).addScaledVector(wr,d),f}intersectSphere(t,e){zn.subVectors(t.center,this.origin);const n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){Na.subVectors(e,t),Mr.subVectors(n,t),Fa.crossVectors(Na,Mr);let a=this.direction.dot(Fa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,t);const l=o*this.direction.dot(Mr.crossVectors(ni,Mr));if(l<0)return null;const c=o*this.direction.dot(Na.cross(ni));if(c<0||l+c>a)return null;const h=-o*ni.dot(Fa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),r=1/ts.setFromMatrixColumn(t,1).length(),a=1/ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pp,t,Lp)}lookAt(t,e,n){const s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),ii.crossVectors(n,on),ii.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ii.crossVectors(n,on)),ii.normalize(),Sr.crossVectors(on,ii),s[0]=ii.x,s[4]=Sr.x,s[8]=on.x,s[1]=ii.y,s[5]=Sr.y,s[9]=on.y,s[2]=ii.z,s[6]=Sr.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],b=n[7],y=n[11],C=n[15],T=s[0],A=s[4],P=s[8],M=s[12],v=s[1],L=s[5],z=s[9],F=s[13],X=s[2],j=s[6],G=s[10],tt=s[14],$=s[3],at=s[7],pt=s[11],Et=s[15];return r[0]=a*T+o*v+l*X+c*$,r[4]=a*A+o*L+l*j+c*at,r[8]=a*P+o*z+l*G+c*pt,r[12]=a*M+o*F+l*tt+c*Et,r[1]=h*T+u*v+d*X+f*$,r[5]=h*A+u*L+d*j+f*at,r[9]=h*P+u*z+d*G+f*pt,r[13]=h*M+u*F+d*tt+f*Et,r[2]=g*T+_*v+m*X+p*$,r[6]=g*A+_*L+m*j+p*at,r[10]=g*P+_*z+m*G+p*pt,r[14]=g*M+_*F+m*tt+p*Et,r[3]=x*T+b*v+y*X+C*$,r[7]=x*A+b*L+y*j+C*at,r[11]=x*P+b*z+y*G+C*pt,r[15]=x*M+b*F+y*tt+C*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+_*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,b=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,y=h*_*c-g*u*c+g*o*f-a*_*f-h*o*p+a*u*p,C=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,T=e*x+n*b+s*y+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=x*A,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*A,t[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*p+n*l*p)*A,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*A,t[4]=b*A,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*A,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*A,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*A,t[8]=y*A,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*A,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*A,t[12]=C*A,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*A,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*A,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,x=l*c,b=l*h,y=l*u,C=n.x,T=n.y,A=n.z;return s[0]=(1-(_+p))*C,s[1]=(f+y)*C,s[2]=(g-b)*C,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(d+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+b)*A,s[9]=(m-x)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ts.set(s[0],s[1],s[2]).length();const a=ts.set(s[4],s[5],s[6]).length(),o=ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);const c=1/r,h=1/a,u=1/o;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,e.setFromRotationMatrix(Mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Yn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(o===Yn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ra)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h;let g,_;if(o===Yn)g=(a+r)*u,_=-2*u;else if(o===ra)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ts=new k,Mn=new fe,Pp=new k(0,0,0),Lp=new k(1,1,1),ii=new k,Sr=new k,on=new k,cc=new fe,hc=new Fn;class xn{constructor(t=0,e=0,n=0,s=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hc.setFromEuler(this),this.setFromQuaternion(hc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class Tl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let kp=0;const uc=new k,es=new Fn,Hn=new fe,Er=new k,Gs=new k,Dp=new k,Ip=new Fn,dc=new k(1,0,0),fc=new k(0,1,0),pc=new k(0,0,1),mc={type:"added"},Up={type:"removed"},ns={type:"childadded",child:null},Oa={type:"childremoved",child:null};class Ue extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ue.DEFAULT_UP.clone();const t=new k,e=new xn,n=new Fn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Bt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(dc,t)}rotateY(t){return this.rotateOnAxis(fc,t)}rotateZ(t){return this.rotateOnAxis(pc,t)}translateOnAxis(t,e){return uc.copy(t).applyQuaternion(this.quaternion),this.position.add(uc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dc,t)}translateY(t){return this.translateOnAxis(fc,t)}translateZ(t){return this.translateOnAxis(pc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Er.copy(t):Er.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Gs,Er,this.up):Hn.lookAt(Er,Gs,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Hn),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mc),ns.child=t,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Up),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mc),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,Dp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,Ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ue.DEFAULT_UP=new k(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new k,Vn=new k,Ba=new k,Gn=new k,is=new k,ss=new k,gc=new k,za=new k,Ha=new k,Va=new k,Ga=new ue,Wa=new ue,Xa=new ue;class _n{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),Vn.subVectors(n,e),Ba.subVectors(t,e);const a=Sn.dot(Sn),o=Sn.dot(Vn),l=Sn.dot(Ba),c=Vn.dot(Vn),h=Vn.dot(Ba),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ga.setScalar(0),Wa.setScalar(0),Xa.setScalar(0),Ga.fromBufferAttribute(t,e),Wa.fromBufferAttribute(t,n),Xa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ga,r.x),a.addScaledVector(Wa,r.y),a.addScaledVector(Xa,r.z),a}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),Vn.subVectors(t,e),Sn.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Sn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return _n.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return _n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;is.subVectors(s,n),ss.subVectors(r,n),za.subVectors(t,n);const l=is.dot(za),c=ss.dot(za);if(l<=0&&c<=0)return e.copy(n);Ha.subVectors(t,s);const h=is.dot(Ha),u=ss.dot(Ha);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(is,a);Va.subVectors(t,r);const f=is.dot(Va),g=ss.dot(Va);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ss,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return gc.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(gc,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(is,a).addScaledVector(ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function $a(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=_p(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$a(a,r,t+1/3),this.g=$a(a,r,t),this.b=$a(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=qh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ee.fromWorkingColorSpace(Xe.copy(this),t),Math.round($t(Xe.r*255,0,255))*65536+Math.round($t(Xe.g*255,0,255))*256+Math.round($t(Xe.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Xe.copy(this),e);const n=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=ze){ee.fromWorkingColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,s=Xe.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Tr);const n=Ca(si.h,Tr.h,e),s=Ca(si.s,Tr.s,e),r=Ca(si.l,Tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new Gt;Gt.NAMES=qh;let Np=0;class Wi extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=ys,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=So,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mo&&(n.blendSrc=this.blendSrc),this.blendDst!==So&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ic&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Be extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new k,Ar=new Mt;class un{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ol,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ol&&(t.usage=this.usage),t}}class jh extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Kh extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Fp=0;const mn=new fe,Ya=new Ue,rs=new k,ln=new Fs,Ws=new Fs,Oe=new k;class De extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xh(t)?Kh:jh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return Ya.lookAt(t),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ma);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(ln.min,Ws.min),ln.expandByPoint(Oe),Oe.addVectors(ln.max,Ws.max),ln.expandByPoint(Oe)):(ln.expandByPoint(Ws.min),ln.expandByPoint(Ws.max))}ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Oe.fromBufferAttribute(o,c),l&&(rs.fromBufferAttribute(t,c),Oe.add(rs)),s=Math.max(s,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new k,l[P]=new k;const c=new k,h=new k,u=new k,d=new Mt,f=new Mt,g=new Mt,_=new k,m=new k;function p(P,M,v){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[P].add(_),o[M].add(_),o[v].add(_),l[P].add(m),l[M].add(m),l[v].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,M=x.length;P<M;++P){const v=x[P],L=v.start,z=v.count;for(let F=L,X=L+z;F<X;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const b=new k,y=new k,C=new k,T=new k;function A(P){C.fromBufferAttribute(s,P),T.copy(C);const M=o[P];b.copy(M),b.sub(C.multiplyScalar(C.dot(M))).normalize(),y.crossVectors(T,M);const L=y.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,L)}for(let P=0,M=x.length;P<M;++P){const v=x[P],L=v.start,z=v.count;for(let F=L,X=L+z;F<X;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new un(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _c=new fe,Ei=new ga,Rr=new ma,vc=new k,Cr=new k,Pr=new k,Lr=new k,qa=new k,kr=new k,xc=new k,Dr=new k;class Yt extends Ue{constructor(t=new De,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(qa.fromBufferAttribute(u,t),a?kr.addScaledVector(qa,h):kr.addScaledVector(qa.sub(e),h))}e.add(kr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(Rr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Rr,vc)===null||Ei.origin.distanceToSquared(vc)>(t.far-t.near)**2))&&(_c.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(_c),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,C=b;y<C;y+=3){const T=o.getX(y),A=o.getX(y+1),P=o.getX(y+2);s=Ir(this,p,t,n,c,h,u,T,A,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=Ir(this,a,t,n,c,h,u,x,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,C=b;y<C;y+=3){const T=y,A=y+1,P=y+2;s=Ir(this,p,t,n,c,h,u,T,A,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=m,b=m+1,y=m+2;s=Ir(this,a,t,n,c,h,u,x,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Op(i,t,e,n,s,r,a,o){let l;if(t.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Kn,o),l===null)return null;Dr.copy(o),Dr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Dr);return c<e.near||c>e.far?null:{distance:c,point:Dr.clone(),object:i}}function Ir(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Cr),i.getVertexPosition(l,Pr),i.getVertexPosition(c,Lr);const h=Op(i,t,e,n,Cr,Pr,Lr,xc);if(h){const u=new k;_n.getBarycoord(xc,Cr,Pr,Lr,u),s&&(h.uv=_n.getInterpolatedAttribute(s,o,l,c,u,new Mt)),r&&(h.uv1=_n.getInterpolatedAttribute(r,o,l,c,u,new Mt)),a&&(h.normal=_n.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new k,materialIndex:0};_n.getNormal(Cr,Pr,Lr,d.normal),h.face=d,h.barycoord=u}return h}class hn extends De{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(_,m,p,x,b,y,C,T,A,P,M){const v=y/A,L=C/P,z=y/2,F=C/2,X=T/2,j=A+1,G=P+1;let tt=0,$=0;const at=new k;for(let pt=0;pt<G;pt++){const Et=pt*L-F;for(let Wt=0;Wt<j;Wt++){const pe=Wt*v-z;at[_]=pe*x,at[m]=Et*b,at[p]=X,c.push(at.x,at.y,at.z),at[_]=0,at[m]=0,at[p]=T>0?1:-1,h.push(at.x,at.y,at.z),u.push(Wt/A),u.push(1-pt/P),tt+=1}}for(let pt=0;pt<P;pt++)for(let Et=0;Et<A;Et++){const Wt=d+Et+j*pt,pe=d+Et+j*(pt+1),Z=d+(Et+1)+j*(pt+1),st=d+(Et+1)+j*pt;l.push(Wt,pe,st),l.push(pe,Z,st),$+=6}o.addGroup(f,$,M),f+=$,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ds(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ke(i){const t={};for(let e=0;e<i.length;e++){const n=Ds(i[e]);for(const s in n)t[s]=n[s]}return t}function Bp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const zp={clone:Ds,merge:Ke};var Hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _i extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hp,this.fragmentShader=Vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=Bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Jh extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new k,yc=new Mt,bc=new Mt;class cn extends Jh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ll*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ll*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,yc,bc),e.subVectors(bc,yc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const as=-90,os=1;class Gp extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new cn(as,os,t,e);s.layers=this.layers,this.add(s);const r=new cn(as,os,t,e);r.layers=this.layers,this.add(r);const a=new cn(as,os,t,e);a.layers=this.layers,this.add(a);const o=new cn(as,os,t,e);o.layers=this.layers,this.add(o);const l=new cn(as,os,t,e);l.layers=this.layers,this.add(l);const c=new cn(as,os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Qh extends Je{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Rs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wp extends Bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:In}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new hn(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:di});r.uniforms.tEquirect.value=e;const a=new Yt(s,r),o=e.minFilter;return e.minFilter===Ui&&(e.minFilter=In),new Gp(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Al{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new Al(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Xp extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class $p{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ol,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ye=new k;class oa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new oa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class _a extends Wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ls;const Xs=new k,cs=new k,hs=new k,us=new Mt,$s=new Mt,tu=new fe,Ur=new k,Ys=new k,Nr=new k,wc=new Mt,ja=new Mt,Mc=new Mt;class Rl extends Ue{constructor(t=new _a){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $p(e,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new oa(n,3,0,!1)),ls.setAttribute("uv",new oa(n,2,3,!1))}this.geometry=ls,this.material=t,this.center=new Mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),tu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-hs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Fr(Ur.set(-.5,-.5,0),hs,a,cs,s,r),Fr(Ys.set(.5,-.5,0),hs,a,cs,s,r),Fr(Nr.set(.5,.5,0),hs,a,cs,s,r),wc.set(0,0),ja.set(1,0),Mc.set(1,1);let o=t.ray.intersectTriangle(Ur,Ys,Nr,!1,Xs);if(o===null&&(Fr(Ys.set(-.5,.5,0),hs,a,cs,s,r),ja.set(0,1),o=t.ray.intersectTriangle(Ur,Nr,Ys,!1,Xs),o===null))return;const l=t.ray.origin.distanceTo(Xs);l<t.near||l>t.far||e.push({distance:l,point:Xs.clone(),uv:_n.getInterpolation(Xs,Ur,Ys,Nr,wc,ja,Mc,new Mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Fr(i,t,e,n,s,r){us.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?($s.x=r*us.x-s*us.y,$s.y=s*us.x+r*us.y):$s.copy(us),i.copy(t),i.x+=$s.x,i.y+=$s.y,i.applyMatrix4(tu)}const Ka=new k,Yp=new k,qp=new Bt;class ci{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ka.subVectors(n,e).cross(Yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ka),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||qp.getNormalMatrix(t),s=this.coplanarPoint(Ka).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ti=new ma,Or=new k;class Cl{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],x=s[13],b=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,m-f,y-p).normalize(),n[1].setComponents(l+r,d+c,m+f,y+p).normalize(),n[2].setComponents(l+a,d+h,m+g,y+x).normalize(),n[3].setComponents(l-a,d-h,m-g,y-x).normalize(),n[4].setComponents(l-o,d-u,m-_,y-b).normalize(),e===Yn)n[5].setComponents(l+o,d+u,m+_,y+b).normalize();else if(e===ra)n[5].setComponents(o,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Or.x=s.normal.x>0?t.max.x:t.min.x,Or.y=s.normal.y>0?t.max.y:t.min.y,Or.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Or)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class eu extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Sc=new fe,cl=new ga,Br=new ma,zr=new k;class jp extends Ue{constructor(t=new De,e=new eu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,t.ray.intersectsSphere(Br)===!1)return;Sc.copy(s).invert(),cl.copy(t.ray).applyMatrix4(Sc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);zr.fromBufferAttribute(u,m),Ec(zr,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)zr.fromBufferAttribute(u,g),Ec(zr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ec(i,t,e,n,s,r,a){const o=cl.distanceSqToPoint(i);if(o<e){const l=new k;cl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ae extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}class vi extends Je{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nu extends Je{constructor(t,e,n,s,r,a,o,l,c,h=bs){if(h!==bs&&h!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===bs&&(n=Oi),n===void 0&&h===Ls&&(n=Ps),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Rn,this.minFilter=l!==void 0?l:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Pl extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new k,h=new Mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class He extends De{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;x(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function x(){const y=new k,C=new k;let T=0;const A=(e-t)/n;for(let P=0;P<=r;P++){const M=[],v=P/r,L=v*(e-t)+t;for(let z=0;z<=s;z++){const F=z/s,X=F*l+o,j=Math.sin(X),G=Math.cos(X);C.x=L*j,C.y=-v*n+m,C.z=L*G,u.push(C.x,C.y,C.z),y.set(j,A,G).normalize(),d.push(y.x,y.y,y.z),f.push(F,1-v),M.push(g++)}_.push(M)}for(let P=0;P<s;P++)for(let M=0;M<r;M++){const v=_[M][P],L=_[M+1][P],z=_[M+1][P+1],F=_[M][P+1];(t>0||M!==0)&&(h.push(v,L,F),T+=3),(e>0||M!==r-1)&&(h.push(L,z,F),T+=3)}c.addGroup(p,T,0),p+=T}function b(y){const C=g,T=new Mt,A=new k;let P=0;const M=y===!0?t:e,v=y===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;const L=g;for(let z=0;z<=s;z++){const X=z/s*l+o,j=Math.cos(X),G=Math.sin(X);A.x=M*G,A.y=m*v,A.z=M*j,u.push(A.x,A.y,A.z),d.push(0,v,0),T.x=j*.5+.5,T.y=G*.5*v+.5,f.push(T.x,T.y),g++}for(let z=0;z<s;z++){const F=C+z,X=L+z;y===!0?h.push(X,X+1,F):h.push(X+1,X,F),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xi extends He{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new xi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class va extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const b=new k,y=new k,C=new k;for(let T=0;T<e.length;T+=3)f(e[T+0],b),f(e[T+1],y),f(e[T+2],C),l(b,y,C,x)}function l(x,b,y,C){const T=C+1,A=[];for(let P=0;P<=T;P++){A[P]=[];const M=x.clone().lerp(y,P/T),v=b.clone().lerp(y,P/T),L=T-P;for(let z=0;z<=L;z++)z===0&&P===T?A[P][z]=M:A[P][z]=M.clone().lerp(v,z/L)}for(let P=0;P<T;P++)for(let M=0;M<2*(T-P)-1;M++){const v=Math.floor(M/2);M%2===0?(d(A[P][v+1]),d(A[P+1][v]),d(A[P][v])):(d(A[P][v+1]),d(A[P+1][v+1]),d(A[P+1][v]))}}function c(x){const b=new k;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(x),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){const x=new k;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];const y=m(x)/2/Math.PI+.5,C=p(x)/Math.PI+.5;a.push(y,1-C)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){const b=a[x+0],y=a[x+2],C=a[x+4],T=Math.max(b,y,C),A=Math.min(b,y,C);T>.9&&A<.1&&(b<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),C<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,b){const y=x*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function g(){const x=new k,b=new k,y=new k,C=new k,T=new Mt,A=new Mt,P=new Mt;for(let M=0,v=0;M<r.length;M+=9,v+=6){x.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),T.set(a[v+0],a[v+1]),A.set(a[v+2],a[v+3]),P.set(a[v+4],a[v+5]),C.copy(x).add(b).add(y).divideScalar(3);const L=m(C);_(T,v+0,x,L),_(A,v+2,b,L),_(P,v+4,y,L)}}function _(x,b,y,C){C<0&&x.x===1&&(a[b]=x.x-1),y.x===0&&y.z===0&&(a[b]=C/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new va(t.vertices,t.indices,t.radius,t.details)}}class Ms extends va{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ms(t.radius,t.detail)}}class Ss extends va{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ss(t.radius,t.detail)}}class Xi extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const x=p*d-a;for(let b=0;b<c;b++){const y=b*u-r;g.push(y,-x,0),_.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const b=x+c*p,y=x+c*(p+1),C=x+1+c*(p+1),T=x+1+c*p;f.push(b,y,T),f.push(y,C,T)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.width,t.height,t.widthSegments,t.heightSegments)}}class _s extends De{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,f=new k,g=new Mt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const x=p+m,b=x,y=x+n+1,C=x+n+2,T=x+1;o.push(b,y,T),o.push(y,C,T)}}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Is extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new k,d=new k,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],b=p/n;let y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){const T=C/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+y,1-b),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const b=h[p][x+1],y=h[p][x],C=h[p+1][x],T=h[p+1][x+1];(p!==0||a>0)&&f.push(b,y,T),(p!==n-1||l<Math.PI)&&f.push(y,C,T)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Is(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class cr extends De{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new k,u=new k,d=new k;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,x=(s+1)*f+g;a.push(_,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class _e extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Kp extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Zp extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ll extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Jp extends Ll{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Za=new fe,Tc=new k,Ac=new k;class iu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cl,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Tc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tc),Ac.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ac),e.updateMatrixWorld(),Za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Za),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Za)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Rc=new fe,qs=new k,Ja=new k;class Qp extends iu{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qs.setFromMatrixPosition(t.matrixWorld),n.position.copy(qs),Ja.copy(n.position),Ja.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ja),n.updateMatrixWorld(),s.makeTranslation(-qs.x,-qs.y,-qs.z),Rc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc)}}class Cc extends Ll{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class su extends Jh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class tm extends iu{constructor(){super(new su(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qa extends Ll{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new tm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class em extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class nm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Pc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Pc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Pc(){return performance.now()}const Lc=new fe;class im{constructor(t,e,n=0,s=1/0){this.ray=new ga(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Tl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lc),this}intersectObject(t,e=!0,n=[]){return hl(t,this,n,e),n.sort(kc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)hl(t[s],this,n,e);return n.sort(kc),n}}function kc(i,t){return i.distance-t.distance}function hl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)hl(r[a],t,e,!0)}}class Dc{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=$t(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos($t(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class sm extends Gi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Ic(i,t,e,n){const s=rm(n);switch(e){case Nh:return i*t;case Oh:return i*t;case Bh:return i*t*2;case zh:return i*t/s.components*s.byteLength;case Ml:return i*t/s.components*s.byteLength;case Hh:return i*t*2/s.components*s.byteLength;case Sl:return i*t*2/s.components*s.byteLength;case Fh:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case El:return i*t*4/s.components*s.byteLength;case jr:case Kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:case Oo:return Math.max(i,16)*Math.max(t,8)/4;case Uo:case Fo:return Math.max(i,8)*Math.max(t,8)/2;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qr:case nl:case il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vh:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case rl:case al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rm(i){switch(i){case Zn:case Dh:return{byteLength:1,components:1};case lr:case Ih:case fr:return{byteLength:2,components:1};case bl:case wl:return{byteLength:2,components:4};case Oi:case yl:case $n:return{byteLength:4,components:1};case Uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xl);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ru(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function am(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ym=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Pm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Lm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,km=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Qm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,t0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,r0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,a0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,g0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,M0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,E0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,N0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,W0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,X0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,K0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,eg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,fg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,pg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,mg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Eg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ag=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Lg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ig=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ug=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ng=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Og=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vt={alphahash_fragment:om,alphahash_pars_fragment:lm,alphamap_fragment:cm,alphamap_pars_fragment:hm,alphatest_fragment:um,alphatest_pars_fragment:dm,aomap_fragment:fm,aomap_pars_fragment:pm,batching_pars_vertex:mm,batching_vertex:gm,begin_vertex:_m,beginnormal_vertex:vm,bsdfs:xm,iridescence_fragment:ym,bumpmap_pars_fragment:bm,clipping_planes_fragment:wm,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:Sm,clipping_planes_vertex:Em,color_fragment:Tm,color_pars_fragment:Am,color_pars_vertex:Rm,color_vertex:Cm,common:Pm,cube_uv_reflection_fragment:Lm,defaultnormal_vertex:km,displacementmap_pars_vertex:Dm,displacementmap_vertex:Im,emissivemap_fragment:Um,emissivemap_pars_fragment:Nm,colorspace_fragment:Fm,colorspace_pars_fragment:Om,envmap_fragment:Bm,envmap_common_pars_fragment:zm,envmap_pars_fragment:Hm,envmap_pars_vertex:Vm,envmap_physical_pars_fragment:Qm,envmap_vertex:Gm,fog_vertex:Wm,fog_pars_vertex:Xm,fog_fragment:$m,fog_pars_fragment:Ym,gradientmap_pars_fragment:qm,lightmap_pars_fragment:jm,lights_lambert_fragment:Km,lights_lambert_pars_fragment:Zm,lights_pars_begin:Jm,lights_toon_fragment:t0,lights_toon_pars_fragment:e0,lights_phong_fragment:n0,lights_phong_pars_fragment:i0,lights_physical_fragment:s0,lights_physical_pars_fragment:r0,lights_fragment_begin:a0,lights_fragment_maps:o0,lights_fragment_end:l0,logdepthbuf_fragment:c0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:d0,map_fragment:f0,map_pars_fragment:p0,map_particle_fragment:m0,map_particle_pars_fragment:g0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:v0,morphinstance_vertex:x0,morphcolor_vertex:y0,morphnormal_vertex:b0,morphtarget_pars_vertex:w0,morphtarget_vertex:M0,normal_fragment_begin:S0,normal_fragment_maps:E0,normal_pars_fragment:T0,normal_pars_vertex:A0,normal_vertex:R0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:D0,opaque_fragment:I0,packing:U0,premultiplied_alpha_fragment:N0,project_vertex:F0,dithering_fragment:O0,dithering_pars_fragment:B0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:V0,shadowmap_pars_vertex:G0,shadowmap_vertex:W0,shadowmask_pars_fragment:X0,skinbase_vertex:$0,skinning_pars_vertex:Y0,skinning_vertex:q0,skinnormal_vertex:j0,specularmap_fragment:K0,specularmap_pars_fragment:Z0,tonemapping_fragment:J0,tonemapping_pars_fragment:Q0,transmission_fragment:tg,transmission_pars_fragment:eg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:rg,background_vert:ag,background_frag:og,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:hg,cube_frag:ug,depth_vert:dg,depth_frag:fg,distanceRGBA_vert:pg,distanceRGBA_frag:mg,equirect_vert:gg,equirect_frag:_g,linedashed_vert:vg,linedashed_frag:xg,meshbasic_vert:yg,meshbasic_frag:bg,meshlambert_vert:wg,meshlambert_frag:Mg,meshmatcap_vert:Sg,meshmatcap_frag:Eg,meshnormal_vert:Tg,meshnormal_frag:Ag,meshphong_vert:Rg,meshphong_frag:Cg,meshphysical_vert:Pg,meshphysical_frag:Lg,meshtoon_vert:kg,meshtoon_frag:Dg,points_vert:Ig,points_frag:Ug,shadow_vert:Ng,shadow_frag:Fg,sprite_vert:Og,sprite_frag:Bg},rt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},kn={basic:{uniforms:Ke([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ke([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ke([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ke([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ke([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ke([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ke([rt.points,rt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ke([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ke([rt.common,rt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ke([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ke([rt.sprite,rt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Ke([rt.common,rt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Ke([rt.lights,rt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};kn.physical={uniforms:Ke([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Hr={r:0,b:0,g:0},Ai=new xn,zg=new fe;function Hg(i,t,e,n,s,r,a){const o=new Gt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function _(b){let y=!1;const C=g(b);C===null?p(o,l):C&&C.isColor&&(p(C,1),y=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,y){const C=g(y);C&&(C.isCubeTexture||C.mapping===pa)?(h===void 0&&(h=new Yt(new hn(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Ds(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ai.copy(y.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zg.makeRotationFromEuler(Ai)),h.material.toneMapped=ee.getTransfer(C.colorSpace)!==le,(u!==C||d!==C.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Yt(new Xi(2,2),new _i({name:"BackgroundMaterial",uniforms:Ds(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ee.getTransfer(C.colorSpace)!==le,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,y){b.getRGB(Hr,Zh(i)),n.buffers.color.setClear(Hr.r,Hr.g,Hr.b,y,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:_,addToRenderList:m,dispose:x}}function Vg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(v,L,z,F,X){let j=!1;const G=u(F,z,L);r!==G&&(r=G,c(r.object)),j=f(v,F,z,X),j&&g(v,F,z,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,y(v,L,z,F),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,L,z){const F=z.wireframe===!0;let X=n[v.id];X===void 0&&(X={},n[v.id]=X);let j=X[L.id];j===void 0&&(j={},X[L.id]=j);let G=j[F];return G===void 0&&(G=d(l()),j[F]=G),G}function d(v){const L=[],z=[],F=[];for(let X=0;X<e;X++)L[X]=0,z[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:F,object:v,attributes:{},index:null}}function f(v,L,z,F){const X=r.attributes,j=L.attributes;let G=0;const tt=z.getAttributes();for(const $ in tt)if(tt[$].location>=0){const pt=X[$];let Et=j[$];if(Et===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(Et=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(Et=v.instanceColor)),pt===void 0||pt.attribute!==Et||Et&&pt.data!==Et.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function g(v,L,z,F){const X={},j=L.attributes;let G=0;const tt=z.getAttributes();for(const $ in tt)if(tt[$].location>=0){let pt=j[$];pt===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(pt=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(pt=v.instanceColor));const Et={};Et.attribute=pt,pt&&pt.data&&(Et.data=pt.data),X[$]=Et,G++}r.attributes=X,r.attributesNum=G,r.index=F}function _(){const v=r.newAttributes;for(let L=0,z=v.length;L<z;L++)v[L]=0}function m(v){p(v,0)}function p(v,L){const z=r.newAttributes,F=r.enabledAttributes,X=r.attributeDivisors;z[v]=1,F[v]===0&&(i.enableVertexAttribArray(v),F[v]=1),X[v]!==L&&(i.vertexAttribDivisor(v,L),X[v]=L)}function x(){const v=r.newAttributes,L=r.enabledAttributes;for(let z=0,F=L.length;z<F;z++)L[z]!==v[z]&&(i.disableVertexAttribArray(z),L[z]=0)}function b(v,L,z,F,X,j,G){G===!0?i.vertexAttribIPointer(v,L,z,X,j):i.vertexAttribPointer(v,L,z,F,X,j)}function y(v,L,z,F){_();const X=F.attributes,j=z.getAttributes(),G=L.defaultAttributeValues;for(const tt in j){const $=j[tt];if($.location>=0){let at=X[tt];if(at===void 0&&(tt==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),tt==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),at!==void 0){const pt=at.normalized,Et=at.itemSize,Wt=t.get(at);if(Wt===void 0)continue;const pe=Wt.buffer,Z=Wt.type,st=Wt.bytesPerElement,yt=Z===i.INT||Z===i.UNSIGNED_INT||at.gpuType===yl;if(at.isInterleavedBufferAttribute){const ct=at.data,kt=ct.stride,Ut=at.offset;if(ct.isInstancedInterleavedBuffer){for(let Xt=0;Xt<$.locationSize;Xt++)p($.location+Xt,ct.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Xt=0;Xt<$.locationSize;Xt++)m($.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let Xt=0;Xt<$.locationSize;Xt++)b($.location+Xt,Et/$.locationSize,Z,pt,kt*st,(Ut+Et/$.locationSize*Xt)*st,yt)}else{if(at.isInstancedBufferAttribute){for(let ct=0;ct<$.locationSize;ct++)p($.location+ct,at.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ct=0;ct<$.locationSize;ct++)m($.location+ct);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let ct=0;ct<$.locationSize;ct++)b($.location+ct,Et/$.locationSize,Z,pt,Et*st,Et/$.locationSize*ct*st,yt)}}else if(G!==void 0){const pt=G[tt];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv($.location,pt);break;case 3:i.vertexAttrib3fv($.location,pt);break;case 4:i.vertexAttrib4fv($.location,pt);break;default:i.vertexAttrib1fv($.location,pt)}}}}x()}function C(){P();for(const v in n){const L=n[v];for(const z in L){const F=L[z];for(const X in F)h(F[X].object),delete F[X];delete L[z]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;const L=n[v.id];for(const z in L){const F=L[z];for(const X in F)h(F[X].object),delete F[X];delete L[z]}delete n[v.id]}function A(v){for(const L in n){const z=n[L];if(z[v.id]===void 0)continue;const F=z[v.id];for(const X in F)h(F[X].object),delete F[X];delete z[v.id]}}function P(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function Gg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Wg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Tn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==$n&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:C,maxSamples:T}}function Xg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ci,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,b=x*4;let y=p.clippingState||null;l.value=y,y=h(g,d,b,f);for(let C=0;C!==b;++C)y[C]=e[C];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=f;b!==_;++b,y+=4)a.copy(u[b]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function $g(i){let t=new WeakMap;function e(a,o){return o===ko?a.mapping=Rs:o===Do&&(a.mapping=Cs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ko||o===Do)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Wp(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const vs=4,Uc=[.125,.215,.35,.446,.526,.582],ki=20,to=new su,Nc=new Gt;let eo=null,no=0,io=0,so=!1;const Pi=(1+Math.sqrt(5))/2,ds=1/Pi,Fc=[new k(-Pi,ds,0),new k(Pi,ds,0),new k(-ds,0,Pi),new k(ds,0,Pi),new k(0,Pi,-ds),new k(0,Pi,ds),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class Oc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){eo=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),so=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(eo,no,io),this._renderer.xr.enabled=so,t.scissorTest=!1,Vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),eo=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),so=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:fr,format:Tn,colorSpace:ks,depthBuffer:!1},s=Bc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yg(r)),this._blurMaterial=qg(r,t,e)}return s}_compileMaterial(t){const e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,to)}_sceneToCubeUV(t,e,n,s){const o=new cn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Nc),h.toneMapping=fi,h.autoClear=!1;const f=new Be({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new Yt(new hn,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Nc),_=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const b=this._cubeSize;Vr(s,x*b,p>2?b:0,b,b),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Rs||t.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Vr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,to)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Fc[(s-r-1)%Fc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Yt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ki-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);const p=[];let x=0;for(let A=0;A<ki;++A){const P=A/_,M=Math.exp(-P*P/2);p.push(M),A===0?x+=M:A<m&&(x+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const y=this._sizeLods[s],C=3*y*(s>b-vs?s-b+vs:0),T=4*(this._cubeSize-y);Vr(e,C,T,3*y,2*y),l.setRenderTarget(e),l.render(u,to)}}function Yg(i){const t=[],e=[],n=[];let s=i;const r=i-vs+1+Uc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-vs?l=Uc[a-i+vs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*f),b=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,P=T>2?0:-1,M=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];x.set(M,_*g*T),b.set(d,m*g*T);const v=[T,T,T,T,T,T];y.set(v,p*g*T)}const C=new De;C.setAttribute("position",new un(x,_)),C.setAttribute("uv",new un(b,m)),C.setAttribute("faceIndex",new un(y,p)),t.push(C),s>vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bc(i,t,e){const n=new Bi(i,t,e);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function qg(i,t,e){const n=new Float32Array(ki),s=new k(0,1,0);return new _i({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function zc(){return new _i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Hc(){return new _i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function kl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function jg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ko||l===Do,h=l===Rs||l===Cs;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Oc(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Oc(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Kg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zg(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let b=0,y=x.length;b<y;b+=3){const C=x[b+0],T=x[b+1],A=x[b+2];d.push(C,T,T,A,A,C)}}else if(g!==void 0){const x=g.array;_=g.version;for(let b=0,y=x.length/3-1;b<y;b+=3){const C=b+0,T=b+1,A=b+2;d.push(C,T,T,A,A,C)}}else return;const m=new(Xh(d)?Kh:jh)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Jg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*_[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Qg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t_(i,t,e){const n=new WeakMap,s=new ue;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let M=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let y=o.attributes.position.count*b,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const T=new Float32Array(y*C*4*u),A=new Yh(T,y,C,u);A.type=$n,A.needsUpdate=!0;const P=b*4;for(let v=0;v<u;v++){const L=m[v],z=p[v],F=x[v],X=y*C*4*v;for(let j=0;j<L.count;j++){const G=j*P;f===!0&&(s.fromBufferAttribute(L,j),T[X+G+0]=s.x,T[X+G+1]=s.y,T[X+G+2]=s.z,T[X+G+3]=0),g===!0&&(s.fromBufferAttribute(z,j),T[X+G+4]=s.x,T[X+G+5]=s.y,T[X+G+6]=s.z,T[X+G+7]=0),_===!0&&(s.fromBufferAttribute(F,j),T[X+G+8]=s.x,T[X+G+9]=s.y,T[X+G+10]=s.z,T[X+G+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new Mt(y,C)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function e_(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const au=new Je,Vc=new nu(1,1),ou=new Yh,lu=new Rp,cu=new Qh,Gc=[],Wc=[],Xc=new Float32Array(16),$c=new Float32Array(9),Yc=new Float32Array(4);function Os(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Gc[s];if(r===void 0&&(r=new Float32Array(s),Gc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xa(i,t){let e=Wc[t];e===void 0&&(e=new Int32Array(t),Wc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function n_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function i_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function s_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function r_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function a_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Yc.set(n),i.uniformMatrix2fv(this.addr,!1,Yc),Fe(e,n)}}function o_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;$c.set(n),i.uniformMatrix3fv(this.addr,!1,$c),Fe(e,n)}}function l_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Xc.set(n),i.uniformMatrix4fv(this.addr,!1,Xc),Fe(e,n)}}function c_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function u_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function d_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function f_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function m_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function g_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function __(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vc.compareFunction=Wh,r=Vc):r=au,e.setTexture2D(t||r,s)}function v_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||lu,s)}function x_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||cu,s)}function y_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ou,s)}function b_(i){switch(i){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return a_;case 35675:return o_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return d_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return y_}}function w_(i,t){i.uniform1fv(this.addr,t)}function M_(i,t){const e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function S_(i,t){const e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function E_(i,t){const e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function T_(i,t){const e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function A_(i,t){const e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R_(i,t){const e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C_(i,t){i.uniform1iv(this.addr,t)}function P_(i,t){i.uniform2iv(this.addr,t)}function L_(i,t){i.uniform3iv(this.addr,t)}function k_(i,t){i.uniform4iv(this.addr,t)}function D_(i,t){i.uniform1uiv(this.addr,t)}function I_(i,t){i.uniform2uiv(this.addr,t)}function U_(i,t){i.uniform3uiv(this.addr,t)}function N_(i,t){i.uniform4uiv(this.addr,t)}function F_(i,t,e){const n=this.cache,s=t.length,r=xa(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||au,r[a])}function O_(i,t,e){const n=this.cache,s=t.length,r=xa(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||lu,r[a])}function B_(i,t,e){const n=this.cache,s=t.length,r=xa(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||cu,r[a])}function z_(i,t,e){const n=this.cache,s=t.length,r=xa(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ou,r[a])}function H_(i){switch(i){case 5126:return w_;case 35664:return M_;case 35665:return S_;case 35666:return E_;case 35674:return T_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return L_;case 35669:case 35673:return k_;case 5125:return D_;case 36294:return I_;case 36295:return U_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return z_}}class V_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=b_(e.type)}}class G_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H_(e.type)}}class W_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const ro=/(\w+)(\])?(\[|\.)?/g;function qc(i,t){i.seq.push(t),i.map[t.id]=t}function X_(i,t,e){const n=i.name,s=n.length;for(ro.lastIndex=0;;){const r=ro.exec(n),a=ro.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qc(e,c===void 0?new V_(o,i,t):new G_(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new W_(o),qc(e,u)),e=u}}}class ea{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);X_(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function jc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const $_=37297;let Y_=0;function q_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Kc=new Bt;function j_(i){ee._getMatrix(Kc,ee.workingColorSpace,i);const t=`mat3( ${Kc.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case sa:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+q_(i.getShaderSource(t),a)}else return s}function K_(i,t){const e=j_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Z_(i,t){let e;switch(t){case Qf:e="Linear";break;case tp:e="Reinhard";break;case ep:e="Cineon";break;case np:e="ACESFilmic";break;case sp:e="AgX";break;case rp:e="Neutral";break;case ip:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Gr=new k;function J_(){ee.getLuminanceCoefficients(Gr);const i=Gr.x.toFixed(4),t=Gr.y.toFixed(4),e=Gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function tv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ev(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function tr(i){return i!==""}function Jc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ul(i){return i.replace(nv,sv)}const iv=new Map;function sv(i,t){let e=Vt[t];if(e===void 0){const n=iv.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ul(e)}const rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function th(i){return i.replace(rv,av)}function av(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ov(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ch?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function lv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Cs:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Cs:t="ENVMAP_MODE_REFRACTION";break}return t}function hv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lh:t="ENVMAP_BLENDING_MULTIPLY";break;case Zf:t="ENVMAP_BLENDING_MIX";break;case Jf:t="ENVMAP_BLENDING_ADD";break}return t}function uv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function dv(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=ov(e),c=lv(e),h=cv(e),u=hv(e),d=uv(e),f=Q_(e),g=tv(r),_=s.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(tr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(tr).join(`
`),p.length>0&&(p+=`
`)):(m=[eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),p=[eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Vt.tonemapping_pars_fragment:"",e.toneMapping!==fi?Z_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,K_("linearToOutputTexel",e.outputColorSpace),J_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),a=ul(a),a=Jc(a,e),a=Qc(a,e),o=ul(o),o=Jc(o,e),o=Qc(o,e),a=th(a),o=th(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=x+m+a,y=x+p+o,C=jc(s,s.VERTEX_SHADER,b),T=jc(s,s.FRAGMENT_SHADER,y);s.attachShader(_,C),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(L){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(C).trim(),X=s.getShaderInfoLog(T).trim();let j=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,C,T);else{const tt=Zc(s,C,"vertex"),$=Zc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+tt+`
`+$)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||X==="")&&(G=!1);G&&(L.diagnostics={runnable:j,programLog:z,vertexShader:{log:F,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(C),s.deleteShader(T),P=new ea(s,_),M=ev(s,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,$_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=T,this}let fv=0;class pv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new mv(t),e.set(t,n)),n}}class mv{constructor(t){this.id=fv++,this.code=t,this.usedTimes=0}}function gv(i,t,e,n,s,r,a){const o=new Tl,l=new pv,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,L,z,F){const X=z.fog,j=F.geometry,G=M.isMeshStandardMaterial?z.environment:null,tt=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),$=tt&&tt.mapping===pa?tt.image.height:null,at=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const pt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Et=pt!==void 0?pt.length:0;let Wt=0;j.morphAttributes.position!==void 0&&(Wt=1),j.morphAttributes.normal!==void 0&&(Wt=2),j.morphAttributes.color!==void 0&&(Wt=3);let pe,Z,st,yt;if(at){const re=kn[at];pe=re.vertexShader,Z=re.fragmentShader}else pe=M.vertexShader,Z=M.fragmentShader,l.update(M),st=l.getVertexShaderID(M),yt=l.getFragmentShaderID(M);const ct=i.getRenderTarget(),kt=i.state.buffers.depth.getReversed(),Ut=F.isInstancedMesh===!0,Xt=F.isBatchedMesh===!0,Se=!!M.map,Zt=!!M.matcap,Re=!!tt,D=!!M.aoMap,dn=!!M.lightMap,qt=!!M.bumpMap,jt=!!M.normalMap,Tt=!!M.displacementMap,ve=!!M.emissiveMap,St=!!M.metalnessMap,R=!!M.roughnessMap,w=M.anisotropy>0,H=M.clearcoat>0,J=M.dispersion>0,et=M.iridescence>0,K=M.sheen>0,wt=M.transmission>0,ht=w&&!!M.anisotropyMap,mt=H&&!!M.clearcoatMap,Jt=H&&!!M.clearcoatNormalMap,it=H&&!!M.clearcoatRoughnessMap,gt=et&&!!M.iridescenceMap,Lt=et&&!!M.iridescenceThicknessMap,Dt=K&&!!M.sheenColorMap,_t=K&&!!M.sheenRoughnessMap,Kt=!!M.specularMap,Ht=!!M.specularColorMap,ge=!!M.specularIntensityMap,I=wt&&!!M.transmissionMap,ot=wt&&!!M.thicknessMap,Y=!!M.gradientMap,Q=!!M.alphaMap,dt=M.alphaTest>0,ut=!!M.alphaHash,Ot=!!M.extensions;let Ee=fi;M.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ee=i.toneMapping);const Ge={shaderID:at,shaderType:M.type,shaderName:M.name,vertexShader:pe,fragmentShader:Z,defines:M.defines,customVertexShaderID:st,customFragmentShaderID:yt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Xt,batchingColor:Xt&&F._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&F.instanceColor!==null,instancingMorph:Ut&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ks,alphaToCoverage:!!M.alphaToCoverage,map:Se,matcap:Zt,envMap:Re,envMapMode:Re&&tt.mapping,envMapCubeUVHeight:$,aoMap:D,lightMap:dn,bumpMap:qt,normalMap:jt,displacementMap:d&&Tt,emissiveMap:ve,normalMapObjectSpace:jt&&M.normalMapType===cp,normalMapTangentSpace:jt&&M.normalMapType===Gh,metalnessMap:St,roughnessMap:R,anisotropy:w,anisotropyMap:ht,clearcoat:H,clearcoatMap:mt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:it,dispersion:J,iridescence:et,iridescenceMap:gt,iridescenceThicknessMap:Lt,sheen:K,sheenColorMap:Dt,sheenRoughnessMap:_t,specularMap:Kt,specularColorMap:Ht,specularIntensityMap:ge,transmission:wt,transmissionMap:I,thicknessMap:ot,gradientMap:Y,opaque:M.transparent===!1&&M.blending===ys&&M.alphaToCoverage===!1,alphaMap:Q,alphaTest:dt,alphaHash:ut,combine:M.combine,mapUv:Se&&_(M.map.channel),aoMapUv:D&&_(M.aoMap.channel),lightMapUv:dn&&_(M.lightMap.channel),bumpMapUv:qt&&_(M.bumpMap.channel),normalMapUv:jt&&_(M.normalMap.channel),displacementMapUv:Tt&&_(M.displacementMap.channel),emissiveMapUv:ve&&_(M.emissiveMap.channel),metalnessMapUv:St&&_(M.metalnessMap.channel),roughnessMapUv:R&&_(M.roughnessMap.channel),anisotropyMapUv:ht&&_(M.anisotropyMap.channel),clearcoatMapUv:mt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:_t&&_(M.sheenRoughnessMap.channel),specularMapUv:Kt&&_(M.specularMap.channel),specularColorMapUv:Ht&&_(M.specularColorMap.channel),specularIntensityMapUv:ge&&_(M.specularIntensityMap.channel),transmissionMapUv:I&&_(M.transmissionMap.channel),thicknessMapUv:ot&&_(M.thicknessMap.channel),alphaMapUv:Q&&_(M.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(jt||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!j.attributes.uv&&(Se||Q),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:kt,skinning:F.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Wt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Se&&M.map.isVideoTexture===!0&&ee.getTransfer(M.map.colorSpace)===le,decodeVideoTextureEmissive:ve&&M.emissiveMap.isVideoTexture===!0&&ee.getTransfer(M.emissiveMap.colorSpace)===le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ae,flipSided:M.side===rn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ot&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&M.extensions.multiDraw===!0||Xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function p(M){const v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)v.push(L),v.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(x(v,M),b(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function x(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function b(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){const v=g[M.type];let L;if(v){const z=kn[v];L=zp.clone(z.uniforms)}else L=M.uniforms;return L}function C(M,v){let L;for(let z=0,F=h.length;z<F;z++){const X=h[z];if(X.cacheKey===v){L=X,++L.usedTimes;break}}return L===void 0&&(L=new dv(i,v,M,r),h.push(L)),L}function T(M){if(--M.usedTimes===0){const v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:C,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:P}}function _v(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function vv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function nh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ih(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||vv),n.length>1&&n.sort(d||nh),s.length>1&&s.sort(d||nh)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function xv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new ih,i.set(n,[a])):s>=r.length?(a=new ih,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function yv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Gt};break;case"SpotLight":e={position:new k,direction:new k,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function bv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let wv=0;function Mv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Sv(i){const t=new yv,e=bv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const s=new k,r=new fe,a=new fe;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,b=0,y=0,C=0,T=0,A=0;c.sort(Mv);for(let M=0,v=c.length;M<v;M++){const L=c[M],z=L.color,F=L.intensity,X=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=z.r*F,u+=z.g*F,d+=z.b*F;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],F);A++}else if(L.isDirectionalLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const tt=L.shadow,$=e.get(L);$.shadowIntensity=tt.intensity,$.shadowBias=tt.bias,$.shadowNormalBias=tt.normalBias,$.shadowRadius=tt.radius,$.shadowMapSize=tt.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=L.shadow.matrix,x++}n.directional[f]=G,f++}else if(L.isSpotLight){const G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(z).multiplyScalar(F),G.distance=X,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[_]=G;const tt=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,tt.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[_]=tt.matrix,L.castShadow){const $=e.get(L);$.shadowIntensity=tt.intensity,$.shadowBias=tt.bias,$.shadowNormalBias=tt.normalBias,$.shadowRadius=tt.radius,$.shadowMapSize=tt.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=j,y++}_++}else if(L.isRectAreaLight){const G=t.get(L);G.color.copy(z).multiplyScalar(F),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=G,m++}else if(L.isPointLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const tt=L.shadow,$=e.get(L);$.shadowIntensity=tt.intensity,$.shadowBias=tt.bias,$.shadowNormalBias=tt.normalBias,$.shadowRadius=tt.radius,$.shadowMapSize=tt.mapSize,$.shadowCameraNear=tt.camera.near,$.shadowCameraFar=tt.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=L.shadow.matrix,b++}n.point[g]=G,g++}else if(L.isHemisphereLight){const G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(F),G.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==x||P.numPointShadows!==b||P.numSpotShadows!==y||P.numSpotMaps!==C||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=x,P.numPointShadows=b,P.numSpotShadows=y,P.numSpotMaps=C,P.numLightProbes=A,n.version=wv++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const b=c[p];if(b.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(b.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function sh(i){const t=new Sv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Ev(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new sh(i),t.set(s,[o])):r>=a.length?(o=new sh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Rv(i,t,e){let n=new Cl;const s=new Mt,r=new Mt,a=new ue,o=new Kp({depthPacking:lp}),l=new Zp,c={},h=e.maxTextureSize,u={[Kn]:rn,[rn]:Kn,[Ae]:Ae},d=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:Tv,fragmentShader:Av}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new De;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Yt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let p=this.type;this.render=function(T,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=i.getRenderTarget(),v=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(di),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const F=p!==Wn&&this.type===Wn,X=p===Wn&&this.type!==Wn;for(let j=0,G=T.length;j<G;j++){const tt=T[j],$=tt.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const at=$.getFrameExtents();if(s.multiply(at),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,$.mapSize.y=r.y)),$.map===null||F===!0||X===!0){const Et=this.type!==Wn?{minFilter:Rn,magFilter:Rn}:{};$.map!==null&&$.map.dispose(),$.map=new Bi(s.x,s.y,Et),$.map.texture.name=tt.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();const pt=$.getViewportCount();for(let Et=0;Et<pt;Et++){const Wt=$.getViewport(Et);a.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),z.viewport(a),$.updateMatrices(tt,Et),n=$.getFrustum(),y(A,P,$.camera,tt,this.type)}$.isPointLightShadow!==!0&&this.type===Wn&&x($,P),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,L)};function x(T,A){const P=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Bi(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,P,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,P,f,_,null)}function b(T,A,P,M){let v=null;const L=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)v=L;else if(v=P.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=v.uuid,F=A.uuid;let X=c[z];X===void 0&&(X={},c[z]=X);let j=X[F];j===void 0&&(j=v.clone(),X[F]=j,A.addEventListener("dispose",C)),v=j}if(v.visible=A.visible,v.wireframe=A.wireframe,M===Wn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const z=i.properties.get(v);z.light=P}return v}function y(T,A,P,M,v){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Wn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const F=t.update(T),X=T.material;if(Array.isArray(X)){const j=F.groups;for(let G=0,tt=j.length;G<tt;G++){const $=j[G],at=X[$.materialIndex];if(at&&at.visible){const pt=b(T,at,M,v);T.onBeforeShadow(i,T,A,P,F,pt,$),i.renderBufferDirect(P,null,F,pt,T,$),T.onAfterShadow(i,T,A,P,F,pt,$)}}}else if(X.visible){const j=b(T,X,M,v);T.onBeforeShadow(i,T,A,P,F,j,null),i.renderBufferDirect(P,null,F,j,T,null),T.onAfterShadow(i,T,A,P,F,j,null)}}const z=T.children;for(let F=0,X=z.length;F<X;F++)y(z[F],A,P,M,v)}function C(T){T.target.removeEventListener("dispose",C);for(const P in c){const M=c[P],v=T.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}const Cv={[Eo]:To,[Ao]:Po,[Ro]:Lo,[As]:Co,[To]:Eo,[Po]:Ao,[Lo]:Ro,[Co]:As};function Pv(i,t){function e(){let I=!1;const ot=new ue;let Y=null;const Q=new ue(0,0,0,0);return{setMask:function(dt){Y!==dt&&!I&&(i.colorMask(dt,dt,dt,dt),Y=dt)},setLocked:function(dt){I=dt},setClear:function(dt,ut,Ot,Ee,Ge){Ge===!0&&(dt*=Ee,ut*=Ee,Ot*=Ee),ot.set(dt,ut,Ot,Ee),Q.equals(ot)===!1&&(i.clearColor(dt,ut,Ot,Ee),Q.copy(ot))},reset:function(){I=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let I=!1,ot=!1,Y=null,Q=null,dt=null;return{setReversed:function(ut){if(ot!==ut){const Ot=t.get("EXT_clip_control");ot?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);const Ee=dt;dt=null,this.setClear(Ee)}ot=ut},getReversed:function(){return ot},setTest:function(ut){ut?ct(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(ut){Y!==ut&&!I&&(i.depthMask(ut),Y=ut)},setFunc:function(ut){if(ot&&(ut=Cv[ut]),Q!==ut){switch(ut){case Eo:i.depthFunc(i.NEVER);break;case To:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Po:i.depthFunc(i.GREATER);break;case Lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=ut}},setLocked:function(ut){I=ut},setClear:function(ut){dt!==ut&&(ot&&(ut=1-ut),i.clearDepth(ut),dt=ut)},reset:function(){I=!1,Y=null,Q=null,dt=null,ot=!1}}}function s(){let I=!1,ot=null,Y=null,Q=null,dt=null,ut=null,Ot=null,Ee=null,Ge=null;return{setTest:function(re){I||(re?ct(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(re){ot!==re&&!I&&(i.stencilMask(re),ot=re)},setFunc:function(re,yn,On){(Y!==re||Q!==yn||dt!==On)&&(i.stencilFunc(re,yn,On),Y=re,Q=yn,dt=On)},setOp:function(re,yn,On){(ut!==re||Ot!==yn||Ee!==On)&&(i.stencilOp(re,yn,On),ut=re,Ot=yn,Ee=On)},setLocked:function(re){I=re},setClear:function(re){Ge!==re&&(i.clearStencil(re),Ge=re)},reset:function(){I=!1,ot=null,Y=null,Q=null,dt=null,ut=null,Ot=null,Ee=null,Ge=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,b=null,y=null,C=null,T=null,A=new Gt(0,0,0),P=0,M=!1,v=null,L=null,z=null,F=null,X=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,tt=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec($)[1]),G=tt>=1):$.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=tt>=2);let at=null,pt={};const Et=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),pe=new ue().fromArray(Et),Z=new ue().fromArray(Wt);function st(I,ot,Y,Q){const dt=new Uint8Array(4),ut=i.createTexture();i.bindTexture(I,ut),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<Y;Ot++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(ot+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ut}const yt={};yt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(As),qt(!1),jt(tc),ct(i.CULL_FACE),D(di);function ct(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function kt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ut(I,ot){return u[I]!==ot?(i.bindFramebuffer(I,ot),u[I]=ot,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ot),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function Xt(I,ot){let Y=f,Q=!1;if(I){Y=d.get(ot),Y===void 0&&(Y=[],d.set(ot,Y));const dt=I.textures;if(Y.length!==dt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Ot=dt.length;ut<Ot;ut++)Y[ut]=i.COLOR_ATTACHMENT0+ut;Y.length=dt.length,Q=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Y)}function Se(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const Zt={[Li]:i.FUNC_ADD,[If]:i.FUNC_SUBTRACT,[Uf]:i.FUNC_REVERSE_SUBTRACT};Zt[Nf]=i.MIN,Zt[Ff]=i.MAX;const Re={[Of]:i.ZERO,[Bf]:i.ONE,[zf]:i.SRC_COLOR,[Mo]:i.SRC_ALPHA,[$f]:i.SRC_ALPHA_SATURATE,[Wf]:i.DST_COLOR,[Vf]:i.DST_ALPHA,[Hf]:i.ONE_MINUS_SRC_COLOR,[So]:i.ONE_MINUS_SRC_ALPHA,[Xf]:i.ONE_MINUS_DST_COLOR,[Gf]:i.ONE_MINUS_DST_ALPHA,[Yf]:i.CONSTANT_COLOR,[qf]:i.ONE_MINUS_CONSTANT_COLOR,[jf]:i.CONSTANT_ALPHA,[Kf]:i.ONE_MINUS_CONSTANT_ALPHA};function D(I,ot,Y,Q,dt,ut,Ot,Ee,Ge,re){if(I===di){_===!0&&(kt(i.BLEND),_=!1);return}if(_===!1&&(ct(i.BLEND),_=!0),I!==Df){if(I!==m||re!==M){if((p!==Li||y!==Li)&&(i.blendEquation(i.FUNC_ADD),p=Li,y=Li),re)switch(I){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case or:i.blendFunc(i.ONE,i.ONE);break;case ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case or:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}x=null,b=null,C=null,T=null,A.set(0,0,0),P=0,m=I,M=re}return}dt=dt||ot,ut=ut||Y,Ot=Ot||Q,(ot!==p||dt!==y)&&(i.blendEquationSeparate(Zt[ot],Zt[dt]),p=ot,y=dt),(Y!==x||Q!==b||ut!==C||Ot!==T)&&(i.blendFuncSeparate(Re[Y],Re[Q],Re[ut],Re[Ot]),x=Y,b=Q,C=ut,T=Ot),(Ee.equals(A)===!1||Ge!==P)&&(i.blendColor(Ee.r,Ee.g,Ee.b,Ge),A.copy(Ee),P=Ge),m=I,M=!1}function dn(I,ot){I.side===Ae?kt(i.CULL_FACE):ct(i.CULL_FACE);let Y=I.side===rn;ot&&(Y=!Y),qt(Y),I.blending===ys&&I.transparent===!1?D(di):D(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const Q=I.stencilWrite;o.setTest(Q),Q&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ve(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(I){v!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),v=I)}function jt(I){I!==Lf?(ct(i.CULL_FACE),I!==L&&(I===tc?i.cullFace(i.BACK):I===kf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),L=I}function Tt(I){I!==z&&(G&&i.lineWidth(I),z=I)}function ve(I,ot,Y){I?(ct(i.POLYGON_OFFSET_FILL),(F!==ot||X!==Y)&&(i.polygonOffset(ot,Y),F=ot,X=Y)):kt(i.POLYGON_OFFSET_FILL)}function St(I){I?ct(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function R(I){I===void 0&&(I=i.TEXTURE0+j-1),at!==I&&(i.activeTexture(I),at=I)}function w(I,ot,Y){Y===void 0&&(at===null?Y=i.TEXTURE0+j-1:Y=at);let Q=pt[Y];Q===void 0&&(Q={type:void 0,texture:void 0},pt[Y]=Q),(Q.type!==I||Q.texture!==ot)&&(at!==Y&&(i.activeTexture(Y),at=Y),i.bindTexture(I,ot||yt[I]),Q.type=I,Q.texture=ot)}function H(){const I=pt[at];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Dt(I){pe.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),pe.copy(I))}function _t(I){Z.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Z.copy(I))}function Kt(I,ot){let Y=c.get(ot);Y===void 0&&(Y=new WeakMap,c.set(ot,Y));let Q=Y.get(I);Q===void 0&&(Q=i.getUniformBlockIndex(ot,I.name),Y.set(I,Q))}function Ht(I,ot){const Q=c.get(ot).get(I);l.get(ot)!==Q&&(i.uniformBlockBinding(ot,Q,I.__bindingPointIndex),l.set(ot,Q))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,pt={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,b=null,y=null,C=null,T=null,A=new Gt(0,0,0),P=0,M=!1,v=null,L=null,z=null,F=null,X=null,pe.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:kt,bindFramebuffer:Ut,drawBuffers:Xt,useProgram:Se,setBlending:D,setMaterial:dn,setFlipSided:qt,setCullFace:jt,setLineWidth:Tt,setPolygonOffset:ve,setScissorTest:St,activeTexture:R,bindTexture:w,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:et,texImage2D:gt,texImage3D:Lt,updateUBOMapping:Kt,uniformBlockBinding:Ht,texStorage2D:Jt,texStorage3D:it,texSubImage2D:K,texSubImage3D:wt,compressedTexSubImage2D:ht,compressedTexSubImage3D:mt,scissor:Dt,viewport:_t,reset:ge}}function Lv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return f?new OffscreenCanvas(R,w):aa("canvas")}function _(R,w,H){let J=1;const et=St(R);if((et.width>H||et.height>H)&&(J=H/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const K=Math.floor(J*et.width),wt=Math.floor(J*et.height);u===void 0&&(u=g(K,wt));const ht=w?g(K,wt):u;return ht.width=K,ht.height=wt,ht.getContext("2d").drawImage(R,0,0,K,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+wt+")."),ht}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,w,H,J,et=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=w;if(w===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),w===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),w===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),w===i.RGBA){const wt=et?sa:ee.getTransfer(J);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=wt===le?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(R,w){let H;return R?w===null||w===Oi||w===Ps?H=i.DEPTH24_STENCIL8:w===$n?H=i.DEPTH32F_STENCIL8:w===lr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Oi||w===Ps?H=i.DEPTH_COMPONENT24:w===$n?H=i.DEPTH_COMPONENT32F:w===lr&&(H=i.DEPTH_COMPONENT16),H}function C(R,w){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Rn&&R.minFilter!==In?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function T(R){const w=R.target;w.removeEventListener("dispose",T),P(w),w.isVideoTexture&&h.delete(w)}function A(R){const w=R.target;w.removeEventListener("dispose",A),v(w)}function P(R){const w=n.get(R);if(w.__webglInit===void 0)return;const H=R.source,J=d.get(H);if(J){const et=J[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&M(R),Object.keys(J).length===0&&d.delete(H)}n.remove(R)}function M(R){const w=n.get(R);i.deleteTexture(w.__webglTexture);const H=R.source,J=d.get(H);delete J[w.__cacheKey],a.memory.textures--}function v(R){const w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let et=0;et<w.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(w.__webglFramebuffer[J][et]);else i.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)i.deleteFramebuffer(w.__webglFramebuffer[J]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const H=R.textures;for(let J=0,et=H.length;J<et;J++){const K=n.get(H[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(H[J])}n.remove(R)}let L=0;function z(){L=0}function F(){const R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function X(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function j(R,w){const H=n.get(R);if(R.isVideoTexture&&Tt(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,R,w);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function G(R,w){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Z(H,R,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function tt(R,w){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Z(H,R,w);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function $(R,w){const H=n.get(R);if(R.version>0&&H.__version!==R.version){st(H,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}const at={[ia]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Io]:i.MIRRORED_REPEAT},pt={[Rn]:i.NEAREST,[ap]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},Et={[hp]:i.NEVER,[gp]:i.ALWAYS,[up]:i.LESS,[Wh]:i.LEQUAL,[dp]:i.EQUAL,[mp]:i.GEQUAL,[fp]:i.GREATER,[pp]:i.NOTEQUAL};function Wt(R,w){if(w.type===$n&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===In||w.magFilter===Ra||w.magFilter===vr||w.magFilter===Ui||w.minFilter===In||w.minFilter===Ra||w.minFilter===vr||w.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,at[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,at[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,at[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,pt[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,pt[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Et[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Rn||w.minFilter!==vr&&w.minFilter!==Ui||w.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function pe(R,w){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",T));const J=w.source;let et=d.get(J);et===void 0&&(et={},d.set(J,et));const K=X(w);if(K!==R.__cacheKey){et[K]===void 0&&(et[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[K].usedTimes++;const wt=et[R.__cacheKey];wt!==void 0&&(et[R.__cacheKey].usedTimes--,wt.usedTimes===0&&M(w)),R.__cacheKey=K,R.__webglTexture=et[K].texture}return H}function Z(R,w,H){let J=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=i.TEXTURE_3D);const et=pe(R,w),K=w.source;e.bindTexture(J,R.__webglTexture,i.TEXTURE0+H);const wt=n.get(K);if(K.version!==wt.__version||et===!0){e.activeTexture(i.TEXTURE0+H);const ht=ee.getPrimaries(ee.workingColorSpace),mt=w.colorSpace===hi?null:ee.getPrimaries(w.colorSpace),Jt=w.colorSpace===hi||ht===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let it=_(w.image,!1,s.maxTextureSize);it=ve(w,it);const gt=r.convert(w.format,w.colorSpace),Lt=r.convert(w.type);let Dt=b(w.internalFormat,gt,Lt,w.colorSpace,w.isVideoTexture);Wt(J,w);let _t;const Kt=w.mipmaps,Ht=w.isVideoTexture!==!0,ge=wt.__version===void 0||et===!0,I=K.dataReady,ot=C(w,it);if(w.isDepthTexture)Dt=y(w.format===Ls,w.type),ge&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,Dt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Dt,it.width,it.height,0,gt,Lt,null));else if(w.isDataTexture)if(Kt.length>0){Ht&&ge&&e.texStorage2D(i.TEXTURE_2D,ot,Dt,Kt[0].width,Kt[0].height);for(let Y=0,Q=Kt.length;Y<Q;Y++)_t=Kt[Y],Ht?I&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,_t.width,_t.height,gt,Lt,_t.data):e.texImage2D(i.TEXTURE_2D,Y,Dt,_t.width,_t.height,0,gt,Lt,_t.data);w.generateMipmaps=!1}else Ht?(ge&&e.texStorage2D(i.TEXTURE_2D,ot,Dt,it.width,it.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,gt,Lt,it.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,it.width,it.height,0,gt,Lt,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ht&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Dt,Kt[0].width,Kt[0].height,it.depth);for(let Y=0,Q=Kt.length;Y<Q;Y++)if(_t=Kt[Y],w.format!==Tn)if(gt!==null)if(Ht){if(I)if(w.layerUpdates.size>0){const dt=Ic(_t.width,_t.height,w.format,w.type);for(const ut of w.layerUpdates){const Ot=_t.data.subarray(ut*dt/_t.data.BYTES_PER_ELEMENT,(ut+1)*dt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ut,_t.width,_t.height,1,gt,Ot)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,it.depth,gt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Dt,_t.width,_t.height,it.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,it.depth,gt,Lt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Dt,_t.width,_t.height,it.depth,0,gt,Lt,_t.data)}else{Ht&&ge&&e.texStorage2D(i.TEXTURE_2D,ot,Dt,Kt[0].width,Kt[0].height);for(let Y=0,Q=Kt.length;Y<Q;Y++)_t=Kt[Y],w.format!==Tn?gt!==null?Ht?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,_t.width,_t.height,gt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Dt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?I&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,_t.width,_t.height,gt,Lt,_t.data):e.texImage2D(i.TEXTURE_2D,Y,Dt,_t.width,_t.height,0,gt,Lt,_t.data)}else if(w.isDataArrayTexture)if(Ht){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Dt,it.width,it.height,it.depth),I)if(w.layerUpdates.size>0){const Y=Ic(it.width,it.height,w.format,w.type);for(const Q of w.layerUpdates){const dt=it.data.subarray(Q*Y/it.data.BYTES_PER_ELEMENT,(Q+1)*Y/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,gt,Lt,dt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,Lt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,it.width,it.height,it.depth,0,gt,Lt,it.data);else if(w.isData3DTexture)Ht?(ge&&e.texStorage3D(i.TEXTURE_3D,ot,Dt,it.width,it.height,it.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,Lt,it.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,it.width,it.height,it.depth,0,gt,Lt,it.data);else if(w.isFramebufferTexture){if(ge)if(Ht)e.texStorage2D(i.TEXTURE_2D,ot,Dt,it.width,it.height);else{let Y=it.width,Q=it.height;for(let dt=0;dt<ot;dt++)e.texImage2D(i.TEXTURE_2D,dt,Dt,Y,Q,0,gt,Lt,null),Y>>=1,Q>>=1}}else if(Kt.length>0){if(Ht&&ge){const Y=St(Kt[0]);e.texStorage2D(i.TEXTURE_2D,ot,Dt,Y.width,Y.height)}for(let Y=0,Q=Kt.length;Y<Q;Y++)_t=Kt[Y],Ht?I&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,gt,Lt,_t):e.texImage2D(i.TEXTURE_2D,Y,Dt,gt,Lt,_t);w.generateMipmaps=!1}else if(Ht){if(ge){const Y=St(it);e.texStorage2D(i.TEXTURE_2D,ot,Dt,Y.width,Y.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Lt,it)}else e.texImage2D(i.TEXTURE_2D,0,Dt,gt,Lt,it);m(w)&&p(J),wt.__version=K.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function st(R,w,H){if(w.image.length!==6)return;const J=pe(R,w),et=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);const K=n.get(et);if(et.version!==K.__version||J===!0){e.activeTexture(i.TEXTURE0+H);const wt=ee.getPrimaries(ee.workingColorSpace),ht=w.colorSpace===hi?null:ee.getPrimaries(w.colorSpace),mt=w.colorSpace===hi||wt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Jt=w.isCompressedTexture||w.image[0].isCompressedTexture,it=w.image[0]&&w.image[0].isDataTexture,gt=[];for(let Q=0;Q<6;Q++)!Jt&&!it?gt[Q]=_(w.image[Q],!0,s.maxCubemapSize):gt[Q]=it?w.image[Q].image:w.image[Q],gt[Q]=ve(w,gt[Q]);const Lt=gt[0],Dt=r.convert(w.format,w.colorSpace),_t=r.convert(w.type),Kt=b(w.internalFormat,Dt,_t,w.colorSpace),Ht=w.isVideoTexture!==!0,ge=K.__version===void 0||J===!0,I=et.dataReady;let ot=C(w,Lt);Wt(i.TEXTURE_CUBE_MAP,w);let Y;if(Jt){Ht&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Kt,Lt.width,Lt.height);for(let Q=0;Q<6;Q++){Y=gt[Q].mipmaps;for(let dt=0;dt<Y.length;dt++){const ut=Y[dt];w.format!==Tn?Dt!==null?Ht?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,0,0,ut.width,ut.height,Dt,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,Kt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,0,0,ut.width,ut.height,Dt,_t,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt,Kt,ut.width,ut.height,0,Dt,_t,ut.data)}}}else{if(Y=w.mipmaps,Ht&&ge){Y.length>0&&ot++;const Q=St(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Kt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,gt[Q].width,gt[Q].height,Dt,_t,gt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,gt[Q].width,gt[Q].height,0,Dt,_t,gt[Q].data);for(let dt=0;dt<Y.length;dt++){const Ot=Y[dt].image[Q].image;Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,0,0,Ot.width,Ot.height,Dt,_t,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,Kt,Ot.width,Ot.height,0,Dt,_t,Ot.data)}}else{Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Dt,_t,gt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,Dt,_t,gt[Q]);for(let dt=0;dt<Y.length;dt++){const ut=Y[dt];Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,0,0,Dt,_t,ut.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,dt+1,Kt,Dt,_t,ut.image[Q])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),K.__version=et.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function yt(R,w,H,J,et,K){const wt=r.convert(H.format,H.colorSpace),ht=r.convert(H.type),mt=b(H.internalFormat,wt,ht,H.colorSpace),Jt=n.get(w),it=n.get(H);if(it.__renderTarget=w,!Jt.__hasExternalTextures){const gt=Math.max(1,w.width>>K),Lt=Math.max(1,w.height>>K);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,K,mt,gt,Lt,w.depth,0,wt,ht,null):e.texImage2D(et,K,mt,gt,Lt,0,wt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),jt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,it.__webglTexture,0,qt(w)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,it.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(R,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){const J=w.depthTexture,et=J&&J.isDepthTexture?J.type:null,K=y(w.stencilBuffer,et),wt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=qt(w);jt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,K,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,K,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,K,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,R)}else{const J=w.textures;for(let et=0;et<J.length;et++){const K=J[et],wt=r.convert(K.format,K.colorSpace),ht=r.convert(K.type),mt=b(K.internalFormat,wt,ht,K.colorSpace),Jt=qt(w);H&&jt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,mt,w.width,w.height):jt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,mt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,mt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),j(w.depthTexture,0);const et=J.__webglTexture,K=qt(w);if(w.depthTexture.format===bs)jt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(w.depthTexture.format===Ls)jt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ut(R){const w=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const J=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){const et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=J}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");kt(w.__webglFramebuffer,R)}else if(H){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=i.createRenderbuffer(),ct(w.__webglDepthbuffer[J],R,!1);else{const et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ct(w.__webglDepthbuffer,R,!1);else{const J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(R,w,H){const J=n.get(R);w!==void 0&&yt(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ut(R)}function Se(R){const w=R.texture,H=n.get(R),J=n.get(w);R.addEventListener("dispose",A);const et=R.textures,K=R.isWebGLCubeRenderTarget===!0,wt=et.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=w.version,a.memory.textures++),K){H.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[ht]=[];for(let mt=0;mt<w.mipmaps.length;mt++)H.__webglFramebuffer[ht][mt]=i.createFramebuffer()}else H.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let ht=0;ht<w.mipmaps.length;ht++)H.__webglFramebuffer[ht]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ht=0,mt=et.length;ht<mt;ht++){const Jt=n.get(et[ht]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&jt(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){const mt=et[ht];H.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ht]);const Jt=r.convert(mt.format,mt.colorSpace),it=r.convert(mt.type),gt=b(mt.internalFormat,Jt,it,mt.colorSpace,R.isXRRenderTarget===!0),Lt=qt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,gt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,H.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,w);for(let ht=0;ht<6;ht++)if(w.mipmaps&&w.mipmaps.length>0)for(let mt=0;mt<w.mipmaps.length;mt++)yt(H.__webglFramebuffer[ht][mt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else yt(H.__webglFramebuffer[ht],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ht=0,mt=et.length;ht<mt;ht++){const Jt=et[ht],it=n.get(Jt);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),Wt(i.TEXTURE_2D,Jt),yt(H.__webglFramebuffer,R,Jt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),m(Jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),Wt(ht,w),w.mipmaps&&w.mipmaps.length>0)for(let mt=0;mt<w.mipmaps.length;mt++)yt(H.__webglFramebuffer[mt],R,w,i.COLOR_ATTACHMENT0,ht,mt);else yt(H.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,ht,0);m(w)&&p(ht),e.unbindTexture()}R.depthBuffer&&Ut(R)}function Zt(R){const w=R.textures;for(let H=0,J=w.length;H<J;H++){const et=w[H];if(m(et)){const K=x(R),wt=n.get(et).__webglTexture;e.bindTexture(K,wt),p(K),e.unbindTexture()}}}const Re=[],D=[];function dn(R){if(R.samples>0){if(jt(R)===!1){const w=R.textures,H=R.width,J=R.height;let et=i.COLOR_BUFFER_BIT;const K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(R),ht=w.length>1;if(ht)for(let mt=0;mt<w.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let mt=0;mt<w.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[mt]);const Jt=n.get(w[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,et,i.NEAREST),l===!0&&(Re.length=0,D.length=0,Re.push(i.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Re.push(K),D.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let mt=0;mt<w.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[mt]);const Jt=n.get(w[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function qt(R){return Math.min(s.maxSamples,R.samples)}function jt(R){const w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Tt(R){const w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function ve(R,w){const H=R.colorSpace,J=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==ks&&H!==hi&&(ee.getTransfer(H)===le?(J!==Tn||et!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function St(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.setTexture2D=j,this.setTexture2DArray=G,this.setTexture3D=tt,this.setTextureCube=$,this.rebindTextures=Xt,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=jt}function kv(i,t){function e(n,s=hi){let r;const a=ee.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dh)return i.BYTE;if(n===Ih)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===fr)return i.HALF_FLOAT;if(n===Nh)return i.ALPHA;if(n===Fh)return i.RGB;if(n===Tn)return i.RGBA;if(n===Oh)return i.LUMINANCE;if(n===Bh)return i.LUMINANCE_ALPHA;if(n===bs)return i.DEPTH_COMPONENT;if(n===Ls)return i.DEPTH_STENCIL;if(n===zh)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===Hh)return i.RG;if(n===Sl)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===jr||n===Kr||n===Zr||n===Jr)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uo||n===No||n===Fo||n===Oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bo||n===zo||n===Ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bo||n===zo)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ho)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vo||n===Go||n===Wo||n===Xo||n===$o||n===Yo||n===qo||n===jo||n===Ko||n===Zo||n===Jo||n===Qo||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ko)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qr||n===nl||n===il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qr)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vh||n===sl||n===rl||n===al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Dv={type:"move"};class ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Nv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Je,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new _i({vertexShader:Iv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new Xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fv extends Gi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new Nv,m=e.getContextAttributes();let p=null,x=null;const b=[],y=[],C=new Mt;let T=null;const A=new cn;A.viewport=new ue;const P=new cn;P.viewport=new ue;const M=[A,P],v=new em;let L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=b[Z];return st===void 0&&(st=new ao,b[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=b[Z];return st===void 0&&(st=new ao,b[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=b[Z];return st===void 0&&(st=new ao,b[Z]=st),st.getHandSpace()};function F(Z){const st=y.indexOf(Z.inputSource);if(st===-1)return;const yt=b[st];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,c||a),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<b.length;Z++){const st=y[Z];st!==null&&(y[Z]=null,b[Z].disconnect(st))}L=null,z=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,x=null,pe.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let yt=null,ct=null,kt=null;m.depth&&(kt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=m.stencil?Ls:bs,ct=m.stencil?Ps:Oi);const Ut={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Bi(d.textureWidth,d.textureHeight,{format:Tn,type:Zn,depthTexture:new nu(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const yt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Bi(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(Z){for(let st=0;st<Z.removed.length;st++){const yt=Z.removed[st],ct=y.indexOf(yt);ct>=0&&(y[ct]=null,b[ct].disconnect(yt))}for(let st=0;st<Z.added.length;st++){const yt=Z.added[st];let ct=y.indexOf(yt);if(ct===-1){for(let Ut=0;Ut<b.length;Ut++)if(Ut>=y.length){y.push(yt),ct=Ut;break}else if(y[Ut]===null){y[Ut]=yt,ct=Ut;break}if(ct===-1)break}const kt=b[ct];kt&&kt.connect(yt)}}const G=new k,tt=new k;function $(Z,st,yt){G.setFromMatrixPosition(st.matrixWorld),tt.setFromMatrixPosition(yt.matrixWorld);const ct=G.distanceTo(tt),kt=st.projectionMatrix.elements,Ut=yt.projectionMatrix.elements,Xt=kt[14]/(kt[10]-1),Se=kt[14]/(kt[10]+1),Zt=(kt[9]+1)/kt[5],Re=(kt[9]-1)/kt[5],D=(kt[8]-1)/kt[0],dn=(Ut[8]+1)/Ut[0],qt=Xt*D,jt=Xt*dn,Tt=ct/(-D+dn),ve=Tt*-D;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ve),Z.translateZ(Tt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),kt[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const St=Xt+Tt,R=Se+Tt,w=qt-ve,H=jt+(ct-ve),J=Zt*Se/R*St,et=Re*Se/R*St;Z.projectionMatrix.makePerspective(w,H,J,et,St,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function at(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let st=Z.near,yt=Z.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(yt=_.depthFar)),v.near=P.near=A.near=st,v.far=P.far=A.far=yt,(L!==v.near||z!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),L=v.near,z=v.far),A.layers.mask=Z.layers.mask|2,P.layers.mask=Z.layers.mask|4,v.layers.mask=A.layers.mask|P.layers.mask;const ct=Z.parent,kt=v.cameras;at(v,ct);for(let Ut=0;Ut<kt.length;Ut++)at(kt[Ut],ct);kt.length===2?$(v,A,P):v.projectionMatrix.copy(A.projectionMatrix),pt(Z,v,ct)};function pt(Z,st,yt){yt===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ll*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let Et=null;function Wt(Z,st){if(h=st.getViewerPose(c||a),g=st,h!==null){const yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ct=!1;yt.length!==v.cameras.length&&(v.cameras.length=0,ct=!0);for(let Ut=0;Ut<yt.length;Ut++){const Xt=yt[Ut];let Se=null;if(f!==null)Se=f.getViewport(Xt);else{const Re=u.getViewSubImage(d,Xt);Se=Re.viewport,Ut===0&&(t.setRenderTargetTextures(x,Re.colorTexture,d.ignoreDepthValues?void 0:Re.depthStencilTexture),t.setRenderTarget(x))}let Zt=M[Ut];Zt===void 0&&(Zt=new cn,Zt.layers.enable(Ut),Zt.viewport=new ue,M[Ut]=Zt),Zt.matrix.fromArray(Xt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Xt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(Se.x,Se.y,Se.width,Se.height),Ut===0&&(v.matrix.copy(Zt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ct===!0&&v.cameras.push(Zt)}const kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")){const Ut=u.getDepthInformation(yt[0]);Ut&&Ut.isValid&&Ut.texture&&_.init(t,Ut,s.renderState)}}for(let yt=0;yt<b.length;yt++){const ct=y[yt],kt=b[yt];ct!==null&&kt!==void 0&&kt.update(ct,st,c||a)}Et&&Et(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const pe=new ru;pe.setAnimationLoop(Wt),this.setAnimationLoop=function(Z){Et=Z},this.dispose=function(){}}}const Ri=new xn,Ov=new fe;function Bv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),b=x.envMap,y=x.envMapRotation;b&&(m.envMap.value=b,Ri.copy(y),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),m.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(Ri)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zv(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){const y=b.program;n.uniformBlockBinding(x,y)}function c(x,b){let y=s[x.id];y===void 0&&(g(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",m));const C=b.program;n.updateUBOMapping(x,C);const T=t.render.frame;r[x.id]!==T&&(d(x),r[x.id]=T)}function h(x){const b=u();x.__bindingPointIndex=b;const y=i.createBuffer(),C=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const b=s[x.id],y=x.uniforms,C=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,A=y.length;T<A;T++){const P=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,v=P.length;M<v;M++){const L=P[M];if(f(L,T,M,C)===!0){const z=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let X=0;for(let j=0;j<F.length;j++){const G=F[j],tt=_(G);typeof G=="number"||typeof G=="boolean"?(L.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,z+X,L.__data)):G.isMatrix3?(L.__data[0]=G.elements[0],L.__data[1]=G.elements[1],L.__data[2]=G.elements[2],L.__data[3]=0,L.__data[4]=G.elements[3],L.__data[5]=G.elements[4],L.__data[6]=G.elements[5],L.__data[7]=0,L.__data[8]=G.elements[6],L.__data[9]=G.elements[7],L.__data[10]=G.elements[8],L.__data[11]=0):(G.toArray(L.__data,X),X+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,b,y,C){const T=x.value,A=b+"_"+y;if(C[A]===void 0)return typeof T=="number"||typeof T=="boolean"?C[A]=T:C[A]=T.clone(),!0;{const P=C[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return C[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(x){const b=x.uniforms;let y=0;const C=16;for(let A=0,P=b.length;A<P;A++){const M=Array.isArray(b[A])?b[A]:[b[A]];for(let v=0,L=M.length;v<L;v++){const z=M[v],F=Array.isArray(z.value)?z.value:[z.value];for(let X=0,j=F.length;X<j;X++){const G=F[X],tt=_(G),$=y%C,at=$%tt.boundary,pt=$+at;y+=at,pt!==0&&C-pt<tt.storage&&(y+=C-pt),z.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=tt.storage}}}const T=y%C;return T>0&&(y+=C-T),x.__size=y,x.__cache={},this}function _(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function m(x){const b=x.target;b.removeEventListener("dispose",m);const y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Hv{constructor(t={}){const{canvas:e=xp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const x=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=fi,this.toneMappingExposure=1;const y=this;let C=!1,T=0,A=0,P=null,M=-1,v=null;const L=new ue,z=new ue;let F=null;const X=new Gt(0);let j=0,G=e.width,tt=e.height,$=1,at=null,pt=null;const Et=new ue(0,0,G,tt),Wt=new ue(0,0,G,tt);let pe=!1;const Z=new Cl;let st=!1,yt=!1;this.transmissionResolutionScale=1;const ct=new fe,kt=new fe,Ut=new k,Xt=new ue,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function Re(){return P===null?$:1}let D=n;function dn(S,U){return e.getContext(S,U)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xl}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),D===null){const U="webgl2";if(D=dn(U,S),D===null)throw dn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let qt,jt,Tt,ve,St,R,w,H,J,et,K,wt,ht,mt,Jt,it,gt,Lt,Dt,_t,Kt,Ht,ge,I;function ot(){qt=new Kg(D),qt.init(),Ht=new kv(D,qt),jt=new Wg(D,qt,t,Ht),Tt=new Pv(D,qt),jt.reverseDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),ve=new Qg(D),St=new _v,R=new Lv(D,qt,Tt,St,jt,Ht,ve),w=new $g(y),H=new jg(y),J=new am(D),ge=new Vg(D,J),et=new Zg(D,J,ve,ge),K=new e_(D,et,J,ve),Dt=new t_(D,jt,R),it=new Xg(St),wt=new gv(y,w,H,qt,jt,ge,it),ht=new Bv(y,St),mt=new xv,Jt=new Ev(qt),Lt=new Hg(y,w,H,Tt,K,f,l),gt=new Rv(y,K,jt),I=new zv(D,ve,jt,Tt),_t=new Gg(D,qt,ve),Kt=new Jg(D,qt,ve),ve.programs=wt.programs,y.capabilities=jt,y.extensions=qt,y.properties=St,y.renderLists=mt,y.shadowMap=gt,y.state=Tt,y.info=ve}ot();const Y=new Fv(y,D);this.xr=Y,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const S=qt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=qt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(S){S!==void 0&&($=S,this.setSize(G,tt,!1))},this.getSize=function(S){return S.set(G,tt)},this.setSize=function(S,U,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,tt=U,e.width=Math.floor(S*$),e.height=Math.floor(U*$),V===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(G*$,tt*$).floor()},this.setDrawingBufferSize=function(S,U,V){G=S,tt=U,$=V,e.width=Math.floor(S*V),e.height=Math.floor(U*V),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(Et)},this.setViewport=function(S,U,V,W){S.isVector4?Et.set(S.x,S.y,S.z,S.w):Et.set(S,U,V,W),Tt.viewport(L.copy(Et).multiplyScalar($).round())},this.getScissor=function(S){return S.copy(Wt)},this.setScissor=function(S,U,V,W){S.isVector4?Wt.set(S.x,S.y,S.z,S.w):Wt.set(S,U,V,W),Tt.scissor(z.copy(Wt).multiplyScalar($).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(S){Tt.setScissorTest(pe=S)},this.setOpaqueSort=function(S){at=S},this.setTransparentSort=function(S){pt=S},this.getClearColor=function(S){return S.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(S=!0,U=!0,V=!0){let W=0;if(S){let O=!1;if(P!==null){const nt=P.texture.format;O=nt===El||nt===Sl||nt===Ml}if(O){const nt=P.texture.type,lt=nt===Zn||nt===Oi||nt===lr||nt===Ps||nt===bl||nt===wl,ft=Lt.getClearColor(),vt=Lt.getClearAlpha(),It=ft.r,Nt=ft.g,At=ft.b;lt?(g[0]=It,g[1]=Nt,g[2]=At,g[3]=vt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=It,_[1]=Nt,_[2]=At,_[3]=vt,D.clearBufferiv(D.COLOR,0,_))}else W|=D.COLOR_BUFFER_BIT}U&&(W|=D.DEPTH_BUFFER_BIT),V&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Lt.dispose(),mt.dispose(),Jt.dispose(),St.dispose(),w.dispose(),H.dispose(),K.dispose(),ge.dispose(),I.dispose(),wt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Gl),Y.removeEventListener("sessionend",Wl),bi.stop()};function Q(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const S=ve.autoReset,U=gt.enabled,V=gt.autoUpdate,W=gt.needsUpdate,O=gt.type;ot(),ve.autoReset=S,gt.enabled=U,gt.autoUpdate=V,gt.needsUpdate=W,gt.type=O}function ut(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ot(S){const U=S.target;U.removeEventListener("dispose",Ot),Ee(U)}function Ee(S){Ge(S),St.remove(S)}function Ge(S){const U=St.get(S).programs;U!==void 0&&(U.forEach(function(V){wt.releaseProgram(V)}),S.isShaderMaterial&&wt.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,V,W,O,nt){U===null&&(U=Se);const lt=O.isMesh&&O.matrixWorld.determinant()<0,ft=Du(S,U,V,W,O);Tt.setMaterial(W,lt);let vt=V.index,It=1;if(W.wireframe===!0){if(vt=et.getWireframeAttribute(V),vt===void 0)return;It=2}const Nt=V.drawRange,At=V.attributes.position;let Qt=Nt.start*It,ie=(Nt.start+Nt.count)*It;nt!==null&&(Qt=Math.max(Qt,nt.start*It),ie=Math.min(ie,(nt.start+nt.count)*It)),vt!==null?(Qt=Math.max(Qt,0),ie=Math.min(ie,vt.count)):At!=null&&(Qt=Math.max(Qt,0),ie=Math.min(ie,At.count));const Ce=ie-Qt;if(Ce<0||Ce===1/0)return;ge.setup(O,W,ft,V,vt);let Te,te=_t;if(vt!==null&&(Te=J.get(vt),te=Kt,te.setIndex(Te)),O.isMesh)W.wireframe===!0?(Tt.setLineWidth(W.wireframeLinewidth*Re()),te.setMode(D.LINES)):te.setMode(D.TRIANGLES);else if(O.isLine){let Ct=W.linewidth;Ct===void 0&&(Ct=1),Tt.setLineWidth(Ct*Re()),O.isLineSegments?te.setMode(D.LINES):O.isLineLoop?te.setMode(D.LINE_LOOP):te.setMode(D.LINE_STRIP)}else O.isPoints?te.setMode(D.POINTS):O.isSprite&&te.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)te.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))te.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ct=O._multiDrawStarts,Ve=O._multiDrawCounts,se=O._multiDrawCount,bn=vt?J.get(vt).bytesPerElement:1,qi=St.get(W).currentProgram.getUniforms();for(let an=0;an<se;an++)qi.setValue(D,"_gl_DrawID",an),te.render(Ct[an]/bn,Ve[an])}else if(O.isInstancedMesh)te.renderInstances(Qt,Ce,O.count);else if(V.isInstancedBufferGeometry){const Ct=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ve=Math.min(V.instanceCount,Ct);te.renderInstances(Qt,Ce,Ve)}else te.render(Qt,Ce)};function re(S,U,V){S.transparent===!0&&S.side===Ae&&S.forceSinglePass===!1?(S.side=rn,S.needsUpdate=!0,_r(S,U,V),S.side=Kn,S.needsUpdate=!0,_r(S,U,V),S.side=Ae):_r(S,U,V)}this.compile=function(S,U,V=null){V===null&&(V=S),p=Jt.get(V),p.init(U),b.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),S!==V&&S.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const W=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const nt=O.material;if(nt)if(Array.isArray(nt))for(let lt=0;lt<nt.length;lt++){const ft=nt[lt];re(ft,V,O),W.add(ft)}else re(nt,V,O),W.add(nt)}),b.pop(),p=null,W},this.compileAsync=function(S,U,V=null){const W=this.compile(S,U,V);return new Promise(O=>{function nt(){if(W.forEach(function(lt){St.get(lt).currentProgram.isReady()&&W.delete(lt)}),W.size===0){O(S);return}setTimeout(nt,10)}qt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let yn=null;function On(S){yn&&yn(S)}function Gl(){bi.stop()}function Wl(){bi.start()}const bi=new ru;bi.setAnimationLoop(On),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(S){yn=S,Y.setAnimationLoop(S),S===null?bi.stop():bi.start()},Y.addEventListener("sessionstart",Gl),Y.addEventListener("sessionend",Wl),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(U),U=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,U,P),p=Jt.get(S,b.length),p.init(U),b.push(p),kt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(kt),yt=this.localClippingEnabled,st=it.init(this.clippingPlanes,yt),m=mt.get(S,x.length),m.init(),x.push(m),Y.enabled===!0&&Y.isPresenting===!0){const nt=y.xr.getDepthSensingMesh();nt!==null&&Ma(nt,U,-1/0,y.sortObjects)}Ma(S,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(at,pt),Zt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Zt&&Lt.addToRenderList(m,S),this.info.render.frame++,st===!0&&it.beginShadows();const V=p.state.shadowsArray;gt.render(V,S,U),st===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,O=m.transmissive;if(p.setupLights(),U.isArrayCamera){const nt=U.cameras;if(O.length>0)for(let lt=0,ft=nt.length;lt<ft;lt++){const vt=nt[lt];$l(W,O,S,vt)}Zt&&Lt.render(S);for(let lt=0,ft=nt.length;lt<ft;lt++){const vt=nt[lt];Xl(m,S,vt,vt.viewport)}}else O.length>0&&$l(W,O,S,U),Zt&&Lt.render(S),Xl(m,S,U);P!==null&&A===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(y,S,U),ge.resetDefaultState(),M=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],st===!0&&it.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Ma(S,U,V,W){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Z.intersectsSprite(S)){W&&Xt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(kt);const lt=K.update(S),ft=S.material;ft.visible&&m.push(S,lt,ft,V,Xt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Z.intersectsObject(S))){const lt=K.update(S),ft=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Xt.copy(S.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Xt.copy(lt.boundingSphere.center)),Xt.applyMatrix4(S.matrixWorld).applyMatrix4(kt)),Array.isArray(ft)){const vt=lt.groups;for(let It=0,Nt=vt.length;It<Nt;It++){const At=vt[It],Qt=ft[At.materialIndex];Qt&&Qt.visible&&m.push(S,lt,Qt,V,Xt.z,At)}}else ft.visible&&m.push(S,lt,ft,V,Xt.z,null)}}const nt=S.children;for(let lt=0,ft=nt.length;lt<ft;lt++)Ma(nt[lt],U,V,W)}function Xl(S,U,V,W){const O=S.opaque,nt=S.transmissive,lt=S.transparent;p.setupLightsView(V),st===!0&&it.setGlobalState(y.clippingPlanes,V),W&&Tt.viewport(L.copy(W)),O.length>0&&gr(O,U,V),nt.length>0&&gr(nt,U,V),lt.length>0&&gr(lt,U,V),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function $l(S,U,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Bi(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?fr:Zn,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const nt=p.state.transmissionRenderTarget[W.id],lt=W.viewport||L;nt.setSize(lt.z*y.transmissionResolutionScale,lt.w*y.transmissionResolutionScale);const ft=y.getRenderTarget();y.setRenderTarget(nt),y.getClearColor(X),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),Zt&&Lt.render(V);const vt=y.toneMapping;y.toneMapping=fi;const It=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),st===!0&&it.setGlobalState(y.clippingPlanes,W),gr(S,V,W),R.updateMultisampleRenderTarget(nt),R.updateRenderTargetMipmap(nt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let At=0,Qt=U.length;At<Qt;At++){const ie=U[At],Ce=ie.object,Te=ie.geometry,te=ie.material,Ct=ie.group;if(te.side===Ae&&Ce.layers.test(W.layers)){const Ve=te.side;te.side=rn,te.needsUpdate=!0,Yl(Ce,V,W,Te,te,Ct),te.side=Ve,te.needsUpdate=!0,Nt=!0}}Nt===!0&&(R.updateMultisampleRenderTarget(nt),R.updateRenderTargetMipmap(nt))}y.setRenderTarget(ft),y.setClearColor(X,j),It!==void 0&&(W.viewport=It),y.toneMapping=vt}function gr(S,U,V){const W=U.isScene===!0?U.overrideMaterial:null;for(let O=0,nt=S.length;O<nt;O++){const lt=S[O],ft=lt.object,vt=lt.geometry,It=W===null?lt.material:W,Nt=lt.group;ft.layers.test(V.layers)&&Yl(ft,U,V,vt,It,Nt)}}function Yl(S,U,V,W,O,nt){S.onBeforeRender(y,U,V,W,O,nt),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(y,U,V,W,S,nt),O.transparent===!0&&O.side===Ae&&O.forceSinglePass===!1?(O.side=rn,O.needsUpdate=!0,y.renderBufferDirect(V,U,W,O,S,nt),O.side=Kn,O.needsUpdate=!0,y.renderBufferDirect(V,U,W,O,S,nt),O.side=Ae):y.renderBufferDirect(V,U,W,O,S,nt),S.onAfterRender(y,U,V,W,O,nt)}function _r(S,U,V){U.isScene!==!0&&(U=Se);const W=St.get(S),O=p.state.lights,nt=p.state.shadowsArray,lt=O.state.version,ft=wt.getParameters(S,O.state,nt,U,V),vt=wt.getProgramCacheKey(ft);let It=W.programs;W.environment=S.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(S.isMeshStandardMaterial?H:w).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,It===void 0&&(S.addEventListener("dispose",Ot),It=new Map,W.programs=It);let Nt=It.get(vt);if(Nt!==void 0){if(W.currentProgram===Nt&&W.lightsStateVersion===lt)return jl(S,ft),Nt}else ft.uniforms=wt.getUniforms(S),S.onBeforeCompile(ft,y),Nt=wt.acquireProgram(ft,vt),It.set(vt,Nt),W.uniforms=ft.uniforms;const At=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(At.clippingPlanes=it.uniform),jl(S,ft),W.needsLights=Uu(S),W.lightsStateVersion=lt,W.needsLights&&(At.ambientLightColor.value=O.state.ambient,At.lightProbe.value=O.state.probe,At.directionalLights.value=O.state.directional,At.directionalLightShadows.value=O.state.directionalShadow,At.spotLights.value=O.state.spot,At.spotLightShadows.value=O.state.spotShadow,At.rectAreaLights.value=O.state.rectArea,At.ltc_1.value=O.state.rectAreaLTC1,At.ltc_2.value=O.state.rectAreaLTC2,At.pointLights.value=O.state.point,At.pointLightShadows.value=O.state.pointShadow,At.hemisphereLights.value=O.state.hemi,At.directionalShadowMap.value=O.state.directionalShadowMap,At.directionalShadowMatrix.value=O.state.directionalShadowMatrix,At.spotShadowMap.value=O.state.spotShadowMap,At.spotLightMatrix.value=O.state.spotLightMatrix,At.spotLightMap.value=O.state.spotLightMap,At.pointShadowMap.value=O.state.pointShadowMap,At.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=Nt,W.uniformsList=null,Nt}function ql(S){if(S.uniformsList===null){const U=S.currentProgram.getUniforms();S.uniformsList=ea.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function jl(S,U){const V=St.get(S);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Du(S,U,V,W,O){U.isScene!==!0&&(U=Se),R.resetTextureUnits();const nt=U.fog,lt=W.isMeshStandardMaterial?U.environment:null,ft=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ks,vt=(W.isMeshStandardMaterial?H:w).get(W.envMap||lt),It=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Nt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),At=!!V.morphAttributes.position,Qt=!!V.morphAttributes.normal,ie=!!V.morphAttributes.color;let Ce=fi;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ce=y.toneMapping);const Te=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,te=Te!==void 0?Te.length:0,Ct=St.get(W),Ve=p.state.lights;if(st===!0&&(yt===!0||S!==v)){const $e=S===v&&W.id===M;it.setState(W,S,$e)}let se=!1;W.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Ve.state.version||Ct.outputColorSpace!==ft||O.isBatchedMesh&&Ct.batching===!1||!O.isBatchedMesh&&Ct.batching===!0||O.isBatchedMesh&&Ct.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ct.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ct.instancing===!1||!O.isInstancedMesh&&Ct.instancing===!0||O.isSkinnedMesh&&Ct.skinning===!1||!O.isSkinnedMesh&&Ct.skinning===!0||O.isInstancedMesh&&Ct.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ct.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ct.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ct.instancingMorph===!1&&O.morphTexture!==null||Ct.envMap!==vt||W.fog===!0&&Ct.fog!==nt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==it.numPlanes||Ct.numIntersection!==it.numIntersection)||Ct.vertexAlphas!==It||Ct.vertexTangents!==Nt||Ct.morphTargets!==At||Ct.morphNormals!==Qt||Ct.morphColors!==ie||Ct.toneMapping!==Ce||Ct.morphTargetsCount!==te)&&(se=!0):(se=!0,Ct.__version=W.version);let bn=Ct.currentProgram;se===!0&&(bn=_r(W,U,O));let qi=!1,an=!1,zs=!1;const xe=bn.getUniforms(),fn=Ct.uniforms;if(Tt.useProgram(bn.program)&&(qi=!0,an=!0,zs=!0),W.id!==M&&(M=W.id,an=!0),qi||v!==S){Tt.buffers.depth.getReversed()?(ct.copy(S.projectionMatrix),bp(ct),wp(ct),xe.setValue(D,"projectionMatrix",ct)):xe.setValue(D,"projectionMatrix",S.projectionMatrix),xe.setValue(D,"viewMatrix",S.matrixWorldInverse);const en=xe.map.cameraPosition;en!==void 0&&en.setValue(D,Ut.setFromMatrixPosition(S.matrixWorld)),jt.logarithmicDepthBuffer&&xe.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&xe.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,an=!0,zs=!0)}if(O.isSkinnedMesh){xe.setOptional(D,O,"bindMatrix"),xe.setOptional(D,O,"bindMatrixInverse");const $e=O.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),xe.setValue(D,"boneTexture",$e.boneTexture,R))}O.isBatchedMesh&&(xe.setOptional(D,O,"batchingTexture"),xe.setValue(D,"batchingTexture",O._matricesTexture,R),xe.setOptional(D,O,"batchingIdTexture"),xe.setValue(D,"batchingIdTexture",O._indirectTexture,R),xe.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&xe.setValue(D,"batchingColorTexture",O._colorsTexture,R));const pn=V.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Dt.update(O,V,bn),(an||Ct.receiveShadow!==O.receiveShadow)&&(Ct.receiveShadow=O.receiveShadow,xe.setValue(D,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(fn.envMap.value=vt,fn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(fn.envMapIntensity.value=U.environmentIntensity),an&&(xe.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ct.needsLights&&Iu(fn,zs),nt&&W.fog===!0&&ht.refreshFogUniforms(fn,nt),ht.refreshMaterialUniforms(fn,W,$,tt,p.state.transmissionRenderTarget[S.id]),ea.upload(D,ql(Ct),fn,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ea.upload(D,ql(Ct),fn,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&xe.setValue(D,"center",O.center),xe.setValue(D,"modelViewMatrix",O.modelViewMatrix),xe.setValue(D,"normalMatrix",O.normalMatrix),xe.setValue(D,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const $e=W.uniformsGroups;for(let en=0,Sa=$e.length;en<Sa;en++){const wi=$e[en];I.update(wi,bn),I.bind(wi,bn)}}return bn}function Iu(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Uu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,U,V){St.get(S.texture).__webglTexture=U,St.get(S.depthTexture).__webglTexture=V;const W=St.get(S);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){const V=St.get(S);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};const Nu=D.createFramebuffer();this.setRenderTarget=function(S,U=0,V=0){P=S,T=U,A=V;let W=!0,O=null,nt=!1,lt=!1;if(S){const vt=St.get(S);if(vt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(vt.__webglFramebuffer===void 0)R.setupRenderTarget(S);else if(vt.__hasExternalTextures)R.rebindTextures(S,St.get(S.texture).__webglTexture,St.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const At=S.depthTexture;if(vt.__boundDepthTexture!==At){if(At!==null&&St.has(At)&&(S.width!==At.image.width||S.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(S)}}const It=S.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(lt=!0);const Nt=St.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Nt[U])?O=Nt[U][V]:O=Nt[U],nt=!0):S.samples>0&&R.useMultisampledRTT(S)===!1?O=St.get(S).__webglMultisampledFramebuffer:Array.isArray(Nt)?O=Nt[V]:O=Nt,L.copy(S.viewport),z.copy(S.scissor),F=S.scissorTest}else L.copy(Et).multiplyScalar($).floor(),z.copy(Wt).multiplyScalar($).floor(),F=pe;if(V!==0&&(O=Nu),Tt.bindFramebuffer(D.FRAMEBUFFER,O)&&W&&Tt.drawBuffers(S,O),Tt.viewport(L),Tt.scissor(z),Tt.setScissorTest(F),nt){const vt=St.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,vt.__webglTexture,V)}else if(lt){const vt=St.get(S.texture),It=U;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.__webglTexture,V,It)}else if(S!==null&&V!==0){const vt=St.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vt.__webglTexture,V)}M=-1},this.readRenderTargetPixels=function(S,U,V,W,O,nt,lt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=St.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&lt!==void 0&&(ft=ft[lt]),ft){Tt.bindFramebuffer(D.FRAMEBUFFER,ft);try{const vt=S.texture,It=vt.format,Nt=vt.type;if(!jt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-W&&V>=0&&V<=S.height-O&&D.readPixels(U,V,W,O,Ht.convert(It),Ht.convert(Nt),nt)}finally{const vt=P!==null?St.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(D.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(S,U,V,W,O,nt,lt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=St.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&lt!==void 0&&(ft=ft[lt]),ft){const vt=S.texture,It=vt.format,Nt=vt.type;if(!jt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-W&&V>=0&&V<=S.height-O){Tt.bindFramebuffer(D.FRAMEBUFFER,ft);const At=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,At),D.bufferData(D.PIXEL_PACK_BUFFER,nt.byteLength,D.STREAM_READ),D.readPixels(U,V,W,O,Ht.convert(It),Ht.convert(Nt),0);const Qt=P!==null?St.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(D.FRAMEBUFFER,Qt);const ie=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await yp(D,ie,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,At),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,nt),D.deleteBuffer(At),D.deleteSync(ie),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,V=0){S.isTexture!==!0&&(ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);const W=Math.pow(2,-V),O=Math.floor(S.image.width*W),nt=Math.floor(S.image.height*W),lt=U!==null?U.x:0,ft=U!==null?U.y:0;R.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,lt,ft,O,nt),Tt.unbindTexture()};const Fu=D.createFramebuffer(),Ou=D.createFramebuffer();this.copyTextureToTexture=function(S,U,V=null,W=null,O=0,nt=null){S.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,S=arguments[1],U=arguments[2],nt=arguments[3]||0,V=null),nt===null&&(O!==0?(ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=O,O=0):nt=0);let lt,ft,vt,It,Nt,At,Qt,ie,Ce;const Te=S.isCompressedTexture?S.mipmaps[nt]:S.image;if(V!==null)lt=V.max.x-V.min.x,ft=V.max.y-V.min.y,vt=V.isBox3?V.max.z-V.min.z:1,It=V.min.x,Nt=V.min.y,At=V.isBox3?V.min.z:0;else{const pn=Math.pow(2,-O);lt=Math.floor(Te.width*pn),ft=Math.floor(Te.height*pn),S.isDataArrayTexture?vt=Te.depth:S.isData3DTexture?vt=Math.floor(Te.depth*pn):vt=1,It=0,Nt=0,At=0}W!==null?(Qt=W.x,ie=W.y,Ce=W.z):(Qt=0,ie=0,Ce=0);const te=Ht.convert(U.format),Ct=Ht.convert(U.type);let Ve;U.isData3DTexture?(R.setTexture3D(U,0),Ve=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),Ve=D.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),Ve=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);const se=D.getParameter(D.UNPACK_ROW_LENGTH),bn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),qi=D.getParameter(D.UNPACK_SKIP_PIXELS),an=D.getParameter(D.UNPACK_SKIP_ROWS),zs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Te.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Te.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,It),D.pixelStorei(D.UNPACK_SKIP_ROWS,Nt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,At);const xe=S.isDataArrayTexture||S.isData3DTexture,fn=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){const pn=St.get(S),$e=St.get(U),en=St.get(pn.__renderTarget),Sa=St.get($e.__renderTarget);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,en.__webglFramebuffer),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Sa.__webglFramebuffer);for(let wi=0;wi<vt;wi++)xe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(S).__webglTexture,O,At+wi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(U).__webglTexture,nt,Ce+wi)),D.blitFramebuffer(It,Nt,lt,ft,Qt,ie,lt,ft,D.DEPTH_BUFFER_BIT,D.NEAREST);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||St.has(S)){const pn=St.get(S),$e=St.get(U);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,Fu),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ou);for(let en=0;en<vt;en++)xe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pn.__webglTexture,O,At+en):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pn.__webglTexture,O),fn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$e.__webglTexture,nt,Ce+en):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$e.__webglTexture,nt),O!==0?D.blitFramebuffer(It,Nt,lt,ft,Qt,ie,lt,ft,D.COLOR_BUFFER_BIT,D.NEAREST):fn?D.copyTexSubImage3D(Ve,nt,Qt,ie,Ce+en,It,Nt,lt,ft):D.copyTexSubImage2D(Ve,nt,Qt,ie,It,Nt,lt,ft);Tt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else fn?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(Ve,nt,Qt,ie,Ce,lt,ft,vt,te,Ct,Te.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(Ve,nt,Qt,ie,Ce,lt,ft,vt,te,Te.data):D.texSubImage3D(Ve,nt,Qt,ie,Ce,lt,ft,vt,te,Ct,Te):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,nt,Qt,ie,lt,ft,te,Ct,Te.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,nt,Qt,ie,Te.width,Te.height,te,Te.data):D.texSubImage2D(D.TEXTURE_2D,nt,Qt,ie,lt,ft,te,Ct,Te);D.pixelStorei(D.UNPACK_ROW_LENGTH,se),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,bn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,qi),D.pixelStorei(D.UNPACK_SKIP_ROWS,an),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zs),nt===0&&U.generateMipmaps&&D.generateMipmap(Ve),Tt.unbindTexture()},this.copyTextureToTexture3D=function(S,U,V=null,W=null,O=0){return S.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,S=arguments[2],U=arguments[3],O=arguments[4]||0),ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,V,W,O)},this.initRenderTarget=function(S){St.get(S).__webglFramebuffer===void 0&&R.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?R.setTextureCube(S,0):S.isData3DTexture?R.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?R.setTexture2DArray(S,0):R.setTexture2D(S,0),Tt.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,Tt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const rh={type:"change"},Dl={type:"start"},hu={type:"end"},Wr=new ga,ah=new ci,Vv=Math.cos(70*vp.DEG2RAD),Ie=new k,nn=2*Math.PI,he={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},oo=1e-6;class Gv extends sm{constructor(t,e=null){super(t,e),this.state=he.NONE,this.enabled=!0,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xs.ROTATE,MIDDLE:xs.DOLLY,RIGHT:xs.PAN},this.touches={ONE:gs.ROTATE,TWO:gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Fn,this._lastTargetPosition=new k,this._quat=new Fn().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Dc,this._sphericalDelta=new Dc,this._scale=1,this._panOffset=new k,this._rotateStart=new Mt,this._rotateEnd=new Mt,this._rotateDelta=new Mt,this._panStart=new Mt,this._panEnd=new Mt,this._panDelta=new Mt,this._dollyStart=new Mt,this._dollyEnd=new Mt,this._dollyDelta=new Mt,this._dollyDirection=new k,this._mouse=new Mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Xv.bind(this),this._onPointerDown=Wv.bind(this),this._onPointerUp=$v.bind(this),this._onContextMenu=Qv.bind(this),this._onMouseWheel=jv.bind(this),this._onKeyDown=Kv.bind(this),this._onTouchStart=Zv.bind(this),this._onTouchMove=Jv.bind(this),this._onMouseDown=Yv.bind(this),this._onMouseMove=qv.bind(this),this._interceptControlDown=tx.bind(this),this._interceptControlUp=ex.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(rh),this.update(),this.state=he.NONE}update(t=null){const e=this.object.position;Ie.copy(e).sub(this.target),Ie.applyQuaternion(this._quat),this._spherical.setFromVector3(Ie),this.autoRotate&&this.state===he.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=nn:n>Math.PI&&(n-=nn),s<-Math.PI?s+=nn:s>Math.PI&&(s-=nn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ie.setFromSpherical(this._spherical),Ie.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ie),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Ie.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new k(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ie.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Wr.origin.copy(this.object.position),Wr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wr.direction))<Vv?this.object.lookAt(this.target):(ah.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wr.intersectPlane(ah,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>oo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>oo||this._lastTargetPosition.distanceToSquared(this.target)>oo?(this.dispatchEvent(rh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?nn/60*this.autoRotateSpeed*t:nn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ie.setFromMatrixColumn(e,0),Ie.multiplyScalar(-t),this._panOffset.add(Ie)}_panUp(t,e){this.screenSpacePanning===!0?Ie.setFromMatrixColumn(e,1):(Ie.setFromMatrixColumn(e,0),Ie.crossVectors(this.object.up,Ie)),Ie.multiplyScalar(t),this._panOffset.add(Ie)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ie.copy(s).sub(this.target);let r=Ie.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Wv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Xv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function $v(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hu),this.state=he.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Yv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=he.DOLLY;break;case xs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}break;case xs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Dl)}function qv(i){switch(this.state){case he.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case he.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case he.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function jv(i){this.enabled===!1||this.enableZoom===!1||this.state!==he.NONE||(i.preventDefault(),this.dispatchEvent(Dl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(hu))}function Kv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Zv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case gs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=he.TOUCH_ROTATE;break;case gs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=he.TOUCH_PAN;break;default:this.state=he.NONE}break;case 2:switch(this.touches.TWO){case gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=he.TOUCH_DOLLY_PAN;break;case gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=he.TOUCH_DOLLY_ROTATE;break;default:this.state=he.NONE}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Dl)}function Jv(i){switch(this._trackPointer(i),this.state){case he.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case he.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case he.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case he.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=he.NONE}}function Qv(i){this.enabled!==!1&&i.preventDefault()}function tx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ex(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nx(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new De;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=oh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);const g=oh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function oh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new un(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const _=h.getComponent(d,g);o.setComponent(d+u,g,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function ya(i=1){let t=i*9973+17>>>0;return()=>(t=Math.imul(t,16807)+11>>>0,t%2147483647/2147483647)}function uu(i){const t=new vi(i);return t.wrapS=t.wrapT=ia,t.colorSpace=ze,t}function ix(i=1){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=ya(i);e.fillStyle="#58664a",e.fillRect(0,0,256,256);const s=(a,o,l,c,h)=>{const u=e.createRadialGradient(a,o,0,a,o,l);u.addColorStop(0,c.replace("ALPHA",String(h))),u.addColorStop(1,c.replace("ALPHA","0")),e.fillStyle=u,e.fillRect(a-l,o-l,l*2,l*2)};for(let a=0;a<22;a++){const o=n();s(n()*256,n()*256,24+n()*65,o<.42?"rgba(116,94,65,ALPHA)":o<.78?"rgba(119,126,81,ALPHA)":"rgba(47,49,39,ALPHA)",.35+n()*.4)}const r=i%5;if(r===0||r===2||r===3){const a=r===0?12:7;for(let o=0;o<a;o++){const l=24+n()*208,c=24+n()*208,h=18+n()*30,u=13+n()*22,d=[];for(let g=0;g<6;g++){const _=g/6*Math.PI*2;d.push([l+Math.cos(_)*h*(.8+n()*.3),c+Math.sin(_)*u*(.8+n()*.3)])}const f=91+Math.floor(n()*35);e.beginPath(),d.forEach(([g,_],m)=>m?e.lineTo(g,_):e.moveTo(g,_)),e.closePath(),e.fillStyle=`rgba(${f},${f-2},${f-13},.82)`,e.fill(),e.strokeStyle="rgba(43,40,32,.65)",e.lineWidth=2.5,e.stroke(),e.beginPath(),e.moveTo(d[3][0],d[3][1]),e.lineTo(d[4][0],d[4][1]),e.lineTo(d[5][0],d[5][1]),e.strokeStyle="rgba(177,166,137,.38)",e.lineWidth=1.5,e.stroke(),e.beginPath(),e.moveTo(l-h*.4,c-u*.6),e.lineTo(l,c),e.lineTo(l-3,c+u*.3),e.lineTo(l+h*.5,c+u*.8),e.strokeStyle="rgba(45,42,34,.7)",e.lineWidth=1.6,e.stroke()}}for(let a=0;a<2300;a++){const o=n()*256,l=n()*256,c=n();e.fillStyle=c<.45?"rgba(45,43,31,.28)":c<.8?"rgba(139,137,91,.32)":"rgba(119,91,61,.35)",e.fillRect(o,l,1+n()*2.5,1+n()*5)}for(let a=0;a<65;a++){const o=n()*256,l=n()*256;e.strokeStyle=a%3?"rgba(139,137,88,.55)":"rgba(57,65,40,.7)",e.lineWidth=1.3,e.beginPath(),e.moveTo(o,l),e.lineTo(o-3,l-7),e.moveTo(o,l),e.lineTo(o+3,l-9),e.moveTo(o,l),e.lineTo(o+6,l-4),e.stroke()}return uu(t)}let fs=null;function hr(i="cloth"){if(fs||(fs={}),fs[i])return fs[i];const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=ya(i==="stone"?19:8);e.fillStyle="#dedede",e.fillRect(0,0,128,128);for(let s=0;s<1100;s++){const r=110+Math.floor(n()*145);e.fillStyle=`rgba(${r},${r},${r},.35)`,e.fillRect(n()*128,n()*128,1+n()*5,1+n()*3)}if(i==="stone")for(let s=0;s<4;s++){const r=s*32;e.fillStyle="rgba(55,52,47,.6)",e.fillRect(0,r,128,2.5);for(let a=-1;a<3;a++){const o=a*64+s%2*32;e.fillRect(o,r,2.5,32),e.fillStyle="rgba(255,255,255,.22)",e.fillRect(o+3,r+3,59,2),e.fillStyle="rgba(55,52,47,.6)"}}else{e.strokeStyle="rgba(75,68,57,.28)";for(let s=0;s<18;s++){const r=n()*128,a=n()*128;e.beginPath(),e.moveTo(r,a),e.lineTo(r+5+n()*15,a-3-n()*8),e.stroke()}}return fs[i]=uu(t),fs[i]}function du(i){i.updateMatrixWorld(!0);const t=new fe().copy(i.matrixWorld).invert(),e=new Map;i.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(new fe().multiplyMatrices(t,s.matrixWorld));for(const a of Object.keys(r.attributes))["position","normal","uv"].includes(a)||r.deleteAttribute(a);r.attributes.uv||r.setAttribute("uv",new oe(new Float32Array(r.attributes.position.count*2),2)),r.attributes.normal||r.computeVertexNormals(),r.morphAttributes={},r.clearGroups(),e.has(s.material)||e.set(s.material,[]),e.get(s.material).push(r)});const n=new ae;for(const[s,r]of e){const a=nx(r,!1);for(const l of r)l.dispose();if(!a)throw new Error("Could not merge scenery");const o=new Yt(a,s);o.castShadow=!0,o.receiveShadow=!0,o.raycast=()=>{},n.add(o)}return n}function dl(i){return(t,e,n,s,r,a=1,o=1,l=1,c=0,h=0,u=0)=>{const d=new Yt(t,e);return d.position.set(n,s,r),d.scale.set(a,o,l),d.rotation.set(c,h,u),i.add(d),d}}function sx(){const i=new ae,t=dl(i),e=ya(41),n=new _e({color:5326392,roughness:1,flatShading:!0}),s=new _e({color:6707270,roughness:1,flatShading:!0}),r=new _e({color:7828070,map:hr("stone"),roughness:.96,flatShading:!0}),a=new _e({color:5658190,map:hr("stone"),roughness:1,flatShading:!0}),o=[new _e({color:3229243,roughness:1,flatShading:!0}),new _e({color:3950904,roughness:1,flatShading:!0})],l=new _e({color:4740154,roughness:1,flatShading:!0}),c=new _e({color:3752251,roughness:1,flatShading:!0}),h=new k(0,1,0);function u(m,p,x,b){const y=new k(...m),T=new k(...p).clone().sub(y);t(new He(b,x,T.length(),6),e()>.5?n:s,(m[0]+p[0])/2,(m[1]+p[1])/2,(m[2]+p[2])/2).quaternion.setFromUnitVectors(h,T.normalize())}function d(m,p,x){const b=(C,T,A)=>[m+C*x,-.08+T*x,p+A*x],y=(e()-.5)*.5;u(b(0,0,0),b(.12,1.05,.04),.25*x,.16*x),u(b(.12,1.05,.04),b(y-.08,1.9,-.08),.16*x,.09*x),u(b(y-.08,1.9,-.08),b(y+.18,2.8,.08),.09*x,.015*x);for(let C=0;C<5;C++){const T=C*2.4+e()*.6,A=.9+C*.3,P=.95-C*.1,M=b(y*.4,A,0),v=b(Math.cos(T)*P*.55,A+.38,Math.sin(T)*P*.55),L=b(Math.cos(T)*P,A+.85+e()*.3,Math.sin(T)*P);u(M,v,.11*x,.065*x),u(v,L,.065*x,.012*x),u(v,b(Math.cos(T+.8)*P*.95,A+.65,Math.sin(T+.8)*P*.95),.045*x,.008*x)}for(let C=0;C<4;C++){const T=C*Math.PI/2+.3;u(b(0,.3,0),b(Math.cos(T)*.65,0,Math.sin(T)*.65),.16*x,.025*x)}}function f(m,p,x,b){u([m,-.1,p],[m,2.2*x,p],.17*x,.04*x);for(let y=0;y<4;y++){const C=new xi((.78-y*.15)*x,1.05*x,8,2),T=C.attributes.position;for(let A=0;A<T.count;A++){const P=T.getX(A),M=T.getZ(A),v=.85+e()*.27;T.setXYZ(A,P*v,T.getY(A),M*v)}C.computeVertexNormals(),t(C,o[(b+y)%2],m+(e()-.5)*.08,(.65+y*.48)*x,p,1,1,1,0,e()*3,0)}}[[-7.4,-5.6,1.15],[-8.2,-2.4,.95],[-7.8,1.2,1.25],[-8.4,4.4,1],[-6.6,6.6,1.1],[-3.2,7.4,.9],[.4,7.8,1.2],[3.6,7.3,1],[6.8,6.4,1.15],[8.2,3.6,.95],[7.6,.2,1.2],[8.4,-3.2,1.05],[7.2,-6,1.1],[3.8,-7.2,.95],[2.1,-8.4,1.05],[-3.4,-7,1],[-1.8,8.9,1.1],[5.6,-8.1,1.1],[-5.8,-8.2,1.05],[1.8,9.2,.9]].forEach(([m,p,x],b)=>{b%3===1?f(m,p,x,b):d(m,p,x)});function _(m,p,x,b=1){const y=new ae,C=dl(y);C(new hn(2.5,.2,.85),a,0,.02,0);const T=.7+e()*.7,A=1.25+e()*.65;for(const[P,M]of[[-.85,T],[.85,A]])C(new hn(.62,.18,.62),a,P,.18,0),C(new He(.22,.27,M,8),r,P,.25+M/2,0),C(new hn(.52,.16,.5),r,P,.28+M,0,1,1,1,0,.18,.08);for(let P=0;P<4;P++){const M=P*.32;C(new hn(.34,.32,.4),r,.85-(1-Math.cos(M))*.85-P*.08,A+.4+Math.sin(M)*.48,0,1,1,1,0,0,-M)}for(let P=0;P<3;P++)for(let M=0;M<3-P;M++)C(new hn(.43,.27,.34),M%2?a:r,-.43+M*.44+P%2*.1,.2+P*.28,.12,1,1,1,0,(e()-.5)*.12,0);C(new He(.21,.23,.9,8),r,.25,.15,-.65,1,1,1,0,.5,Math.PI/2);for(let P=0;P<6;P++)C(new Ms(.12+e()*.15,0),P%2?r:a,(e()-.5)*2.7,.06,(e()-.5)*1.5,1,.65,1,e(),e(),0);C(new Ms(.35,0),l,-.85,.18,.22,1.2,.35,.8),y.position.set(m,-.08,p),y.rotation.y=x,y.scale.setScalar(b),i.add(y)}return _(-7.3,-3.7,.4,1),_(7.4,2.1,-.7,1.05),_(-6.5,5.7,2.5,.85),_(5.7,-5.6,-2.8,.9),_(-9.5,.4,.1,1.1),[[-7,-.5],[7.1,-2.1],[-4.7,7.2],[4.8,-7.6],[-5.2,-6.2],[5.4,-6.4],[-7.1,3.8],[8,5]].forEach(([m,p],x)=>{const b=.7+x%3*.25;t(new Ms(.43*b,0),x%2?r:a,m,.1,p,1.2,.75,1,.3,x,.2)}),[[-6.3,1.8],[6.2,.1],[-2.1,-8.2],[2.4,8.1]].forEach(([m,p],x)=>{t(new He(.18,.29,.85+x%2*.3,5),r,m,.35,p,1,1,.65,.08,x,.12)}),[[-16,-8,5.5],[15,6,6.2],[-14,10,4.8],[13,-12,5.2],[0,16,7]].forEach(([m,p,x])=>{t(new Is(x,12,8),c,m,-x*.62,p,1,.45,1)}),du(i)}function rx(i,t){const e=new ae,n=dl(e),s=t===0?4026280:10896444,r=new _e({color:9077362,map:hr("stone"),roughness:.94,flatShading:!0}),a=new _e({color:6446676,map:hr("stone"),roughness:1,flatShading:!0}),o=new _e({color:t===0?3427172:6437943,roughness:.86,flatShading:!0}),l=new _e({color:3684149,roughness:.72,metalness:.55}),c=new _e({color:s,emissive:s,emissiveIntensity:.24,roughness:.95,side:Ae}),h=new Be({color:2170396}),u=new Be({color:15119726}),d=(_,m,p)=>new hn(_,m,p);n(new He(.82,.9,.28,8),a,0,.14,0),n(new He(.73,.8,.22,8),r,0,.38,0),n(d(.86,1.75,.78),r,0,1.3,.03),n(d(1.02,.16,.92),a,0,2.2,.03);for(const _ of[-1,1])for(const m of[-1,1])n(d(.22,.27,.22),r,_*.4,2.41,.03+m*.35);n(d(.23,.27,.22),r,0,2.41,-.32),n(d(.23,.27,.22),r,0,2.41,.38);for(const _ of[-1,1])for(const m of[-1,1]){const p=_*.53,x=m*.48,b=m<0?1.35:1.65;n(new He(.23,.29,b,8),r,p,.25+b/2,x),n(new He(.3,.24,.16,8),a,p,.29+b,x),n(new xi(.32,.55,8),o,p,.64+b,x),n(d(.07,.23,.025),u,p,.45+b*.55,x-.255)}n(d(.39,.65,.08),l,0,.73,-.385),n(d(.28,.55,.09),h,0,.69,-.414);for(const _ of[-.09,0,.09])n(d(.025,.54,.035),l,_,.69,-.47);n(d(.29,.03,.035),l,0,.77,-.47),n(d(.5,.1,.2),r,0,.34,-.53),n(d(.62,.1,.2),a,0,.23,-.69),n(d(.34,.67,.035),c,0,1.65,-.385),n(new xi(.17,.18,3),c,0,1.25,-.385,1,1,.12,0,0,Math.PI),n(d(.43,.04,.08),l,0,2,-.39),n(new He(.065,.065,.025,4),u,0,1.66,-.41,1,1,1,Math.PI/2,0,0),n(new He(.025,.035,.85,6),l,0,2.65,.03);const f=new De;f.setAttribute("position",new oe([0,3.03,.03,.55,2.96,.03,.55,2.66,.03,0,3.03,.03,.55,2.66,.03,0,2.62,.03],3)),f.computeVertexNormals(),n(f,c,0,0,0);const g=du(e);return i.add(g),new ae}function ax(i){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=ya(73);for(let m=0;m<14;m++){const p=30+n()*68,x=35+n()*58,b=20+n()*30,y=e.createRadialGradient(p,x,0,p,x,b);y.addColorStop(0,"rgba(255,255,255,.24)"),y.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=y,e.fillRect(0,0,128,128)}e.globalCompositeOperation="destination-in";const s=e.createRadialGradient(64,64,8,64,64,64);s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=s,e.fillRect(0,0,128,128);const r=new vi(t);r.colorSpace=ze;const a=[],o=new Xi(1,1);o.rotateX(-Math.PI/2);for(let m=0;m<12;m++){const p=m/12*Math.PI*2,x=new Be({map:r,color:12632765,transparent:!0,opacity:.16,depthWrite:!1,side:Ae}),b=new Yt(o,x),y=Math.cos(p)*(6.4+n()*2),C=Math.sin(p)*(5.8+n()*1.8);b.position.set(y,.05+m%3*.08,C),b.scale.set(4+n()*2,1,2.4+n()*1.5),b.raycast=()=>{},i.add(b),a.push({m:b,px:y,pz:C,phase:m*1.7})}const l=64,c=new Float32Array(l*3),h=[];for(let m=0;m<l;m++)h.push({x:(n()-.5)*17,z:(n()-.5)*15,y:n()*3,speed:.12+n()*.22,phase:n()*6.28});const u=new De;u.setAttribute("position",new un(c,3));const d=document.createElement("canvas");d.width=d.height=32;const f=d.getContext("2d"),g=f.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,"rgba(255,255,255,1)"),g.addColorStop(.3,"rgba(255,255,255,.65)"),g.addColorStop(1,"rgba(255,255,255,0)"),f.fillStyle=g,f.fillRect(0,0,32,32);const _=new jp(u,new eu({color:15775343,size:.06,map:new vi(d),transparent:!0,opacity:.65,sizeAttenuation:!0,depthWrite:!1,blending:or}));return _.frustumCulled=!1,_.raycast=()=>{},i.add(_),m=>{for(const p of a)p.m.position.x=p.px+Math.sin(m*.12+p.phase)*.55,p.m.position.z=p.pz+Math.cos(m*.1+p.phase)*.3,p.m.material.opacity=.13+.04*Math.sin(m*.25+p.phase);for(let p=0;p<l;p++){const x=h[p];c[p*3]=x.x+Math.sin(m*.45+x.phase)*.22,c[p*3+1]=.15+(x.y+m*x.speed)%3.2,c[p*3+2]=x.z+Math.cos(m*.35+x.phase)*.18}u.attributes.position.needsUpdate=!0}}const lo={};function $i(i,t){return lo[i]||(lo[i]=t()),lo[i]}const me=(i,t,e)=>$i("b"+i+","+t+","+e,()=>new hn(i,t,e)),xt=(i,t=8)=>$i("s"+i+","+t,()=>new Is(i,t,Math.max(5,t-2))),zt=(i,t,e,n=8)=>$i("c"+i+","+t+","+e+","+n,()=>new He(i,t,e,n)),de=(i,t,e=6)=>$i("k"+i+","+t+","+e,()=>new xi(i,t,e)),pr=(i,t,e=16)=>$i("t"+i+","+t+","+e,()=>new cr(i,t,6,e)),fu=i=>$i("o"+i,()=>new Ss(i,0)),ox=i=>$i("d"+i,()=>new Ms(i,0));function q(i,t={}){const e=new Gt(i??7829367),n={};e.getHSL(n),e.setHSL(n.h,n.s*.62,n.l*.88+.025);const s=new Gt(t.emissive??0),r={};return s.getHSL(r),s.setHSL(r.h,r.s*.6,r.l),new _e({color:e,map:hr("cloth"),roughness:Math.max(.76,t.rough??.82),metalness:t.metal??.05,emissive:s,emissiveIntensity:(t.ei??1)*.45,transparent:!!t.opacity&&t.opacity<1,opacity:t.opacity??1,side:t.side??Kn,flatShading:t.flat??!0})}function B(i,t,e,n=0,s=0,r=0,a=null,o=null){const l=new Yt(t,e);return l.position.set(n,s,r),a&&l.rotation.set(a[0]||0,a[1]||0,a[2]||0),o&&l.scale.set(o[0],o[1],o[2]),l.castShadow=!0,i.add(l),l}const Yi=15845797,lh=15979184,lx=1120295;function Qe(i,t,e,n=.055,s=.026){const r=q(lx,{rough:.3});B(i,xt(s,6),r,-n,t,e),B(i,xt(s,6),r,n,t,e)}function Pn(i,t){const e=t.scale??1,n=q(t.legs??4144966),s=q(t.body,{emissive:t.bodyGlow??0,ei:.25}),r=q(t.skin??Yi),a=.2*e;for(const _ of[-.075,.075])B(i,zt(.05*e,.058*e,a,6),n,_*e,.14+a/2,0),B(i,me(.1*e,.05*e,.15*e),q(t.boots??2696484),_*e,.155,.02*e);const o=.34*e,l=.14+a+o/2;t.robe?B(i,zt(.13*e,.25*e,.56*e,8),s,0,.14+.28*e,0):(B(i,zt(.14*e,.17*e,o,7),s,0,l,0),t.belt&&B(i,zt(.172*e,.172*e,.05*e,7),q(t.belt),0,.14+a+.04*e,0));const c=t.robe?.14+.52*e:l+o/2-.02*e,h=(t.headR??.135)*e,u=c+.05*e+h,d=B(i,xt(h,9),r,0,u,0);t.headScale&&d.scale.set(...t.headScale);const f=t.bareArms?r:s,g={};for(const _ of[-1,1]){const m=new ae;m.position.set(_*.18*e,c-.02*e,0),B(m,zt(.04*e,.045*e,.28*e,6),f,0,-.13*e,0),B(m,xt(.045*e,6),r,0,-.28*e,0),m.rotation.z=_*(t.armOut??.18),i.add(m),g[_<0?"L":"R"]=m}if(!t.bareArms){const _=q(7828325,{metal:.6,rough:.8}),m=q(4207401,{rough:.95});for(const p of[-1,1])B(i,xt(.09*e,6),_,p*.18*e,c-.015*e,0,[0,0,p*-.25]).scale.set(1.25,.65,1.15);B(i,me(.33*e,.045*e,.34*e),m,0,.2*e,0)}return{s:e,shoulderY:c,headY:u,headR:h,head:d,arms:g,skinM:r,bodyM:s}}function ba(i,t,e=1,n=.72){const s=q(t,{side:Ae});return B(i,me(.34*e,.5*e,.03),s,0,n-.25*e,-.15*e,[.12,0,0])}function Il(i,t,e,n,s=.5,r=-.2){const a=new ae;return a.position.set(t,e,n),a.rotation.z=r,B(a,me(.045,s,.018),q(14870768,{metal:.7,rough:.3}),0,s/2,0),B(a,me(.15,.035,.04),q(11817737),0,.02,0),B(a,zt(.022,.022,.1,5),q(4528643),0,-.05,0),i.add(a),a}function cx(i,t,e,n,s,r=13358561){const a=new ae;return a.position.set(t,e,n),B(a,zt(.15,.15,.035,6),q(r,{metal:.5}),0,0,0,[Math.PI/2,0,0]),B(a,zt(.12,.12,.04,6),q(s),0,0,.005,[Math.PI/2,0,0]),i.add(a),a}function hx(i,t,e=7877903,n=6333946,s=.95){return B(i,zt(.022,.026,s,5),q(e),t,.14+s/2,.08),B(i,fu(.075),q(n,{emissive:n,ei:.9}),t,.14+s+.05,.08)}function pu(i,t,e,n){const s=B(i,pr(.24,.022,12),q(9584654),t,e,n);return s.rotation.y=Math.PI/2,s.scale.set(1,1,1),B(i,me(.008,.46,.008),q(16317180),t,e,n-0),B(i,zt(.03,.03,.3,5),q(7877903),-t*.6,e-.05,-.14,[.2,0,0]),s}function mu(i,t,e=1.05,n=14870768){B(i,zt(.018,.02,e,5),q(8736014),t,.14+e/2,.06),B(i,de(.045,.16,5),q(n,{metal:.6}),t,.14+e+.07,.06)}function ux(i,t){B(i,zt(.02,.022,.7,5),q(7877903),t,.55,.06),B(i,me(.2,.16,.03),q(13358561,{metal:.7,rough:.3}),t+.08,.84,.06)}function mr(i,t){const e=q(t.color,{side:Ae,emissive:t.emissive??0,ei:.3,rough:.7}),n=t.membrane?q(t.membrane,{side:Ae}):null,s=r=>{const a=new ae;a.position.set(r*.1,t.y,t.z??-.1);const o=t.span??.55;if(t.bat){for(let l=0;l<3;l++){const c=B(a,de(.11-l*.015,o*(1-l*.18),3),n||e,r*o*(.42+l*.02),-l*.12,-l*.02,[0,0,r*(-Math.PI/2+.25-l*.25)],[1,1,.25]);c.castShadow=!1}B(a,zt(.018,.022,o*.9,4),e,r*o*.45,.06,0,[0,0,r*-Math.PI/2])}else for(let l=0;l<4;l++){const c=o*(1-l*.13),h=B(a,xt(.5,7),e,r*(.12+c*.45),-l*.07,-l*.015,[0,0,r*(.15-l*.12)],[c,.13-l*.012,.035]);h.castShadow=!1}return a.rotation.z=r*(t.tilt??.35),a.rotation.y=r*(t.sweep??-.35),i.add(a),a};return{wL:s(-1),wR:s(1)}}function dx(i,t,e=16638023){const n=B(i,pr(.15,.022,18),q(e,{emissive:e,ei:1.1,metal:.4}),0,t,0,[Math.PI/2,0,0]);return n.castShadow=!1,n}function fx(i,t,e){const n=t.archer,s=Pn(i,{body:3112242,legs:5061412,belt:7877903,skin:lh,scale:.98}),r=q(lh);for(const a of[-1,1])B(i,de(.05,.3,4),r,a*(s.headR+.1),s.headY+.07,-.01,[0,0,a*-1.3]).scale.set(1,1,.5);return B(i,xt(s.headR*1.04,8),q(n?14267466:9067051),0,s.headY+.035,-.03,null,[1,.8,1]),Qe(i,s.headY+.01,s.headR*.92),B(i,zt(.15,.17,.06,7),q(2054692),0,s.shoulderY+.01,0),ba(i,2054692,.95,s.shoulderY+.02),n?pu(i,.27,.62,.12):B(i,xt(.07,8),q(8843180,{emissive:2278750,ei:1.2}),.24,.5,.12),{top:s.headY+s.headR}}function px(i,t,e){const s=q(t.skin??6989874),r=Pn(i,{body:t.cloth??8330525,legs:5978654,skin:t.skin??6989874,scale:.82,bareArms:!0,headR:.16,armOut:.35});for(const o of[-1,1])B(i,de(.075,.36,4),s,o*.22,r.headY+.07,-.01,[0,0,o*-1.4]).scale.set(1,1,.45);B(i,de(.035,.12,5),s,0,r.headY-.02,r.headR+.03,[Math.PI/2,0,0]);const a=q(16638023,{emissive:16436245,ei:.5});return B(i,xt(.03,6),a,-.06,r.headY+.03,r.headR*.85),B(i,xt(.03,6),a,.06,r.headY+.03,r.headR*.85),B(i,me(.08,.02,.02),q(16710083),0,r.headY-.07,r.headR*.85),t.spear?mu(i,.24,.95):Il(i,.24,.42,.08,.3,-.5).scale.setScalar(.9),{top:r.headY+r.headR+.02}}function mx(i,t,e){const n=Pn(i,{body:14427686,legs:8330525,belt:16096779,scale:.9});return B(i,xt(n.headR*1.02,8),q(1841431),0,n.headY+.03,-.02,null,[1,.75,1]),B(i,zt(.03,.03,.12,5),q(1841431),0,n.headY+.12,-.05),Qe(i,n.headY+.01,n.headR*.92),B(i,me(.36,.06,.05),q(16096779),0,n.shoulderY-.2,.1,[0,0,-.6]),mu(i,.25,1),{top:n.headY+n.headR+.1}}function gx(i){const t=q(7029795),e=q(4861463),n=q(13214334);B(i,xt(.3,9),t,0,.5,-.02,null,[1.05,1.1,.95]),B(i,xt(.2,8),q(9069120),0,.46,.14,null,[1,1.1,.6]);for(const s of[-.14,.14])B(i,zt(.08,.1,.22,6),e,s,.25,.02);for(const s of[-1,1])B(i,zt(.07,.085,.5,6),t,s*.31,.44,.06,[.15,0,s*.12]),B(i,xt(.09,6),e,s*.35,.19,.11,null,[1,.7,1.2]),B(i,xt(.12,7),t,s*.22,.68,0,null,[1,.9,1]);B(i,xt(.17,8),t,0,.86,.06),B(i,xt(.11,7),n,0,.82,.17,null,[1.1,.85,.7]),B(i,me(.24,.05,.08),e,0,.92,.18),Qe(i,.88,.21,.055,.025);for(const s of[-1,1])B(i,xt(.045,6),n,s*.17,.86,.05,null,[.5,1,1]);return{top:1.03}}function _x(i,t={}){const e=q(t.fur??10265519),n=q(t.furD??7041664),s=q(15067115);B(i,xt(.24,9),e,0,.46,-.04,null,[.85,.8,1.45]),B(i,xt(.17,7),s,0,.38,0,null,[.8,.55,1.3]);for(const[r,a]of[[-.11,.2],[.11,.2],[-.11,-.26],[.11,-.26]])B(i,zt(.045,.05,.3,5),n,r,.28,a);B(i,xt(.17,7),e,0,.58,.2,null,[.9,1,.9]),B(i,xt(.15,8),e,0,.72,.3),B(i,de(.075,.22,6),n,0,.68,.47,[Math.PI/2,0,0]),B(i,xt(.035,6),q(1120295),0,.69,.58),Qe(i,.76,.41,.065,.026);for(const r of[-1,1])B(i,de(.05,.15,4),n,r*.09,.88,.27,[0,0,r*-.15]);return B(i,zt(.035,.07,.36,5),e,0,.52,-.42,[-.9,0,0]),{top:.96}}function vx(i){const t=q(5722958),e=q(4472892);B(i,xt(.2,8),t,0,.32,-.04,null,[.9,.75,1.35]);for(const[a,o]of[[-.1,.12],[.1,.12],[-.1,-.2],[.1,-.2]])B(i,xt(.05,5),e,a,.17,o,null,[1,.6,1.3]);B(i,xt(.13,7),t,0,.38,.22),B(i,de(.07,.2,6),q(7893356),0,.35,.37,[Math.PI/2,0,0]),B(i,xt(.03,5),q(16361684),0,.35,.47);const n=q(15680580,{emissive:14427686,ei:.8});B(i,xt(.026,6),n,-.06,.42,.31),B(i,xt(.026,6),n,.06,.42,.31);const s=q(16361684);for(const a of[-1,1])B(i,xt(.075,7),s,a*.1,.5,.18,null,[1,1,.3]);const r=B(i,zt(.012,.03,.5,5),q(16361684),.04,.24,-.5,[1.35,0,.15]);return r.castShadow=!1,B(i,xt(.04,5),q(8702998),.1,.42,-.08,null,[1,.4,1]),B(i,xt(.035,5),q(8702998),-.09,.4,-.14,null,[1,.4,1]),{top:.6}}function xx(i){const t=q(9133620);B(i,ox(.3),t,0,.46,-.02,null,[1,.9,1.3]);for(const[n,s]of[[-.15,.2],[.15,.2],[-.15,-.24],[.15,-.24]])B(i,zt(.06,.07,.26,5),q(5978654),n,.26,s);B(i,xt(.17,7),t,0,.62,.32),B(i,me(.16,.12,.14),q(7029795),0,.57,.46),Qe(i,.66,.45,.07);const e=q(16119284);for(const n of[-1,1])B(i,de(.045,.26,5),e,n*.13,.8,.3,[-.3,0,n*-.5]);return{top:.92}}function yx(i,t){const e=q(12131356,{emissive:4524554,ei:.3}),n=q(8330525),s=q(16096779);B(i,xt(.27,9),e,0,.56,-.05,null,[.95,.9,1.35]),B(i,xt(.19,7),s,0,.5,.1,null,[.8,.7,1]);for(const[l,c]of[[-.15,.16],[.15,.16],[-.16,-.26],[.16,-.26]])B(i,zt(.06,.075,.3,5),n,l,.28,c);B(i,zt(.09,.13,.36,6),e,0,.82,.2,[.5,0,0]),B(i,xt(.14,8),e,0,1,.32,null,[.9,.85,1.1]),B(i,me(.15,.09,.2),e,0,.96,.48),B(i,me(.13,.03,.16),q(4524554),0,.91,.49);const r=q(16638023,{emissive:16436245,ei:1});B(i,xt(.03,6),r,-.07,1.03,.42),B(i,xt(.03,6),r,.07,1.03,.42);const a=q(16708551);for(const l of[-1,1])B(i,de(.035,.22,5),a,l*.08,1.12,.24,[-.8,0,l*-.3]);for(let l=0;l<3;l++)B(i,de(.04,.12,4),a,0,.8-l*.02,-.02-l*.14);return B(i,de(.09,.6,6),n,0,.5,-.62,[-Math.PI/2-.25,0,0]),B(i,de(.06,.14,4),a,0,.58,-.92,[-Math.PI/2,0,0]),{top:1.24,flyer:!0,...mr(i,{color:10033947,membrane:15764066,bat:!0,y:.76,z:-.08,span:.8,tilt:.5,sweep:-.2}),hover:.42}}function bx(i,t,e){const n=Pn(i,{body:16317180,robe:!0,legs:16317180,skin:Yi,scale:1.02});B(i,zt(.252,.256,.05,8),q(16436245,{metal:.6,rough:.3}),0,.17,0),B(i,zt(.15,.16,.05,8),q(16436245,{metal:.6,rough:.3}),0,.46,0),B(i,xt(n.headR*1.06,8),q(t.hair??16111470),0,n.headY+.03,-.035,null,[1,.85,1]),B(i,xt(n.headR*.9,7),q(t.hair??16111470),0,n.headY-.06,-.09,null,[1,1.3,.6]),Qe(i,n.headY+.01,n.headR*.92),dx(i,n.headY+n.headR+.14);const s=mr(i,{color:16777215,y:n.shoulderY-.02,z:-.12,span:.72,tilt:.45,sweep:-.3});return Il(i,.27,.5,.1,.55,-.15),{top:n.headY+n.headR+.26,flyer:!0,...s,hover:.5}}function wx(i,t){const e=q(t.color??6333946),n=q(14412542);B(i,xt(.24,8),e,0,.5,0,null,[.95,1.15,.9]),B(i,xt(.16,7),n,0,.44,.12,null,[.85,.95,.5]),B(i,xt(.19,8),e,0,.82,.03);const s=q(16710083);for(const a of[-1,1])B(i,xt(.06,7),s,a*.075,.85,.17,null,[1,1,.4]),B(i,xt(.03,6),q(1120295),a*.075,.85,.2),B(i,de(.045,.12,4),e,a*.1,1,0,[0,0,a*-.3]);B(i,de(.04,.1,4),q(16096779),0,.79,.22,[Math.PI/2,0,0]);for(const a of[-.07,.07])B(i,zt(.02,.02,.12,4),q(16096779),a,.2,.02);return B(i,de(.1,.22,4),e,0,.36,-.24,[-Math.PI/2-.5,0,0],[1,1,.3]),{top:1.08,flyer:!0,...mr(i,{color:9684477,y:.6,z:-.04,span:.55,tilt:.3,sweep:-.3}),hover:.45}}function Mx(i){const t=Pn(i,{body:7166858,legs:4144966,skin:14075824,scale:.95});Qe(i,t.headY+.01,t.headR*.92);const e=mr(i,{color:4995686,membrane:8152729,bat:!0,y:t.shoulderY,z:-.1,span:.58,tilt:.45});return{top:t.headY+t.headR,flyer:!0,...e,hover:.45}}function Sx(i){const t=Pn(i,{body:2038564,legs:1118228,belt:8330525,skin:15196394,scale:1});ba(i,8330525,1.05,t.shoulderY+.04),B(i,me(.36,.2,.03),q(8330525,{side:Ae}),0,t.shoulderY+.08,-.12,[-.2,0,0]),B(i,xt(t.headR*1.05,8),q(789001),0,t.headY+.035,-.03,null,[1,.8,1]);const e=q(15680580,{emissive:14427686,ei:.9});B(i,xt(.026,6),e,-.055,t.headY+.01,t.headR*.92),B(i,xt(.026,6),e,.055,t.headY+.01,t.headR*.92),B(i,me(.012,.035,.012),q(16777215),-.025,t.headY-.07,t.headR*.9),B(i,me(.012,.035,.012),q(16777215),.025,t.headY-.07,t.headR*.9);const n=mr(i,{color:1841431,membrane:4995922,bat:!0,y:t.shoulderY,z:-.12,span:.72,tilt:.45});return{top:t.headY+t.headR,flyer:!0,...n,hover:.42}}function Ex(i,t){const e=q(9146265,{rough:.9}),n=q(7041664,{rough:.9}),s=q(4937059,{rough:.95});B(i,me(.86,.62,.3),s,0,.45,0);const r=[[.22,0],[.38,1],[.54,0],[.7,1]];for(const[a,o]of r)(o?[-.3,0,.3]:[-.32,-.1,.12,.33]).forEach((c,h)=>{B(i,me(o?.27:h===0||h===3?.17:.2,.13,.33),(h+o)%2?e:n,c,a,0)});for(const a of[-.32,0,.32])B(i,me(.2,.17,.34),e,a,.85,0);return B(i,me(.2,.34,.02),q(t.color,{emissive:t.color,ei:.3}),0,.5,.175),B(i,de(.07,.1,3),q(t.color,{emissive:t.color,ei:.3}),0,.3,.176,[0,0,Math.PI],[1,1,.2]),B(i,me(.1,.025,.02),q(16639626,{emissive:16498468,ei:1.2}),0,.56,.19),{top:.95}}function Tx(i,t,e){const n=t.robe??2450411,s=Pn(i,{body:n,robe:!0,skin:Yi});return B(i,zt(.252,.256,.04,8),q(16436245,{metal:.5}),0,.16,0),Qe(i,s.headY+.01,s.headR*.92),B(i,de(.08,.22,6),q(t.beard??15067115),0,s.headY-.17,s.headR*.55,[Math.PI,0,0]),B(i,zt(.22,.22,.025,10),q(t.hat??n),0,s.headY+s.headR-.02,0),B(i,de(.14,.36,8),q(t.hat??n),0,s.headY+s.headR+.16,-.01,[-.12,0,0]),B(i,zt(.145,.15,.04,8),q(16436245,{metal:.5}),0,s.headY+s.headR+.02,0),hx(i,.27,7877903,t.orb??9684477,.95),{top:s.headY+s.headR+.36}}function gu(i,t,e){const n=Pn(i,{body:t.armor??6583435,legs:4144966,belt:7877903,skin:Yi});return Qe(i,n.headY+.01,n.headR*.92),B(i,xt(n.headR*1.08,8),q(9741240,{metal:.6,rough:.35}),0,n.headY+.025,-.01,null,[1,.85,1]),B(i,me(.03,.1,.2),q(9741240,{metal:.6}),0,n.headY-.02,.06),t.plume&&B(i,me(.04,.1,.22),q(t.plume),0,n.headY+n.headR+.06,-.02),Il(i,.27,.46,.08,.5,-.2),cx(i,-.27,.5,.1,e.color),{top:n.headY+n.headR+(t.plume?.12:.02)}}function Ax(i,t,e){return gu(i,{armor:t.armor??10265519,plume:t.plume??e.color},e)}function _u(i,t={}){const e=q(t.coat??7029795),n=q(t.mane??2824718);B(i,xt(.22,8),e,0,.5,-.02,null,[.85,.8,1.5]);for(const[s,r]of[[-.1,.2],[.1,.2],[-.1,-.24],[.1,-.24]])B(i,zt(.04,.045,.34,5),e,s,.3,r),B(i,zt(.046,.046,.06,5),n,s,.15,r);B(i,zt(.07,.1,.34,6),e,0,.72,.26,[.55,0,0]),B(i,me(.05,.3,.06),n,0,.76,.18,[.55,0,0]),B(i,xt(.1,7),e,0,.9,.38,null,[.8,.8,1.3]),B(i,me(.1,.09,.1),n,0,.86,.5),Qe(i,.93,.43,.07,.022);for(const s of[-1,1])B(i,de(.03,.1,4),e,s*.05,1,.33);return B(i,zt(.03,.05,.3,5),n,0,.46,-.38,[-.5,0,0]),{coat:e}}function Rx(i,t,e){_u(i,{coat:t.coat??7029795,mane:t.mane??2824718});const n=new ae;n.position.set(0,.5,-.04),n.scale.setScalar(.78),i.add(n);const s=Pn(n,{body:t.armor??4144966,legs:2696484,skin:t.skin??Yi,armOut:.3});if(Qe(n,s.headY+.01,s.headR*.92),t.devil){for(const a of[-1,1])B(n,de(.03,.14,4),q(1841431),a*.08,s.headY+s.headR+.02,0,[0,0,a*-.4]);B(n,xt(s.headR*1.02,7),q(10033947),0,s.headY-.005,0,null,[1.01,1.01,1.01]),Qe(n,s.headY+.01,s.headR*.95)}else B(n,xt(s.headR*1.08,8),q(t.helm??2042167,{metal:.4}),0,s.headY+.02,-.01,null,[1,.9,1]),t.hood&&B(n,de(.16,.26,6),q(t.hood),0,s.headY+.1,-.03);ba(n,t.cape??e.color,1,s.shoulderY+.02);const r=new ae;return r.position.set(.24,.55,.05),r.rotation.x=1.15,B(r,zt(.018,.022,1,5),q(9584654),0,.2,0),B(r,de(.04,.14,5),q(14870768,{metal:.6}),0,.76,0),n.add(r),{top:.5+(s.headY+s.headR)*.78+.05}}function Cx(i,t,e){_u(i,{coat:8145441,mane:3875604});const n=new ae;n.position.set(0,.5,.2),n.scale.setScalar(.85),i.add(n);const s=q(11565647);B(n,zt(.13,.16,.34,7),s,0,.3,0),B(n,zt(.15,.17,.12,7),q(4153874),0,.36,0);for(const r of[-1,1])B(n,zt(.045,.05,.28,6),s,r*.19,.3,.02,[0,0,r*.25]);B(n,xt(.13,8),s,0,.58,0),B(n,xt(.14,7),q(3875604),0,.62,-.03,null,[1,.85,1]),B(n,de(.07,.16,5),q(3875604),0,.45,.09,[Math.PI,0,0]),Qe(n,.59,.12,.05);for(const r of[-1,1])B(n,de(.025,.1,4),q(16119284),r*.08,.72,0,[0,0,r*-.4]);return ux(n,.27),{top:.5+.74*.85}}function Px(i,t,e){const n=t.chandra!==!1,s=Pn(i,{body:n?12131356:7153881,legs:4472892,belt:16096779,skin:n?14723192:Yi,scale:1.08,armOut:.35});for(const c of[-1,1])B(i,xt(.08,7),q(16096779,{metal:.6,rough:.3}),c*.19*1.08,s.shoulderY,0,null,[1,.7,1]);if(B(i,me(.12,.14,.03),q(16096779,{metal:.6}),0,s.shoulderY-.12,.15),ba(i,n?8330525:4988309,1.1,s.shoulderY+.02),Qe(i,s.headY+.01,s.headR*.92),n){const c=q(16347926,{emissive:15357964,ei:.7});B(i,xt(s.headR*1.05,8),c,0,s.headY+.03,-.03,null,[1,.85,1]);const h=[[0,.2,-.02,0],[-.09,.16,-.04,.5],[.09,.16,-.04,-.5],[-.05,.17,-.1,.2],[.06,.18,-.1,-.2]];for(const[u,d,f,g]of h)B(i,de(.045,.2,5),c,u,s.headY+d,f,[-.3,0,g]);B(i,me(.2,.045,.04),q(7877903),0,s.headY+.07,s.headR*.85);for(const u of[-1,1])B(i,zt(.035,.035,.03,8),q(6809849,{emissive:2282478,ei:.5}),u*.05,s.headY+.07,s.headR*.95,[Math.PI/2,0,0])}else B(i,xt(s.headR*1.05,8),q(2042167),0,s.headY+.03,-.03,null,[1,.85,1]);const r=n?16486972:10980346,a=.3,o=.78;B(i,xt(.07,7),q(r,{emissive:r,ei:1.3}),a,o,.06),B(i,de(.06,.18,6),q(16638023,{emissive:16436245,ei:1.2}),a,o+.12,.06);const l=B(i,pr(.4,.025,20),q(16436245,{emissive:16096779,ei:.8,metal:.5}),0,.16,0,[Math.PI/2,0,0]);return l.castShadow=!1,{top:s.headY+s.headR+(n?.24:.04),spin:l}}function Lx(i,t){B(i,zt(.26,.32,.12,6),q(7893356),0,.2,0),B(i,zt(.1,.14,.4,6),q(11051678),0,.45,0);const e=B(i,fu(.2),q(16436245,{emissive:13273604,ei:.6,metal:.5}),0,.86,0,null,[.85,1.6,.85]),n=B(i,pr(.26,.02,18),q(t.glow,{emissive:t.glow,ei:.8}),0,.86,0,[Math.PI/2,0,0]);return n.castShadow=!1,{top:1.2,spin:e}}function kx(i,t){B(i,zt(.24,.3,.1,8),q(5722958),0,.19,0);const e=B(i,pr(.26,.06,18),q(16436245,{emissive:13273604,ei:.5,metal:.7,rough:.25}),0,.62,0);return B(i,xt(.07,7),q(t.glow,{emissive:t.glow,ei:.9}),0,.9,0),{top:1,spin:e}}const ch=[["dragon",/dragon/],["angel",/angel/],["vampire",/vampire|nighthawk/],["rat",/\brats?\b/],["elf",/el(f|ves|vish)/],["goblin",/goblin/],["monk",/swiftspear|monk/],["wolf",/wolf|wolves/],["ape",/\bapes?\b|monkey|gorilla/],["centaur",/centaur|spellbreaker/],["rider",/rider|cavalry|knight errant|paladin.*mount|horseman/],["wall",/\bwall\b|defender/],["wizard",/wizard|sorcer|mage|shaman|warlock|druid|seer/],["bird",/bird|owl|drake|griffin|sphinx|faerie|pegasus|hawk|eagle|roc\b/],["knight",/knight|soldier|warrior|samurai|human/],["beast",/beast|bear|wurm|hydra|boar|cat|lion|spider|insect|elephant|dinosaur|hound|dog|ox|frog|lizard|crocodile|rhino|horror/]];function Dx(i){if(i&&i.figure&&i.figure!=="spell")return i.figure;if(!i)return"warrior";if(i.type==="planeswalker"||i.archetype==="planeswalker")return"planeswalker";if(i.archetype==="shrine"||i.type==="enchantment")return"shrine";if(i.archetype==="relic"||i.type==="artifact")return"relic";const t=(i.name||"").toLowerCase(),e=(i.typeLine||"").toLowerCase();if(t.includes("chandra"))return"planeswalker";if(t.includes("cloudkin"))return"bird";for(const[r,a]of ch)if(a.test(t))return r;if(e){for(const[r,a]of ch)if(a.test(e))return r}const n=i.keywords||[],s=i.archetype||"warrior";return s==="wall"||n.includes("defender")?"wall":s==="flyer"||n.includes("flying")?"batFlyer":s==="archer"?"archer":s==="mage"?"wizard":s==="beast"?"beast":"warrior"}function Ix(i,t,e){const n=Pn(i,{body:4153874,legs:5061412,belt:7877903,skin:Yi});return B(i,de(.17,.2,7),q(3560212),0,n.headY+.06,-.01),Qe(i,n.headY+.01,n.headR*.92),pu(i,.27,.62,.12),{top:n.headY+n.headR+.08}}function Ux(i,t){const e=Dx(i),n=new ae;let s;switch(e){case"elf":s=fx(n,{archer:/archer/i.test(i.name||"")||i.archetype==="archer"||(i.range||1)>1});break;case"goblin":s=px(n,{spear:/spear/i.test(i.name||"")});break;case"monk":s=mx(n);break;case"ape":s=gx(n);break;case"wolf":s=_x(n);break;case"rat":s=vx(n);break;case"beast":s=xx(n);break;case"dragon":s=yx(n);break;case"angel":s=bx(n,{sword:(/baneslayer/i.test(i.name||""),!0)});break;case"bird":s=wx(n,{});break;case"batFlyer":s=Mx(n);break;case"vampire":s=Sx(n);break;case"wall":s=Ex(n,t);break;case"wizard":s=Tx(n,{robe:i.faction==="Tideborn"?165063:i.faction==="Solari"?14251782:i.faction==="Verdant"?1409085:7153881});break;case"archer":s=Ix(n);break;case"knight":s=Ax(n,{},t);break;case"rider":s=Rx(n,{devil:/hellrider|devil/i.test((i.name||"")+(i.typeLine||"")),hood:/murderous/i.test(i.name||""),armor:/murderous/i.test(i.name||"")?2565930:8330525,coat:/hellrider/i.test(i.name||"")?2696484:7029795,cape:/murderous/i.test(i.name||"")?4144966:t.color},t);break;case"centaur":s=Cx(n);break;case"planeswalker":s=Px(n,{chandra:/chandra/i.test(i.name||"")||(i.colors||[]).includes("R")});break;case"shrine":s=Lx(n,t);break;case"relic":s=kx(n,t);break;default:s=gu(n,{},t)}return n.userData.figure=e,{group:n,figure:e,...s}}const hh="hexmagic-sound-muted";let js=null;function Nx(i){if(!js||js.sampleRate!==i.sampleRate){js=i.createBuffer(1,i.sampleRate*2,i.sampleRate);const e=js.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}const t=i.createBufferSource();return t.buffer=js,t.loop=!0,t}function la(i,t,e,n,s){const r=i.gain;r.cancelScheduledValues(t),r.setValueAtTime(1e-4,t),r.exponentialRampToValueAtTime(Math.max(n,2e-4),t+e),r.exponentialRampToValueAtTime(1e-4,t+e+s)}function ye(i,t,e,n){const{type:s="sine",f:r=440,f2:a=null,dur:o=.2,a:l=.005,peak:c=.3}=n,h=i.createOscillator();h.type=s,h.frequency.setValueAtTime(r,e),a!=null&&h.frequency.exponentialRampToValueAtTime(Math.max(20,a),e+o);const u=i.createGain();return la(u,e,l,c,o),h.connect(u).connect(t),h.start(e),h.stop(e+l+o+.05),h}function qe(i,t,e,n){const{dur:s=.1,peak:r=.3,filter:a="bandpass",f:o=2e3,f2:l=null,q:c=1,a:h=.002}=n,u=Nx(i),d=i.createBiquadFilter();d.type=a,d.frequency.setValueAtTime(o,e),l!=null&&d.frequency.exponentialRampToValueAtTime(Math.max(30,l),e+s),d.Q.value=c;const f=i.createGain();return la(f,e,h,r,s),u.connect(d).connect(f).connect(t),u.start(e),u.stop(e+h+s+.05),u}const Ks=i=>440*Math.pow(2,(i-69)/12),co={land(i,t,e){ye(i,t,e,{type:"sine",f:150,f2:55,dur:.22,peak:.55}),qe(i,t,e,{dur:.09,peak:.35,filter:"lowpass",f:900}),ye(i,t,e+.05,{type:"triangle",f:330,dur:.18,peak:.08})},deploy(i,t,e){qe(i,t,e,{dur:.22,peak:.22,filter:"bandpass",f:500,f2:2600,q:1.2,a:.08}),ye(i,t,e+.16,{type:"sine",f:120,f2:60,dur:.16,peak:.4}),[523,659,784].forEach((n,s)=>ye(i,t,e+.2+s*.055,{type:"triangle",f:n,dur:.22,peak:.13}))},cast(i,t,e){[659,880,1175,1568].forEach((n,s)=>ye(i,t,e+s*.06,{type:"sine",f:n,dur:.35,peak:.16})),qe(i,t,e,{dur:.4,peak:.08,filter:"highpass",f:3e3,a:.15})},spellResolve(i,t,e){qe(i,t,e,{dur:.3,peak:.3,filter:"bandpass",f:3500,f2:400,q:.8}),ye(i,t,e+.02,{type:"sawtooth",f:300,f2:90,dur:.28,peak:.12})},diceRoll(i,t,e,n=1){let s=e,r=.045;for(;s<e+n-.05;)qe(i,t,s,{dur:.035,peak:.16+Math.random()*.1,filter:"bandpass",f:1800+Math.random()*2600,q:2.5}),ye(i,t,s,{type:"triangle",f:700+Math.random()*500,f2:300,dur:.03,peak:.06}),s+=r*(.8+Math.random()*.5),r*=1.07},diceSettle(i,t,e){for(let n=0;n<2;n++){const s=e+n*.07;qe(i,t,s,{dur:.05,peak:.28,filter:"bandpass",f:2400-n*600,q:3}),ye(i,t,s,{type:"triangle",f:520-n*120,f2:260,dur:.06,peak:.14})}},hit(i,t,e){ye(i,t,e,{type:"sine",f:190,f2:60,dur:.18,peak:.6}),qe(i,t,e,{dur:.09,peak:.45,filter:"lowpass",f:1800,f2:300}),qe(i,t,e,{dur:.04,peak:.25,filter:"highpass",f:2500})},miss(i,t,e){qe(i,t,e,{dur:.26,peak:.3,filter:"bandpass",f:700,f2:3200,q:1.4,a:.05}),ye(i,t,e+.12,{type:"sine",f:420,f2:300,dur:.12,peak:.05})},crit(i,t,e){ye(i,t,e,{type:"sine",f:220,f2:45,dur:.32,peak:.75}),qe(i,t,e,{dur:.16,peak:.5,filter:"lowpass",f:3e3,f2:250}),[1319,1760,2093,2637].forEach((n,s)=>ye(i,t,e+.03+s*.045,{type:"triangle",f:n,dur:.3,peak:.14}))},death(i,t,e){ye(i,t,e,{type:"sawtooth",f:330,f2:70,dur:.55,peak:.16}),ye(i,t,e,{type:"triangle",f:247,f2:62,dur:.55,peak:.18}),qe(i,t,e+.3,{dur:.25,peak:.22,filter:"lowpass",f:700,f2:150})},towerHit(i,t,e){ye(i,t,e,{type:"sine",f:95,f2:32,dur:.6,peak:.85}),qe(i,t,e,{dur:.35,peak:.45,filter:"lowpass",f:600,f2:90}),ye(i,t,e+.01,{type:"triangle",f:1240,f2:1180,dur:.7,peak:.07}),ye(i,t,e+.01,{type:"triangle",f:1860,f2:1790,dur:.5,peak:.04})},counter(i,t,e){ye(i,t,e,{type:"square",f:1400,f2:180,dur:.32,peak:.1}),qe(i,t,e,{dur:.3,peak:.3,filter:"bandpass",f:4e3,f2:500,q:1.5}),ye(i,t,e+.22,{type:"sine",f:300,f2:120,dur:.2,peak:.25})},move(i,t,e){qe(i,t,e,{dur:.07,peak:.12,filter:"lowpass",f:700}),qe(i,t,e+.12,{dur:.07,peak:.1,filter:"lowpass",f:650})},win(i,t,e){[523,659,784,1047].forEach((n,s)=>{const r=e+s*.15;ye(i,t,r,{type:"triangle",f:n,dur:s===3?1.1:.3,peak:.28}),ye(i,t,r,{type:"sine",f:n*2,dur:s===3?.9:.25,peak:.08})}),[523,659,784].forEach(n=>ye(i,t,e+.6,{type:"sawtooth",f:n,dur:1.2,peak:.05,a:.1}))},lose(i,t,e){[392,370,311,262].forEach((n,s)=>{const r=e+s*.24;ye(i,t,r,{type:"triangle",f:n,dur:s===3?1.2:.35,peak:.26}),ye(i,t,r,{type:"sine",f:n/2,dur:s===3?1.2:.35,peak:.12})})}},Fx={diceRoll:300,diceSettle:120,hit:90,miss:90,crit:90,death:160,towerHit:140,move:200,land:150,deploy:150,cast:120,counter:200,spellResolve:150,win:2e3,lose:2e3},Ox={win:5,lose:5,crit:4,towerHit:4,counter:4,death:3,hit:3,miss:2,diceSettle:2,diceRoll:2,deploy:2,cast:2,land:2,spellResolve:1,move:1},Bx=76,li=60/Bx,Xr=li*4,zx=[[50,57,62,65],[46,53,58,62],[53,57,60,65],[48,55,60,64],[50,57,62,65],[46,53,58,62],[43,50,55,58],[45,52,57,61]],Hx=[38,34,41,36,38,34,43,33],Vx=[[0,0,74,1.5],[0,1.5,77,.5],[0,2,76,1],[0,3,74,1],[1,0,72,2],[1,2,70,1],[1,3,69,1],[2,0,69,1],[2,1,72,1],[2,2,77,2],[3,0,76,1.5],[3,1.5,74,.5],[3,2,72,2],[4,0,74,1],[4,1,77,1],[4,2,81,1.5],[4,3.5,79,.5],[5,0,77,2],[5,2,74,2],[6,0,70,1],[6,1,74,1],[6,2,79,2],[7,0,76,1],[7,1,73,1],[7,2,69,2]],Gx=8;class Wx{constructor(){this.ctx=null,this.muted=!1;try{this.muted=localStorage.getItem(hh)==="1"}catch{}this.history=[],this.started=[],this.lastAt={},this.recentStarts=[],this.musicOn=!1,this.musicTimer=null,this.nextBarTime=0,this.barIndex=0}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;const e=new t;this.ctx=e,this.master=e.createGain(),this.master.gain.value=this.muted?0:1,this.limiter=e.createDynamicsCompressor(),this.limiter.threshold.value=-10,this.limiter.knee.value=12,this.limiter.ratio.value=6,this.limiter.attack.value=.003,this.limiter.release.value=.2,this.master.connect(this.limiter).connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.8,this.sfxBus.connect(this.master),this.musicBus=e.createGain(),this.musicBus.gain.value=1e-4,this.musicFilter=e.createBiquadFilter(),this.musicFilter.type="lowpass",this.musicFilter.frequency.value=3200,this.delay=e.createDelay(1),this.delay.delayTime.value=li*.75,this.fb=e.createGain(),this.fb.gain.value=.28,this.wet=e.createGain(),this.wet.gain.value=.22,this.musicBus.connect(this.musicFilter).connect(this.master),this.musicFilter.connect(this.delay),this.delay.connect(this.fb).connect(this.delay),this.delay.connect(this.wet).connect(this.master)}return this.ctx.state!=="running"&&this.ctx.resume().then(()=>this.startMusic()).catch(()=>{}),this.startMusic(),!0}startMusic(){if(!this.ctx||this.musicOn||this.ctx.state!=="running")return;this.musicOn=!0;const t=this.ctx.currentTime;this.musicBus.gain.cancelScheduledValues(t),this.musicBus.gain.setValueAtTime(1e-4,t),this.musicBus.gain.exponentialRampToValueAtTime(.16,t+3),this.nextBarTime=t+.1,this.barIndex=0,this.scheduleMusic(),this.musicTimer=setInterval(()=>this.scheduleMusic(),250)}scheduleMusic(){if(this.ctx)for(;this.nextBarTime<this.ctx.currentTime+1.2;)this.scheduleBar(this.barIndex%Gx,this.nextBarTime),this.nextBarTime+=Xr,this.barIndex++}scheduleBar(t,e){const n=this.ctx,s=this.musicBus,r=zx[t];for(const o of r)for(const l of[-6,6]){const c=n.createOscillator();c.type="sawtooth",c.frequency.value=Ks(o),c.detune.value=l;const h=n.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.exponentialRampToValueAtTime(.045,e+.9),h.gain.setValueAtTime(.045,e+Xr-.6),h.gain.exponentialRampToValueAtTime(1e-4,e+Xr+.3),c.connect(h).connect(s),c.start(e),c.stop(e+Xr+.4)}for(const o of[0,2]){const l=e+o*li,c=n.createOscillator();c.type="triangle",c.frequency.value=Ks(Hx[t]);const h=n.createGain();la(h,l,.03,.22,li*1.8),c.connect(h).connect(s),c.start(l),c.stop(l+li*2)}const a=[0,1,2,3,2,1,2,3];for(let o=0;o<8;o++){const l=e+o*li*.5,c=r[a[o]]+12,h=n.createOscillator();h.type="triangle",h.frequency.value=Ks(c);const u=n.createGain();la(u,l,.004,.07,.55),h.connect(u).connect(s),h.start(l),h.stop(l+.6)}for(const[o,l,c,h]of Vx){if(o!==t)continue;const u=e+l*li,d=h*li,f=n.createOscillator();f.type="sine",f.frequency.value=Ks(c);const g=n.createOscillator();g.frequency.value=5.2;const _=n.createGain();_.gain.value=4,g.connect(_).connect(f.detune);const m=n.createOscillator();m.type="triangle",m.frequency.value=Ks(c);const p=n.createGain();p.gain.setValueAtTime(1e-4,u),p.gain.exponentialRampToValueAtTime(.11,u+.08),p.gain.setValueAtTime(.11,u+Math.max(.1,d-.12)),p.gain.exponentialRampToValueAtTime(1e-4,u+d+.05);const x=n.createGain();x.gain.value=.25,f.connect(p),m.connect(x).connect(p),p.connect(s),f.start(u),m.start(u),g.start(u),f.stop(u+d+.1),m.stop(u+d+.1),g.stop(u+d+.1)}}setMuted(t){this.muted=!!t;try{localStorage.setItem(hh,this.muted?"1":"0")}catch{}if(this.ctx){const e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(this.muted?0:1,e,.03)}return this.muted}toggleMute(){return this.setMuted(!this.muted)}play(t,e={}){const n={name:t,played:!1,reason:"",t:Math.round(performance.now()),delay:e.delay||0};if(this.history.push(n),this.history.length>300&&this.history.shift(),!co[t])return n.reason="unknown",!1;if(!this.ctx)return n.reason="locked",!1;if(this.ctx.state!=="running")return n.reason="suspended",this.ctx.resume().catch(()=>{}),!1;if(this.muted)return n.reason="muted",!1;const s=performance.now(),r=Fx[t]??80;if(!e.delay&&this.lastAt[t]!=null&&s-this.lastAt[t]<r)return n.reason="throttled",!1;this.recentStarts=this.recentStarts.filter(l=>s-l.t<140);const a=Ox[t]??2;if(this.recentStarts.length>=4&&a<5){const l=Math.min(...this.recentStarts.map(c=>c.pr));if(a<=l)return n.reason="crowded",!1}this.lastAt[t]=s,this.recentStarts.push({t:s,pr:a});const o=this.ctx.currentTime+.01+(e.delay||0)/1e3;try{t==="diceRoll"?co.diceRoll(this.ctx,this.sfxBus,o,(e.dur||1e3)/1e3):co[t](this.ctx,this.sfxBus,o)}catch{return n.reason="error",!1}return n.played=!0,this.started.push(n),this.started.length>300&&this.started.shift(),!0}debug(){return{hasContext:!!this.ctx,state:this.ctx?this.ctx.state:"none",muted:this.muted,musicOn:this.musicOn,masterGain:this.master?+this.master.gain.value.toFixed(3):null,musicGain:this.musicBus?+this.musicBus.gain.value.toFixed(3):null,history:this.history.slice(-80),played:this.started.slice(-80).map(t=>t.name)}}}const ne=new Wx,Ze=1,ai=.24;function je(i,t){const e=Ze*1.54*i,n=Ze*Math.sqrt(3)*1.03*(t+.5*(i&1)),s=Ze*1.54*3,r=Ze*Math.sqrt(3)*1.03*(3+.5);return new k(e-s,0,n-r)}function Ci(i,t="#0f172a",e="#94a3b8",n="#f8fafc",s=1.1){const r=document.createElement("canvas");r.width=320,r.height=104;const a=r.getContext("2d");a.clearRect(0,0,320,104),a.fillStyle=t,a.strokeStyle=e,a.lineWidth=7,a.beginPath(),a.roundRect(10,12,300,80,20),a.fill(),a.stroke(),a.fillStyle=n,a.font="800 32px system-ui, -apple-system, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(i,160,53);const o=new vi(r);o.needsUpdate=!0;const l=new _a({map:o,transparent:!0,depthTest:!1}),c=new Rl(l);return c.scale.set(s*1.55,s*.5,1),c.renderOrder=20,c}function Xx(i,t){const e=Math.min(255,Math.round((i>>16&255)*t)),n=Math.min(255,Math.round((i>>8&255)*t)),s=Math.min(255,Math.round((i&255)*t));return e<<16|n<<8|s}const ho=new Map;function uh(i=1){const t=i%8;return ho.has(t)||ho.set(t,ix(t+1)),ho.get(t)}function $x(){const i=document.createElement("canvas");i.width=16,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#151a20"),e.addColorStop(.45,"#252a30"),e.addColorStop(.72,"#403d39"),e.addColorStop(1,"#302f2c"),t.fillStyle=e,t.fillRect(0,0,16,256);const n=new vi(i);return n.colorSpace=ze,n.needsUpdate=!0,n}let Zs=null;function vu(){if(Zs)return Zs;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(.25,"rgba(255,255,255,0.48)"),e.addColorStop(.6,"rgba(255,255,255,0.13)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Zs=new vi(i),Zs.colorSpace=ze,Zs}function uo(i,t,e,n=.035,s=.4){const r=new Be({map:vu(),color:t,transparent:!0,opacity:s,blending:or,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),a=new Yt(new Xi(e,e),r);return a.rotation.x=-Math.PI/2,a.position.y=n,a.renderOrder=2,i.add(a),a}function dh(i,t,e,n,s,r,a=.7){const o=new Rl(new _a({map:vu(),color:t,transparent:!0,opacity:a,blending:or,depthWrite:!1}));return o.position.set(n,s,r),o.scale.set(e,e,1),o.renderOrder=5,i.add(o),o}let $r=null,Js=null;function Yx(){if(Js)return Js;const i=[];for(let t=0;t<8;t++){const e=t*Math.PI/4+.1,n=(t+1)*Math.PI/4-.1,s=[[.66,e],[.77,e],[.77,n],[.66,n]].map(([r,a])=>[Math.cos(a)*r,Math.sin(a)*r,0]);for(const r of[0,1,2,0,2,3])i.push(...s[r])}return Js=new De,Js.setAttribute("position",new oe(i,3)),Js}function qx(){if(!$r){const t=document.createElement("canvas");t.width=256,t.height=88;const e=t.getContext("2d");e.fillStyle="rgba(27,24,32,0.96)",e.strokeStyle="#f3d39a",e.lineWidth=5,e.beginPath(),e.roundRect(3,3,250,82,16),e.fill(),e.stroke(),e.save(),e.translate(39,44),e.fillStyle="#f3d39a",e.strokeStyle="#f3d39a",e.lineWidth=4,e.beginPath(),e.moveTo(-13,-23),e.lineTo(13,-23),e.lineTo(13,-14),e.lineTo(3,0),e.lineTo(13,14),e.lineTo(13,23),e.lineTo(-13,23),e.lineTo(-13,14),e.lineTo(-3,0),e.lineTo(-13,-14),e.closePath(),e.stroke(),e.beginPath(),e.moveTo(-8,19),e.lineTo(0,5),e.lineTo(8,19),e.closePath(),e.fill(),e.restore(),e.fillStyle="#fff0cc",e.font="900 43px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("SPENT",152,46),$r=new vi(t),$r.colorSpace=ze}const i=new Rl(new _a({map:$r,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}));return i.scale.set(1.22,.42,1),i.renderOrder=21,i}const fo=new Map;function fh(i,t="normal"){const e=i+":"+t;if(fo.has(e))return fo.get(e);const n=document.createElement("canvas");n.width=128,n.height=128;const s=n.getContext("2d"),r=t==="crit"?"#fef3c7":t==="hit"?"#dcfce7":t==="miss"?"#e2e8f0":"#f8fafc",a=t==="crit"?"#d97706":t==="hit"?"#16a34a":t==="miss"?"#64748b":"#94a3b8",o=t==="crit"?"#b45309":t==="hit"?"#15803d":t==="miss"?"#475569":"#0f172a";s.fillStyle=r,s.fillRect(0,0,128,128),s.strokeStyle=a,s.lineWidth=10,s.beginPath(),s.roundRect(7,7,114,114,18),s.stroke();const l={1:[[64,64]],2:[[36,36],[92,92]],3:[[36,36],[64,64],[92,92]],4:[[36,36],[92,36],[36,92],[92,92]],5:[[36,36],[92,36],[64,64],[36,92],[92,92]],6:[[36,32],[92,32],[36,64],[92,64],[36,96],[92,96]]};s.fillStyle=o;for(const[h,u]of l[i]||[])s.beginPath(),s.arc(h,u,i===1?14:11,0,Math.PI*2),s.fill();const c=new vi(n);return c.colorSpace=ze,c.needsUpdate=!0,fo.set(e,c),c}const ph=[3,4,1,6,2,5];function jx(i,t=0){const e=new xn(0,0,0,"XYZ");i===1?e.set(0,0,0):i===6?e.set(Math.PI,0,0):i===2?e.set(-Math.PI/2,0,0):i===5?e.set(Math.PI/2,0,0):i===3?e.set(0,0,Math.PI/2):i===4&&e.set(0,0,-Math.PI/2);const n=new Fn().setFromEuler(e);return new Fn().setFromAxisAngle(new k(0,1,0),t).multiply(n)}class Kx{constructor(t,e){this.container=t,this.onHexClick=e,this.scene=new Xp,this.scene.background=$x(),this.scene.fog=new Al(3157806,29,60);const n=t.clientWidth||800,s=t.clientHeight||600;this.camera=new cn(42,n/s,.1,120),this.renderer=new Hv({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(n,s),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ph,t.appendChild(this.renderer.domElement),this.controls=new Gv(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.maxPolarAngle=Math.PI*.45,this.controls.minDistance=6,this.controls.maxDistance=44,this.resetCamera();const r=new Jp(13225682,7694677,1.9);this.scene.add(r);const a=new Qa(16770500,1.65);a.position.set(8,18,10),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.camera.near=2,a.shadow.camera.far=45,a.shadow.camera.left=-12,a.shadow.camera.right=12,a.shadow.camera.top=12,a.shadow.camera.bottom=-12,this.scene.add(a),this.battleFill=new Qa(16768176,0),this.scene.add(this.battleFill,this.battleFill.target);const o=new Qa(9415616,.85);o.position.set(-10,10,-8),this.scene.add(o);const l=new Xi(46,36),c=new _e({map:uh(7),color:7829355,roughness:.95,metalness:0}),h=new Yt(l,c);h.rotation.x=-Math.PI/2,h.position.y=-.18,h.receiveShadow=!0,this.scene.add(h),this.hexMeshes=new Map,this.hexPickables=[],this.unitGroup=new ae,this.stackGroup=new ae,this.vfxGroup=new ae,this.towerGroup=new ae,this.battleDiceGroup=new ae,this.scene.add(this.unitGroup,this.stackGroup,this.vfxGroup,this.towerGroup,this.battleDiceGroup),this.leylineRefs=[],this.battleCam={active:!1,saved:null,camTween:null,focusMid:null,camSide:null},this.battleDice=[],this.towerRefs=[null,null],this.unitViews=new Map,this.ghosts=new Map,this.fxTweens=[],this.pendingAttacks=new Map,this.fxEngine=null,this.fxRestoredAt=0,this.fxLayer=document.getElementById("fx-layer"),this.fxLayer||(this.fxLayer=document.createElement("div"),this.fxLayer.id="fx-layer",document.body.appendChild(this.fxLayer)),this.vfxParticles=[],this.animatedUnits=[],this.animatedStack=[],this.buildBoard(),this.buildScenery(),this.buildTowers(),this.setupPointer(),window.addEventListener("resize",()=>this.onResize()),this.clock=new nm,this.animate()}isPortraitView(){const t=this.container.clientWidth||800,e=this.container.clientHeight||600;return t/e<.92}resetCamera(){const t=this.container.clientWidth||800,e=this.container.clientHeight||600,n=t/e;if(n<.92){this.camera.fov=44,this.camera.aspect=n,this.camera.updateProjectionMatrix();const a=Math.tan(44*Math.PI/360),l=5.45/(a*n),c=10.5/a,h=Math.max(l,c,22)*1.2,u=0,d=1.06;this.camera.position.set(0,Math.sin(d)*h,u-Math.cos(d)*h),this.controls.target.set(0,.2,u)}else{this.camera.fov=42,this.camera.aspect=n,this.camera.updateProjectionMatrix();const a=Math.tan(42*Math.PI/360),l=6.4/(a*n),c=10.2/a,h=Math.max(l,c,22),u=.98,d=-.35;this.camera.position.set(0,Math.sin(u)*h,d-Math.cos(u)*h),this.controls.target.set(0,.2,d)}this.camera.lookAt(this.controls.target),this.controls.update()}buildBoard(){const t=new He(Ze*.96,Ze*.99,ai,6);t.rotateY(Math.PI/6);const e=new _s(Ze*.72,Ze*.88,6);e.rotateX(-Math.PI/2);const n=[],s=(o,l)=>{const c=l*Math.PI/3+Math.PI/6;return[o*Math.sin(c),ai/2+.006,o*Math.cos(c)]};for(let o=0;o<6;o++){const l=s(Ze*.955,o),c=s(Ze*.955,o+1),h=s(Ze*.905,o+1),u=s(Ze*.905,o);n.push(...l,...c,...h,...l,...h,...u)}const r=new De;r.setAttribute("position",new oe(n,3));const a=new Be({color:12760989,transparent:!0,opacity:.6,side:Ae,depthWrite:!1});for(let o=0;o<er;o++)for(let l=0;l<nr;l++){if(!Ln(o,l))continue;const c=je(o,l),h=jn.some(b=>b.c===o&&b.r===l),u=bt({c:o,r:l},ir),d=bt({c:o,r:l},sr);let f=15789531;u<=2?f=15199714:d<=2&&(f=16116181),(o+l)%2===0&&(f=Xx(f,.92)),h&&(f=11917511);const g=new _e({map:uh(o*13+l*7+3),color:f,roughness:.92,metalness:0,emissive:new Gt(0),emissiveIntensity:.45}),_=new _e({color:5260856,roughness:.95,metalness:0}),m=[_,g,_],p=new Yt(t,m);p.position.set(c.x,0,c.z),p.receiveShadow=!0,p.userData={c:o,r:l,baseColor:f,isLey:h,topMat:g};const x=new Yt(r,a);if(x.raycast=()=>{},p.add(x),this.scene.add(p),this.hexMeshes.set(`${o},${l}`,p),this.hexPickables.push(p),h){const b=new ae;b.position.set(c.x,ai/2,c.z);const y=new Be({color:7327680,side:Ae,transparent:!0,opacity:.9}),C=new Yt(e,y);C.position.y=.018,b.add(C);const T=new Be({color:4365969,transparent:!0,opacity:.34,side:Ae}),A=new Yt(new Pl(Ze*.72,6),T);A.rotation.x=-Math.PI/2,A.rotation.z=Math.PI/6,A.position.y=.014,b.add(A);const P=new Be({color:6220500,transparent:!0,opacity:0,side:Ae}),M=new Yt(new _s(Ze*.65,Ze*.82,6),P);M.rotation.x=-Math.PI/2,M.position.y=.03,b.add(M);const v=new ae,L=[],z=new Ss(.19,0);for(let j=0;j<3;j++){const G=j*Math.PI*2/3+.4,tt=new _e({color:7719353,emissive:2654066,emissiveIntensity:.55,roughness:.55,metalness:.2}),$=new Yt(z,tt);$.scale.set(.85,1.5,.85),$.position.set(Math.cos(G)*.74,.42,Math.sin(G)*.74),v.add($),L.push({mesh:$,mat:tt,phase:j*2.1})}b.add(v);const F=Ci("💎 +1 SPARK","#042f2e","#2dd4bf","#ccfbf1",.86);F.position.set(0,.56,-.78),b.add(F),uo(b,16758364,3,.04,.25),uo(b,5105872,1.8,.045,.22);const X=new Cc(16760184,3.2,4.2,1.2);X.position.set(0,1.1,0),b.add(X);for(let j=0;j<3;j++){const G=j*Math.PI*2/3+.4,tt=new Yt(new Ss(.085,4),new Be({color:16765578}));tt.position.set(Math.cos(G+1.05)*.87,.2,Math.sin(G+1.05)*.87),b.add(tt),dh(b,16757854,.65,tt.position.x,tt.position.y,tt.position.z,.75)}this.scene.add(b),this.leylineRefs.push({c:o,r:l,grp:b,rMat:y,poolMat:T,pulseRing:M,pulseMat:P,crystalOrbit:v,crystals:L,label:F,lastOwner:-2})}}}buildScenery(){this.scene.add(sx()),this.updateAmbientEffects=ax(this.scene)}buildTowers(){[ir,sr].forEach((t,e)=>{const n=je(t.c,t.r),s=new ae;s.position.set(n.x,ai/2,n.z);const r=rx(s,e),a=new ae;s.add(a),uo(s,16755021,3.8,.035,.32);const o=new Cc(16757606,5.5,5.5,1.2);o.position.set(0,1.65,0),s.add(o);for(const h of[-1,1]){const u=new Yt(new He(.09,.13,.8,6),new _e({color:6902075,roughness:.7,metalness:.3}));u.position.set(h*.66,.4,0),s.add(u);const d=new Yt(new He(.2,.1,.16,6),u.material);d.position.set(h*.66,.84,0),s.add(d);const f=new Yt(new xi(.12,.32,6),new Be({color:16764792}));f.position.set(h*.66,1.06,0),s.add(f),dh(s,16755008,1.15,h*.66,1.05,0,.85)}const c=Ci(e===0?"YOU · 20 HP":"VEX · 20 HP",e===0?"#294d78":"#873b34",e===0?"#60a5fa":"#f87171","#ffffff",1.28);c.position.y=3.05,s.add(c),this.towerGroup.add(s),this.towerRefs[e]={grp:s,crystal:r,manaGroup:a,hpSprite:c,lastHp:20,lastLands:0,lastName:e===0?"YOU":"VEX"}})}updateTowers(t){t.forEach((e,n)=>{const s=this.towerRefs[n];if(!s)return;const r=e.name.toUpperCase();if((s.lastHp!==e.hp||s.lastName!==r)&&(s.lastHp=e.hp,s.lastName=r,s.grp.remove(s.hpSprite),s.hpSprite.material.map.dispose(),s.hpSprite.material.dispose(),s.hpSprite=Ci(`${r} · ${Math.max(0,e.hp)} HP`,n===0?"#294d78":"#873b34",n===0?"#60a5fa":"#f87171","#ffffff",1.28),s.hpSprite.position.y=3.05,s.grp.add(s.hpSprite)),s.lastLands!==e.lands){for(s.lastLands=e.lands;s.manaGroup.children.length;)s.manaGroup.remove(s.manaGroup.children[0]);const a=Math.min(e.lands,10),o=n===0?6724805:12750177,l=new _e({color:o,emissive:o,emissiveIntensity:.3});for(let c=0;c<a;c++){const h=c/Math.max(a,6)*Math.PI*2,u=new Yt(new xi(.09,.36,5),l);u.position.set(Math.cos(h)*.78,.24,Math.sin(h)*.78),s.manaGroup.add(u)}}})}buildUnitModel(t,e,n,s=!1){const r=new ae,a=t.owner===0?3500710:11354937,o=t.owner===0?7907800:14911096;t.owner;const l=new _e({color:a,emissive:a,emissiveIntensity:t.sick?.03:.12,roughness:.78,metalness:.3});new _e({color:15857145,roughness:.28,metalness:.72}),new _e({color:3359061,roughness:.65}),new _e({color:16436245,emissive:13273604,emissiveIntensity:.4,metalness:.6,roughness:.25});const c=new Yt(new He(.5,.56,.14,18),l);c.position.y=.07,c.castShadow=!0,r.add(c);const h=new Yt(new _s(.52,.64,24),new Be({color:s?10210179:o,side:Ae,transparent:!0,opacity:s?.95:.75}));h.rotation.x=-Math.PI/2,h.position.y=.02,r.add(h),s&&this.animatedUnits.push({type:"pulse",obj:h,phase:t.id});const u=Ux(t.card,{color:a,glow:o}),d=u.group;if(d.scale.set(1.95,1.8,1.95),d.rotation.y=t.owner===0?Math.PI*.84:-Math.PI*.84,r.add(d),u.flyer&&u.wL&&u.wR){const _=u.hover??.45;d.position.y=_,this.animatedUnits.push({type:"flyer",obj:d,wL:u.wL,wR:u.wR,phase:t.id*1.3,baseY:_,wLz:u.wL.rotation.z,wRz:u.wR.rotation.z})}u.spin&&this.animatedUnits.push({type:"spin",obj:u.spin,phase:t.id});const f=Math.max(1.62,(u.top??1.1)*1.22+(u.flyer?u.hover??.45:0)+.42),g=new ae;g.position.y=.14,r.remove(d),d.position.y-=.14;for(const _ of this.animatedUnits)_.type==="flyer"&&_.obj===d&&(_.baseY-=.14);if(g.add(d),r.add(g),r.userData.figureModel=d,r.userData.spentPose=g,r.userData.spentMarkerY=Math.min(1.55,Math.max(1.15,f-.25)),r.userData.teamRing=h,t.pacified){const _=new Yt(new cr(.46,.045,6,16),new Be({color:14870768}));_.rotation.x=Math.PI/2,_.position.y=.42,r.add(_)}if(t.isCombatant){const _=[];t.keywords.includes("soar")||t.keywords.includes("blink")?_.push("✦"):t.range>1&&_.push("◎"),t.keywords.includes("bane")&&_.push("☠"),t.keywords.includes("quickstrike")&&_.push("⚡"),t.keywords.includes("lifelink")&&_.push("♥"),t.keywords.includes("defender")&&_.push("🛡");const m=_.length?" "+_.slice(0,2).join(""):"",p=Math.max(0,n-t.damage),x=t.card.type==="planeswalker"?`PW ${p}${m}`:`${e}/${p}${m}`,b=t.sick?"#40413c":t.owner===0?"#28558c":"#923d35",y=t.movedDist>=2?"#e4c477":s?"#a6d391":t.owner===0?"#9fc1e0":"#e5aa9d",C=Ci(x,b,y,"#ffffff",.72);C.position.set(0,.36,-.32),r.add(C),r.userData.spentStats=C}else{const _=Ci("PILLAR","#422006","#facc15","#fef08a",.66);_.position.set(0,.42,-.32),r.add(_)}return r}updateLeylines(t){for(const e of this.leylineRefs){const n=t.units.find(h=>h.isCombatant&&h.c===e.c&&h.r===e.r),s=n?n.owner:null;if(e.lastOwner===s)continue;e.lastOwner=s;const r=s===0?3718648:s===1?16281969:3003583,a=s===0?165063:s===1?14427686:1357990;e.rMat.color.setHex(r),e.poolMat.color.setHex(r),e.poolMat.opacity=s!==null?.52:.34,e.pulseMat.color.setHex(r);for(const h of e.crystals)h.mat.color.setHex(r),h.mat.emissive.setHex(a),h.mat.emissiveIntensity=s!==null?1.15:.85;e.grp.remove(e.label),e.label.material.map&&e.label.material.map.dispose(),e.label.material.dispose();const o=s===0?"💎 +1 SPARK · YOU":s===1?"💎 +1 SPARK · VEX":"💎 +1 SPARK",l=s===0?"#0c4a6e":s===1?"#873b34":"#042f2e",c=s===0?"#38bdf8":s===1?"#f87171":"#2dd4bf";e.label=Ci(o,l,c,"#f0fdfa",.84),e.label.position.set(0,.56,-.78),e.grp.add(e.label)}}syncState(t,e={}){this.updateTowers(t.players),this.updateLeylines(t);const n={deploy:7323e3,move:5617103,attack:14705745,spell:15051861,selected:15782524,declared:15309664,target:14705745,attacker:14705745,blocker:7981193,blockable:14259636,blocking:5617103,opp:15782524,oppfrom:15055206,opptarget:15106440};for(const[c,h]of this.hexMeshes.entries()){const u=e[c],d=h.userData.topMat||h.material;u&&n[u]?(d.emissive.setHex(n[u]),d.emissiveIntensity=u==="selected"||u==="opp"||u==="oppfrom"||u==="opptarget"?.95:.65):(d.emissive.setHex(0),d.emissiveIntensity=0)}const s=t.fxEvents?t.fxEvents.splice(0):[],r=this.fxEngine!==t||this.fxRestoredAt!==(t.restoredAt||0);r&&(this.fxEngine=t,this.fxRestoredAt=t.restoredAt||0,this.clearFx(),this.spentStates=new Map),this.spentStates||(this.spentStates=new Map);const a=new Set;if(!r)for(const c of s)c.type==="attack"&&(c.defDied&&c.targetUnitId!=null&&a.add(c.targetUnitId),c.attDied&&a.add(c.attackerId));const o=new Set(t.units.map(c=>c.id)),l=this.unitViews||new Map;for(;this.unitGroup.children.length;)this.unitGroup.remove(this.unitGroup.children[0]);this.animatedUnits=[],this.unitViews=new Map;for(const[c,h]of l.entries())o.has(c)||this.ghosts.has(c)||(this.vfxGroup.add(h.group),this.ghosts.set(c,{group:h.group,c:h.c,r:h.r,held:a.has(c)}));for(const c of t.units){const h=je(c.c,c.r),u=t.winner===null&&t.stack.length===0&&(c.owner===t.activePlayer&&(t.mode!=="ai"||c.owner===0)||t.phase==="COMBAT"&&t.combat&&t.combat.step==="block"&&c.owner===1-t.activePlayer&&!(t.mode==="ai"&&c.owner===1))&&c.isCombatant&&!c.tapped&&!c.pacified&&(!c.sick||t.combat&&t.combat.step==="block")&&(t.phase==="MOVE"&&c.moveLeft>0||t.phase==="COMBAT"&&!c.attacked&&t.getAttackableTargets(c).length>0||t.phase==="COMBAT"&&t.combat&&t.combat.step==="block"&&c.owner===1-t.activePlayer&&t.legalBlocksFor(c.id).length>0),d=this.buildUnitModel(c,t.getUnitPower(c),t.getUnitToughness(c),u);d.position.set(h.x,ai/2,h.z),d.userData.unitId=c.id,this.unitGroup.add(d),this.unitViews.set(c.id,{group:d,c:c.c,r:c.r}),this.syncSpentVisual(c,d,s,r)}for(const c of this.spentStates.keys())o.has(c)||this.spentStates.delete(c);for(r||this.playFxEvents(s);this.stackGroup.children.length;)this.stackGroup.remove(this.stackGroup.children[0]);for(this.animatedStack=[],t.stack.forEach((c,h)=>{const u=c.target&&c.target.c!=null?c.target:t.players[c.caster].tower,d=je(u.c,u.r),f=new ae;f.position.set(d.x,ai/2+1.1+h*.45,d.z);const g=c.card.effect==="counter"?3718648:c.card.effect==="burn"?16347926:c.card.effect==="aoe_wrath"?16777215:12616956,_=new _e({color:g,emissive:g,emissiveIntensity:.9,transparent:!0,opacity:.9}),m=new Yt(new Ss(.32,0),_),p=new Yt(new cr(.54,.045,8,22),_);p.rotation.x=Math.PI/2,f.add(m,p);const x=Ci(`⚡ ${c.card.name}`,"#2e1065","#c084fc","#f3e8ff",1.12);x.position.y=.72,f.add(x),this.stackGroup.add(f),this.animatedStack.push({grp:f,orb:m,ring:p,phase:h*1.4})});t.lastVfx.length>0;){const c=t.lastVfx.shift();c.hex&&c.hex.c!=null&&this.spawnBurst(c.hex.c,c.hex.r,c.color||16096779)}}syncSpentVisual(t,e,n,s){if(!e.userData.spentPose)return;const a=!!t.tapped;let o=this.spentStates.get(t.id);(!o||s)&&(o={tapped:a,from:a?1:0,to:a?1:0,start:0,waits:[]},this.spentStates.set(t.id,o));const l=n.filter(m=>m.type==="attack"&&m.attackerId===t.id);o.tapped!==a&&(o.tapped=a,o.waits=a&&!s?l.map(m=>m.fxId):[]),o.unit=t;const c=new Map;e.userData.figureModel.traverse(m=>{const p=Array.isArray(m.material)?m.material:m.material?[m.material]:[];for(const x of p){if(!x||!x.color||c.has(x))continue;const b=x.color.clone(),y=b.getStyle(),C=b.r*.2126+b.g*.7152+b.b*.0722,T=Math.max(.1,C*.95),A=new Gt(T*1.02,T*1.02,T*1.08);c.set(x,{color:b,muted:b.clone().lerp(A,.9),emissive:x.emissive?x.emissive.clone():null,intensity:x.emissiveIntensity,srgb:y})}});const h=qx(),u=new Fs;e.updateMatrixWorld(!0),e.userData.figureModel.traverse(m=>{if(!m.isMesh||!m.geometry)return;m.geometry.boundingBox||m.geometry.computeBoundingBox();const p=m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld);u.union(p)});const f=e.getWorldPosition(new k),g=u.isEmpty()?e.userData.spentMarkerY:u.max.y-f.y;h.position.set(0,Math.max(1.05,g+.2),0),e.userData.spentStats&&(e.userData.spentStats.renderOrder=22),e.add(h);const _=new Yt(Yx(),new Be({color:15779707,side:Ae,transparent:!0,opacity:0,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.y=.035,_.raycast=()=>{},h.raycast=()=>{},e.add(_),o.grp=e,o.marker=h,o.arc=_,o.materials=c,o.applied=-1,this.applySpentVisual(o,performance.now())}spentVisualValue(t,e){if(!t.start)return t.to;const n=Math.min(1,Math.max(0,(e-t.start)/420)),s=n*n*(3-2*n),r=t.from+(t.to-t.from)*s;return n>=1&&(t.start=0),r}applySpentVisual(t,e){const n=this.spentVisualValue(t,e);if(n===t.applied)return;t.applied=n;const r=t.grp.userData.spentPose,a=t.unit.owner;r.rotation.order="ZXY",r.rotation.set(.12*n,(a===0?1:-1)*Math.PI/2*n,(a===0?-.38:.38)*n),r.scale.set(1,1-.12*n,1);for(const[o,l]of t.materials)o.color.copy(l.color).lerp(l.muted,n),l.emissive&&(o.emissive.copy(l.emissive).lerp(l.muted,n*.8),o.emissiveIntensity=l.intensity*(1-.75*n));t.marker.material.opacity=n,t.marker.visible=n>.001,t.arc.material.opacity=.9*n,t.arc.visible=n>.001}updateSpentVisuals(){if(!this.spentStates)return;const t=performance.now(),e=!!(this.battleCam&&this.battleCam.active);for(const n of this.spentStates.values()){if(n.waits.length){if(e||n.waits.some(a=>this.pendingAttacks.has(a)))continue;n.waits=[]}const s=n.unit.tapped?1:0;n.to!==s&&(n.from=this.spentVisualValue(n,t),n.to=s,n.start=t),this.applySpentVisual(n,t)}for(const n of this.spentStates.values())n.marker.visible=!e&&n.applied>.001}spawnBurst(t,e,n){const s=je(t,e),r=new Is(.09,6,6),a=new Be({color:n,transparent:!0,opacity:1});for(let o=0;o<14;o++){const l=new Yt(r,a.clone());l.position.set(s.x,.7,s.z);const c=Math.random()*Math.PI*2,h=1.6+Math.random()*2.4,u=1.5+Math.random()*2.5;this.vfxGroup.add(l),this.vfxParticles.push({mesh:l,vx:Math.cos(c)*h,vy:u,vz:Math.sin(c)*h,life:.65})}}setupPointer(){const t=new im,e=new Mt;let n=0,s=0;const r=this.renderer.domElement;r.addEventListener("pointerdown",a=>{n=a.clientX,s=a.clientY}),r.addEventListener("pointerup",a=>{if(Math.hypot(a.clientX-n,a.clientY-s)>10)return;const l=r.getBoundingClientRect();e.x=(a.clientX-l.left)/l.width*2-1,e.y=-((a.clientY-l.top)/l.height)*2+1,t.setFromCamera(e,this.camera);const c=t.intersectObjects(this.hexPickables,!1);if(c.length>0){const{c:h,r:u}=c[0].object.userData;this.onHexClick&&this.onHexClick(h,u)}})}onResize(){const t=this.container.clientWidth||800,e=this.container.clientHeight||600;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.battleCam.active||this.resetCamera()}clearFx(){for(const t of this.ghosts.values())this.vfxGroup.remove(t.group);this.ghosts.clear(),this.fxTweens=[],this.pendingAttacks.clear(),this.fxLayer&&(this.fxLayer.innerHTML="")}addTween(t,e,n){this.fxTweens.push({t0:performance.now(),dur:t,update:e,done:n})}updateFxTweens(){const t=performance.now();for(let e=this.fxTweens.length-1;e>=0;e--){const n=this.fxTweens[e],s=Math.min(1,(t-n.t0)/n.dur);try{n.update(s)}catch{}if(s>=1&&(this.fxTweens.splice(e,1),n.done))try{n.done()}catch{}}}hexScreen(t,e,n=1.6){const s=je(t,e);s.y=n,s.project(this.camera);const r=this.renderer.domElement.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(-s.y+1)/2*r.height}}floatText(t,e,n,s="",r=0){if(!this.fxLayer)return;const a=document.createElement("div");a.className=("dmg-float "+s).trim(),a.textContent=n;const o=this.hexScreen(t,e,1.9);a.style.left=o.x+"px",a.style.top=o.y+"px",a.style.animationDelay=r+"ms",this.fxLayer.appendChild(a),setTimeout(()=>a.remove(),1200+r)}flashObject(t,e=16726843,n=3){if(!t)return;const s=[];t.traverse(r=>{r.isMesh&&r.material&&!Array.isArray(r.material)&&r.material.emissive&&s.push({m:r.material,e:r.material.emissive.getHex(),i:r.material.emissiveIntensity})}),s.length&&this.addTween(480,r=>{const a=r<1&&Math.floor(r*n*2)%2===0;for(const o of s)a?(o.m.emissive.setHex(e),o.m.emissiveIntensity=1.8):(o.m.emissive.setHex(o.e),o.m.emissiveIntensity=o.i)},()=>{for(const r of s)r.m.emissive.setHex(r.e),r.m.emissiveIntensity=r.i})}shakeObject(t){if(!t)return;const e=t.position.x;this.addTween(420,n=>{t.position.x=e+Math.sin(n*Math.PI*6)*.13*(1-n)},()=>{t.position.x=e})}viewGroup(t){const e=this.unitViews.get(t);if(e)return e.group;const n=this.ghosts.get(t);return n?n.group:null}lunge(t,e,n,s){const r=this.viewGroup(t);if(!r||!e||!n)return;const a=je(e.c,e.r),o=je(n.c,n.r),l=o.x-a.x,c=o.z-a.z,h=s?.12:.45,u=r.position.y;this.flashObject(r,16775086,1),this.addTween(s?300:380,d=>{const f=d<.4?d/.4:1-(d-.4)/.6;r.position.x=a.x+l*h*f,r.position.z=a.z+c*h*f,r.position.y=u+(s?0:.18*f)},()=>{r.position.x=a.x,r.position.z=a.z,r.position.y=u}),s&&this.spawnShot(e,n)}spawnShot(t,e){const n=je(t.c,t.r),s=je(e.c,e.r),r=new Yt(new Is(.13,8,8),new Be({color:16638023}));r.position.set(n.x,1,n.z),this.vfxGroup.add(r),this.addTween(220,a=>{r.position.set(n.x+(s.x-n.x)*a,1+Math.sin(a*Math.PI)*.4,n.z+(s.z-n.z)*a)},()=>{this.vfxGroup.remove(r),r.material.dispose()})}slideUnit(t,e,n){const s=this.unitViews.get(t);if(!s||!e||e.c==null)return;ne.play("move");const r=s.group,a=je(e.c,e.r),o=je(n.c,n.r),l=r.position.y;r.position.x=a.x,r.position.z=a.z,this.addTween(300,c=>{const h=1-Math.pow(1-c,3);r.position.x=a.x+(o.x-a.x)*h,r.position.z=a.z+(o.z-a.z)*h,r.position.y=l+Math.sin(c*Math.PI)*.22},()=>{r.position.x=o.x,r.position.z=o.z,r.position.y=l})}releaseGhost(t,e=0){const n=this.ghosts.get(t);n&&(n.held=!1,n.scheduled=!0,setTimeout(()=>this.fadeGhost(t),e))}fadeGhost(t){const e=this.ghosts.get(t);if(!e||e.fading)return;e.fading=!0,ne.play("death");const n=e.group,s=[];n.traverse(o=>{const l=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(const c of l)c.transparent=!0,s.push({m:c,o:c.opacity})});const r=n.position.y,a=Math.random()<.5?1:-1;this.addTween(620,o=>{n.rotation.z=a*o*1.45,n.position.y=r-o*.35;for(const l of s)l.m.opacity=l.o*(1-o)},()=>{this.vfxGroup.remove(n),this.ghosts.delete(t)})}hitTower(t,e,n,s,r,a=0,o="towerHit"){setTimeout(()=>{const l=this.towerRefs[t];l&&(this.flashObject(l.grp,s>0?16726843:16777215,3),s>0&&this.shakeObject(l.grp)),s>0?ne.play(o):o!=="towerHit"&&ne.play("miss"),this.spawnBurst(e,n,s>0?15680580:9741240),s>0?(this.floatText(e,n,"-"+s,"tower-hit"),r!=null&&this.floatText(e,n,Math.max(0,r)+" HP left","hp-left",280)):this.floatText(e,n,"MISS","miss")},a)}hitUnit(t,e,n,s,r={}){const a=r.delay||0,o=r.label||null;setTimeout(()=>{const l=this.viewGroup(t);r.sfx!==!1&&ne.play(s>0?"hit":"miss"),s>0?(this.flashObject(l,16726843,3),this.shakeObject(l),this.spawnBurst(e,n,16347926),this.floatText(e,n,"-"+s,"unit-hit"),o&&this.floatText(e,n,o,"hp-left",260)):this.floatText(e,n,"MISS","miss")},a)}playFxEvents(t){const e=new Set;for(const n of t)n.type==="attack"&&(n.defDied&&n.targetUnitId!=null&&e.add(n.targetUnitId),n.attDied&&e.add(n.attackerId));for(const n of t)if(n.type==="move")this.slideUnit(n.unitId,n.from,n.to);else if(n.type==="damage")n.kind==="tower"?this.hitTower(n.owner,n.c,n.r,n.amount,n.hpAfter):this.hitUnit(n.unitId,n.c,n.r,n.amount);else if(n.type==="death")e.has(n.unitId)||this.releaseGhost(n.unitId,260);else if(n.type==="attack"){const s=n.counterDmg!=null;this.pendingAttacks.set(n.fxId,{ev:n,attackDone:!1,counterDone:!s}),setTimeout(()=>this.finishAttackFx(n.fxId),12e4)}for(const[n,s]of this.ghosts.entries())!s.held&&!s.fading&&!s.scheduled&&this.releaseGhost(n,200)}onAttackDiceSettled(t){const e=this.pendingAttacks.get(t);if(!e||e.attackDone)return;e.attackDone=!0;const n=e.ev,s=n.attackerHex&&n.targetHex&&bt(n.attackerHex,n.targetHex)>1;this.lunge(n.attackerId,n.attackerHex,n.targetHex,s);const r=160;{const a=!!n.crits;if(n.targetKind!=="tower"){const o=n.dmg>0?a?"crit":"hit":"miss";setTimeout(()=>ne.play(o),r)}}n.targetKind==="tower"?this.hitTower(n.targetOwner,n.targetHex.c,n.targetHex.r,n.dmg,n.hpAfter,r,n.crits?"crit":"towerHit"):(this.hitUnit(n.targetUnitId,n.targetHex.c,n.targetHex.r,n.dmg,{sfx:!1,delay:r,label:n.lethal&&n.dmg>0?"Deathtouch":null}),n.defDied&&!e.deferDeaths&&setTimeout(()=>this.releaseGhost(n.targetUnitId,420),r),n.trample&&this.hitTower(n.trample.owner,n.trample.c,n.trample.r,n.trample.amount,n.trample.hpAfter,r+350)),e.counterDone&&this.completeAttack(t)}onCounterDiceSettled(t){const e=this.pendingAttacks.get(t);if(!e||e.counterDone)return;e.counterDone=!0;const n=e.ev;e.attackDone||this.onAttackDiceSettled(t),this.lunge(n.targetUnitId,n.targetHex,n.attackerHex,!1),this.hitUnit(n.attackerId,n.attackerHex.c,n.attackerHex.r,n.counterDmg||0,{sfx:!1,delay:160}),setTimeout(()=>ne.play((n.counterDmg||0)>0?n.counterCrits?"crit":"hit":"miss"),160),n.attDied&&!e.deferDeaths&&setTimeout(()=>this.releaseGhost(n.attackerId,460),160),this.completeAttack(t)}finishAttackFx(t){const e=this.pendingAttacks.get(t);e&&(e.attackDone||this.onAttackDiceSettled(t),e.counterDone||this.onCounterDiceSettled(t),this.completeAttack(t))}completeAttack(t){const e=this.pendingAttacks.get(t);!e||!e.attackDone||!e.counterDone||this.pendingAttacks.delete(t)}releaseBattleDeaths(t){if(t){if(t.defDied&&t.targetUnitId!=null){const e=this.ghosts.get(t.targetUnitId);e&&!e.scheduled&&!e.fading&&this.releaseGhost(t.targetUnitId,0)}if(t.attDied){const e=this.ghosts.get(t.attackerId);e&&!e.scheduled&&!e.fading&&this.releaseGhost(t.attackerId,0)}}}applyBattleFacing(){const t=this.battleCam&&this.battleCam.facing;if(!t)return;const e=this.battleCam.facingSaved||(this.battleCam.facingSaved=new Map);for(const[n,s]of t){const r=this.viewGroup(n);if(!r)continue;const a=r.userData.figureModel||r.children.find(o=>o.userData&&o.userData.figure);a&&(e.has(a)||e.set(a,{y:a.rotation.y,z:a.rotation.z}),a.rotation.y=s-r.rotation.y,a.rotation.z=0)}}restoreBattleFacing(){const t=this.battleCam.facingSaved;if(t){for(const[e,n]of t)e.rotation.y=n.y,e.rotation.z=n.z;t.clear()}this.battleCam.facing=null}isBattleCameraActive(){return!!this.battleCam.active}tweenCameraTo(t,e,n,s=360,r=null){const a=this.camera.position.clone(),o=this.controls.target.clone(),l=this.camera.fov,c=t.clone(),h=e.clone(),u=n;this.battleCam.camTween={t0:performance.now(),dur:s,update:d=>{const f=d<.5?4*d*d*d:1-Math.pow(-2*d+2,3)/2;this.camera.position.lerpVectors(a,c,f),this.controls.target.lerpVectors(o,h,f),this.camera.fov=l+(u-l)*f,this.camera.updateProjectionMatrix(),this.camera.lookAt(this.controls.target)},done:r}}enterBattleCamera(t){const e=this.pendingAttacks.get(t);if(!e||!e.ev||!e.ev.attackerHex||!e.ev.targetHex)return!1;const n=e.ev;e.deferDeaths=!0,this.restoreBattleFacing(),this.battleCam.active||(this.battleCam.saved=this.battleCam.returning||{pos:this.camera.position.clone(),target:this.controls.target.clone(),fov:this.camera.fov},this.battleCam.returning=null),this.battleCam.active=!0,this.controls.enabled=!1;const s=je(n.attackerHex.c,n.attackerHex.r),r=je(n.targetHex.c,n.targetHex.r),a=s.clone().add(r).multiplyScalar(.5),o=r.clone().sub(s);o.y=0;const l=Math.max(1.2,o.length());o.lengthSq()<.001&&o.set(0,0,1),o.normalize(),this.battleCam.facing=[[n.attackerId,Math.atan2(o.x,o.z)]],n.targetKind!=="tower"&&n.targetUnitId!=null&&this.battleCam.facing.push([n.targetUnitId,Math.atan2(-o.x,-o.z)]),this.applyBattleFacing();const c=new k(-o.z,0,o.x),h=new k(o.z,0,-o.x),u=this.camera.position.clone().sub(a);u.y=0;const d=u.dot(c)>=u.dot(h)?c:h,f=this.isPortraitView(),g=(f?8.2:6)+Math.min(2.4,(l-1.5)*.8),_=f?3.55:2.65,m=f?44:38,p=a.clone().addScaledVector(d,g);p.y=_;const x=a.clone();return x.y=.82,this.battleFill.target.position.copy(a),this.battleFill.position.copy(a).addScaledVector(d,3).add(new k(0,4,0)),this.battleFill.intensity=.45,this.battleCam.focusMid=a.clone(),this.battleCam.camSide=d.clone(),this.battleCam.fightDir=o.clone(),this.tweenCameraTo(p,x,m,n.counterDmg!=null?650:750),!0}exitBattleCamera(t=!1){if(this.battleFill&&(this.battleFill.intensity=0),this.clearBattleDice(),!this.battleCam.active){t&&this.battleCam.returning&&(this.battleCam.returning=null,this.battleCam.camTween=null,this.controls.enabled=!0,this.resetCamera());return}this.restoreBattleFacing(),this.battleCam.active=!1;const e=this.battleCam.saved;if(this.battleCam.saved=null,t||!e){this.battleCam.camTween=null,this.battleCam.returning=null,this.controls.enabled=!0,this.resetCamera();return}this.battleCam.returning=e,this.tweenCameraTo(e.pos,e.target,e.fov,this.battleCam.returnMs||700,()=>{this.battleCam.returning=null,this.controls.enabled=!0,this.controls.update()})}clearBattleDice(){for(const t of this.battleDice)this.battleDiceGroup.remove(t.mesh),t.halo&&this.battleDiceGroup.remove(t.halo),t.mesh.geometry.dispose(),Array.isArray(t.mesh.material)&&t.mesh.material.forEach(e=>e.dispose()),t.halo&&(t.halo.geometry.dispose(),t.halo.material.dispose());this.battleDice=[]}rollBattleDice(t,e=!1,n=820){if(this.clearBattleDice(),!t||t.length===0)return;const s=this.battleCam.focusMid?this.battleCam.focusMid.clone():new k(0,0,0),r=this.battleCam.camSide?this.battleCam.camSide.clone():new k(0,0,-1),a=this.battleCam.fightDir?this.battleCam.fightDir.clone():new k(1,0,0),o=Math.min(t.length,8),l=o>5?.36:.44,c=l*1.38,h=s.clone().addScaledVector(r,1.15),u=performance.now();for(let d=0;d<o;d++){const f=t[d],g=(d-(o-1)/2)*c,_=h.clone().addScaledVector(a,g);_.y=ai/2+l/2+.04;const m=new hn(l,l,l),p=ph.map(M=>{const v=fh(M,"normal");return new _e({map:v,emissive:16777215,emissiveMap:v,emissiveIntensity:.32,roughness:.32,metalness:.05})}),x=new Yt(m,p);x.castShadow=!0;const b=_.clone();b.y+=2.1+d%3*.25,b.addScaledVector(r,-.5),x.position.copy(b);const y=Math.atan2(r.x,r.z)+(Math.random()-.5)*.22,C=jx(f.val,y),T=f.crit?16436245:f.hit?2278750:6583435,A=new Be({color:T,transparent:!0,opacity:0,side:Ae}),P=new Yt(new _s(l*.56,l*.84,24),A);P.rotation.x=-Math.PI/2,P.position.set(_.x,ai/2+.025,_.z),this.battleDiceGroup.add(x,P),this.battleDice.push({mesh:x,halo:P,haloMat:A,d:f,startPos:b,landPos:_,targetQuat:C,t0:u+d*40,dur:Math.max(480,n-d*40),spin:new k((Math.random()>.5?1:-1)*(10+Math.random()*6),(Math.random()>.5?1:-1)*(8+Math.random()*5),(Math.random()>.5?1:-1)*(9+Math.random()*6)),settled:!1})}}settleOneDie(t){if(t.settled)return;t.settled=!0,t.mesh.position.copy(t.landPos),t.mesh.quaternion.copy(t.targetQuat);const e=t.d.crit?"crit":t.d.hit?"hit":"miss",n=ph.indexOf(t.d.val);n>=0&&Array.isArray(t.mesh.material)&&(t.mesh.material[n].map=fh(t.d.val,e),t.mesh.material[n].emissiveMap=t.mesh.material[n].map,t.mesh.material[n].emissive=new Gt(16777215),t.mesh.material[n].emissiveIntensity=.42,t.mesh.material[n].needsUpdate=!0),t.haloMat.opacity=t.d.hit?.92:.45}skipBattleDice(){for(const t of this.battleDice)this.settleOneDie(t)}updateBattleDice(t){for(const e of this.battleDice){if(e.settled)continue;const n=t-e.t0;if(n<0)continue;const s=Math.min(1,n/e.dur);if(s>=1){this.settleOneDie(e);continue}const r=1-Math.pow(1-s,2.2);e.mesh.position.x=e.startPos.x+(e.landPos.x-e.startPos.x)*r,e.mesh.position.z=e.startPos.z+(e.landPos.z-e.startPos.z)*r;let a=0;if(s<.52){const l=s/.52;a=(1-l*l)*2.1}else if(s<.8){const l=(s-.52)/.28;a=Math.sin(l*Math.PI)*.62}else{const l=(s-.8)/.2;a=Math.sin(l*Math.PI)*.16}e.mesh.position.y=e.landPos.y+a;const o=new Fn().setFromEuler(new xn(e.spin.x*s,e.spin.y*s,e.spin.z*s));if(s<.72)e.mesh.quaternion.copy(o);else{const l=(s-.72)/.28;e.mesh.quaternion.copy(o).slerp(e.targetQuat,l*l*(3-2*l))}}}animate(){requestAnimationFrame(()=>this.animate());const t=Math.min(this.clock.getDelta(),.05),e=this.clock.elapsedTime;this.updateAmbientEffects&&this.updateAmbientEffects(e);for(const s of this.animatedUnits)if(s.type==="flyer")s.obj.position.y=s.baseY+Math.sin(e*3+s.phase)*.08,s.wL.rotation.z=s.wLz+Math.sin(e*6.5+s.phase)*.22,s.wR.rotation.z=s.wRz-Math.sin(e*6.5+s.phase)*.22;else if(s.type==="spin")s.obj.rotation.y=e*1.4+s.phase;else if(s.type==="pulse"){const r=1+Math.sin(e*4.5+s.phase)*.08;s.obj.scale.set(r,r,1)}for(const s of this.animatedStack)s.orb.rotation.y=e*2.5+s.phase,s.ring.rotation.z=-e*1.8;for(let s=this.vfxParticles.length-1;s>=0;s--){const r=this.vfxParticles[s];r.life-=t,r.mesh.position.x+=r.vx*t,r.mesh.position.y+=r.vy*t,r.mesh.position.z+=r.vz*t,r.vy-=6.5*t,r.mesh.material.opacity=Math.max(0,r.life/.65),r.life<=0&&(this.vfxGroup.remove(r.mesh),r.mesh.material.dispose(),this.vfxParticles.splice(s,1))}for(const s of this.leylineRefs){s.crystalOrbit.rotation.y=e*(s.lastOwner!==null?1.5:.75);for(const r of s.crystals)r.mesh.position.y=.42+Math.sin(e*2.6+r.phase)*.07,r.mesh.rotation.y=e*1.8+r.phase;if(s.lastOwner!==null){const r=e*.85%1,a=.9+r*.55;s.pulseRing.scale.set(a,a,1),s.pulseRing.position.y=.03+r*.55,s.pulseMat.opacity=(1-r)*.75}else s.pulseMat.opacity=0}const n=performance.now();if(this.updateSpentVisuals(),this.battleCam.active&&this.applyBattleFacing(),this.battleCam.camTween){const s=this.battleCam.camTween,r=Math.min(1,(n-s.t0)/s.dur);s.update(r),r>=1&&(this.battleCam.camTween=null,s.done&&s.done())}this.battleDice.length>0&&this.updateBattleDice(n),this.updateFxTweens(),!this.battleCam.active&&!this.battleCam.camTween&&this.controls.update(),this.renderer.render(this.scene,this.camera)}}const xu=[{icon:"🏰",title:"Two Citadels, 20 HP each",text:"Your blue Citadel is at the bottom, Vex's red Citadel is at the top. Destroy the enemy Citadel to win."},{icon:"✨",title:"Play Conduits, cast with Spark",text:"In a Main Phase, tap a Conduit in your hand to preview and play it (one Conduit per turn). Conduits give you Spark to deploy Champions and cast Surges or Rites."},{icon:"💎",title:"Fight for the Wellsprings",text:"The two glowing crystal hexes on the flanks are Wellsprings. Hold one with a Champion at the start of your turn for +1 bonus Spark (up to +2 for both)."},{icon:"🛡️",title:"Deploy near your Citadel",text:"Deploy Champions onto a glowing empty hex within 2 hexes of your Citadel. New Champions are Unsettled until your next turn, unless they have Swift."},{icon:"👣",title:"Move up to 2 hexes",text:"In the Move phase, tap one of your Ready Champions, then a glowing hex. Ground units stop for Lock-In when stepping next to an enemy; Soar and Blink bypass it."},{icon:"⚔️",title:"Declare attackers",text:"In Combat, tap your Champions to declare attacks, then press Confirm Attackers. If nobody attacks, combat is skipped."},{icon:"🛡️",title:"Defender assigns blockers",text:"After attackers are confirmed, the defender can block. A blocked attack hits the blocker instead of its target. When Vex attacks, you choose the blocks."},{icon:"🎲",title:"3D battle dice & Shatters",text:"Each fight zooms in and rolls 1d6 per Might. Melee hits on 3+, a 2-hex Charge hits on 2+, and Volley shots hit on 4+. Every 6 is a Shatter for 2 damage."},{icon:"🔁",title:"You're ready for Shardreach!",text:"Each turn goes Main 1 → Move → Combat → Main 2, then Vex takes a turn. Pick any of the 5 mono-faction Orders from Decks, or replay this tutorial anytime."}],yu="hexmagic.tutorialSeen",Zx=i=>i.replace(/^\[T\d+\]\s*/,"");function Jx(i,t){for(let e=0;e<=t.length;e++){const n=t.slice(e);if(n.length<=i.length&&n.every((s,r)=>s===i[r]))return t.slice(0,e).reverse()}return[]}function Us(i){return{log:i.log.slice(),units:i.units.map(t=>({id:t.id,name:t.card.name,owner:t.owner,c:t.c,r:t.r,tapped:t.tapped})),stack:i.stack.map(t=>({id:t.id,caster:t.caster,name:t.card.name,type:t.card.type,target:t.target?{...t.target}:null})),attacks:(i.combat&&i.combat.attacks||[]).map(t=>({attackerId:t.attackerId,blockerId:t.blockerId,target:{...t.target}})),active:i.activePlayer,phase:i.phase,turn:i.turn,hp:i.players.map(t=>t.hp)}}function bu(i){return i===0?"your Citadel":"Vex's Citadel"}function ms(i,t,e){const n=i.players[0].tower,s=i.players[1].tower;if(t===n.c&&e===n.r)return"on your Citadel";if(t===s.c&&e===s.r)return"on Vex's Citadel";if(jn.some(o=>o.c===t&&o.r===e))return"on a Wellspring";const r=bt({c:t,r:e},n),a=bt({c:t,r:e},s);return a===1?"right next to Vex's Citadel":r===1?"right next to your Citadel":a===2?"near Vex's Citadel":r===2?"near your Citadel":"in the middle of the board"}function wu(i,t){for(const e of i){const n=e.find(t);if(n)return n}return null}function Qx(i,t,e,n){const s=t&&t.target;if(!s)return{words:"",hexes:[]};if(s.kind==="tower")return{words:"targeting "+bu(s.owner??(s.c===i.players[0].tower.c&&s.r===i.players[0].tower.r?0:1)),hexes:[[s.c,s.r]]};if(s.kind==="unit"||s.unitId!=null){const r=wu([n.units,e.units],o=>o.id===s.unitId);return{words:"targeting "+(r?(r.owner===0?"your ":"its own ")+r.name:"a unit"),hexes:[[s.c,s.r]]}}if(s.kind==="stack"){const r=e.stack[e.stack.length-1];return{words:r?"to counter "+r.name:"to counter a spell",hexes:[]}}return s.kind==="hex"&&(t.type==="champion"||t.type==="pillar"||t.type==="boon")?{words:"",hexes:[[s.c,s.r]]}:s.kind==="hex"?{words:"aimed at a spot "+ms(i,s.c,s.r),hexes:[[s.c,s.r]]}:{words:"",hexes:[]}}function ty(i,t,e={}){const n=Us(i),s=Jx(t.log,n.log).map(Zx),r=[],a=[n.units,t.units],o=(u,d)=>wu(a,f=>f.name===u&&(d==null||f.owner===d)),l=u=>u?[[u.c,u.r]]:[];let c=t.active===1?"gb":"you";for(const u of s){const d=u;let f;if(f=d.match(/^(.+) played (.+) \((\d+) lands\)\.$/)){if(f[1]!=="Vex")continue;r.push({by:"gb",text:"Vex played a land: "+f[2]+" ("+f[3]+" land"+(f[3]==="1"?"":"s")+" now).",hexes:[],kind:"land"})}else if(f=d.match(/^Vex tapped (.+) for \+1 mana\.$/)){const g=o(f[1],1);r.push({by:"gb",text:"Vex tapped "+f[1]+" for +1 Spark.",hexes:l(g),kind:"mana"})}else if(f=d.match(/^(.+) cast (.+) → onto The Weave!$/)){if(f[1]!=="Vex")continue;const g=n.stack.find(m=>m.caster===1&&m.name===f[2])||t.stack.find(m=>m.caster===1&&m.name===f[2]),_=Qx(i,g,t,n);r.push({by:"gb",text:"Vex cast "+f[2]+(_.words?" "+_.words:"")+".",hexes:_.hexes,kind:"cast"})}else if(f=d.match(/^(.+) countered (.+)!$/))r.push({by:"gb",text:f[1]+" countered "+f[2]+", so "+f[2]+" did nothing.",hexes:[],kind:"spell"});else if(f=d.match(/^(.+) deployed at \((\d+),(\d+)\)\.$/)){const g=+f[2]-1,_=+f[3]-1,m=n.units.find(p=>p.c===g&&p.r===_);if(m&&m.owner!==1)continue;r.push({by:"gb",text:"Vex deployed "+f[1]+" "+ms(i,g,_)+".",hexes:[[g,_]],kind:"deploy"})}else if(f=d.match(/^Vex drew a card from (.+)\.$/))r.push({by:"gb",text:"Vex drew a card from "+f[1]+".",hexes:[],kind:"minor"});else if(f=d.match(/^(.+) resolved as a 3D (Relic|Shrine)!$/)){const g=n.units.find(_=>_.name===f[1]&&_.owner===1);if(!g&&!t.stack.some(_=>_.name===f[1]&&_.caster===1))continue;r.push({by:"gb",text:"Vex put "+f[1]+" ("+f[2]+") on the board"+(g?" "+ms(i,g.c,g.r):"")+".",hexes:l(g),kind:"deploy"})}else if(f=d.match(/^(.+) resolved (.+) \(drew (\d+)\)\.$/)){if(f[1]!=="Vex")continue;r.push({by:"gb",text:f[2]+" resolved: Vex drew "+f[3]+" card"+(f[3]==="1"?"":"s")+".",hexes:[],kind:"spell"})}else if(f=d.match(/^(.+) got \+(\d+)\/\+(\d+)!$/)){const g=o(f[1]);r.push({by:"gb",text:f[1]+" got +"+f[2]+"/+"+f[3]+".",hexes:l(g),kind:"spell"})}else if(f=d.match(/^(.+) enchanted (.+) \(/)){const g=o(f[2]);r.push({by:"gb",text:f[1]+" enchanted "+f[2]+".",hexes:l(g),kind:"spell"})}else if(f=d.match(/^(.+) was Pacified!$/)){const g=o(f[1]);r.push({by:"gb",text:f[1]+" was Pacified and can't attack or block.",hexes:l(g),kind:"spell"})}else if(f=d.match(/^(.+) removed (.+)!$/)){const g=t.units.find(_=>_.name===f[2]);r.push({by:"gb",text:f[1]+" removed "+f[2]+" from the board.",hexes:l(g),kind:"spell"})}else if(f=d.match(/^(.+) dealt (\d+) damage to (.+)'s Tower \((\d+) HP\)!$/)){const g=f[3]==="You"?0:1,_=i.players[g].tower;r.push({by:"gb",text:f[1]+" dealt "+f[2]+" damage to "+bu(g)+" ("+f[4]+" HP left).",hexes:[[_.c,_.r]],kind:"damage"})}else if(f=d.match(/^(.+) burned (.+) for (\d+) \(destroyed\)!$/)){const g=t.units.find(_=>_.name===f[2]);r.push({by:"gb",text:f[1]+" burned "+f[2]+" for "+f[3]+" and destroyed it.",hexes:l(g),kind:"damage"})}else if(f=d.match(/^(.+) dealt (\d+) to (.+)\.$/)){const g=o(f[3]);r.push({by:"gb",text:f[1]+" dealt "+f[2]+" damage to "+f[3]+".",hexes:l(g),kind:"damage"})}else if(f=d.match(/^(.+) blasted radius (\d+) at \((\d+),(\d+)\) — (\d+) units destroyed!$/)){const g=+f[3]-1,_=+f[4]-1;r.push({by:"gb",text:f[1]+" blasted the area "+ms(i,g,_)+": "+f[5]+" unit"+(f[5]==="1"?"":"s")+" destroyed.",hexes:[[g,_]],kind:"damage"})}else if(f=d.match(/^(.+) moved to \((\d+),(\d+)\)( \[CHARGED!\])?\.$/)){const g=+f[2]-1,_=+f[3]-1,m=n.units.find(A=>A.c===g&&A.r===_&&A.name===f[1]);if(m&&m.owner!==1)continue;const p=m?t.units.find(A=>A.id===m.id):t.units.find(A=>A.name===f[1]&&A.owner===1),x=p?ms(i,p.c,p.r):null,b=ms(i,g,_),y=A=>A.startsWith("near ")?"a spot "+A:A.startsWith("on ")?"a hex "+A:A.startsWith("in ")?A.slice(3):A;let C="Vex moved "+f[1]+(x&&x!==b?" from "+y(x):"")+" to "+y(b)+".";f[4]&&(C+=" It charged!");const T=[[g,_]];p&&T.push([p.c,p.r]),r.push({by:"gb",text:C,hexes:T,from:p?[p.c,p.r]:null,kind:"move"})}else if(f=d.match(/^(.+) attacks (.+) \(declared\)\.$/)){const g=n.attacks.find(x=>{const b=n.units.find(y=>y.id===x.attackerId);return b&&b.name===f[1]}),_=o(f[1]);if(_&&_.owner!==1&&t.active!==1)continue;const m=f[2]==="Your Tower"?"your Citadel":f[2],p=l(_);g&&p.push([g.target.c,g.target.r]),r.push({by:"gb",text:"Vex's "+f[1]+" declared an attack on "+m+".",hexes:p,kind:"attack"})}else if(!/assign blockers\.$/.test(d))if(f=d.match(/^(.+)'s attack on (.+) fizzled/))r.push({by:t.active===1?"gb":"you",text:f[1]+"'s attack on "+f[2]+" fizzled because the target was already destroyed.",hexes:[],kind:"minor"});else if(f=d.match(/^🛡 (.+) blocks (.+)!/)){const g=o(f[1]),_=o(f[2]),m=g&&g.owner===1?"Vex's ":"Your ";r.push({by:g&&g.owner===1?"gb":"you",text:m+f[1]+" blocks "+f[2]+", so the attack hits "+f[1]+" instead.",hexes:[...l(g),...l(_)],kind:"block"})}else if(f=d.match(/^(.+?) (CHARGED )?attacked (.+) for (\d+) dmg \((\d+) HP left\)!$/)){const g=o(f[1]),_=f[3]==="Your Tower"?"your Citadel":f[3],m=l(g),p=f[3]==="Your Tower"?i.players[0].tower:f[3]==="Vex's Citadel"?i.players[1].tower:null;p&&m.push([p.c,p.r]);const x=g?g.owner===1?"Vex's ":"Your ":"";r.push({by:g?g.owner===1?"gb":"you":"gb",text:x+f[1]+(f[2]?" charged and":"")+" hit "+_+" for "+f[4]+" damage ("+f[5]+" HP left).",hexes:m,kind:"damage"})}else if(f=d.match(/^(.+?) (CHARGED )?hit (.+) for (\d+)( \(Deathtouch!\))?( \| Counter: (\d+))?$/)){const g=o(f[1]),_=o(f[3]);let p=(g?g.owner===1?"Vex's ":"Your ":"")+f[1]+(f[2]?" charged and":"")+" hit "+f[3]+" for "+f[4]+" damage"+(f[5]?" (Deathtouch)":"")+".";f[7]!=null&&(p+=" "+f[3]+" struck back for "+f[7]+"."),r.push({by:g?g.owner===1?"gb":"you":"gb",text:p,hexes:[...l(g),...l(_)],kind:"damage"})}else(f=d.match(/^(.+) was felled!$/))?r.push({by:c,text:f[1]+" was felled.",hexes:[],kind:"damage"}):(f=d.match(/^(.+) fell to the counter-strike!$/))?r.push({by:c,text:f[1]+" fell to the counter-strike.",hexes:[],kind:"damage"}):(f=d.match(/^Overrun dealt (\d+) excess damage to (.+)'s Tower \((\d+) HP\)!$/))?r.push({by:c,text:"Overrun dealt "+f[1]+" extra damage to "+(f[2]==="You"?"your":f[2]+"'s")+" Tower ("+f[3]+" HP left).",hexes:[],kind:"damage"}):(f=d.match(/^Vex gained \+(\d+) Wellspring Spark!$/))?r.push({by:"gb",text:"Vex gained +"+f[1]+" Spark from a Wellspring.",hexes:jn.map(g=>[g.c,g.r]),kind:"minor"}):/WINS!|decked out/.test(d)&&r.push({by:/^You /.test(d.replace(/🏆\s*/,""))?"you":"gb",text:d.replace(/🏆\s*/,""),hexes:[],kind:"damage"})}{let u=t.active===1?"gb":"you";for(const d of r)if(d.kind!=="block"){if(/ was destroyed/.test(d.text)||/^Overrun/.test(d.text)){d.by=u;continue}(d.kind==="damage"||d.kind==="attack")&&(u=d.by)}}const h=r.some(u=>u.kind!=="minor");return{events:r,meaningful:h,after:n,phaseChanged:n.phase!==t.phase||n.active!==t.active}}Gu(yf);let E=null,Rt=null,we=null,wa=null,be=null,sn=null,Ni=[],Me=null,Ft=null,Yr=na(ui[Th]),qr=na(ui[Ah]),Qs="ai";const N=i=>document.getElementById(i);function Un(){Ni=[]}function mi(){!E||E.winner!==null||E.mode==="ai"&&E.activePlayer!==0||(Ni.push(E.snapshot()),Ni.length>20&&Ni.shift())}function mh(){if(Ni.length===0||!E)return;sn&&clearTimeout(sn),Me=null,we=null,be=null,Ft=null;const i=Ni.pop();E.restore(i),yi(),tn(!1),Pt()}function po(i,t,e){sn&&clearTimeout(sn),we=null,be=null,Me=null,Ft=null,Un(),E=new Pf(i,t,e),Ay(),N("victory-modal").classList.add("hidden"),xy(),da=!1,Es=null,tn(!1),N("p1-name").textContent=e==="ai"?"You":"Player 1",N("p2-name").textContent=e==="ai"?"Vex":"Player 2",Mu(),Pt()}function Ul(){return!!E&&E.winner===null&&E.phase==="COMBAT"&&E.combatStep()==="block"}function Jn(){return Ul()&&!E.defenderIsAi()}function Qn(){return E.declaredAttacks()}function Bs(){return Jn()?E.defenderIdx():E.mode==="ai"?0:E.stack.length>0?E.priorityPlayer:E.activePlayer}function Mu(){const i=new Set;for(const t of E.players)for(const e of t.hand)i.add(e.name);for(const t of E.units)i.add(t.card.name);i.forEach(t=>{gi(t)||fetchScryfallCard(t).then(()=>Nl())})}function ey(){const i={},t=Bs();if(we!==null){const e=E.players[t].hand[we];if(e&&e.type!=="conduit"){const n=E.getValidSpellTargets(t,e);for(const s of n)if(s.c!=null){const r=e.type==="champion"||e.type==="pillar"?"deploy":"spell";i[`${s.c},${s.r}`]=r}}return i}if(Ul()){const e=Qn();for(const n of e){const s=E.units.find(r=>r.id===n.attackerId);if(s&&(i[`${s.c},${s.r}`]="attacker"),i[`${n.target.c},${n.target.r}`]="target",n.blockerId!=null){const r=E.units.find(a=>a.id===n.blockerId);r&&(i[`${r.c},${r.r}`]="blocking")}}if(Jn())if(Ft&&Ft.kind==="blocker"){const n=E.units.find(s=>s.id===Ft.id);n&&(i[`${n.c},${n.r}`]="selected");for(const s of E.legalBlocksFor(Ft.id)){const r=E.units.find(a=>a.id===s);r&&(i[`${r.c},${r.r}`]="blockable")}}else if(Ft&&Ft.kind==="attacker"){const n=E.units.find(s=>s.id===Ft.id);n&&(i[`${n.c},${n.r}`]="selected");for(const s of E.legalBlockersFor(Ft.id)){const r=E.units.find(a=>a.id===s);r&&!e.some(a=>a.blockerId===s)&&(i[`${r.c},${r.r}`]="blocker")}}else for(const n of E.units)n.owner===E.defenderIdx()&&(e.some(s=>s.blockerId===n.id)||E.legalBlocksFor(n.id).length>0&&(i[`${n.c},${n.r}`]="blocker"));return i}if(E.phase==="COMBAT"&&E.combatStep()==="declare")for(const e of Qn()){const n=E.units.find(s=>s.id===e.attackerId);n&&(i[`${n.c},${n.r}`]="declared"),i[`${e.target.c},${e.target.r}`]||(i[`${e.target.c},${e.target.r}`]="target")}if(be!==null){const e=E.units.find(n=>n.id===be);if(e&&(i[`${e.c},${e.r}`]="selected",e.owner===E.activePlayer&&E.stack.length===0&&(E.mode!=="ai"||e.owner===0))){if(E.phase==="MOVE")for(const n of E.getReachableHexes(e))i[`${n.c},${n.r}`]="move";else if(E.phase==="COMBAT")for(const n of E.getAttackableTargets(e))i[`${n.c},${n.r}`]="attack"}}return Ry(i),i}function gh(i,{urgent:t=!1,actions:e=[]}={}){const n=N("hint-banner"),s=N("hint-text"),r=N("hint-actions");if(!i){n.classList.add("hidden"),n.classList.remove("urgent"),r.innerHTML="";return}s.textContent=i,n.classList.toggle("urgent",t),r.innerHTML="";for(const a of e){const o=document.createElement("button");o.className=a.cls||"btn-accent",o.textContent=a.label,o.addEventListener("click",a.onClick),r.appendChild(o)}n.classList.remove("hidden")}function ny(){if(E.winner!==null)return null;if(Me){if(Me.kind==="stack"&&E.stack.length>0){const t=E.stack[E.stack.length-1];return{text:`⚡ ${E.players[t.caster].name} cast ${t.card.name}! Tap a glowing Surge to respond, or let it resolve.`,urgent:!0,actions:[{label:"✓ Let Resolve",cls:"btn-accent",onClick:ca}]}}if(Me.kind==="before_combat")return{text:"⚡ Vex is entering Combat! Tap a glowing Surge to respond, or continue.",urgent:!0,actions:[{label:"✓ Continue",cls:"btn-accent",onClick:ca}]}}if(Jn()){const t=Qn(),e=t.filter(a=>a.blockerId!=null).length,n={label:e>0?`✓ Confirm Blocks (${e})`:"✓ No Blocks",cls:"btn-accent",onClick:Ru};let s;if(Ft&&Ft.kind==="blocker"){const a=E.units.find(o=>o.id===Ft.id);s=`🛡 Tap a glowing attacker for ${a?a.card.name:"this unit"} to block.`}else if(Ft&&Ft.kind==="attacker"){const a=E.units.find(o=>o.id===Ft.id);s=`🛡 Tap a glowing unit to block ${a?a.card.name:"this attacker"}.`}else s=`🛡 Vex declared ${t.length} attack${t.length===1?"":"s"}! Tap your glowing unit, then the attacker it blocks.`;const r=[n];return Ft&&r.push({label:"Cancel",cls:"btn-mini",onClick:()=>{Ft=null,Pt()}}),{text:s,urgent:!0,actions:r}}const i=Bs();if(we!==null){const t=E.players[i].hand[we];if(t){const e=[{label:"Cancel",cls:"btn-mini",onClick:()=>{we=null,Pt()}}];return t.effect==="counter"||t.effect==="draw"?(e.unshift({label:`Cast ${t.name}`,cls:"btn-accent",onClick:()=>Tu(i,we)}),{text:`Ready to cast ${t.name} (${t.cmc} Spark).`,actions:e}):{text:`Tap a glowing hex on the board to ${t.type==="champion"||t.type==="pillar"?"deploy":"target"} ${t.name}.`,actions:e}}}if(E.mode==="ai"&&E.activePlayer===1)return Fi?{text:`🤖 ${Fi}`}:{text:`🤖 Vex is taking its ${E.phase} phase...`};if(E.stack.length>0)return{text:`⚡ ${E.stack[E.stack.length-1].card.name} is on The Weave.`,actions:[{label:"Resolve",cls:"btn-accent",onClick:gl}]};if(E.phase==="MAIN1"||E.phase==="MAIN2"){const t=E.players[i];return!t.landPlayedThisTurn&&t.hand.some(s=>s.type==="conduit")?{text:"Tap a glowing Conduit in your hand to play it, then cast spells or advance."}:t.hand.some(s=>s.type!=="conduit"&&s.cmc<=t.mana&&E.getValidSpellTargets(i,s).length>0)?{text:"Tap a glowing card in your hand to cast it, or advance to the next phase."}:{text:E.phase==="MAIN1"?"Tap Move → to move your units.":"Tap End Turn → to pass to Vex."}}if(E.phase==="MOVE"){if(be!==null){const e=E.units.find(n=>n.id===be);if(e&&e.owner===i)return{text:`Tap a glowing blue hex to move ${e.card.name} (2 hexes = Charge 2+!).`}}const t=E.units.filter(e=>e.owner===i&&e.isCombatant&&!e.sick&&!e.tapped&&!e.pacified&&e.moveLeft>0);return t.length>0?{text:`Tap a green-ringed unit on the board to move (${t.length} ready), or tap Combat →.`}:{text:"No units left to move. Tap Combat → to attack!"}}if(E.phase==="COMBAT"){const t=E.combatStep()==="declare"?Qn():[];if(t.length>0&&E.combatStep()==="declare"){const n={label:`✓ Confirm Attackers (${t.length})`,cls:"btn-accent",onClick:Au};if(be!==null){const s=E.units.find(r=>r.id===be);if(s&&s.owner===i&&t.some(r=>r.attackerId===s.id))return{text:`${s.card.name} is declared as an attacker.`,urgent:!0,actions:[{label:"Undo this attack",cls:"btn-mini",onClick:()=>{mi(),E.undeclareAttack(s.id),be=null,Pt()}},n]};if(s&&s.owner===i&&E.getAttackableTargets(s).length>0)return{text:`Tap a red-highlighted target to attack with ${s.card.name}, or confirm your attackers.`,urgent:!0,actions:[n]}}return{text:`${t.length} attack${t.length===1?"":"s"} declared. Add more, or confirm attackers so blocks can be assigned.`,urgent:!0,actions:[n]}}if(E.combatStep()==="resolved")return{text:"Combat resolved. Tap Main 2 → to continue."};if(be!==null){const n=E.units.find(s=>s.id===be);if(n&&n.owner===i)return{text:`Tap a red-highlighted target to attack with ${n.card.name}!`}}const e=E.units.filter(n=>n.owner===i&&n.isCombatant&&!n.sick&&!n.tapped&&!n.pacified&&!n.attacked&&E.getAttackableTargets(n).length>0);return e.length>0?{text:`Tap a green-ringed unit to attack (${e.length} ready), or tap Main 2 →.`}:{text:"No attacks available. Tap Main 2 → to continue."}}return null}let oi=null,Es=null;function iy(i,t){for(let e=0;e<=t.length;e++){const n=t.slice(e);if(n.length<=i.length&&n.every((s,r)=>s===i[r]))return t.slice(0,e).reverse()}return[]}function Su(){if(!Es)return;const i=Es;Es=null,setTimeout(()=>ne.play(i),350)}function sy(){if(!E)return;const i=E.restoredAt||0,t=!oi||oi.engine!==E||oi.restored!==i,e=E.log.slice();if(t){oi={engine:E,restored:i,log:e,winner:E.winner},Es=null;return}const n=iy(oi.log,e);oi.log=e;for(const s of n)/ played .+ \(\d+ Conduits\)\.$/.test(s)?ne.play("land"):/ cast .+ onto The Weave!$/.test(s)?ne.play("cast"):/ deployed at /.test(s)?ne.play("deploy"):/ countered /.test(s)?ne.play("counter"):(/ resolved as a 3D /.test(s)||/ got \+/.test(s)||/ enchanted /.test(s)||/ was Pacified!$/.test(s))&&ne.play("spellResolve");E.winner!==null&&oi.winner===null&&(Es=(E.mode==="ai"?E.winner===0:!0)?"win":"lose",Ol()||Su()),oi.winner=E.winner}function Pt(){sy(),Py();const i=E.players[0],t=E.players[1];N("p1-hp").textContent=Math.max(0,i.hp),N("p1-mana").textContent=i.mana+"/"+rr(i).length,N("p2-hp").textContent=Math.max(0,t.hp),N("p2-mana").textContent=t.mana+"/"+rr(t).length,N("p1-pill").classList.toggle("active-turn",E.activePlayer===0),N("p2-pill").classList.toggle("active-turn",E.activePlayer===1);const e=N("p1-compact-name"),n=N("p2-compact-name");e&&(e.textContent=`${i.name} · `),n&&(n.textContent=`${t.name} · `);const s=E.mode==="ai"?E.activePlayer===0?"Your Turn":"Vex":E.players[E.activePlayer].name;N("turn-label").textContent=`Turn ${E.turn} · ${s}`;const r={MAIN1:"Main 1",MOVE:"Move",COMBAT:"Combat",MAIN2:"Main 2"},a=N("turn-compact");a&&(a.textContent=`Turn ${E.turn} · ${r[E.phase]||E.phase}`),document.querySelectorAll("#phase-pills span").forEach(d=>{d.classList.toggle("active",d.dataset.p===E.phase)});const o=Ni.length===0||E.mode==="ai"&&E.activePlayer===1||E.winner!==null;N("btn-undo").disabled=o;const l=N("m-btn-undo");l&&(l.disabled=o);const c=N("btn-next");if(Me)c.textContent=Me.kind==="stack"?"✓ Let Resolve":"✓ Continue",c.disabled=!1;else if(Jn()){const d=Qn().filter(f=>f.blockerId!=null).length;c.textContent=d>0?"✓ Confirm Blocks":"✓ No Blocks",c.disabled=!1}else if(E.phase==="COMBAT"&&E.combatStep()==="declare"&&Qn().length>0&&!(E.mode==="ai"&&E.activePlayer===1))c.textContent="✓ Confirm Attackers",c.disabled=!1;else if(E.mode==="ai"&&E.activePlayer===1)c.textContent="Vex...",c.disabled=!0;else{c.disabled=E.winner!==null;const d={MAIN1:"Move →",MOVE:"Combat →",COMBAT:"Main 2 →",MAIN2:"End Turn →"};c.textContent=E.stack.length>0?"Resolve Weave":d[E.phase]||"Next →"}const h=N("stack-panel");E.stack.length>0?(h.classList.remove("hidden"),N("stack-items").innerHTML=E.stack.slice().reverse().map((d,f)=>`<div class="stack-item">${gi(d.card.name)?`<img class="stack-art" src="${gi(d.card.name)}" alt="" data-card-art="${ke(d.card.name)}" />`:""}<strong>#${E.stack.length-f} ${d.card.name}</strong><br/><span style="color:#cbd5e1">${E.players[d.caster].name}</span></div>`).join("")):h.classList.add("hidden"),N("log-lines").innerHTML=E.log.slice(0,40).map(d=>`<div>${d}</div>`).join("");const u=ny();if(u?gh(u.text,u):gh(""),Nl(),Rt.syncState(E,ey()),E.winner!==null){sn&&clearTimeout(sn),Me=null;const d=E.players[E.winner];N("victory-title").textContent=E.mode==="ai"?E.winner===0?"🏆 You Beat Vex!":"🤖 Vex Wins!":`🏆 ${d.name} Wins!`,N("victory-sub").textContent=`Match finished on Turn ${E.turn}. Your Citadel: ${Math.max(0,i.hp)} HP · ${t.name}'s Citadel: ${Math.max(0,t.hp)} HP.`,Ol()?da=!0:N("victory-modal").classList.remove("hidden")}}function Eu(i,t){if(E.winner!==null)return!1;const e=E.players[i];return t.type==="conduit"?i===E.activePlayer&&(E.phase==="MAIN1"||E.phase==="MAIN2")&&!e.landPlayedThisTurn&&E.stack.length===0:e.mana<t.cmc||!(t.type==="surge"||(t.keywords||[]).includes("flash"))&&(i!==E.activePlayer||E.phase!=="MAIN1"&&E.phase!=="MAIN2"||E.stack.length>0)?!1:E.getValidSpellTargets(i,t).length>0}function Nl(){const i=Bs(),t=E.players[i],e=t.hand.length;ry(i,t,e);const n=N("hand-cards");n.innerHTML="";const s=e<=3?"6px":e<=5?"-14px":e<=7?"-22px":"-28px";n.style.setProperty("--mob-overlap",s),t.hand.forEach((r,a)=>{const o=Eu(i,r),l=document.createElement("div"),c=o&&Me&&r.type==="surge",h=we===a||wa===a;l.className="card-tile"+(c?" instant-ready":o?" playable":" unplayable")+(h?" selected":"");const u=a-(e-1)/2,d=Math.max(-14,Math.min(14,u*(e>5?3.2:4.2))),f=Math.min(16,Math.abs(u)*Math.abs(u)*1.15);l.style.setProperty("--fan-rot",d.toFixed(2)+"deg"),l.style.setProperty("--fan-y",f.toFixed(1)+"px"),l.style.zIndex=String(h?50+a:a+1);const g=vn[r.faction];g&&l.style.setProperty("--faction-color",g.color);const _=gi(r.name),m=r.type==="champion"?`<span class="card-pt">${r.power}/${r.toughness}</span>`:r.type==="planeswalker"?`<span class="card-pt">PW ${r.loyalty||r.toughness}</span>`:"";l.innerHTML=`
      <div class="card-top">
        <span class="card-name">${r.name}</span>
        ${r.type!=="conduit"?`<span class="card-cmc">${r.cmc}</span>`:'<span class="card-cmc card-cmc-conduit" aria-label="Conduit">◆</span>'}
      </div>
      <div class="card-art-window">
        ${_?`<img class="card-bg" src="${_}" alt="" data-card-art="${ke(r.name)}" draggable="false" />`:""}
      </div>
      <div class="card-type">${xo(r.type)}</div>
      <div class="card-foot">
        <span class="card-rules">${ke(r.text||"")}</span>
        ${m}
      </div>
    `,l.addEventListener("click",()=>ly(a)),n.appendChild(l)})}function _h(i,t){const e=rr(t),n=Math.max(0,e.length-(t.mana||0)),s=Object.values(vn).find(r=>{const a=[...t.deck||[],...t.hand||[]].find(o=>o&&o.faction);return a&&a.faction===r.id});for(e.forEach((r,a)=>{let o=i.children[a];const l=r.kind==="conduit"||r.kind==="pillar"?dr[r.name]:null,c=l?vn[l.faction]:r.kind==="conduit"?s:null,h=r.name||(r.kind==="conduit"?"Conduit":"Spark Pillar"),u=r.kind+"|"+h+"|"+((c==null?void 0:c.id)||"");if(!o||o.dataset.key!==u){const g=document.createElement("span");if(g.className="spark-pip spark-"+r.kind,g.dataset.key=u,c&&g.style.setProperty("--spark-color",c.color),l&&r.kind==="conduit"){const _=gi(l.name);_?g.innerHTML=`<img src="${_}" alt="" draggable="false" data-card-art="${ke(l.name)}" />`:g.textContent=(c==null?void 0:c.emblem)||"◆"}else g.innerHTML=r.kind==="well"?'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z" fill="currentColor"/></svg>':r.kind==="weaver"?'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 16C3 7 8 3 17 3c0 9-4 14-13 14M4 17l8-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>':r.kind==="pillar"?'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 4h10M7 5v10m6-10v10M4 16h12" fill="none" stroke="currentColor" stroke-width="2"/></svg>':"+";o?o.replaceWith(g):i.appendChild(g),o=g}const d=a<n;o.classList.toggle("is-used",d);const f=`${h}: ${d?"used":"available"}`;o.title=f,o.setAttribute("aria-label",f)});i.children.length>e.length;)i.lastElementChild.remove();i.classList.toggle("many",e.length>9),i.classList.toggle("very-many",e.length>14)}function ry(i,t,e){const n=N("hand-title");n.querySelector(".spark-summary")||(n.innerHTML=`
      <span class="spark-summary"><span class="spark-hand"></span><strong class="spark-count"></strong></span>
      <span class="spark-pips" id="spark-pips" role="group" aria-label="Your Spark sources"></span>`);const s=i===0&&E.mode==="ai"?"Hand":t.name+"'s Hand";n.querySelector(".spark-hand").textContent=`${s} ${e}`;const r=rr(t).length;n.querySelector(".spark-count").textContent=`Spark ${t.mana}/${r}`,_h(n.querySelector(".spark-pips"),t);let a=N("vex-spark-pips");a||(a=document.createElement("span"),a.id="vex-spark-pips",a.className="spark-pips",a.setAttribute("aria-label","Opponent Spark sources"),N("p2-pill").appendChild(a)),_h(a,E.players[1]),a.classList.toggle("hidden",rr(E.players[1]).length===0)}function Tu(i,t){const e=E.players[i].hand[t];e&&(e.effect==="counter"?(mi(),E.castSpell(i,t,{kind:"stack"}).ok&&(we=null,fl())):e.effect==="draw"&&(mi(),E.castSpell(i,t,{kind:"self",c:E.players[i].tower.c,r:E.players[i].tower.r}).ok&&(we=null,fl())))}function yi(){wa=null;const i=N("card-preview");i&&i.classList.add("hidden"),document.body.classList.remove("preview-open")}function ay(i,t){const e=E.players[i];if(E.mode==="ai"&&E.activePlayer===1&&!Me)return"Wait for your turn";if(t.type==="conduit")return E.phase!=="MAIN1"&&E.phase!=="MAIN2"?"Main Phase only":e.landPlayedThisTurn?"Already played a Conduit":E.stack.length>0?"Resolve The Weave first":"Not playable now";if(e.mana<t.cmc)return`Need ${t.cmc} Spark (have ${e.mana})`;const n=t.type==="surge"||(t.keywords||[]).includes("flash");return!n&&E.phase!=="MAIN1"&&E.phase!=="MAIN2"?"Main Phase only":!n&&E.stack.length>0?"Resolve The Weave first":"No valid targets"}function oy(i,t){const e=Bs();wa=t,tn(!1);const n=gi(i.name);N("cp-art-wrap").innerHTML=n?`<img class="cp-art" src="${n}" alt="${ke(i.name)}" data-card-art="${ke(i.name)}" />`:`<div class="cp-art-fallback">${ke(i.name)}</div>`,N("cp-name").textContent=i.name,N("cp-cmc").textContent=i.type==="conduit"?"CONDUIT":String(i.cmc);const s=vn[i.faction],r=document.querySelector("#card-preview .cp-card");r&&s&&(r.style.borderColor=s.color,r.style.setProperty("--faction-color",s.color));const a=N("cp-stats");a.classList.toggle("hidden",i.type!=="champion"),a.innerHTML=i.type==="champion"?`<span>Might / Vitality</span><strong>${i.power}/${i.toughness}</strong>`:"";const o=i.type==="champion"?` · ${i.power}/${i.toughness} · Mv ${i.move??2}${(i.range||1)>1?" · Rng "+i.range:""}`:"",l=(i.keywords||[]).length?` · ${Hu(i.keywords)}`:"";N("cp-sub").textContent=`${s?s.emblem+" "+i.faction+" · ":""}${xo(i.type).toUpperCase()}${o}${l}`;const c=i.flavor?`<div class="cp-flavor">“${ke(i.flavor)}”</div>`:"";N("cp-text").innerHTML=ke(i.text||"")+c;const h=N("cp-actions");if(h.innerHTML="",Eu(e,i)&&!(E.mode==="ai"&&E.activePlayer===1&&!Me)){const f=document.createElement("button");f.id="cp-btn-play",f.className="btn-primary cp-play-btn",f.type="button",f.textContent=i.type==="conduit"?"▶ Play Conduit":i.type==="champion"?"▶ Deploy Champion":i.type==="pillar"?"▶ Erect Pillar":"▶ Cast "+xo(i.type),f.onclick=()=>{yi(),i.type==="conduit"?(mi(),E.playLand(e,t).ok&&(we=null,Pt())):i.effect==="counter"||i.effect==="draw"?Tu(e,t):(be=null,we=t,Pt())},h.appendChild(f)}else{const f=document.createElement("span");f.className="cp-reason",f.textContent=ay(e,i),h.appendChild(f)}const d=document.createElement("button");d.id="cp-btn-close",d.className="btn-cancel cp-close-btn",d.type="button",d.textContent="Close",d.onclick=()=>{yi(),we===t&&(we=null),Pt()},h.appendChild(d),N("card-preview").classList.remove("hidden"),document.body.classList.add("preview-open"),Nl()}function ly(i){if(E&&E.activePlayer===0&&Vl(),E.winner!==null)return;const t=Bs(),e=E.players[t].hand[i];if(e){if(wa===i){yi(),we=null,Pt();return}be=null,oy(e,i)}}function fl(){if(tn(!1),Me){const i=Me.kind;Me=null,E.mode==="ai"&&E.aiMayRespondToStack(1)&&Un(),Pt(),cy(i);return}if(E.mode==="ai"){const i=Us(E);if(E.aiMayRespondToStack(1)){ur(i,{defense:!0}),Un(),Pt(),E.getPlayableInstants(0).length>0?(Me={kind:"stack"},Pt()):sn=setTimeout(()=>{for(;E.stack.length>0&&E.winner===null;)E.resolveTopOfStack();Pt()},750);return}Pt(),sn=setTimeout(()=>{E.stack.length>0&&E.winner===null&&(E.resolveTopOfStack(),Pt())},420)}else Pt()}function cy(i){sn=setTimeout(()=>{for(;E.stack.length>0&&E.winner===null;)E.resolveTopOfStack();Pt(),E.winner===null&&E.mode==="ai"&&E.activePlayer===1&&Cn()},650)}function ca(){if(!Me)return;const i=Me.kind;if(Me=null,we=null,i==="stack"){for(;E.stack.length>0&&E.winner===null;)E.resolveTopOfStack();Pt(),E.winner===null&&E.mode==="ai"&&E.activePlayer===1&&Cn()}else i==="before_combat"&&(Pt(),E.winner===null&&E.mode==="ai"&&E.activePlayer===1&&Cn())}function hy(i,t){if(E&&E.activePlayer===0&&Vl(),E.winner!==null)return;const e=Bs();if(we!==null){const s=E.players[e].hand[we],a=E.getValidSpellTargets(e,s).find(o=>o.c===i&&o.r===t);if(a){mi(),E.castSpell(e,we,a).ok&&(we=null,fl());return}else{we=null,Pt();return}}if(Ul()){if(Jn())uy(i,t);else{const s=E.getUnitAt(i,t);s&&Ts(s)}return}if(E.mode==="ai"&&E.activePlayer===1){yi();const s=E.getUnitAt(i,t);s?Ts(s):jn.some(r=>r.c===i&&r.r===t)&&vh(i,t);return}if(be!==null&&E.stack.length===0){const s=E.units.find(r=>r.id===be);if(s&&s.owner===E.activePlayer){if(E.phase==="MOVE"){if(E.getReachableHexes(s).find(a=>a.c===i&&a.r===t)){mi(),E.moveUnit(s.id,i,t),s.moveLeft<=0&&(be=null),Pt();return}}else if(E.phase==="COMBAT"&&E.combatStep()==="declare"){const r=E.getAttackableTargets(s).find(a=>a.c===i&&a.r===t);if(r){mi(),E.declareAttack(s.id,r),be=null,tn(!1),Pt();return}}}}yi();const n=E.getUnitAt(i,t);n?(be=n.id,Ts(n),Pt()):jn.some(s=>s.c===i&&s.r===t)?(be=null,vh(i,t),Pt()):(be=null,tn(!1),Pt())}function uy(i,t){const e=E.defenderIdx(),n=Qn(),s=E.getUnitAt(i,t),r=s?n.find(a=>a.attackerId===s.id):null;if(Ft&&Ft.kind==="blocker"){if(r&&E.legalBlocksFor(Ft.id).includes(r.attackerId)){E.assignBlock(Ft.id,r.attackerId),Ft=null,Pt();return}}else if(Ft&&Ft.kind==="attacker"&&s&&s.owner===e&&E.legalBlocksFor(s.id).includes(Ft.id)){E.assignBlock(s.id,Ft.id),Ft=null,Pt();return}if(s&&s.owner===e){if(n.find(o=>o.blockerId===s.id)&&!(Ft&&Ft.kind==="blocker"&&Ft.id===s.id)){E.unassignBlock(s.id),Ft=null,Pt();return}if(E.legalBlocksFor(s.id).length>0){Ft=Ft&&Ft.kind==="blocker"&&Ft.id===s.id?null:{kind:"blocker",id:s.id},Ts(s),Pt();return}}if(r){Ft=Ft&&Ft.kind==="attacker"&&Ft.id===s.id?null:{kind:"attacker",id:r.attackerId},Ts(s),Pt();return}Ft=null,s?Ts(s):tn(!1),Pt()}function Fl(i){for(const t of i||[])py(t)}function Au(){if(!E||E.phase!=="COMBAT"||E.combatStep()!=="declare"||E.mode==="ai"&&E.activePlayer!==0||E.stack.length>0||Qn().length===0)return;be=null,we=null,tn(!1);const i=Us(E),t=E.finishDeclarations();ur(i,{defense:!0}),t.waitingForBlocks||Un(),Pt(),t.waitingForBlocks||Fl(t.rolls)}function Ru(){if(!Jn())return;Ft=null,be=null,tn(!1);const i=Us(E),t=E.confirmBlocks();ur(i),Un(),Pt(),Fl(t.rolls),E.winner===null&&E.mode==="ai"&&E.activePlayer===1&&Cn()}function tn(i){N("inspector").classList.toggle("hidden",!i),document.body.classList.toggle("insp-open",!!i)}function Ts(i){const t=gi(i.card.name);N("insp-img-wrap").innerHTML=t?`<img src="${t}" alt="${ke(i.card.name)}" data-card-art="${ke(i.card.name)}" />`:"";const e=E.getUnitPower(i),n=E.getUnitToughness(i),s=[i.sick?"Unsettled":"Ready",i.tapped?"Spent":null,i.pacified?"Pacified":null,i.movedDist>=2?"CHARGED (2+)":null].filter(Boolean).join(" · "),r=i.isCombatant&&jn.some(l=>l.c===i.c&&l.r===i.r);N("insp-meta").innerHTML=`
    <strong>${i.card.name}</strong> <span class="insp-sub">(${E.players[i.owner].name})</span><br/>
    ${i.isCombatant?`<strong>${e}/${n-i.damage}</strong> · Move ${i.moveLeft}/${i.move} · Range ${i.range} · `:""}<em>${s}</em>
    ${r?'<br/><span class="insp-ley">💎 Holding Wellspring (+1 Spark at turn start)</span>':""}
  `;const a=N("insp-actions");a.innerHTML="",i.owner===E.activePlayer&&(E.mode!=="ai"||i.owner===0)&&!i.sick&&!i.tapped&&i.pacified;const o=document.createElement("button");o.className="btn-cancel",o.type="button",o.textContent="Close",o.onclick=()=>{be=null,tn(!1),Pt()},a.appendChild(o),tn(!0)}function vh(i,t){const e=E.units.find(a=>a.isCombatant&&a.c===i&&a.r===t),n=e?`Controlled by ${E.players[e.owner].name} (+1 Spark at turn start)`:"Uncontrolled — move a Champion here to claim it!";N("insp-img-wrap").innerHTML='<div class="insp-ley-icon">💎</div>',N("insp-meta").innerHTML=`
    <strong>💎 Wellspring (Spark Well)</strong><br/>
    Stand a Champion here at the start of your turn for <strong>+1 bonus Spark</strong> (+2 for both).<br/>
    <span class="insp-ley">${n}</span>
  `;const s=N("insp-actions");s.innerHTML="";const r=document.createElement("button");r.className="btn-cancel",r.type="button",r.textContent="Close",r.onclick=()=>{tn(!1),Pt()},s.appendChild(r),tn(!0)}const pl=850,xh=750,dy=1250;let Nn=[],Le=null;function fy(i){const t={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]},e=new Set(t[i]||[]);let n="";for(let s=0;s<9;s++)n+='<i class="'+(e.has(s)?"on":"")+'"></i>';return n}function Di(i,t){return i.dice.map(e=>{const n=t?e.val:1+Math.floor(Math.random()*6),s=t?e.crit?"crit":e.hit?"hit":"miss":"rolling",r=t?e.crit?"SHATTER":e.hit?"HIT":"MISS":"&nbsp;";return'<span class="die-wrap"><span class="die '+s+'"><span class="pips">'+fy(n)+"</span><b>"+n+'</b></span><span class="die-label '+(t?s:"")+'">'+r+"</span></span>"}).join("")}function ha(i){return!i||!i.dice||i.dice.length===0?"":i.dice.map(t=>{const e=t.crit?"crit":t.hit?"hit":"miss",n=t.crit?"SHATTER":t.hit?"HIT":"MISS";return'<span class="b-pill '+e+'"><strong>'+t.val+"</strong> "+n+"</span>"}).join("")}function yh(i){return i.isRanged?"Ranged · Hits on 4+":i.charged?"Charge! Melee · Hits on 2+":"Melee · Hits on 3+"}function Xn(i){const t=i.dice.length;if(t===0)return"No dice (0 Power)";let n=(i.hits||0)+" of "+t+" hit · <strong>"+i.dmg+" damage</strong>";return i.crits&&(n+=" · "+i.crits+" Shatter"+(i.crits>1?"s":"")+" (6 = 2 dmg)"),i.lethal&&(n+=" · ☠ Deathtouch!"),n}function zi(i,t,e,n,s,r,a=""){const o=N(i);if(!o)return;const l=r>0?Math.max(0,Math.min(100,Math.round(s/r*100))):0,c=e===0?"p-you":"p-vex",h=e===0?E.mode==="ai"?"YOU":"P1":E.mode==="ai"?"VEX":"P2";o.className="battle-plate "+c;const u=gi(t);o.classList.toggle("has-art",!!u),o.innerHTML=(u?'<img class="bp-art" src="'+u+'" alt="" data-card-art="'+ke(t)+'" />':"")+'<div class="bp-top"><span class="bp-who">'+h+"</span>"+(a?'<span class="bp-badge">'+ke(a)+"</span>":"")+'</div><div class="bp-name">'+ke(t)+'</div><div class="bp-bar-wrap"><div class="bp-bar" style="width:'+l+'%"></div></div><div class="bp-stats"><span>♥ '+Math.max(0,s)+"/"+r+"</span>"+(n>0?"<span>⚔ "+n+"</span>":"")+"</div>"}function Ol(){return!!Le||Nn.length>0}function py(i){i&&(Nn.push(i),Le||Cu())}function Bl(i){if(i){for(const t of i.timers)clearInterval(t),clearTimeout(t);i.timers=[]}}function my(i){const t=Rt&&i.fxId!=null?Rt.pendingAttacks.get(i.fxId):null,e=t?t.ev:null,n=[];return((e?e.defDied:i.targetKind==="unit"&&i.targetHpAfter<=0)||i.targetKind==="tower"&&i.targetHpAfter<=0)&&n.push(i.targetName),(e?e.attDied:i.counterRoll&&i.attackerHpAfter<=0)&&n.push(i.attackerName),n}function gy(i,t){const e=Rt&&i.fxId!=null?Rt.pendingAttacks.get(i.fxId):null,n=e?e.ev:_y(i);Rt&&n&&Rt.releaseBattleDeaths(n),N("battle-result").textContent="☠ "+t.map(s=>s+" was destroyed").join(" · "),N("battle-pills").innerHTML="",t.includes(i.targetName)&&zi("battle-def-plate",i.targetName,i.targetOwner??1-i.attackerOwner,i.targetPower??0,0,i.targetMaxHp??20,"☠ DESTROYED"),i.counterRoll&&t.includes(i.attackerName)&&i.attackerHpAfter<=0&&(i.charged||i.isRanged,zi("battle-att-plate",i.attackerName,i.attackerOwner,i.attackerPower??i.attRoll.dice.length,0,i.attackerMaxHp??1,"☠ DESTROYED"))}function _y(i){return Le&&Le.roll===i?Le.battleEv:null}function bh(i,t,e,n,s,r,a){const o=N(i),l=o?o.querySelector(".bp-bar"):null,c=l?l.style.width:null;zi(i,t,e,n,s,r,a);const h=o?o.querySelector(".bp-bar"):null;if(!h||c==null)return;const u=h.style.width;h.style.transition="none",h.style.width=c,h.offsetWidth,h.style.transition="width 0.55s ease-out 0.16s",h.style.width=u}function Cu(){const i=N("dice-tray"),t=N("battle-hud");if(Nn.length===0){Le=null;return}yi(),tn(!1);const e=Nn.shift(),n=!!(e.fxId!=null&&Rt&&Rt.enterBattleCamera(e.fxId)),s={roll:e,timers:[],settledAttack:!1,settledCounter:!1,battleCam:n};if(n){const c=Rt.pendingAttacks.get(e.fxId);s.battleEv=c?c.ev:null}Le=s;const r=e.attackerOwner===0?E.mode==="ai"?"You":"Player 1":E.mode==="ai"?"Vex":"Player 2",a=!!e.counterRoll;if(n&&t){i.classList.add("hidden"),document.body.classList.remove("dice-open"),document.body.classList.add("battle-open"),t.classList.remove("hidden"),t.classList.toggle("ai-roll",e.attackerOwner===1);const c=e.charged?"CHARGE 2+":e.isRanged?"RANGED 4+":"ATTACK",h=e.blocked?"🛡 BLOCKED":e.targetKind==="tower"?"CITADEL":"DEFENDER";zi("battle-att-plate",e.attackerName,e.attackerOwner,e.attackerPower??e.attRoll.dice.length,e.attackerHpBefore??1,e.attackerMaxHp??1,c),zi("battle-def-plate",e.targetName,e.targetOwner??1-e.attackerOwner,e.targetPower??0,e.targetHpBefore??20,e.targetMaxHp??20,h),N("battle-thresh").textContent=e.attackerName+" → "+e.targetName+" · "+yh(e)+" · 6 = Shatter (2 dmg)",N("battle-result").textContent=e.attackerName+" attacks "+e.targetName,N("battle-pills").innerHTML="";const u=N("btn-battle-skip");u&&(u.textContent="Skip ⏭"),Rt.clearBattleDice();const d=a?{zoom:650,intro:400,roll:850,result:500,hit:600,cRoll:700,cResult:450,cHit:550,death:750,back:650}:{zoom:750,intro:600,roll:1250,result:800,hit:1e3,cRoll:0,cResult:0,cHit:0,death:850,back:700};Rt.battleCam.returnMs=d.back;const f=my(e),g=[[d.zoom,()=>{N("battle-result").textContent=e.attackerName+" attacks "+e.targetName}],[d.intro,()=>{N("battle-result").textContent="Rolling 3D dice…",Rt.rollBattleDice(e.attRoll.dice,!1,d.roll),ne.play("diceRoll",{dur:d.roll})}],[d.roll,()=>{Rt.skipBattleDice(),s.settledAttack=!0,N("battle-result").innerHTML=Xn(e.attRoll),N("battle-pills").innerHTML=ha(e.attRoll),ne.play("diceSettle")}],[d.result,()=>{N("battle-result").innerHTML=e.attRoll.dmg>0?ke(e.attackerName)+" hits for <strong>"+e.attRoll.dmg+" damage</strong>":ke(e.attackerName)+" misses",bh("battle-def-plate",e.targetName,e.targetOwner??1-e.attackerOwner,e.targetPower??0,e.targetHpAfter??0,e.targetMaxHp??20,h),e.fxId!=null&&Rt&&Rt.onAttackDiceSettled(e.fxId)}]];a&&g.push([d.hit,()=>{N("battle-thresh").textContent="Counter-strike: "+e.targetName+" → "+e.attackerName+" · Melee · Hits on 3+",N("battle-result").textContent="Rolling counter-strike…",N("battle-pills").innerHTML="",Rt.rollBattleDice(e.counterRoll.dice,!0,d.cRoll),ne.play("diceRoll",{dur:d.cRoll})}],[d.cRoll,()=>{Rt.skipBattleDice(),s.settledCounter=!0,N("battle-result").innerHTML="Counter: "+Xn(e.counterRoll),N("battle-pills").innerHTML=ha(e.counterRoll),ne.play("diceSettle")}],[d.cResult,()=>{N("battle-result").innerHTML=e.counterRoll.dmg>0?ke(e.targetName)+" strikes back for <strong>"+e.counterRoll.dmg+" damage</strong>":ke(e.targetName)+"'s counter-strike misses",bh("battle-att-plate",e.attackerName,e.attackerOwner,e.attackerPower??e.attRoll.dice.length,e.attackerHpAfter??0,e.attackerMaxHp??1,c),e.fxId!=null&&Rt&&Rt.onCounterDiceSettled(e.fxId)}]);const _=a?d.cHit:d.hit,m=()=>{s.finalResult=!0,u&&(u.textContent=Nn.length>0?"Next ⏭":"Done ✓")};if(f.length)g.push([_,()=>{gy(e,f),m()}]),g.push([d.death,()=>ua(s,!1)]);else{const b=g[g.length-1],y=b[1];b[1]=()=>{y(),m()},g.push([_,()=>ua(s,!1)])}let p=0;const x=()=>{if(Le!==s||p>=g.length)return;const[b,y]=g[p++];s.timers.push(setTimeout(()=>{Le===s&&(y(),Le===s&&x())},b))};x();return}i.className="rolling-tray"+(e.attackerOwner===1?" ai-roll":""),document.body.classList.add("dice-open"),i.innerHTML='<div class="dice-who">'+r+' attacks</div><div class="dice-title">'+e.attackerName+" → "+e.targetName+(e.blocked?" 🛡 blocked"+(e.declaredTargetName?" (was → "+e.declaredTargetName+")":""):"")+'</div><div class="dice-thresh">'+yh(e)+' · 1d6 per Power · 6 = crit (2 dmg)</div><div class="dice-cols"><div class="dice-col"><div class="dice-row" id="dice-att-row">'+Di(e.attRoll,!1)+'</div><div class="dice-sub" id="dice-att-res">Rolling…</div></div>'+(a?'<div class="dice-counter dice-col hidden" id="dice-counter-block"><div class="dice-sub dice-counter-head">Counter-strike: '+e.targetName+' · Melee, hits on 3+</div><div class="dice-row" id="dice-ctr-row">'+Di(e.counterRoll,!1)+'</div><div class="dice-sub" id="dice-ctr-res">Rolling…</div></div>':"")+'</div><div class="dice-dismiss">Tap to dismiss</div>';const o=(c,h)=>{const u=N(c);u&&(u.innerHTML=Di(h,!1))};ne.play("diceRoll",{dur:pl});const l=setInterval(()=>o("dice-att-row",e.attRoll),90);s.timers.push(l),s.timers.push(setTimeout(()=>{clearInterval(l);const c=N("dice-att-row");c&&(c.innerHTML=Di(e.attRoll,!0));const h=N("dice-att-res");h&&(h.innerHTML=Xn(e.attRoll)),i.classList.add("settled"),s.settledAttack=!0,ne.play("diceSettle"),e.fxId!=null&&Rt&&Rt.onAttackDiceSettled(e.fxId),a?s.timers.push(setTimeout(()=>{const u=N("dice-counter-block");u&&u.classList.remove("hidden");const d=setInterval(()=>o("dice-ctr-row",e.counterRoll),90);s.timers.push(d),ne.play("diceRoll",{dur:xh}),s.timers.push(setTimeout(()=>{clearInterval(d);const f=N("dice-ctr-row");f&&(f.innerHTML=Di(e.counterRoll,!0));const g=N("dice-ctr-res");g&&(g.innerHTML="Counter: "+Xn(e.counterRoll)),s.settledCounter=!0,ne.play("diceSettle"),e.fxId!=null&&Rt&&Rt.onCounterDiceSettled(e.fxId),ml(s)},xh))},300)):ml(s)},pl))}function ml(i){i.timers.push(setTimeout(()=>ua(i,!1),dy))}function ua(i,t){if(!i||Le!==i)return;Bl(i);const e=i.roll;if(e.fxId!=null&&Rt&&Rt.finishAttackFx(e.fxId),i.battleCam&&Rt&&i.battleEv&&Rt.releaseBattleDeaths(i.battleEv),Le=null,t||Nn.length===0){N("dice-tray").classList.add("hidden"),document.body.classList.remove("dice-open");const n=N("battle-hud");n&&n.classList.add("hidden"),document.body.classList.remove("battle-open"),Rt&&Rt.exitBattleCamera(!1)}Nn.length>0?setTimeout(()=>{Le||Cu()},220):(yy(),Su())}function mo(){const i=Le;if(!i){N("dice-tray").classList.add("hidden"),document.body.classList.remove("dice-open");const t=N("battle-hud");t&&t.classList.add("hidden"),document.body.classList.remove("battle-open"),Rt&&Rt.exitBattleCamera(!1);return}if(i.battleCam?!i.finalResult:!i.settledAttack||i.roll.counterRoll&&!i.settledCounter){vy(i);return}ua(i,Nn.length===0)}function vy(i){Bl(i);const t=i.roll;if(i.settledAttack=!0,t.counterRoll&&(i.settledCounter=!0),i.battleCam){if(i.finalResult=!0,Rt){const r=Rt.battleCam.camTween;r&&(r.update(1),Rt.battleCam.camTween=null,r.done&&r.done()),Rt.battleDice.length||Rt.rollBattleDice(t.attRoll.dice,!1,pl),Rt.skipBattleDice()}const e=t.charged?"CHARGE 2+":t.isRanged?"RANGED 4+":"ATTACK",n=t.blocked?"🛡 BLOCKED":t.targetKind==="tower"?"CITADEL":"DEFENDER";zi("battle-def-plate",t.targetName,t.targetOwner??1-t.attackerOwner,t.targetPower??0,t.targetHpAfter??0,t.targetMaxHp??20,n),t.counterRoll?(zi("battle-att-plate",t.attackerName,t.attackerOwner,t.attackerPower??t.attRoll.dice.length,t.attackerHpAfter??0,t.attackerMaxHp??1,e),N("battle-result").innerHTML=Xn(t.attRoll)+" · Counter: "+Xn(t.counterRoll),N("battle-pills").innerHTML=ha(t.attRoll)):(N("battle-result").innerHTML=Xn(t.attRoll),N("battle-pills").innerHTML=ha(t.attRoll));const s=N("btn-battle-skip");s&&(s.textContent=Nn.length>0?"Next ⏭":"Done ✓")}else{const e=N("dice-tray"),n=N("dice-att-row");n&&(n.innerHTML=Di(t.attRoll,!0));const s=N("dice-att-res");if(s&&(s.innerHTML=Xn(t.attRoll)),e.classList.add("settled"),t.counterRoll){const r=N("dice-counter-block");r&&r.classList.remove("hidden");const a=N("dice-ctr-row");a&&(a.innerHTML=Di(t.counterRoll,!0));const o=N("dice-ctr-res");o&&(o.innerHTML="Counter: "+Xn(t.counterRoll))}}if(t.fxId!=null&&Rt&&Rt.finishAttackFx(t.fxId),i.battleCam&&Rt&&i.battleEv){Rt.releaseBattleDeaths(i.battleEv);const e=[];(i.battleEv.defDied||t.targetKind==="tower"&&t.targetHpAfter<=0)&&e.push(t.targetName),i.battleEv.attDied&&e.push(t.attackerName),e.length&&(N("battle-result").innerHTML+=" · ☠ "+e.map(n=>ke(n)+" was destroyed").join(" · "))}ne.play("diceSettle"),ml(i)}function xy(){Le&&(Bl(Le),Le.battleCam&&Rt&&Le.battleEv&&Rt.releaseBattleDeaths(Le.battleEv)),Le=null,Nn=[],N("dice-tray").classList.add("hidden"),document.body.classList.remove("dice-open");const i=N("battle-hud");i&&i.classList.add("hidden"),document.body.classList.remove("battle-open"),Rt&&Rt.exitBattleCamera(!0)}let da=!1;function yy(){da&&(da=!1,E&&E.winner!==null&&N("victory-modal").classList.remove("hidden"))}function gl(){if(Me){ca();return}E.resolveTopOfStack(),Pt(),E.mode==="ai"&&E.activePlayer===1&&E.winner===null&&Cn()}let wh=0;function Cn(i){sn&&clearTimeout(sn),!(E.winner!==null||E.mode!=="ai"||E.activePlayer!==1)&&(sn=setTimeout(()=>{var a;if(E.winner!==null||E.activePlayer!==1)return;if(Ol()&&!Me){Cn();return}Un();const t=E.phase,e=((a=E.lastDiceRoll)==null?void 0:a.ts)||0,n=Us(E),s=E.runAiPhaseStep(1);ur(n);const r=(E.combatRollSeq||0)!==wh?(wh=E.combatRollSeq||0,E.lastCombatRolls||[]):E.lastDiceRoll&&E.lastDiceRoll.ts!==e?[E.lastDiceRoll]:[];if(r.length>0&&(Pt(),Fl(r)),s==="blocks"){Ft=null,Pt();return}if(s==="cast"&&E.stack.length>0){if(Pt(),E.getPlayableInstants(0).length>0){Me={kind:"stack"},Pt();return}sn=setTimeout(()=>{if(E.stack.length>0&&E.winner===null){const o=Us(E);E.resolveTopOfStack(),ur(o),Pt()}E.winner===null&&E.activePlayer===1&&Cn(Eh())},vl);return}if(t==="MOVE"&&E.phase==="COMBAT"&&E.winner===null&&E.getPlayableInstants(0).length>0){Me={kind:"before_combat"},Pt();return}Pt(),E.winner===null&&E.activePlayer===1?Cn(Eh()):E.winner===null&&E.activePlayer===0&&(Mu(),Pt())},i??Ty))}function Mh(){const i=N("btn-sound");i&&(i.innerHTML=ne.muted?'🔇<span class="snd-word"> Muted</span>':'🔊<span class="snd-word"> Sound</span>',i.classList.toggle("muted",ne.muted),i.setAttribute("aria-pressed",ne.muted?"true":"false"),i.title=ne.muted?"Sound is off. Tap to turn music and effects on":"Sound is on. Tap to mute music and effects");const t=N("m-btn-sound");t&&(t.textContent=ne.muted?"🔇 Muted":"🔊 Sound",t.setAttribute("aria-pressed",ne.muted?"true":"false"))}window.addEventListener("DOMContentLoaded",()=>{Rt=new Kx(N("canvas-wrap"),hy);const i=()=>{ne.unlock()};window.addEventListener("pointerdown",i,{capture:!0,passive:!0}),window.addEventListener("touchend",i,{capture:!0,passive:!0}),window.addEventListener("keydown",i,{capture:!0}),Mh();const t=a=>{a.stopPropagation(),ne.unlock(),ne.toggleMute(),Mh()};N("btn-sound").addEventListener("click",t);const e=N("btn-menu"),n=N("mobile-menu"),s=a=>{!n||!e||(n.classList.toggle("hidden",!a),e.setAttribute("aria-expanded",a?"true":"false"))};e&&n&&(e.addEventListener("click",a=>{a.stopPropagation(),s(n.classList.contains("hidden"))}),document.addEventListener("click",a=>{!n.classList.contains("hidden")&&!n.contains(a.target)&&a.target!==e&&s(!1)}),N("m-btn-undo").addEventListener("click",()=>{mh(),s(!1)}),N("m-btn-log").addEventListener("click",()=>{N("log-drawer").classList.toggle("hidden"),s(!1)}),N("m-btn-decks").addEventListener("click",()=>{N("btn-decks").click(),s(!1)}),N("m-btn-rules").addEventListener("click",()=>{N("btn-rules").click(),s(!1)}),N("m-btn-tutorial").addEventListener("click",()=>{s(!1),fa("menu")}),N("m-btn-sound").addEventListener("click",a=>{t(a),s(!1)}),N("m-btn-cam").addEventListener("click",()=>{Rt.resetCamera(),s(!1)})),window.__hexmagic={getEngine:()=>E,audio:()=>ne.debug(),scene:()=>Rt,hexToScreen:(a,o)=>{const l=je(a,o);l.y=.14,l.project(Rt.camera);const c=Rt.renderer.domElement.getBoundingClientRect();return{x:c.left+(l.x+1)/2*c.width,y:c.top+(-l.y+1)/2*c.height}}},N("btn-next").addEventListener("click",()=>{if(E&&E.activePlayer===0&&!Jn()&&Vl(),Me){ca();return}if(E.winner!==null)return;if(Jn()){Ru();return}if(E.phase==="COMBAT"&&E.combatStep()==="declare"&&Qn().length>0&&!(E.mode==="ai"&&E.activePlayer===1)){Au();return}if(we=null,be=null,tn(!1),E.stack.length>0){gl();return}const a=E.phase;if(mi(),E.mode==="ai"&&E.activePlayer===0&&a==="MOVE"){if(E.nextPhase(),E.aiMayCastOpponentTurnInstant("before_combat",1)){Un(),Pt(),E.getPlayableInstants(0).length>0?(Me={kind:"stack"},Pt()):sn=setTimeout(()=>{for(;E.stack.length>0&&E.winner===null;)E.resolveTopOfStack();Pt()},700);return}Pt();return}if(E.mode==="ai"&&E.activePlayer===0&&a==="MAIN2"){if(E.aiMayCastOpponentTurnInstant("end_of_turn",1))for(Un();E.stack.length>0&&E.winner===null;)E.resolveTopOfStack();Un(),E.nextPhase(),Pt(),E.winner===null&&E.activePlayer===1&&Cn();return}E.nextPhase(),Pt(),E.mode==="ai"&&E.activePlayer===1&&E.winner===null&&(Un(),Cn())}),N("btn-resolve-stack").addEventListener("click",gl),N("btn-undo").addEventListener("click",mh),N("btn-cam").addEventListener("click",()=>Rt.resetCamera()),N("dice-tray").addEventListener("click",mo),N("btn-battle-skip")&&N("btn-battle-skip").addEventListener("click",a=>{a.stopPropagation(),mo()}),N("battle-bar")&&N("battle-bar").addEventListener("click",mo),N("cp-backdrop")&&N("cp-backdrop").addEventListener("click",()=>{yi(),Pt()}),N("btn-log").addEventListener("click",()=>N("log-drawer").classList.toggle("hidden")),N("btn-close-log").addEventListener("click",()=>N("log-drawer").classList.add("hidden")),N("btn-toggle-hand").addEventListener("click",()=>{const a=N("hand-drawer");a.classList.toggle("collapsed"),N("btn-toggle-hand").textContent=a.classList.contains("collapsed")?"▲ Show":"▼ Hide"}),N("btn-close-insp").addEventListener("click",()=>N("inspector").classList.add("hidden")),N("btn-decks").addEventListener("click",()=>{N("sel-mode").value=Qs,N("import-status").textContent="",N("import-status").classList.remove("err"),N("deck-modal").classList.remove("hidden")}),N("btn-rules").addEventListener("click",()=>N("rules-modal").classList.remove("hidden")),N("btn-tutorial").addEventListener("click",()=>fa("menu")),Sy(),N("btn-rematch").addEventListener("click",()=>po(Yr,qr,Qs)),N("btn-change-decks").addEventListener("click",()=>{N("victory-modal").classList.add("hidden"),N("deck-modal").classList.remove("hidden")}),document.querySelectorAll("[data-close]").forEach(a=>{a.addEventListener("click",()=>N(a.dataset.close).classList.add("hidden"))});const r=()=>{const a=Object.values(vn).find(l=>l.deckName===N("sel-p1-deck").value),o=Object.values(vn).find(l=>l.deckName===N("sel-p2-deck").value);N("p1-deck-desc")&&a&&(N("p1-deck-desc").textContent=a.tagline),N("p2-deck-desc")&&o&&(N("p2-deck-desc").textContent=o.tagline)};N("sel-p1-deck").addEventListener("change",r),N("sel-p2-deck").addEventListener("change",r),N("btn-start-decks").addEventListener("click",()=>{Qs=N("sel-mode").value,Yr=na(ui[N("sel-p1-deck").value]||ui[Th]),qr=na(ui[N("sel-p2-deck").value]||ui[Ah]),N("deck-modal").classList.add("hidden"),po(Yr,qr,Qs)}),po(Yr,qr,Qs),document.body.classList.add("splash-open")});let gn=0,Pu=!1;function by(){try{return localStorage.getItem(yu)==="1"}catch{return!1}}function wy(){try{localStorage.setItem(yu,"1")}catch{}}function Lu(){const i=N("splash");return!!i&&!i.classList.contains("gone")}function _l(){const i=xu;gn=Math.max(0,Math.min(gn,i.length-1));const t=i[gn];N("tut-icon").textContent=t.icon||"",N("tut-title").textContent=t.title||"",N("tut-text").textContent=t.text||"",N("tut-count").textContent=`${gn+1} / ${i.length}`,N("tut-dots").innerHTML=i.map((n,s)=>`<i class="${s===gn?"on":""}"></i>`).join(""),N("tut-back").disabled=gn===0;const e=gn===i.length-1;N("tut-next").textContent=e?Lu()?"▶ Start Game":"✓ Let's Play":"Next →"}function fa(i){Pu=i==="splash",gn=0,_l(),N("tutorial").classList.remove("hidden")}function go(){N("tutorial").classList.add("hidden"),wy()}function ku(){const i=N("splash");!i||i.classList.contains("gone")||(i.classList.add("leaving"),setTimeout(()=>{i.classList.add("gone"),i.classList.remove("leaving"),document.body.classList.remove("splash-open")},280))}function My(){const i=!by();ku(),i&&fa("launch")}function Sy(){N("splash-start").addEventListener("click",My),N("splash-tutorial").addEventListener("click",()=>fa("splash")),N("tut-back").addEventListener("click",()=>{gn--,_l()}),N("tut-skip").addEventListener("click",()=>go()),N("tut-next").addEventListener("click",()=>{if(gn<xu.length-1){gn++,_l();return}const i=Pu&&Lu();go(),i&&ku()}),window.addEventListener("keydown",i=>{N("tutorial").classList.contains("hidden")||(i.key==="Escape"?go():i.key==="ArrowRight"?N("tut-next").click():i.key==="ArrowLeft"&&gn>0&&N("tut-back").click())})}const vl=2e3,_o=1300,Ey=450,Ty=800;let Fi="",An=[],Hi=[],zl=null,Vi=!1,Ns=!1,Sh=null;function Ay(){Fi="",An=[],Hi=[],zl=null,Vi=!1,Ns=!1,Hl()}function ur(i,t={}){if(!E||!i||E.mode!=="ai")return null;const e=ty(E,i,t);zl=e;const n=e.events.filter(s=>s.by!=="you");if(t.defense&&n.length===0)return e;if(n.length>0){for(const r of n)An.push(r);An.length>30&&(An=An.slice(-30)),Fi=n.slice(-2).map(r=>r.text).join(" "),Fi.length>150&&(Fi=n[n.length-1].text);const s=[];for(const r of n)(r.hexes||[]).forEach((a,o)=>{if(!a||a[0]==null)return;let l="opp";r.kind==="move"&&r.from&&o===1&&(l="oppfrom"),(r.kind==="attack"||r.kind==="cast")&&o>0&&(l="opptarget"),r.kind==="block"&&o>0&&(l="opptarget"),s.push({c:a[0],r:a[1],mode:l})});Hi=s,Vi=!0,E.activePlayer===1||(Ns=!0)}else e.after.active,i.active;return e}function Eh(){const i=zl;return i?i.events.length===0?i.after&&i.phaseChanged?_o:Ey:i.events.some(t=>t.kind==="damage")?_o:i.meaningful?vl:_o:vl}function Ry(i){if(!(!Vi||Hi.length===0))for(const t of Hi){const e=`${t.c},${t.r}`;Jn()&&i[e]||(i[e]=t.mode)}}function Cy(){return!(!E||E.mode!=="ai"||!Vi||An.length===0)}function Hl(){const i=N("opp-feed");if(!i)return;const t=Cy();if(i.classList.toggle("hidden",!t),!t)return;const e=N("opp-feed-title"),n=E.activePlayer===1;e.textContent=n?"🤖 Vex's turn":"🤖 Vex's last actions";const s=N("opp-feed-list");let r=Math.min(An.length,6);const a=N("opp-feed-more"),o=()=>{const l=An.slice(-r);s.innerHTML=l.map((h,u)=>`<li class="${u===l.length-1?"latest":""} k-${h.kind}">${ke(h.text)}</li>`).join("");const c=An.length-r;a&&(a.textContent=c>0?`+${c} earlier`:"",a.classList.toggle("hidden",c===0))};for(o();r>1&&s.scrollHeight>s.clientHeight+1;)r--,o()}document.addEventListener("error",i=>{const t=i.target;if(!(t instanceof HTMLImageElement)||!t.dataset.cardArt||t.dataset.fallback)return;const e=dr[t.dataset.cardArt];e&&(t.dataset.fallback="1",t.src=Rh(e))},!0);function ke(i){return String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}let vo=null;function Py(){E&&(Sh!==E&&(Sh=E,vo=E.activePlayer),E.activePlayer!==vo&&(E.activePlayer===1?(An=[],Fi="",Hi=[],Vi=!1,Ns=!1):(An.length>0&&(Ns=!0,Vi=!0),Hi=[]),vo=E.activePlayer),Hl())}function Vl(){Ns&&E&&E.activePlayer===0&&(Vi=!1,Hi=[],Ns=!1,Hl())}
