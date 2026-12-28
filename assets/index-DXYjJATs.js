(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Un={Solari:{id:"Solari",deckName:"Solari — Dawnshield Phalanx",tagline:"Disciplined shieldwall, empowering Pillars, Citadel-mending light, and winged paladins.",color:"#f59e0b",bg1:"#451a03",bg2:"#b45309",accent:"#fef3c7",emblem:"☀️",conduit:"Solar Conduit"},Tideborn:{id:"Tideborn",deckName:"Tideborn — Aether Current",tagline:"Weave counter-Surges, card draw, Volley spellcasters, and Blink teleportation for Wellspring control.",color:"#0ea5e9",bg1:"#082f49",bg2:"#0369a1",accent:"#e0f2fe",emblem:"🌊",conduit:"Tide Conduit"},Hollow:{id:"Hollow",deckName:"Hollow — Nightveil Syndicate",tagline:"Attrition and venom: Bane assassins, Leech soul-drainers, and surgical removal.",color:"#a855f7",bg1:"#2e1065",bg2:"#6b21a8",accent:"#f3e8ff",emblem:"🌙",conduit:"Hollow Conduit"},Cinder:{id:"Cinder",deckName:"Cinder — Forgebreak Raiders",tagline:"Relentless Swift raiders, direct-damage burn Surges, and Shove knockback to shatter blockers.",color:"#ef4444",bg1:"#450a0a",bg2:"#b91c1c",accent:"#fee2e2",emblem:"🔥",conduit:"Ember Conduit"},Verdant:{id:"Verdant",deckName:"Verdant — Thornwood Stampede",tagline:"Sparkweaver ramp, Snare marksmen, and towering Overrun beasts that crush through blockers.",color:"#22c55e",bg1:"#052e16",bg2:"#15803d",accent:"#dcfce7",emblem:"🌿",conduit:"Briar Conduit"}},cd={soar:{name:"Soar",old:"Flying",rule:"Moves over units and ignores Lock-In; only blocked by Soar, Snare, or a Citadel Garrison defender."},snare:{name:"Snare",old:"Reach",rule:"Can block and counter-strike Soar Champions from the ground."},volley:{name:"Volley",old:"Ranged",rule:"Attacks targets up to 2 hexes away (hits on 4+); can block attackers up to 2 hexes away."},swift:{name:"Swift",old:"Haste",rule:"Ignores Unsettled—can move and attack the turn it deploys."},quickstrike:{name:"Quickstrike",old:"First Strike",rule:"Rolls combat dice before the defender; if the defender falls, it deals no counter-damage."},leech:{name:"Leech",old:"Lifelink",rule:"Heals your Citadel equal to combat damage dealt (up to 20 HP)."},bane:{name:"Bane",old:"Deathtouch",rule:"Any combat damage dealt to a Champion immediately fells it."},overrun:{name:"Overrun",old:"Trample",rule:"Excess combat damage beyond a felled blocker's remaining Vitality hits the enemy Citadel."},sentinel:{name:"Sentinel",old:"Vigilance",rule:"Does not become Spent when attacking, staying Ready to block on the opponent's turn."},aegis:{name:"Aegis",old:"Ward / Hexproof",rule:"Cannot be targeted by enemy Surges, Rites, or Boons."},bulwark:{name:"Bulwark",old:"Defender",rule:"Move 0; an immovable defensive wall that locks down adjacent hexes."},shove:{name:"Shove",old:"Push / Knockback (New)",rule:"When this deals combat damage to a surviving enemy Champion, pushes it 1 hex directly away if empty."},blink:{name:"Blink",old:"Teleport (New)",rule:"Ignores Lock-In and teleports directly to any empty hex within its Move distance, hopping over units."},sparkweaver:{name:"Sparkweaver",old:"Mana Dork",rule:"Adds +1 bonus Spark at the start of each of your turns while on the board."},insight:{name:"Insight",old:"Cantrip / ETB Draw",rule:"When deployed, draw 1 card."},intimidate:{name:"Intimidate",old:"Menace",rule:"Only stops for Lock-In when stepping adjacent to 2 or more enemy Champions."}},hd={conduit:"Conduit",champion:"Champion",surge:"Surge",rite:"Rite",pillar:"Pillar",boon:"Boon"};function Qa(i){return hd[i]||(i?i.charAt(0).toUpperCase()+i.slice(1):"Card")}function dd(i){return(i||[]).map(t=>{var e;return((e=cd[t])==null?void 0:e.name)||t}).join(", ")}const ud=[{name:"Solar Conduit",faction:"Solari",type:"conduit",cost:0,count:14,figure:"shrine",text:"Play 1 Conduit per turn to increase your max Spark by +1.",flavor:"Cut from sun-glass fallen from the Loom, it hums whenever dawn touches the mesas."},{name:"Sunspire Recruit",faction:"Solari",type:"champion",cost:1,count:2,power:1,toughness:2,move:2,range:1,keywords:["sentinel"],figure:"warrior",text:"Sentinel.",flavor:"First onto the hex, last to lower a shield."},{name:"Radiant Shieldbearer",faction:"Solari",type:"champion",cost:1,count:2,power:1,toughness:3,move:0,range:1,keywords:["bulwark"],figure:"wall",text:"Bulwark (Move 0).",flavor:"Where a Shieldbearer plants her kite, the border of Solari holds."},{name:"Dawnblade Duelist",faction:"Solari",type:"champion",cost:2,count:2,power:2,toughness:2,move:2,range:1,keywords:["quickstrike"],figure:"knight",text:"Quickstrike.",flavor:"Her gilded saber flashes before the rival warhorn finishes its note."},{name:"Aegis Bastion",faction:"Solari",type:"champion",cost:2,count:2,power:0,toughness:5,move:0,range:1,keywords:["bulwark","insight"],figure:"wall",text:"Bulwark (Move 0), Insight (Deploy: Draw 1 card).",flavor:"Runed masonry that watches the pass and whispers warnings home."},{name:"Skywatch Lancer",faction:"Solari",type:"champion",cost:2,count:2,power:2,toughness:1,move:2,range:1,keywords:["soar"],figure:"angel",text:"Soar.",flavor:"From three hexes above, every shieldwall looks like an open road."},{name:"Sunbeam Ward",faction:"Solari",type:"surge",cost:1,count:2,effect:"pump",bonus:2,bonusT:2,figure:"spell",text:"Target friendly Champion gets +2/+2 until end of turn.",flavor:"A pillar of noon-light turns a glancing parry into a thunderous riposte."},{name:"Banishing Ray",faction:"Solari",type:"surge",cost:2,count:2,effect:"exile_creature",figure:"spell",text:"Remove target enemy Champion; its owner's Citadel heals HP equal to its Might (max 20).",flavor:"Mercy is not weakness—it is simply removing the blade from the board."},{name:"Vow of Stillness",faction:"Solari",type:"boon",cost:2,count:2,effect:"pacify",figure:"shrine",text:"Boon: Target enemy Champion cannot move or attack.",flavor:"Golden rings of light weigh heavier than iron chains."},{name:"Pillar of the Dawn",faction:"Solari",type:"pillar",cost:4,count:2,effect:"anthem",figure:"shrine",text:"Pillar: Friendly Champions get +1/+1.",flavor:"While the obelisk shines, no banner of Solari falters."},{name:"Oathbound Templar",faction:"Solari",type:"champion",cost:3,count:2,power:3,toughness:3,move:2,range:1,keywords:["sentinel","shove"],figure:"knight",text:"Sentinel, Shove.",flavor:"One bash of his tower-shield clears the Wellspring for the Order."},{name:"Halo Cleric",faction:"Solari",type:"champion",cost:3,count:2,power:2,toughness:2,move:2,range:2,keywords:["leech","volley"],figure:"wizard",text:"Leech, Volley (2).",flavor:"Every lance of sunfire mends a crack in the Citadel's masonry."},{name:"Solar Reckoning",faction:"Solari",type:"rite",cost:4,count:1,effect:"aoe_wrath",radius:2,figure:"spell",text:"Destroy all Champions within 2 hexes of target hex (Signal Reach).",flavor:"When the Solari toll the high bell, only scorched stone remains."},{name:"Valkyrie of the Spire",faction:"Solari",type:"champion",cost:4,count:1,power:3,toughness:4,move:2,range:1,keywords:["soar","sentinel"],figure:"angel",text:"Soar, Sentinel.",flavor:"She strikes from the clouds and still lands in time to guard the gate."},{name:"Archon of First Light",faction:"Solari",type:"champion",cost:5,count:1,power:4,toughness:4,move:2,range:1,keywords:["soar","quickstrike","leech"],figure:"angel",text:"Soar, Quickstrike, Leech.",flavor:"Born when the Loom first fractured, she remembers the sky whole."},{name:"Solstice Paragon",faction:"Solari",type:"champion",cost:5,count:1,power:5,toughness:4,move:2,range:1,keywords:["soar","aegis"],figure:"angel",text:"Soar, Aegis.",flavor:"No curse or bolt can touch one wrapped in the zenith sun."},{name:"Tide Conduit",faction:"Tideborn",type:"conduit",cost:0,count:14,figure:"shrine",text:"Play 1 Conduit per turn to increase your max Spark by +1.",flavor:"Brine-etched slate that pulls Spark from the mist between hexes."},{name:"Gale Skimmer",faction:"Tideborn",type:"champion",cost:1,count:2,power:2,toughness:1,move:2,range:1,keywords:["soar"],figure:"bird",text:"Soar.",flavor:"It rides the updrafts over contested Wellsprings before the battle lines form."},{name:"Phase Runner",faction:"Tideborn",type:"champion",cost:1,count:2,power:2,toughness:1,move:2,range:1,keywords:["blink"],figure:"monk",text:"Blink (Teleports over units and ignores Lock-In).",flavor:"A ripple of sea-spray, and she is already behind your line."},{name:"Aether Glimpse",faction:"Tideborn",type:"surge",cost:1,count:2,effect:"draw",countDraw:1,figure:"spell",text:"Draw 1 card.",flavor:"The Tideborn read the Weave three turns before anyone else feels the breeze."},{name:"Mistweaver Adept",faction:"Tideborn",type:"champion",cost:2,count:2,power:2,toughness:2,move:2,range:2,keywords:["volley","blink"],figure:"wizard",text:"Volley (2), Blink.",flavor:"Step into the fog, loose a bolt, vanish before the counter-charge."},{name:"Reef Sentinel",faction:"Tideborn",type:"champion",cost:2,count:2,power:1,toughness:4,move:2,range:1,keywords:["snare","shove"],figure:"warrior",text:"Snare, Shove.",flavor:"Coral harpoons drag flyers down and hurl raiders back a hex."},{name:"Sever the Weave",faction:"Tideborn",type:"surge",cost:2,count:2,effect:"counter",figure:"spell",text:"Counter the top spell on The Weave (Global range).",flavor:"A flick of the wrist unravels a rival's finest Rite into harmless foam."},{name:"Riptide Shove",faction:"Tideborn",type:"surge",cost:1,count:2,effect:"burn_shove",dmg:3,figure:"spell",text:"Deal 3 damage to target enemy Champion and push it 1 hex away.",flavor:"The undertow cares nothing for how firmly you braced your boots."},{name:"Cloudstrider Mystic",faction:"Tideborn",type:"champion",cost:3,count:2,power:3,toughness:2,move:2,range:1,keywords:["soar","insight"],figure:"bird",text:"Soar, Insight (Deploy: Draw 1 card).",flavor:"She gathers secrets from the high thermals where the Loom's shards drift."},{name:"Frostbolt Arcanist",faction:"Tideborn",type:"champion",cost:3,count:2,power:3,toughness:2,move:2,range:2,keywords:["volley","quickstrike"],figure:"wizard",text:"Volley (2), Quickstrike.",flavor:"Rime needles strike long before an arrow can leave the string."},{name:"Tidebind Cage",faction:"Tideborn",type:"boon",cost:2,count:2,effect:"pacify",figure:"shrine",text:"Boon: Target enemy Champion cannot move or attack.",flavor:"Suspended in a sphere of still water, even a titan can only watch."},{name:"Deepwell Obelisk",faction:"Tideborn",type:"pillar",cost:4,count:2,effect:"anthem",manaAmt:1,figure:"relic",text:"Pillar: Friendly Champions get +1/+1.",flavor:"Sunk deep into the hex-stone, it taps currents older than the five Orders."},{name:"Tidal Insight",faction:"Tideborn",type:"surge",cost:3,count:1,effect:"draw",countDraw:2,figure:"spell",text:"Draw 2 cards.",flavor:"When the tide turns, it brings twice the answers."},{name:"Tempest Drake",faction:"Tideborn",type:"champion",cost:4,count:1,power:4,toughness:4,move:2,range:1,keywords:["soar","aegis"],figure:"dragon",text:"Soar, Aegis.",flavor:"Lightning slides harmlessly off its rain-slick scales."},{name:"Tidal Sovereign",faction:"Tideborn",type:"champion",cost:5,count:1,power:4,toughness:5,move:2,range:1,keywords:["soar","blink","insight"],figure:"wizard",text:"Soar, Blink, Insight (Deploy: Draw 1 card).",flavor:"Wherever the sea-mist touches the board, the Sovereign already stands."},{name:"Leviathan's Undertow",faction:"Tideborn",type:"rite",cost:4,count:1,effect:"aoe_wrath",radius:2,figure:"spell",text:"Destroy all Champions within 2 hexes of target hex (Signal Reach).",flavor:"A spiral of dark water swallows formation and flank alike."},{name:"Hollow Conduit",faction:"Hollow",type:"conduit",cost:0,count:14,figure:"shrine",text:"Play 1 Conduit per turn to increase your max Spark by +1.",flavor:"Obsidian veins that drink the shadow cast by every fallen Champion."},{name:"Blight Skitterer",faction:"Hollow",type:"champion",cost:1,count:2,power:1,toughness:1,move:2,range:1,keywords:["bane"],figure:"rat",text:"Bane (Any combat damage fells a Champion).",flavor:"One scratch from its needle-fangs turns a colossus to ash."},{name:"Dusk Stalker",faction:"Hollow",type:"champion",cost:1,count:2,power:2,toughness:1,move:2,range:1,keywords:["intimidate"],figure:"vampire",text:"Intimidate (Only stopped by 2+ adjacent enemies).",flavor:"Lone sentries step aside and pretend they never saw the cloak pass."},{name:"Gloom Piercer",faction:"Hollow",type:"champion",cost:2,count:2,power:2,toughness:2,move:2,range:1,keywords:["leech"],figure:"vampire",text:"Leech.",flavor:"Every wound it carves pours fresh vigor back into the Hollow Citadel."},{name:"Nightwing Leech",faction:"Hollow",type:"champion",cost:2,count:2,power:1,toughness:2,move:2,range:1,keywords:["soar","leech"],figure:"batFlyer",text:"Soar, Leech.",flavor:"Silent wings circle the Wellsprings, sipping Spark and lifeblood alike."},{name:"Soul Siphon",faction:"Hollow",type:"surge",cost:2,count:2,effect:"drain",dmg:2,heal:1,figure:"spell",text:"Deal 2 damage to target Champion or Citadel; heal your Citadel 1 HP.",flavor:"Nothing in Shardreach is ever lost—it merely changes Citadels."},{name:"Grim Edict",faction:"Hollow",type:"rite",cost:3,count:2,effect:"destroy_creature",figure:"spell",text:"Destroy target enemy Champion (Signal Reach).",flavor:"The Syndicate writes a name in ash, and the board grows quieter."},{name:"Venomous Fang",faction:"Hollow",type:"boon",cost:1,count:2,effect:"aura_pump",bonusP:2,bonusT:0,grants:["bane"],figure:"shrine",text:"Boon: Target friendly Champion gets +2/+0 and Bane.",flavor:"A single drop of night-ichor makes even a recruit lethal to titans."},{name:"Crypt Reaper",faction:"Hollow",type:"champion",cost:3,count:2,power:2,toughness:2,move:2,range:1,keywords:["soar","bane","leech"],figure:"batFlyer",text:"Soar, Bane, Leech.",flavor:"It descends without sound and rises heavier with stolen light."},{name:"Shade Assassin",faction:"Hollow",type:"champion",cost:3,count:2,power:3,toughness:2,move:2,range:1,keywords:["blink","quickstrike"],figure:"vampire",text:"Blink, Quickstrike.",flavor:"You hear the steel only after your shadow detaches from the stone."},{name:"Dread Lancer",faction:"Hollow",type:"champion",cost:3,count:2,power:3,toughness:2,move:2,range:1,keywords:["intimidate","leech"],figure:"rider",text:"Intimidate, Leech.",flavor:"Its pale steed leaves frost on the grass and dread in the ranks."},{name:"Shrine of Ash",faction:"Hollow",type:"pillar",cost:4,count:2,effect:"anthem",figure:"shrine",text:"Pillar: Friendly Champions get +1/+1.",flavor:"Smoke rises from its brazier, sharpening every Syndicate blade."},{name:"Void Severance",faction:"Hollow",type:"surge",cost:3,count:1,effect:"destroy_creature",figure:"spell",text:"Destroy target enemy Champion (Signal Reach).",flavor:"Even mid-charge, a thread of the Weave can simply be cut."},{name:"Abyssal Wraith",faction:"Hollow",type:"champion",cost:4,count:1,power:4,toughness:3,move:2,range:1,keywords:["soar","intimidate"],figure:"batFlyer",text:"Soar, Intimidate.",flavor:"A ragged curtain of night that drifts straight for the Citadel gates."},{name:"Plague Sovereign",faction:"Hollow",type:"champion",cost:5,count:1,power:4,toughness:5,move:2,range:1,keywords:["bane","leech","aegis"],figure:"vampire",text:"Bane, Leech, Aegis.",flavor:"Spells shatter against its shroud while armies wither at its feet."},{name:"Eclipse Collapse",faction:"Hollow",type:"rite",cost:5,count:1,effect:"aoe_wrath",radius:2,figure:"spell",text:"Destroy all Champions within 2 hexes of target hex (Signal Reach).",flavor:"For one breathless second, the sun blinks out and the hexes empty."},{name:"Ember Conduit",faction:"Cinder",type:"conduit",cost:0,count:14,figure:"shrine",text:"Play 1 Conduit per turn to increase your max Spark by +1.",flavor:"Cracked basalt glowing at the seams—hot enough to temper a blade."},{name:"Ashblade Runner",faction:"Cinder",type:"champion",cost:1,count:2,power:2,toughness:2,move:2,range:1,keywords:["swift"],figure:"goblin",text:"Swift.",flavor:"Deployed at a sprint, swinging before the dust settles."},{name:"Sparkbrand Raider",faction:"Cinder",type:"champion",cost:1,count:2,power:2,toughness:2,move:2,range:1,keywords:["swift","quickstrike"],figure:"goblin",text:"Swift, Quickstrike.",flavor:"Cinder scouts measure victory in hexes crossed on turn one."},{name:"Scorch Bolt",faction:"Cinder",type:"surge",cost:1,count:2,effect:"burn",dmg:3,figure:"spell",text:"Deal 3 damage to target Champion or Citadel (Signal Reach).",flavor:"Short, loud, and aimed right at the weakest joint in the armor."},{name:"Cinder Hound",faction:"Cinder",type:"champion",cost:2,count:2,power:3,toughness:2,move:2,range:1,keywords:["swift"],figure:"wolf",text:"Swift.",flavor:"Its paws leave smoldering crescents across the grass."},{name:"Molten Hurler",faction:"Cinder",type:"champion",cost:2,count:2,power:2,toughness:2,move:2,range:2,keywords:["volley"],figure:"archer",text:"Volley (2).",flavor:"Slag-stones lobbed two hexes over the shieldwall."},{name:"Battering Rammer",faction:"Cinder",type:"champion",cost:2,count:2,power:2,toughness:3,move:2,range:1,keywords:["shove"],figure:"ape",text:"Shove.",flavor:"If the enemy won't step off the Wellspring, move them."},{name:"Blaze Fury",faction:"Cinder",type:"surge",cost:1,count:2,effect:"pump",bonus:3,bonusT:2,figure:"spell",text:"Target friendly Champion gets +3/+2 until end of turn.",flavor:"Pour Spark onto steel and strike before it melts."},{name:"Forgebreaker Brute",faction:"Cinder",type:"champion",cost:3,count:2,power:4,toughness:3,move:2,range:1,keywords:["swift","overrun"],figure:"beast",text:"Swift, Overrun.",flavor:"Blockers are just kindling on the road to the Citadel."},{name:"Magma Lancer",faction:"Cinder",type:"champion",cost:3,count:2,power:3,toughness:3,move:2,range:1,keywords:["quickstrike","intimidate"],figure:"rider",text:"Quickstrike, Intimidate.",flavor:"A white-hot pike that parts hesitant ranks like dry brush."},{name:"Molten Salvo",faction:"Cinder",type:"surge",cost:2,count:2,effect:"burn",dmg:4,figure:"spell",text:"Deal 4 damage to target Champion or Citadel (Signal Reach).",flavor:"When one spark isn't enough, empty the crucible."},{name:"Crucible Banner",faction:"Cinder",type:"pillar",cost:3,count:2,effect:"anthem",figure:"shrine",text:"Pillar: Friendly Champions get +1/+1.",flavor:"Planted in the dirt, its iron standard roars like a bellows."},{name:"Pyre Charger",faction:"Cinder",type:"champion",cost:4,count:1,power:4,toughness:4,move:2,range:1,keywords:["swift","shove"],figure:"rider",text:"Swift, Shove.",flavor:"It hits the front line like an anvil dropped from a ridge."},{name:"Volcanic Wyvern",faction:"Cinder",type:"champion",cost:5,count:1,power:5,toughness:5,move:3,range:1,keywords:["soar","overrun"],figure:"dragon",text:"Soar (Move 3), Overrun.",flavor:"Cinder's skies belong to wings of ember and thunder."},{name:"Caldera Titan",faction:"Cinder",type:"champion",cost:5,count:1,power:5,toughness:5,move:2,range:1,keywords:["overrun","shove"],figure:"beast",text:"Overrun, Shove.",flavor:"Every footstep cracks a hex and sends defenders tumbling."},{name:"Cinderstorm",faction:"Cinder",type:"rite",cost:4,count:1,effect:"aoe_burn",dmg:4,radius:2,figure:"spell",text:"Deal 4 damage to all enemy Champions within 2 hexes of target hex (Signal Reach).",flavor:"The sky splits red and rains glowing iron over the enemy flank."},{name:"Briar Conduit",faction:"Verdant",type:"conduit",cost:0,count:14,figure:"shrine",text:"Play 1 Conduit per turn to increase your max Spark by +1.",flavor:"Living roots braided around a Loom shard, pulsing with green vigor."},{name:"Rootbound Tender",faction:"Verdant",type:"champion",cost:1,count:2,power:1,toughness:2,move:2,range:1,keywords:["sparkweaver"],figure:"elf",text:"Sparkweaver (+1 bonus Spark at the start of your turn).",flavor:"She coaxes extra Spark from stones the other Orders think barren."},{name:"Mossback Cub",faction:"Verdant",type:"champion",cost:1,count:2,power:2,toughness:2,move:2,range:1,keywords:[],figure:"wolf",text:"Sturdy vanguard beast.",flavor:"Small only compared to what follows it out of the canopy."},{name:"Canopy Marksman",faction:"Verdant",type:"champion",cost:2,count:2,power:2,toughness:2,move:2,range:2,keywords:["quickstrike","volley","snare"],figure:"archer",text:"Quickstrike, Volley (2), Snare.",flavor:"Neither flyer nor charger crosses the clearing unpierced."},{name:"Timber Prowler",faction:"Verdant",type:"champion",cost:2,count:2,power:3,toughness:3,move:2,range:1,keywords:[],figure:"wolf",text:"Fierce pack hunter.",flavor:"Three hexes of silent moss, then a flash of teeth."},{name:"Briar Might",faction:"Verdant",type:"surge",cost:1,count:2,effect:"pump",bonus:3,bonusT:3,figure:"spell",text:"Target friendly Champion gets +3/+3 until end of turn.",flavor:"Sap surges like thunder; bark hardens faster than iron."},{name:"Thornhide Mantle",faction:"Verdant",type:"boon",cost:1,count:2,effect:"aura_pump",bonusP:2,bonusT:1,grants:["overrun"],figure:"shrine",text:"Boon: Target friendly Champion gets +2/+1 and Overrun.",flavor:"Woven from living iron-thorns that split shields in two."},{name:"Grove Channeler",faction:"Verdant",type:"champion",cost:2,count:2,power:1,toughness:3,move:2,range:1,keywords:["sparkweaver"],figure:"elf",text:"Sparkweaver (+1 bonus Spark at the start of your turn).",flavor:"Where two Channelers stand, a stampede is only a turn away."},{name:"Bramble Warden",faction:"Verdant",type:"champion",cost:3,count:2,power:3,toughness:4,move:2,range:1,keywords:["snare","shove"],figure:"centaur",text:"Snare, Shove.",flavor:"Vines yank flyers out of the air and hurl intruders off the Wellspring."},{name:"Ironbark Charger",faction:"Verdant",type:"champion",cost:3,count:2,power:4,toughness:3,move:2,range:1,keywords:["overrun"],figure:"centaur",text:"Overrun.",flavor:"Built like a battering ram, and twice as stubborn."},{name:"Heartwood Pillar",faction:"Verdant",type:"pillar",cost:2,count:1,effect:"mana_rock",manaAmt:1,figure:"relic",text:"Pillar: Grants +1 bonus Spark each turn.",flavor:"An ancient bough planted in battle-earth that blooms with pure Spark."},{name:"Stalking Lynx",faction:"Verdant",type:"champion",cost:3,count:2,power:3,toughness:3,move:2,range:1,keywords:["swift","aegis"],figure:"wolf",text:"Swift, Aegis.",flavor:"Too fast for the Weave, too wild for any cage."},{name:"Canopy Colossus",faction:"Verdant",type:"champion",cost:4,count:1,power:5,toughness:5,move:2,range:1,keywords:["snare","overrun"],figure:"ape",text:"Snare, Overrun.",flavor:"It swats wyverns from the sky and tramples shieldwalls on the same stride."},{name:"Elder Hornbeast",faction:"Verdant",type:"champion",cost:5,count:1,power:5,toughness:6,move:2,range:1,keywords:["overrun","shove"],figure:"beast",text:"Overrun, Shove.",flavor:"The oldest monarch of the Thornwood yields a hex to no one."},{name:"Verdant Behemoth",faction:"Verdant",type:"champion",cost:6,count:1,power:6,toughness:6,move:2,range:1,keywords:["overrun","aegis"],figure:"beast",text:"Overrun, Aegis.",flavor:"Spells bounce off its mossy hide like raindrops on a cliff."},{name:"Grove Monolith",faction:"Verdant",type:"pillar",cost:3,count:2,effect:"anthem",figure:"shrine",text:"Pillar: Friendly Champions get +1/+1.",flavor:"Its moss-carved runes awaken the primal fury of every beast nearby."}],Zo={},ci={};for(const i of Object.values(Un))ci[i.deckName]=[];for(const i of ud){const t={...i,cmc:i.cost,count:i.count,drawCount:i.countDraw,keywords:i.keywords?[...i.keywords]:[]};Zo[t.name]=t;const e=Un[t.faction];e&&ci[e.deckName].push([t.count,t.name])}const th=Un.Solari.deckName,eh=Un.Cinder.deckName,ha=new Map;function fd(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return Math.abs(t)}function pd(i,t,e){const n=i.figure||"warrior";if(i.type==="conduit")return`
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
        <line x1="168" y1="122" x2="196" y2="122" stroke="${t}" stroke-width="5" stroke-linecap="round"/>`}}function md(i){if(!i)return null;if(ha.has(i.name))return ha.get(i.name);const t=Un[i.faction]||Un.Solari,e=fd(i.name),n=e%6*60,s=150+(e%31-15),r=96+((e>>4)%21-10),a=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 204" width="300" height="204">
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
    ${pd(i,t.accent,t.color)}
  </svg>`,o="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(a);return ha.set(i.name,o),o}function ta(i){const t=Zo[i];return t?md(t):null}function Vr(i){const t=[];for(const[e,n]of i){const s=Zo[n];if(s)for(let r=0;r<e;r++)t.push({...s,keywords:[...s.keywords||[]]})}return t}function Rl(i,t){if(i<=0)return 0;const n=(Math.max(0,6-t)*1+2)/6;return i*n}function da(i,t,e,n){if(i<=0)return 0;if(e<=0)return 1;const s=(t-1)/6;if(n)return 1-Math.pow(s,i);const r=Math.max(0,6-t)/6,a=1/6,o=Math.min(e,i*2+1);let c=new Float64Array(o+1);c[0]=1;for(let l=0;l<i;l++){const h=new Float64Array(o+1);for(let d=0;d<=o;d++){const f=c[d];f!==0&&(h[d]+=f*s,h[Math.min(o,d+1)]+=f*r,h[Math.min(o,d+2)]+=f*a)}c=h}return c[o]}function yn(i,t){if(!t||!t.isCombatant)return .5;const e=i.getUnitPower(t),n=i.getUnitToughness(t)-t.damage,s=i.players[1-t.owner].tower,r=yt(t,s);let a=e*1.45+Math.max(0,n)*.95;return t.card.type==="planeswalker"&&(a+=4.5),t.keywords.includes("soar")&&(a+=1.6),t.keywords.includes("leech")&&(a+=1.5),t.keywords.includes("bane")&&(a+=2.2),t.keywords.includes("quickstrike")&&(a+=1.2),(t.keywords.includes("volley")||t.range>1)&&(a+=1.4),t.keywords.includes("overrun")&&(a+=.7),t.keywords.includes("sentinel")&&(a+=.6),t.keywords.includes("aegis")&&(a+=1.3),t.keywords.includes("blink")&&(a+=1.2),t.keywords.includes("shove")&&(a+=.8),t.keywords.includes("sparkweaver")&&(a+=i.players[t.owner].lands<4?1.5:.3),t.keywords.includes("bulwark")&&(a=Math.max(1.8,n*.75)),t.pacified&&(a*=.15),!t.keywords.includes("bulwark")&&e>0&&(a+=Math.max(0,4-r)*.45),a}function Ks(i,t,e,n=0,s=0){const r=i.players[t.owner],a=i.players[1-t.owner],o=i.getUnitPower(t)+n,c=i.getUnitToughness(t)+s-t.damage,l=yt(t,e),h=l>1,d=!h&&t.movedDist>=2,f=h?4:d?2:3,u=Rl(o,f);if(e.kind==="tower"){const W=da(o,f,a.hp,!1),J=t.keywords.includes("leech")&&r.hp<20?Math.min(20-r.hp,u)*.7:0;return{score:u*2.4+W*40+J+(d?1.2:0),expDmg:u,pKillDef:W,pDieAtt:0,killsTower:W}}const m=i.units.find(W=>W.id===e.unitId);if(!m)return{score:-999,expDmg:0,pKillDef:0,pDieAtt:0};const _=i.getUnitPower(m),g=i.getUnitToughness(m)-m.damage,p=t.keywords.includes("bane"),S=da(o,f,g,p),E=yt(t,a.tower)===1,x=l===1&&!m.pacified&&_>0&&(!t.keywords.includes("soar")||m.keywords.includes("soar")||m.keywords.includes("snare")||m.range>1||E);let R=0,T=0;if(x){const W=da(_,3,c,m.keywords.includes("bane")),J=Rl(_,3);t.keywords.includes("quickstrike")?(R=(1-S)*W,T=(1-S)*J):(R=W,T=J)}const A=yn(i,m),P=yn(i,t),w=yt(m,r.tower)<=2?2.5:0,v=yt(m,a.tower)<=1?1.4:0,D=t.keywords.includes("leech")&&r.hp<20?Math.min(20-r.hp,u)*.65:0,z=x&&m.keywords.includes("leech")&&a.hp<20?T*.5:0,O=t.keywords.includes("overrun")&&yt(m,a.tower)===1?Math.max(0,u-g)*2.2:0,Y=(1-S)*Math.min(u,g)*.25;return{score:S*(A+w+v)-R*(P*1.12)+Y+D+O-z,expDmg:u,pKillDef:S,pDieAtt:R,defVal:A,attVal:P,def:m}}function gd(i,t,e){const n=t.owner,s=t.keywords.includes("soar"),r=t.keywords.includes("intimidate"),a=t.keywords.includes("quickstrike"),o=i.getUnitPower(t),c=new Map,l=(f,u)=>`${f},${u}`,h=[{c:e.c,r:e.r,cost:0}];c.set(l(e.c,e.r),0);const d=i.units.filter(f=>f.owner!==n&&f.isCombatant&&!f.pacified);for(;h.length>0;){h.sort((u,m)=>u.cost-m.cost);const f=h.shift();if(!(f.cost>c.get(l(f.c,f.r))))for(const u of eo(f.c,f.r)){const m=i.getUnitAt(u.c,u.r);if(i.isTowerHex(u.c,u.r)&&!(u.c===e.c&&u.r===e.r)||m&&m.owner!==n&&!s)continue;let _=1;if(!s){let S=0,E=0;for(const x of d)if(yt(x,u)===1){S++;const R=i.getUnitToughness(x)-x.damage,T=i.getUnitPower(x);x.keywords.includes("bane")&&!a?E+=3.2:x.keywords.includes("bulwark")&&R>o?E+=2.6:T>=i.getUnitToughness(t)&&!a?E+=1.6:E+=.65}r&&S===1&&(E*=.35),_+=E}const g=f.cost+_,p=l(u.c,u.r);(!c.has(p)||g<c.get(p))&&(c.set(p,g),h.push({c:u.c,r:u.r,cost:g}))}}return c}function _d(i,t){const e=i.players[t],n=i.players[1-t];if(!i.inArcaneRelay(t,n.tower))return 0;let s=e.mana,r=0;const a=e.hand.filter(o=>o.effect==="burn"||o.effect==="drain").sort((o,c)=>c.dmg/Math.max(1,c.cmc)-o.dmg/Math.max(1,o.cmc));for(const o of a)o.cmc<=s&&(s-=o.cmc,r+=o.dmg||3);return r}function vd(i,t,e,n){if(n.length===0)return null;const s=i.players[t],r=i.players[1-t],a=i.units.filter(g=>g.owner!==t&&g.isCombatant&&!g.pacified),o=e.keywords||[],c=o.includes("bulwark")||o.includes("bane"),l=(e.range||1)>1||o.includes("sparkweaver")||e.type==="planeswalker",h=o.includes("soar"),d=o.includes("swift"),f=a.filter(g=>g.keywords.includes("soar")),u=a.filter(g=>yt(g,s.tower)<=3);let m=n[0],_=-1e9;for(const g of n){let p=0;const S=yt(g,r.tower),E=yt(g,s.tower);if(c)if(E===1&&(f.length>0||u.length>0)&&(p+=4),u.length>0){const x=Math.min(...u.map(R=>yt(g,R)));p+=(4-x)*2.2}else p+=(6-S)*.6+(g.r===2?1.5:0);else if(l){p+=(6-S)*1.1;for(const x of a){const R=yt(g,x);R===1?p-=4.5:R===2&&(e.range||1)>=2&&(p+=1.8)}e.type==="planeswalker"&&(p+=(6-S)*.8)}else{if(p+=(6-S)*2.4,!h)for(const x of a){const R=Math.abs(g.r-x.r);(x.keywords.includes("bulwark")||x.keywords.includes("bane"))&&(R===0?p-=2.2:R>=2&&(p+=1.4)),!d&&yt(g,x)===1&&i.getUnitPower(x)>=(e.toughness||1)&&(p-=3)}for(const x of qn)i.getUnitAt(x.c,x.r)||(p+=Math.max(0,3-yt(g,x))*.7)}p>_&&(_=p,m=g)}return m}function xd(i,t,e,n=!1){const s=i.players[t],r=i.players[1-t],a=i.getValidSpellTargets(t,e);if(a.length===0||e.effect==="counter"||e.effect==="pump")return null;if(e.effect==="draw")return s.hand.some(c=>c.effect==="counter")&&!n&&s.mana<=3?null:{target:a[0],value:2.2+(e.count||1)*1.4};if(e.type==="champion"){const o=vd(i,t,e,a);if(!o)return null;const c=(e.cmc||1)*2+(e.power||0)*.9+(e.toughness||e.loyalty||1)*.6+((e.keywords||[]).includes("swift")?1.8:0)+((e.keywords||[]).includes("soar")?1.5:0)+(e.type==="planeswalker"?3.5:0)+((e.keywords||[]).includes("sparkweaver")&&s.lands<=3?2.5:0);return{target:o,value:c}}if(e.type==="pillar"){const o=i.units.filter(l=>l.owner===t&&l.isCombatant).length;a.sort((l,h)=>yt(l,s.tower)-yt(h,s.tower));const c=e.effect==="mana_rock"?7:o>=2?4.5+o*1.5:2.5;return{target:a[0],value:c}}if(e.effect==="aura_pump"){let o=null,c=-1e9;for(const l of a){const h=i.units.find(f=>f.id===l.unitId);if(!h||h.keywords.includes("bulwark")||h.pacified||h.keywords.includes("sparkweaver")&&a.length>1)continue;const d=(h.sick?1.5:4)+(h.keywords.includes("soar")?2.5:0)+i.getUnitPower(h)*.7+(h.range>1?1.2:0);d>c&&(c=d,o=l)}return o?{target:o,value:c}:null}if(e.effect==="burn"||e.effect==="drain"){const o=e.dmg||3,c=a.find(d=>d.kind==="tower"&&d.owner===1-t);if(c&&r.hp<=o)return{target:c,value:100};let l=null,h=-1e9;for(const d of a){if(d.kind!=="unit")continue;const f=i.units.find(m=>m.id===d.unitId);if(!f||f.owner===t)continue;if(i.getUnitToughness(f)-f.damage<=o){const m=yn(i,f),_=yt(f,s.tower)<=2?3.5:0,g=m+_+1.5;g>h&&(h=g,l=d)}}return l&&h>=4.2?{target:l,value:h}:c&&(r.hp<=9||n||s.hand.length>=5)?{target:c,value:3.5+o*.8+(r.hp<=8?3:0)}:l&&h>=2.8?{target:l,value:h}:null}if(e.effect==="exile_creature"||e.effect==="destroy_creature"||e.effect==="pacify"||e.effect==="burn_shove"){let o=null,c=-1e9;for(const h of a){const d=i.units.find(u=>u.id===h.unitId);if(!d||d.owner===t||d.pacified)continue;let f=yn(i,d);yt(d,s.tower)<=2&&(f+=4),(d.keywords.includes("soar")||d.keywords.includes("bane")||d.keywords.includes("leech"))&&(f+=1.5),e.effect==="exile_creature"&&r.hp<20&&(f-=Math.min(20-r.hp,i.getUnitPower(d))*.35),f>c&&(c=f,o=h)}const l=s.hp<=8?2.5:4.2;return o&&c>=l?{target:o,value:c+1}:null}if(e.effect==="aoe_wrath"||e.effect==="aoe_burn"){const o=e.radius||2;let c=null,l=-1e9;for(const h of a){let d=0,f=0,u=0;for(const _ of i.units)!_.isCombatant||yt(_,h)>o||(_.owner!==t?(d+=yn(i,_),u++):f+=yn(i,_));const m=d-f*1.15;(u>=2&&m>l||u>=1&&s.hp<=7&&m>l)&&(l=m,c=h)}return c&&l>=4.5?{target:c,value:l+3}:null}return null}function yd(i,t,e){const n=i.getReachableHexes(e);if(n.length===0)return null;const s=i.players[t],r=i.players[1-t],a=e.range>1,o=e.keywords.includes("soar"),c=i.getUnitPower(e),l=i.getUnitToughness(e)-e.damage,h=i.units.filter(T=>T.owner!==t&&T.isCombatant&&!T.pacified),d=h.filter(T=>yt(T,s.tower)<=2&&i.getUnitPower(T)>0),f=h.filter(T=>T.keywords.includes("soar")&&yt(T,s.tower)<=3),u=d.length>0&&s.hp<=14||d.reduce((T,A)=>T+i.getUnitPower(A),0)>=s.hp,g=i.units.filter(T=>T.owner===t&&T.isCombatant&&!T.sick&&!T.tapped&&!T.pacified&&yt(T,r.tower)<=T.range+T.moveLeft).reduce((T,A)=>T+i.getUnitPower(A),0)+_d(i,t)>=r.hp,p=gd(i,e,r.tower),S=(T,A)=>`${T},${A}`,E=[{c:e.c,r:e.r,dist:0,stay:!0},...n.map(T=>({...T,stay:!1}))];let x=E[0],R=-1e9;for(const T of E){let A=0;const P=yt(T,r.tower),w=yt(T,s.tower),v=p.get(S(T.c,T.r))??P+4;if(P<=e.range){const O=!a&&e.movedDist+T.dist>=2;A+=18+(g?25:0)+(O?5.5:0),a&&P===2&&(A+=3.5)}else A-=v*2.6,A-=P*.4;const D=qn.some(O=>O.c===T.c&&O.r===T.r);if(D&&(A+=s.lands<6?5.5:3.2,a&&(A+=2)),u&&!g){w===1&&f.length>0&&(A+=10);for(const O of d){const Y=yt(T,O);if(Y<=e.range){const K={...e,c:T.c,r:T.r,movedDist:e.movedDist+T.dist},W=Ks(i,K,{kind:"unit",c:O.c,r:O.r,unitId:O.id});W.score>-1&&(A+=7.5+W.score)}else Y===1&&!a&&(A+=3)}}let z=0;for(const O of h){const Y=yt(T,O),K=i.getUnitPower(O),W=i.getUnitToughness(O)-O.damage;if(Y<=e.range&&(!O.keywords.includes("soar")||o||a||e.keywords.includes("snare")||yt(O,s.tower)===1)){const X={...e,c:T.c,r:T.r,movedDist:e.movedDist+T.dist},at=Ks(i,X,{kind:"unit",c:O.c,r:O.r,unitId:O.id});at.score>z&&(z=at.score)}Y===1&&(a?A-=6:o||(O.keywords.includes("bane")&&!e.keywords.includes("quickstrike")&&c>1?A-=6.5:O.keywords.includes("bulwark")&&W>c?A-=4.5:K>=l&&!e.keywords.includes("quickstrike")&&z<1&&(A-=2.5)))}z>1.2&&(A+=z*1.15),T.stay&&P>e.range&&!D&&(A-=.15),A>R&&(R=A,x=T)}return x.stay?null:{c:x.c,r:x.r}}function Md(i,t){const e=i.players[t],n=i.players[1-t],s=e.hand.findIndex(r=>r.effect==="pump"&&r.cmc<=e.mana);if(s!==-1){const r=e.hand[s],a=r.bonus||2;r.bonusT;const o=i.units.filter(h=>h.owner===t&&h.isCombatant&&!h.sick&&!h.tapped&&!h.pacified&&!h.attacked&&i.inArcaneRelay(t,h));let c=null,l=0;for(const h of o){const d=i.getAttackableTargets(h);for(const f of d){const u=Ks(i,h,f,0,0),m=Ks(i,h,f,a,a),_=m.score-Math.max(0,u.score),g=f.kind==="tower"&&m.killsTower>.7&&u.killsTower<.6,p=f.kind==="tower"&&n.hp<=12;if(g)return{handIdx:s,target:{kind:"unit",c:h.c,r:h.r,unitId:h.id}};(_>=4.2||p)&&_>l&&(l=_,c=h)}}if(c)return{handIdx:s,target:{kind:"unit",c:c.c,r:c.r,unitId:c.id}}}return null}function bd(i,t){var a,o,c;if(i.stack.length===0)return null;const e=i.stack[i.stack.length-1];if(e.caster===t)return null;const n=i.players[t];i.players[1-t];const s=e.card,r=n.hand.findIndex(l=>l.effect==="counter"&&l.cmc<=n.mana);if(r!==-1){let l=!1;if(s.effect==="aoe_wrath"||s.effect==="aoe_burn")l=!0;else if(s.type==="planeswalker")l=!0;else if((s.effect==="burn"||s.effect==="drain")&&((a=e.target)==null?void 0:a.kind)==="tower"&&n.hp<=(s.dmg||3)+3)l=!0;else if(s.effect==="exile_creature"||s.effect==="destroy_creature"||s.effect==="pacify"||s.effect==="burn_shove"){const h=i.units.find(d=>{var f;return d.id===((f=e.target)==null?void 0:f.unitId)});h&&h.owner===t&&yn(i,h)>=5&&(l=!0)}else(s.cmc>=3||s.cmc>=2&&n.mana>=3||s.effect==="counter")&&(l=!0);if(l)return{handIdx:r,target:{kind:"stack"}}}if((s.effect==="burn"||s.effect==="drain")&&((o=e.target)==null?void 0:o.kind)==="unit"){const l=i.units.find(h=>h.id===e.target.unitId);if(l&&l.owner===t&&i.inArcaneRelay(t,l)){const h=i.getUnitToughness(l)-l.damage,d=s.dmg||3,f=n.hand.findIndex(u=>u.effect==="pump"&&u.cmc<=n.mana&&h+(u.bonus||3)>d);if(f!==-1&&h<=d&&yn(i,l)>=3.8)return{handIdx:f,target:{kind:"unit",c:l.c,r:l.r,unitId:l.id}}}}if((s.effect==="aura_pump"||s.effect==="pump")&&((c=e.target)==null?void 0:c.kind)==="unit"){const l=i.units.find(h=>h.id===e.target.unitId);if(l&&l.owner!==t&&i.inArcaneRelay(t,l)&&!l.keywords.includes("aegis")&&!l.keywords.includes("shroud")){const h=n.hand.findIndex(d=>d.type==="surge"&&d.cmc<=n.mana&&(d.effect==="destroy_creature"||d.effect==="exile_creature"||(d.effect==="burn"||d.effect==="drain")&&(d.dmg||3)>=i.getUnitToughness(l)-l.damage));if(h!==-1)return{handIdx:h,target:{kind:"unit",c:l.c,r:l.r,unitId:l.id}}}}return null}function Sd(i,t,e){if(i.stack.length>0||i.winner!==null)return null;const n=i.players[t],s=i.players[1-t];if(n.mana<=0)return null;if(e==="before_combat"){const r=i.units.filter(a=>a.owner!==t&&a.isCombatant&&!a.sick&&!a.tapped&&!a.pacified&&i.inArcaneRelay(t,a)).filter(a=>!a.keywords.includes("aegis")&&!a.keywords.includes("shroud")).filter(a=>yt(a,n.tower)<=a.range||a.movedDist>=2).sort((a,o)=>yn(i,o)-yn(i,a));for(const a of r){const o=i.getUnitToughness(a)-a.damage,c=n.hand.findIndex(l=>l.type==="surge"&&l.cmc<=n.mana&&((l.effect==="burn"||l.effect==="drain")&&(l.dmg||3)>=o||(l.effect==="destroy_creature"||l.effect==="exile_creature")&&yn(i,a)>=4.2));if(c!==-1)return{handIdx:c,target:{kind:"unit",c:a.c,r:a.r,unitId:a.id}}}}if(e==="end_of_turn"){const r=n.hand.findIndex(a=>a.type==="surge"&&a.effect==="draw"&&a.cmc<=n.mana);if(r!==-1)return{handIdx:r,target:{kind:"self",c:n.tower.c,r:n.tower.r}};if(i.inArcaneRelay(t,s.tower)){const a=n.hand.findIndex(o=>o.type==="surge"&&(o.effect==="burn"||o.effect==="drain")&&o.cmc<=n.mana);if(a!==-1)return{handIdx:a,target:{kind:"tower",c:s.tower.c,r:s.tower.r,owner:1-t}}}}return null}function wd(i,t){if(i.winner!==null||i.activePlayer!==t)return"done";const e=i.players[t],n=i.players[1-t];if(i.stack.length>0)return i.resolveTopOfStack(),"step";if(i.phase==="MAIN1"||i.phase==="MAIN2"){const s=i.phase==="MAIN2";if(!e.landPlayedThisTurn){const m=e.hand.findIndex(_=>_.type==="conduit");if(m!==-1)return i.playLand(t,m),"step"}const r=e.hand.some(m=>m.effect==="counter")&&e.lands>=3&&e.hp>6,a=!s&&e.hand.some(m=>m.effect==="pump")&&i.units.some(m=>{if(m.owner!==t||!m.isCombatant||m.sick||m.tapped||m.pacified)return!1;const _=m.range+m.moveLeft;return yt(m,n.tower)<=_?!0:i.units.some(g=>g.owner!==t&&g.isCombatant&&yt(m,g)<=_)}),o=(r?2:0)+(a?1:0),c=[],l=e.mana+c.length,h=m=>{let _=null;for(let g=0;g<e.hand.length;g++){const p=e.hand[g];if(p.type==="conduit"||p.cmc>m)continue;const S=xd(i,t,p,s);S&&(!_||S.value>_.value)&&(_={idx:g,card:p,...S})}return _},d=h(l),f=d&&d.value>=90?e.mana:Math.max(0,e.mana-o),u=h(f);if(c.length>0){const m=d&&d.value>=90?l:Math.max(0,l-o),_=h(m);if(_&&(!u||_.value>u.value+.5)&&_.card.cmc>f)return i.tapManaDork(c[0].id),"step"}return u?(i.castSpell(t,u.idx,u.target),"cast"):(i.nextPhase(),s?"done":"step")}if(i.phase==="MOVE"){const s=i.units.filter(r=>r.owner===t&&r.isCombatant&&!r.sick&&!r.tapped&&!r.pacified&&r.moveLeft>0).sort((r,a)=>{const o=c=>(c.keywords.includes("soar")?20:0)+(c.range>1?10:0)+i.getUnitPower(c);return o(a)-o(r)});if(s.length>0){const r=s[0],a=yd(i,t,r);return a&&i.moveUnit(r.id,a.c,a.r),r.moveLeft=0,"step"}return i.nextPhase(),"step"}if(i.phase==="COMBAT"){const s=i.combatStep();if(s==="block")return"blocks";if(s==="resolved")return i.nextPhase(),"step";const r=Md(i,t);if(r)return i.castSpell(t,r.handIdx,r.target),"cast";const a=i.units.filter(o=>o.owner===t&&o.isCombatant&&!o.sick&&!o.tapped&&!o.pacified&&!o.attacked).sort((o,c)=>{const l=h=>(h.range>1?30:0)+(h.keywords.includes("quickstrike")?15:0)+i.getUnitPower(h);return l(c)-l(o)});for(const o of a){const c=i.getAttackableTargets(o);if(c.length===0){o.attacked=!0;continue}let l=null,h=-1e9;for(const f of c){const u=Ks(i,o,f);u.score>h&&(h=u.score,l=f)}const d=e.hp<=6&&(l==null?void 0:l.kind)==="unit"?-1.5:.25;if(l&&h>=d)return i.declareAttack(o.id,l),"step";o.attacked=!0}return i.declaredAttacks().length>0?i.finishDeclarations().waitingForBlocks?"blocks":"step":(i.nextPhase(),"step")}return"done"}const $s=7,Ys=7,to={c:3,r:3},qs={c:3,r:0},js={c:3,r:6},qn=[{c:1,r:3},{c:5,r:3}],ua=["MAIN1","MOVE","COMBAT","MAIN2"];function Pl(i,t){const e=i,n=t-(i-(i&1)>>1),s=-e-n;return{x:e,y:s,z:n}}function yt(i,t){const e=Pl(i.c,i.r),n=Pl(t.c,t.r);return Math.max(Math.abs(e.x-n.x),Math.abs(e.y-n.y),Math.abs(e.z-n.z))}function An(i,t){return i<0||i>=$s||t<0||t>=Ys?!1:yt({c:i,r:t},to)<=3}function eo(i,t){const n=(i&1)===0?[[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[0,1]]:[[1,1],[1,0],[0,-1],[-1,0],[-1,1],[0,1]],s=[];for(const[r,a]of n){const o=i+r,c=t+a;An(o,c)&&s.push({c:o,r:c})}return s}function Dl(i){const t=i.slice();for(let e=t.length-1;e>0;e--){const n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function Ll(i){return JSON.parse(JSON.stringify(i))}class Ed{constructor(t,e,n="ai"){this.mode=n,this.turn=1,this.activePlayer=0,this.phase="MAIN1",this.winner=null,this.nextUid=1,this.nextStackId=1,this.players=[{id:0,name:n==="ai"?"You":"Player 1",hp:20,tower:qs,deck:Dl(t),hand:[],graveyard:[],lands:0,mana:0,landPlayedThisTurn:!1,anthems:0,manaRocks:0},{id:1,name:n==="ai"?"Vex":"Player 2",hp:20,tower:js,deck:Dl(e),hand:[],graveyard:[],lands:0,mana:0,landPlayedThisTurn:!1,anthems:0,manaRocks:0}];for(const s of this.players)for(let r=0;r<7;r++)s.deck.length&&s.hand.push(s.deck.pop());this.units=[],this.stack=[],this.priorityPlayer=0,this.log=[],this.lastDiceRoll=null,this.lastVfx=[],this.fxSeq=0,this.fxEvents=[],this.combat={step:"declare",attacks:[]},this.lastCombatRolls=[],this.combatRollSeq=0,this.addLog(`Match started vs ${this.players[1].name}! Destroy the enemy Citadel (20 HP).`),this.startTurn(!0)}snapshot(){return Ll({turn:this.turn,activePlayer:this.activePlayer,phase:this.phase,winner:this.winner,nextUid:this.nextUid,nextStackId:this.nextStackId,players:this.players,units:this.units,stack:this.stack,priorityPlayer:this.priorityPlayer,log:this.log,lastDiceRoll:this.lastDiceRoll,combat:this.combat})}restore(t){const e=Ll(t);this.turn=e.turn,this.activePlayer=e.activePlayer,this.phase=e.phase,this.winner=e.winner,this.nextUid=e.nextUid,this.nextStackId=e.nextStackId,this.players=e.players,this.units=e.units,this.stack=e.stack,this.priorityPlayer=e.priorityPlayer,this.log=e.log,this.lastDiceRoll=e.lastDiceRoll,this.combat=e.combat||{step:"declare",attacks:[]},this.lastVfx=[],this.fxEvents=[],this.restoredAt=(this.restoredAt||0)+1}pushFx(t){this.fxEvents||(this.fxEvents=[]),this.fxEvents.push(t),this.fxEvents.length>80&&this.fxEvents.shift()}addLog(t){this.log.unshift(`[T${this.turn}] ${t}`),this.log.length>60&&this.log.pop()}isTowerHex(t,e){return t===qs.c&&e===qs.r||t===js.c&&e===js.r}getUnitAt(t,e){return this.units.find(n=>n.c===t&&n.r===e)||null}isOccupied(t,e){return An(t,e)?this.isTowerHex(t,e)||!!this.getUnitAt(t,e):!0}adjacentEnemyCount(t,e,n){return this.units.filter(s=>s.owner!==t&&s.isCombatant&&!s.pacified&&yt(s,{c:e,r:n})===1).length}hasAdjacentEnemy(t,e,n){return this.adjacentEnemyCount(t,e,n)>0}inArcaneRelay(t,e){if(!e||!An(e.c,e.r))return!1;const n=this.players[t].tower;return yt(n,e)<=4?!0:this.units.some(s=>s.owner===t&&s.isCombatant&&yt(s,e)<=3)}getDeploymentHexes(t){const e=this.players[t].tower,n=this.units.filter(r=>r.owner===t&&r.card.type==="planeswalker"),s=[];for(let r=0;r<$s;r++)for(let a=0;a<Ys;a++){if(!An(r,a)||this.isOccupied(r,a))continue;const o=yt({c:r,r:a},e)<=2,c=n.some(l=>yt({c:r,r:a},l)===1);(o||c)&&s.push({c:r,r:a})}return s}getReachableHexes(t){if(!t||!t.isCombatant||t.sick||t.tapped||t.pacified||t.moveLeft<=0)return[];const e=t.keywords.includes("soar");if(t.keywords.includes("blink")){const h=[];for(let d=0;d<$s;d++)for(let f=0;f<Ys;f++){if(!An(d,f)||this.isOccupied(d,f))continue;const u=yt(t,{c:d,r:f});u>=1&&u<=t.moveLeft&&h.push({c:d,r:f,dist:u})}return h}const n=t.keywords.includes("intimidate"),s=[],r=new Map,a=(h,d)=>`${h},${d}`,o=[{c:t.c,r:t.r,dist:0,stopped:!1}];r.set(a(t.c,t.r),0);const l=!e&&this.hasAdjacentEnemy(t.owner,t.c,t.r)?1:t.moveLeft;for(;o.length>0;){const h=o.shift();if(!(h.dist>=l||h.stopped))for(const d of eo(h.c,h.r)){const f=this.getUnitAt(d.c,d.r);if(this.isTowerHex(d.c,d.r)||f&&f.owner!==t.owner&&!e)continue;const u=h.dist+1,m=a(d.c,d.r);if(r.has(m)&&r.get(m)<=u)continue;r.set(m,u);const _=this.adjacentEnemyCount(t.owner,d.c,d.r),g=!e&&(n?_>=2:_>=1);f||s.push({c:d.c,r:d.r,dist:u}),o.push({c:d.c,r:d.r,dist:u,stopped:g})}}return s}getAttackableTargets(t){if(this.combat&&this.combat.step!=="declare")return[];if(!t||!t.isCombatant||t.sick||t.tapped||t.pacified||t.attacked)return[];const e=t.owner,n=this.players[1-e];if(this.getUnitPower(t)<=0)return[];const r=[];yt(t,n.tower)<=t.range&&r.push({kind:"tower",c:n.tower.c,r:n.tower.r,owner:1-e});const a=t.keywords.includes("soar");for(const o of this.units){if(o.owner===e||!o.isCombatant||yt(t,o)>t.range)continue;const l=yt(o,this.players[e].tower)===1;o.keywords.includes("soar")&&!a&&t.range===1&&!t.keywords.includes("snare")&&!l||r.push({kind:"unit",c:o.c,r:o.r,unitId:o.id})}return r}getUnitPower(t){return t.power+(t.tempBonus||0)+(t.card.type==="champion"?this.players[t.owner].anthems:0)}getUnitToughness(t){return t.toughness+(t.tempBonusT??t.tempBonus??0)+(t.card.type==="champion"?this.players[t.owner].anthems:0)}getPlayableInstants(t){if(this.winner!==null)return[];const e=this.players[t],n=[];for(let s=0;s<e.hand.length;s++){const r=e.hand[s];if(r.type!=="surge"||r.cmc>e.mana)continue;const a=this.getValidSpellTargets(t,r);a.length>0&&n.push({idx:s,card:r,targets:a})}return n}startTurn(t=!1){const e=this.players[this.activePlayer];this.phase="MAIN1",this.priorityPlayer=this.activePlayer,this.combat={step:"declare",attacks:[]},e.landPlayedThisTurn=!1;for(const r of this.units)r.owner===this.activePlayer&&(r.sick=!1,r.tapped=!1,r.moveLeft=r.move,r.movedDist=0,r.attacked=!1),r.tempBonus=0,r.tempBonusT=0;if(!(t&&this.activePlayer===0)){if(e.deck.length===0){this.winner=1-this.activePlayer,this.addLog(`${e.name} decked out! ${this.players[this.winner].name} wins!`);return}e.hand.push(e.deck.pop())}let n=0;for(const r of qn)this.units.some(a=>a.owner===this.activePlayer&&a.isCombatant&&a.c===r.c&&a.r===r.r)&&n++;const s=this.units.filter(r=>r.owner===this.activePlayer&&r.isCombatant&&!r.pacified&&r.keywords.includes("sparkweaver")).length;e.mana=e.lands+e.manaRocks+n+s,n>0&&this.addLog(`${e.name} gained +${n} Wellspring Spark!`)}playLand(t,e){if(this.winner!==null)return{ok:!1,reason:"Game over"};if(t!==this.activePlayer||this.phase!=="MAIN1"&&this.phase!=="MAIN2")return{ok:!1,reason:"Conduits can only be played in your Main Phase."};if(this.stack.length>0)return{ok:!1,reason:"Resolve The Weave first."};const n=this.players[t];if(n.landPlayedThisTurn)return{ok:!1,reason:"Already played a Conduit this turn."};const s=n.hand[e];return!s||s.type!=="conduit"?{ok:!1,reason:"Not a Conduit."}:(n.hand.splice(e,1),n.lands++,n.mana++,n.landPlayedThisTurn=!0,this.addLog(`${n.name} played ${s.name} (${n.lands} Conduits).`),{ok:!0})}tapManaDork(t){const e=this.units.find(n=>n.id===t);return!e||e.owner!==this.activePlayer||e.sick||e.tapped||e.pacified||!e.keywords.includes("sparkweaver")?{ok:!1}:(e.tapped=!0,e.moveLeft=0,this.players[e.owner].mana+=1,this.addLog(`${this.players[e.owner].name} channeled ${e.card.name} for +1 Spark.`),{ok:!0})}canTargetUnit(t,e){return!(!e.isCombatant||!this.inArcaneRelay(t,e)||e.keywords.includes("shroud")||e.owner!==t&&e.keywords.includes("aegis"))}getValidSpellTargets(t,e){if(!e||e.type==="conduit")return[];if(e.effect==="counter")return this.stack.length>0?[{kind:"stack"}]:[];if(e.type==="champion"||e.type==="pillar")return this.getDeploymentHexes(t).map(n=>({kind:"hex",c:n.c,r:n.r}));if(e.effect==="draw")return[{kind:"self",c:this.players[t].tower.c,r:this.players[t].tower.r}];if(e.effect==="pump"||e.effect==="aura_pump")return this.units.filter(n=>n.owner===t&&this.canTargetUnit(t,n)).map(n=>({kind:"unit",c:n.c,r:n.r,unitId:n.id}));if(e.effect==="exile_creature"||e.effect==="destroy_creature"||e.effect==="pacify"||e.effect==="burn_shove")return this.units.filter(n=>n.owner!==t&&this.canTargetUnit(t,n)).map(n=>({kind:"unit",c:n.c,r:n.r,unitId:n.id}));if(e.effect==="burn"||e.effect==="drain"){const n=[],s=this.players[1-t];this.inArcaneRelay(t,s.tower)&&n.push({kind:"tower",c:s.tower.c,r:s.tower.r,owner:1-t});for(const r of this.units)this.canTargetUnit(t,r)&&n.push({kind:"unit",c:r.c,r:r.r,unitId:r.id});return n}if(e.effect==="aoe_wrath"||e.effect==="aoe_burn"){const n=[];for(let s=0;s<$s;s++)for(let r=0;r<Ys;r++)An(s,r)&&this.inArcaneRelay(t,{c:s,r})&&n.push({kind:"hex",c:s,r});return n}return[]}castSpell(t,e,n){if(this.winner!==null)return{ok:!1,reason:"Game over"};const s=this.players[t],r=s.hand[e];if(!r||r.type==="conduit")return{ok:!1,reason:"Invalid spell"};if(!(r.type==="surge"||(r.keywords||[]).includes("flash"))){if(t!==this.activePlayer)return{ok:!1,reason:"Only Surges can be cast on the opponent's turn."};if(this.phase!=="MAIN1"&&this.phase!=="MAIN2")return{ok:!1,reason:"Cast non-Surges in your Main Phase."};if(this.stack.length>0)return{ok:!1,reason:"The Weave must be empty for non-Surges."}}if(s.mana<r.cmc)return{ok:!1,reason:`Need ${r.cmc} Spark (have ${s.mana}).`};if(r.effect==="counter"&&this.stack.length===0)return{ok:!1,reason:"No spell on The Weave to counter!"};s.hand.splice(e,1),s.mana-=r.cmc;const o={id:this.nextStackId++,caster:t,card:r,target:n||{kind:"self",c:s.tower.c,r:s.tower.r}};return this.stack.push(o),this.priorityPlayer=1-t,this.addLog(`${s.name} cast ${r.name} → onto The Weave!`),{ok:!0,item:o}}resolveTopOfStack(){if(this.stack.length===0||this.winner!==null)return{ok:!1};const t=this.stack.pop(),{caster:e,card:n,target:s}=t,r=this.players[e];if(this.players[1-e],n.effect==="counter"){if(this.stack.length>0){const a=this.stack.pop();this.players[a.caster].graveyard.push(a.card),this.addLog(`${n.name} countered ${a.card.name}!`),this.lastVfx.push({type:"burst",hex:a.target,color:3718648})}r.graveyard.push(n)}else if(n.type==="champion"){const a=s&&!this.isOccupied(s.c,s.r)?s:this.getDeploymentHexes(e)[0];if(a){const o={id:this.nextUid++,owner:e,card:n,c:a.c,r:a.r,power:n.power??1,toughness:n.toughness??(n.loyalty||1),damage:0,tempBonus:0,sick:!(n.keywords||[]).includes("swift"),tapped:!1,pacified:!1,isCombatant:!0,range:Math.min(n.range||1,2),move:n.move??(n.type==="planeswalker"?1:2),moveLeft:(n.keywords||[]).includes("swift")?n.move??2:0,movedDist:0,attacked:!1,keywords:[...n.keywords||[]]};this.units.push(o),this.addLog(`${n.name} deployed at (${a.c+1},${a.r+1}).`),this.lastVfx.push({type:"burst",hex:a,color:e===0?6333946:16281969}),o.keywords.includes("insight")&&r.deck.length&&(r.hand.push(r.deck.pop()),this.addLog(`${r.name} drew a card from ${n.name}.`))}}else if(n.type==="pillar"){const a=s&&!this.isOccupied(s.c,s.r)?s:this.getDeploymentHexes(e)[0];n.effect==="anthem"&&r.anthems++,n.effect==="mana_rock"&&(r.manaRocks+=n.manaAmt||1,r.mana+=n.manaAmt||1),a&&this.units.push({id:this.nextUid++,owner:e,card:n,c:a.c,r:a.r,power:0,toughness:99,damage:0,tempBonus:0,sick:!1,tapped:!1,pacified:!1,isCombatant:!1,range:0,move:0,moveLeft:0,movedDist:0,keywords:[]}),this.addLog(`${n.name} erected as a Pillar!`)}else if(n.effect==="draw"){const a=n.drawCount||n.countDraw||1;for(let o=0;o<a;o++)r.deck.length&&r.hand.push(r.deck.pop());this.addLog(`${r.name} resolved ${n.name} (drew ${a}).`),r.graveyard.push(n)}else if(n.effect==="pump"){const a=this.units.find(o=>o.id===(s==null?void 0:s.unitId));a&&(a.tempBonus=(a.tempBonus||0)+(n.bonus||3),this.addLog(`${a.card.name} got +${n.bonus||3}/+${n.bonus||3}!`),this.lastVfx.push({type:"burst",hex:a,color:4906624})),r.graveyard.push(n)}else if(n.effect==="aura_pump"){const a=this.units.find(o=>o.id===(s==null?void 0:s.unitId));if(a){a.power+=n.bonusP||2,n.bonusT&&(a.toughness+=n.bonusT);for(const o of n.grants||[])a.keywords.includes(o)||a.keywords.push(o);this.addLog(`${n.name} empowered ${a.card.name} (+${n.bonusP||2}/+${n.bonusT||0})!`),this.lastVfx.push({type:"burst",hex:a,color:16436245})}}else if(n.effect==="pacify"){const a=this.units.find(o=>o.id===(s==null?void 0:s.unitId));a&&(a.pacified=!0,this.addLog(`${a.card.name} was Pacified!`),this.lastVfx.push({type:"burst",hex:a,color:14870768}))}else if(n.effect==="exile_creature"||n.effect==="destroy_creature"){const a=this.units.find(o=>o.id===(s==null?void 0:s.unitId));if(a){if(n.effect==="exile_creature"){const o=this.getUnitPower(a),c=this.players[a.owner];c.hp=Math.min(20,c.hp+o)}this.units=this.units.filter(o=>o.id!==a.id),this.players[a.owner].graveyard.push(a.card),this.pushFx({type:"death",unitId:a.id,c:a.c,r:a.r,source:"spell"}),this.addLog(`${n.name} removed ${a.card.name}!`),this.lastVfx.push({type:"burst",hex:a,color:16498468})}r.graveyard.push(n)}else if(n.effect==="burn_shove"){const a=this.units.find(o=>o.id===(s==null?void 0:s.unitId));if(a){const o=n.dmg||2;a.damage+=o,this.lastVfx.push({type:"burst",hex:a,color:3718648});const c=a.damage>=this.getUnitToughness(a);this.pushFx({type:"damage",kind:"unit",unitId:a.id,c:a.c,r:a.r,amount:o,source:"spell",spell:n.name,killed:c}),c?(this.units=this.units.filter(l=>l.id!==a.id),this.pushFx({type:"death",unitId:a.id,c:a.c,r:a.r,source:"spell"}),this.players[a.owner].graveyard.push(a.card),this.addLog(`${n.name} dealt ${o} to ${a.card.name} (felled)!`)):(this.addLog(`${n.name} dealt ${o} to ${a.card.name}.`),this.shoveUnitAway(a,r.tower))}r.graveyard.push(n)}else if(n.effect==="aoe_burn"){const a=s&&An(s.c,s.r)?s:to,o=n.radius||2,c=n.dmg||3,l=this.units.filter(d=>d.isCombatant&&d.owner!==e&&yt(d,a)<=o);let h=0;for(const d of l){d.damage+=c;const f=d.damage>=this.getUnitToughness(d);this.pushFx({type:"damage",kind:"unit",unitId:d.id,c:d.c,r:d.r,amount:c,source:"spell",spell:n.name,killed:f}),f&&(h++,this.units=this.units.filter(u=>u.id!==d.id),this.players[d.owner].graveyard.push(d.card),this.pushFx({type:"death",unitId:d.id,c:d.c,r:d.r,source:"spell"}))}this.addLog(`${n.name} scorched radius ${o} at (${a.c+1},${a.r+1}) — ${h} Champions felled!`),this.lastVfx.push({type:"burst",hex:a,color:16347926}),r.graveyard.push(n)}else if(n.effect==="burn"||n.effect==="drain"){const a=n.dmg||3;if((s==null?void 0:s.kind)==="tower"){const o=this.players[s.owner];o.hp-=a,this.pushFx({type:"damage",kind:"tower",owner:o.id,c:o.tower.c,r:o.tower.r,amount:a,hpAfter:o.hp,source:"spell",spell:n.name}),this.addLog(`${n.name} dealt ${a} damage to ${o.name}'s Citadel (${Math.max(0,o.hp)} HP)!`),this.lastVfx.push({type:"burst",hex:o.tower,color:16347926}),n.effect==="drain"&&(r.hp=Math.min(20,r.hp+(n.heal||a))),o.hp<=0&&(this.winner=1-o.id)}else{const o=this.units.find(c=>c.id===(s==null?void 0:s.unitId));if(o){o.damage+=a,this.lastVfx.push({type:"burst",hex:o,color:16347926});const c=o.damage>=this.getUnitToughness(o);this.pushFx({type:"damage",kind:"unit",unitId:o.id,c:o.c,r:o.r,amount:a,source:"spell",spell:n.name,killed:c}),c?(this.units=this.units.filter(l=>l.id!==o.id),this.pushFx({type:"death",unitId:o.id,c:o.c,r:o.r,source:"spell"}),this.players[o.owner].graveyard.push(o.card),this.addLog(`${n.name} burned ${o.card.name} for ${a} (destroyed)!`)):this.addLog(`${n.name} dealt ${a} to ${o.card.name}.`),n.effect==="drain"&&(r.hp=Math.min(20,r.hp+(n.heal||a)))}}r.graveyard.push(n)}else if(n.effect==="aoe_wrath"){const a=s&&An(s.c,s.r)?s:to,o=n.radius||2,c=this.units.filter(l=>l.isCombatant&&yt(l,a)<=o);this.units=this.units.filter(l=>!l.isCombatant||yt(l,a)>o);for(const l of c)this.players[l.owner].graveyard.push(l.card),this.pushFx({type:"death",unitId:l.id,c:l.c,r:l.r,source:"spell"});this.addLog(`${n.name} blasted radius ${o} at (${a.c+1},${a.r+1}) — ${c.length} Champions felled!`),this.lastVfx.push({type:"burst",hex:a,color:16777215}),r.graveyard.push(n)}return this.stack.length===0&&(this.priorityPlayer=this.activePlayer),{ok:!0,resolved:t}}shoveUnitAway(t,e){if(!t||!e)return!1;const n=yt(t,e),s=eo(t.c,t.r).filter(o=>!this.isOccupied(o.c,o.r)&&yt(o,e)>n).sort((o,c)=>yt(c,e)-yt(o,e));if(s.length===0)return!1;const r=s[0],a={c:t.c,r:t.r};return t.c=r.c,t.r=r.r,this.pushFx({type:"move",unitId:t.id,from:a,to:r}),this.addLog(`${t.card.name} was shoved to (${r.c+1},${r.r+1})!`),!0}moveUnit(t,e,n){if(this.winner!==null||this.phase!=="MOVE"||this.stack.length>0)return{ok:!1};if(!An(e,n))return{ok:!1,reason:"Hex off board"};const s=this.units.find(o=>o.id===t);if(!s||s.owner!==this.activePlayer)return{ok:!1};const r=this.getReachableHexes(s).find(o=>o.c===e&&o.r===n);if(!r)return{ok:!1,reason:"Hex out of reach"};const a={c:s.c,r:s.r};if(s.c=e,s.r=n,s.moveLeft-=r.dist,s.movedDist+=r.dist,this.pushFx({type:"move",unitId:s.id,from:a,to:{c:e,r:n}}),!s.keywords.includes("soar")){const o=this.adjacentEnemyCount(s.owner,s.c,s.r);(s.keywords.includes("intimidate")?o>=2:o>=1)&&(s.moveLeft=0)}return this.addLog(`${s.card.name} moved to (${e+1},${n+1})${s.movedDist>=2?" [CHARGED!]":""}.`),{ok:!0}}rollD6Pool(t,e,n){const s=[];let r=0,a=0,o=0;for(let c=0;c<t;c++){const l=1+Math.floor(Math.random()*6),h=l===6,d=l>=e;h?(r+=2,a++,o++):d&&(r+=1,a++),s.push({val:l,hit:d,crit:h})}return{dice:s,dmg:r,hits:a,crits:o,hitOn:e,lethal:n&&a>0}}combatStep(){return this.combat||(this.combat={step:"declare",attacks:[]}),this.combat.step}defenderIdx(){return 1-this.activePlayer}declaredAttacks(){return this.combat&&this.combat.attacks||[]}targetLabel(t){if(t.kind==="tower"){const n=this.players[t.owner];return n.name==="You"?"Your Citadel":`${n.name}'s Citadel`}const e=this.units.find(n=>n.id===t.unitId);return e?e.card.name:"a fallen unit"}declareAttack(t,e){if(this.winner!==null||this.phase!=="COMBAT"||this.stack.length>0)return{ok:!1};if(this.combatStep()!=="declare")return{ok:!1,reason:"Attackers are already declared."};const n=this.units.find(a=>a.id===t);if(!n||n.owner!==this.activePlayer||n.sick||n.tapped||n.pacified||n.attacked)return{ok:!1};const s=this.getAttackableTargets(n).find(a=>a.kind===e.kind&&a.c===e.c&&a.r===e.r);if(!s)return{ok:!1,reason:"Target out of range"};n.attacked=!0;const r={attackerId:n.id,target:{kind:s.kind,c:s.c,r:s.r,unitId:s.unitId??null,owner:s.owner??null},blockerId:null};return this.combat.attacks.push(r),this.addLog(`${n.card.name} attacks ${this.targetLabel(r.target)} (declared).`),{ok:!0}}undeclareAttack(t){if(this.combatStep()!=="declare")return{ok:!1};const e=this.combat.attacks.findIndex(s=>s.attackerId===t);if(e<0)return{ok:!1};this.combat.attacks.splice(e,1);const n=this.units.find(s=>s.id===t);return n&&(n.attacked=!1),{ok:!0}}canBlock(t,e){if(!t||!e)return!1;const n=this.defenderIdx();if(t.owner!==n||!t.isCombatant||t.pacified||t.tapped||t.card.type==="planeswalker")return!1;const s=this.units.find(o=>o.id===e.attackerId);if(!s)return!1;const r=yt(t,s),a=t.range>1;if(!(r===1||r===2&&a))return!1;if(s.keywords.includes("soar")){const o=t.keywords.includes("soar")||t.keywords.includes("snare"),c=e.target.kind==="tower"&&yt(t,this.players[n].tower)===1;if(!o&&!c)return!1}return!0}legalBlocksFor(t){const e=this.units.find(n=>n.id===t);return e?this.declaredAttacks().filter(n=>this.canBlock(e,n)).map(n=>n.attackerId):[]}legalBlockersFor(t){const e=this.declaredAttacks().find(n=>n.attackerId===t);return e?this.units.filter(n=>this.canBlock(n,e)).map(n=>n.id):[]}anyLegalBlock(){return this.declaredAttacks().some(t=>this.units.some(e=>this.canBlock(e,t)))}defenderIsAi(){return this.mode==="ai"&&this.defenderIdx()===1}finishDeclarations(){return this.phase!=="COMBAT"||this.combatStep()!=="declare"?{ok:!1}:this.combat.attacks.length===0?{ok:!0,waitingForBlocks:!1,rolls:[]}:this.anyLegalBlock()?this.defenderIsAi()?(this.combat.step="block",this.aiAssignBlocks(),{ok:!0,waitingForBlocks:!1,rolls:this.resolveCombat()}):(this.combat.step="block",this.addLog(`${this.players[this.defenderIdx()].name}: assign blockers.`),{ok:!0,waitingForBlocks:!0,rolls:[]}):{ok:!0,waitingForBlocks:!1,rolls:this.resolveCombat()}}assignBlock(t,e){if(this.combatStep()!=="block")return{ok:!1};const n=this.units.find(r=>r.id===t),s=this.declaredAttacks().find(r=>r.attackerId===e);if(!n||!s||!this.canBlock(n,s))return{ok:!1,reason:"That unit can't block that attacker."};for(const r of this.combat.attacks)r.blockerId===t&&(r.blockerId=null);return s.blockerId=t,{ok:!0}}unassignBlock(t){if(this.combatStep()!=="block")return{ok:!1};let e=!1;for(const n of this.combat.attacks)n.blockerId===t&&(n.blockerId=null,e=!0);return{ok:e}}confirmBlocks(){return this.combatStep()!=="block"?{ok:!1,rolls:[]}:{ok:!0,rolls:this.resolveCombat()}}aiAssignBlocks(){const t=this.defenderIdx(),e=new Set,n=this.declaredAttacks().slice().sort((s,r)=>(r.target.kind==="tower")-(s.target.kind==="tower"));for(const s of n){const r=this.units.find(l=>l.id===s.attackerId);if(!r)continue;const a=this.units.filter(l=>!e.has(l.id)&&this.canBlock(l,s));let o=null,c=.2;for(const l of a){const h=yt(r,l),f=h>1?4:r.movedDist>=2?2:3,u=this.getUnitPower(r),m=u*(7-f)/6+u/6,_=this.getUnitToughness(l)-l.damage,g=r.keywords.includes("bane")?m>.3:m>=_,p=(this.getUnitPower(l)+this.getUnitToughness(l))/2+.5,S=yt(r,this.players[t].tower)===1,R=(h===1&&this.getUnitPower(l)>0&&(!r.keywords.includes("soar")||l.keywords.includes("soar")||l.keywords.includes("snare")||l.range>1||S)?this.getUnitPower(l)*4/6+this.getUnitPower(l)/6:0)>=this.getUnitToughness(r)-r.damage;let T;if(s.target.kind==="tower")T=Math.min(m,this.players[t].hp)*2.2-(g?p*.8:0)+(R?1.5:0),m>=this.players[t].hp&&(T+=50);else{const A=this.units.find(v=>v.id===s.target.unitId);if(!A)continue;const P=(this.getUnitPower(A)+this.getUnitToughness(A))/2+.5;T=(m>=this.getUnitToughness(A)-A.damage?P*1.2:P*.3)-(g?p:p*.15)+(R?(this.getUnitPower(r)+this.getUnitToughness(r))/2*.8:0)}T>c&&(c=T,o=l)}o&&(s.blockerId=o.id,e.add(o.id))}}resolveCombat(){const t=[],e=this.combat.attacks.slice();for(const n of e){const s=this.units.find(l=>l.id===n.attackerId);if(!s||this.winner!==null)continue;let r=n.target,a=null,o=this.targetLabel(n.target);if(n.blockerId!=null){const l=this.units.find(h=>h.id===n.blockerId);l&&(a=l,r={kind:"unit",c:l.c,r:l.r,unitId:l.id})}if(r.kind==="unit"&&!this.units.some(l=>l.id===r.unitId)){this.addLog(`${s.card.name}'s attack on ${o} fizzled (target already destroyed).`),s.keywords.includes("sentinel")||(s.tapped=!0);continue}a&&this.addLog(`🛡 ${a.card.name} blocks ${s.card.name}! The attack is redirected onto ${a.card.name}.`);const c=this.resolveAttack(s.id,r,{blocked:!!a,declaredName:o});c&&c.roll&&t.push(c.roll)}return this.combat={step:"resolved",attacks:[]},this.lastCombatRolls=t,this.combatRollSeq=(this.combatRollSeq||0)+1,t}attackTarget(t,e){const n=this.declareAttack(t,e);if(!n.ok)return n;const s=this.combat.attacks.find(a=>a.attackerId===t),r=this.resolveAttack(t,s?s.target:e,{});return this.combat.attacks=this.combat.attacks.filter(a=>a.attackerId!==t),r}resolveAttack(t,e,n={}){const s=this.units.find(v=>v.id===t);if(!s)return{ok:!1};const r=this.players[s.owner],a=this.players[1-s.owner],o=this.getUnitPower(s),c={c:s.c,r:s.r},l=s.id,h=yt(s,e),d=h>1,f=!d&&s.movedDist>=2,u=d?4:f?2:3,m=this.rollD6Pool(o,u,s.keywords.includes("bane")&&e.kind==="unit");s.keywords.includes("sentinel")||(s.tapped=!0),s.attacked=!0;let _=null,g="",p=null;const S=this.getUnitPower(s),E=this.getUnitToughness(s),x=Math.max(0,E-s.damage);let R=0,T=20,A=Math.max(0,a.hp),P=Math.max(0,a.hp);if(e.kind==="tower")g=a.name==="You"?"Your Citadel":`${a.name}'s Citadel`,a.hp-=m.dmg,P=Math.max(0,a.hp),s.keywords.includes("leech")&&(r.hp=Math.min(20,r.hp+m.dmg)),this.lastVfx.push({type:"burst",hex:a.tower,color:15680580}),p={targetKind:"tower",targetOwner:a.id,targetHex:{c:a.tower.c,r:a.tower.r},targetUnitId:null,dmg:m.dmg,hpAfter:a.hp,defDied:!1,counterDmg:null,attDied:!1},this.addLog(`${s.card.name} ${f?"CHARGED ":""}attacked ${g} for ${m.dmg} dmg (${Math.max(0,a.hp)} HP left)!`),a.hp<=0&&(this.winner=s.owner,this.addLog(`🏆 ${r.name} destroyed the enemy Citadel and WINS!`));else{const v=this.units.find(J=>J.id===e.unitId);if(!v)return{ok:!1};g=v.card.name,s.keywords.includes("leech")&&(r.hp=Math.min(20,r.hp+m.dmg));const D=this.getUnitToughness(v);R=this.getUnitPower(v),T=D,A=Math.max(0,D-v.damage);const z=m.lethal||v.damage+m.dmg>=D;P=z?0:Math.max(0,D-(v.damage+m.dmg));const O=Math.max(0,v.damage+m.dmg-D),Y=yt(s,a.tower)===1;h===1&&!v.pacified&&this.getUnitPower(v)>0&&(!s.keywords.includes("soar")||v.keywords.includes("soar")||v.keywords.includes("snare")||v.range>1||Y)&&!(s.keywords.includes("quickstrike")&&z)&&(_=this.rollD6Pool(this.getUnitPower(v),3,v.keywords.includes("bane")),v.keywords.includes("leech")&&(a.hp=Math.min(20,a.hp+_.dmg)),s.damage+=_.dmg),v.damage+=m.dmg,this.lastVfx.push({type:"burst",hex:v,color:16096779}),p={targetKind:"unit",targetOwner:v.owner,targetHex:{c:v.c,r:v.r},targetUnitId:v.id,dmg:m.dmg,lethal:m.lethal,defDied:!1,counterDmg:_?_.dmg:null,attDied:!1,trample:null};let W=`${s.card.name} ${f?"CHARGED ":""}hit ${v.card.name} for ${m.dmg}${m.lethal?" (Bane!)":""}`;_&&(W+=` | Counter: ${_.dmg}`),this.addLog(W),!z&&m.dmg>0&&s.keywords.includes("shove")&&this.shoveUnitAway(v,c),z&&(this.units=this.units.filter(J=>J.id!==v.id),a.graveyard.push(v.card),this.addLog(`${v.card.name} was felled!`),p.defDied=!0,s.keywords.includes("overrun")&&O>0&&yt(v,a.tower)===1&&(a.hp-=O,p.trample={owner:a.id,c:a.tower.c,r:a.tower.r,amount:O,hpAfter:a.hp},this.addLog(`Overrun dealt ${O} excess damage to ${a.name}'s Citadel (${Math.max(0,a.hp)} HP)!`),a.hp<=0&&(this.winner=s.owner))),_&&(_.lethal||s.damage>=this.getUnitToughness(s))&&(this.units=this.units.filter(J=>J.id!==s.id),r.graveyard.push(s.card),this.addLog(`${s.card.name} fell to the counter-strike!`),p.attDied=!0)}const w=_&&(_.lethal||s.damage>=E)?0:Math.max(0,E-s.damage);return this.lastDiceRoll={attackerName:s.card.name,attackerOwner:s.owner,attackerPower:S,attackerMaxHp:E,attackerHpBefore:x,attackerHpAfter:w,targetName:g,targetKind:e.kind,targetOwner:a.id,targetPower:R,targetMaxHp:T,targetHpBefore:A,targetHpAfter:P,charged:f,isRanged:d,attRoll:m,counterRoll:_,blocked:!!n.blocked,declaredTargetName:n.blocked?n.declaredName:null,ts:Date.now()},p&&(this.lastDiceRoll.fxId=++this.fxSeq,this.pushFx({type:"attack",fxId:this.lastDiceRoll.fxId,attackerId:l,attackerHex:c,attackerOwner:s.owner,...p,crits:m.crits,counterCrits:_?_.crits:0})),{ok:!0,roll:this.lastDiceRoll}}nextPhase(){if(this.winner!==null)return;for(;this.stack.length>0;)this.resolveTopOfStack();const t=ua.indexOf(this.phase);if(t<ua.length-1)this.phase=ua[t+1],this.phase==="COMBAT"&&(this.combat={step:"declare",attacks:[]}),this.addLog(`— ${this.players[this.activePlayer].name}: ${this.phase} Phase —`);else{for(const n of this.units)n.damage=0,n.tempBonus=0,n.tempBonusT=0;const e=this.players[this.activePlayer];for(;e.hand.length>7;)e.graveyard.push(e.hand.pop());this.activePlayer=1-this.activePlayer,this.activePlayer===0&&this.turn++,this.addLog(`=== Turn ${this.turn}: ${this.players[this.activePlayer].name} ===`),this.startTurn(!1)}}aiMayRespondToStack(t=1){if(this.mode!=="ai"&&t===1)return!1;const e=bd(this,t);return e?(this.castSpell(t,e.handIdx,e.target),!0):!1}aiMayCastOpponentTurnInstant(t,e=1){if(this.mode!=="ai"&&e===1)return!1;const n=Sd(this,e,t);return n?(this.castSpell(e,n.handIdx,n.target),!0):!1}runAiPhaseStep(t=1){return this.winner!==null||this.activePlayer!==t?"done":wd(this,t)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jo="172",ps={ROTATE:0,DOLLY:1,PAN:2},ds={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Td=0,kl=1,Ad=2,nh=1,ih=2,Gn=3,jn=0,Qe=1,Ue=2,hi=0,ms=1,Il=2,Ul=3,Nl=4,Cd=5,Ai=100,Rd=101,Pd=102,Dd=103,Ld=104,kd=200,Id=201,Ud=202,Nd=203,no=204,io=205,Fd=206,Od=207,Bd=208,zd=209,Hd=210,Vd=211,Gd=212,Wd=213,Xd=214,so=0,ro=1,ao=2,bs=3,oo=4,lo=5,co=6,ho=7,sh=0,$d=1,Yd=2,di=0,qd=1,jd=2,Kd=3,Zd=4,Jd=5,Qd=6,tu=7,rh=300,Ss=301,ws=302,uo=303,fo=304,ea=306,Gr=1e3,Pi=1001,po=1002,Sn=1003,eu=1004,or=1005,Ln=1006,fa=1007,Di=1008,Kn=1009,ah=1010,oh=1011,Zs=1012,Qo=1013,Ui=1014,Xn=1015,tr=1016,tl=1017,el=1018,Es=1020,lh=35902,ch=1021,hh=1022,Mn=1023,dh=1024,uh=1025,gs=1026,Ts=1027,fh=1028,nl=1029,ph=1030,il=1031,sl=1033,Ur=33776,Nr=33777,Fr=33778,Or=33779,mo=35840,go=35841,_o=35842,vo=35843,xo=36196,yo=37492,Mo=37496,bo=37808,So=37809,wo=37810,Eo=37811,To=37812,Ao=37813,Co=37814,Ro=37815,Po=37816,Do=37817,Lo=37818,ko=37819,Io=37820,Uo=37821,Br=36492,No=36494,Fo=36495,mh=36283,Oo=36284,Bo=36285,zo=36286,nu=3200,iu=3201,gh=0,su=1,li="",$e="srgb",As="srgb-linear",Wr="linear",ae="srgb",Xi=7680,Fl=519,ru=512,au=513,ou=514,_h=515,lu=516,cu=517,hu=518,du=519,Ho=35044,Ol="300 es",$n=2e3,Xr=2001;class zi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zr=Math.PI/180,Vo=180/Math.PI;function ui(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function uu(i,t){return(i%t+t)%t}function pa(i,t,e){return(1-e)*i+e*t}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const fu={DEG2RAD:zr};class St{constructor(t=0,e=0){St.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bt{constructor(t,e,n,s,r,a,o,c,l){Bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],m=n[8],_=s[0],g=s[3],p=s[6],S=s[1],E=s[4],x=s[7],R=s[2],T=s[5],A=s[8];return r[0]=a*_+o*S+c*R,r[3]=a*g+o*E+c*T,r[6]=a*p+o*x+c*A,r[1]=l*_+h*S+d*R,r[4]=l*g+h*E+d*T,r[7]=l*p+h*x+d*A,r[2]=f*_+u*S+m*R,r[5]=f*g+u*E+m*T,r[8]=f*p+u*x+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,f=o*c-h*r,u=l*r-a*c,m=e*d+n*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=d*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=u*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ma.makeScale(t,e)),this}rotate(t){return this.premultiply(ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ma=new Bt;function vh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pu(){const i=$r("canvas");return i.style.display="block",i}const Bl={};function cs(i){i in Bl||(Bl[i]=!0,console.warn(i))}function mu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function gu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _u(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const zl=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hl=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vu(){const i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Wr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:t,whitePoint:n,transfer:Wr,toXYZ:zl,fromXYZ:Hl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:zl,fromXYZ:Hl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}const ee=vu();function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let $i;class xu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$i===void 0&&($i=$r("canvas")),$i.width=t.width,$i.height=t.height;const n=$i.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=$i}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=$r("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yu=0;class xh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ga(s[a].image)):r.push(ga(s[a]))}else r=ga(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ga(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mu=0;class Ye extends zi{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=Pi,s=Pi,r=Ln,a=Di,o=Mn,c=Kn,l=Ye.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=ui(),this.name="",this.source=new xh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gr:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gr:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=rh;Ye.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,n=0,s=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(l+1)/2,x=(u+1)/2,R=(p+1)/2,T=(h+f)/4,A=(d+_)/4,P=(m+g)/4;return E>x&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=A/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=P/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=P/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(d-_)/S,this.z=(f-h)/S,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bu extends zi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ye(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new xh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ni extends bu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class yh extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Su extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const f=r[a+0],u=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=u,t[e+2]=m,t[e+3]=_;return}if(d!==_||c!==f||l!==u||h!==m){let g=1-o;const p=c*f+l*u+h*m+d*_,S=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const R=Math.sqrt(E),T=Math.atan2(R,p*S);g=Math.sin(g*T)/R,o=Math.sin(o*T)/R}const x=o*S;if(c=c*g+f*x,l=l*g+u*x,h=h*g+m*x,d=d*g+_*x,g===1-o){const R=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=R,l*=R,h*=R,d*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*d+c*u-l*f,t[e+1]=c*m+h*f+l*d-o*u,t[e+2]=l*m+h*u+o*f-c*d,t[e+3]=h*m-o*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),f=c(n/2),u=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d+f*u*m;break;case"YZX":this._x=f*h*d+l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d-f*u*m;break;case"XZY":this._x=f*h*d-l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>d){const u=2*Math.sqrt(1+n-o-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>d){const u=2*Math.sqrt(1+o-n-d);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _a.copy(this).projectOnVector(t),this.sub(_a)}reflect(t){return this.sub(_a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _a=new k,Vl=new Nn;class er{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lr.copy(n.boundingBox)),lr.applyMatrix4(t.matrixWorld),this.union(lr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),cr.subVectors(this.max,Us),Yi.subVectors(t.a,Us),qi.subVectors(t.b,Us),ji.subVectors(t.c,Us),Qn.subVectors(qi,Yi),ti.subVectors(ji,qi),vi.subVectors(Yi,ji);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-vi.z,vi.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,vi.z,0,-vi.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-vi.y,vi.x,0];return!va(e,Yi,qi,ji,cr)||(e=[1,0,0,0,1,0,0,0,1],!va(e,Yi,qi,ji,cr))?!1:(hr.crossVectors(Qn,ti),e=[hr.x,hr.y,hr.z],va(e,Yi,qi,ji,cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const On=[new k,new k,new k,new k,new k,new k,new k,new k],gn=new k,lr=new er,Yi=new k,qi=new k,ji=new k,Qn=new k,ti=new k,vi=new k,Us=new k,cr=new k,hr=new k,xi=new k;function va(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xi.fromArray(i,r);const o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),c=t.dot(xi),l=e.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const wu=new er,Ns=new k,xa=new k;class rl{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):wu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);const e=Ns.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ns,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(xa)),this.expandByPoint(Ns.copy(t.center).sub(xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new k,ya=new k,dr=new k,ei=new k,Ma=new k,ur=new k,ba=new k;class al{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ya.copy(t).add(e).multiplyScalar(.5),dr.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(ya);const r=t.distanceTo(e)*.5,a=-this.direction.dot(dr),o=ei.dot(this.direction),c=-ei.dot(dr),l=ei.lengthSq(),h=Math.abs(1-a*a);let d,f,u,m;if(h>0)if(d=a*c-o,f=a*o-c,m=r*h,d>=0)if(f>=-m)if(f<=m){const _=1/h;d*=_,f*=_,u=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f<=-m?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=m?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ya).addScaledVector(dr,f),u}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){Ma.subVectors(e,t),ur.subVectors(n,t),ba.crossVectors(Ma,ur);let a=this.direction.dot(ba),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ei.subVectors(this.origin,t);const c=o*this.direction.dot(ur.crossVectors(ei,ur));if(c<0)return null;const l=o*this.direction.dot(Ma.cross(ei));if(l<0||c+l>a)return null;const h=-o*ei.dot(ba);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,e,n,s,r,a,o,c,l,h,d,f,u,m,_,g){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,f,u,m,_,g)}set(t,e,n,s,r,a,o,c,l,h,d,f,u,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ki.setFromMatrixColumn(t,0).length(),r=1/Ki.setFromMatrixColumn(t,1).length(),a=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=a*h,u=a*d,m=o*h,_=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+m*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=m+u*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,u=c*d,m=l*h,_=l*d;e[0]=f+_*o,e[4]=m*o-u,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,u=c*d,m=l*h,_=l*d;e[0]=f-_*o,e[4]=-a*d,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,u=a*d,m=o*h,_=o*d;e[0]=c*h,e[4]=m*l-u,e[8]=f*l+_,e[1]=c*d,e[5]=_*l+f,e[9]=u*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,u=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=_-f*d,e[8]=m*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*d+m,e[10]=f-_*d}else if(t.order==="XZY"){const f=a*c,u=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+_,e[5]=a*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=o*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Eu,t,Tu)}lookAt(t,e,n){const s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ni.crossVectors(n,nn),ni.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ni.crossVectors(n,nn)),ni.normalize(),fr.crossVectors(nn,ni),s[0]=ni.x,s[4]=fr.x,s[8]=nn.x,s[1]=ni.y,s[5]=fr.y,s[9]=nn.y,s[2]=ni.z,s[6]=fr.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],m=n[2],_=n[6],g=n[10],p=n[14],S=n[3],E=n[7],x=n[11],R=n[15],T=s[0],A=s[4],P=s[8],w=s[12],v=s[1],D=s[5],z=s[9],O=s[13],Y=s[2],K=s[6],W=s[10],J=s[14],X=s[3],at=s[7],pt=s[11],Et=s[15];return r[0]=a*T+o*v+c*Y+l*X,r[4]=a*A+o*D+c*K+l*at,r[8]=a*P+o*z+c*W+l*pt,r[12]=a*w+o*O+c*J+l*Et,r[1]=h*T+d*v+f*Y+u*X,r[5]=h*A+d*D+f*K+u*at,r[9]=h*P+d*z+f*W+u*pt,r[13]=h*w+d*O+f*J+u*Et,r[2]=m*T+_*v+g*Y+p*X,r[6]=m*A+_*D+g*K+p*at,r[10]=m*P+_*z+g*W+p*pt,r[14]=m*w+_*O+g*J+p*Et,r[3]=S*T+E*v+x*Y+R*X,r[7]=S*A+E*D+x*K+R*at,r[11]=S*P+E*z+x*W+R*pt,r[15]=S*w+E*O+x*J+R*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*u-n*c*u)+_*(+e*c*u-e*l*f+r*a*f-s*a*u+s*l*h-r*c*h)+g*(+e*l*d-e*o*u-r*a*d+n*a*u+r*o*h-n*l*h)+p*(-s*o*h-e*c*d+e*o*f+s*a*d-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],_=t[13],g=t[14],p=t[15],S=d*g*l-_*f*l+_*c*u-o*g*u-d*c*p+o*f*p,E=m*f*l-h*g*l-m*c*u+a*g*u+h*c*p-a*f*p,x=h*_*l-m*d*l+m*o*u-a*_*u-h*o*p+a*d*p,R=m*d*c-h*_*c-m*o*f+a*_*f+h*o*g-a*d*g,T=e*S+n*E+s*x+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=S*A,t[1]=(_*f*r-d*g*r-_*s*u+n*g*u+d*s*p-n*f*p)*A,t[2]=(o*g*r-_*c*r+_*s*l-n*g*l-o*s*p+n*c*p)*A,t[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*u-n*c*u)*A,t[4]=E*A,t[5]=(h*g*r-m*f*r+m*s*u-e*g*u-h*s*p+e*f*p)*A,t[6]=(m*c*r-a*g*r-m*s*l+e*g*l+a*s*p-e*c*p)*A,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*u+e*c*u)*A,t[8]=x*A,t[9]=(m*d*r-h*_*r-m*n*u+e*_*u+h*n*p-e*d*p)*A,t[10]=(a*_*r-m*o*r+m*n*l-e*_*l-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*u-e*o*u)*A,t[12]=R*A,t[13]=(h*_*s-m*d*s+m*n*f-e*_*f-h*n*g+e*d*g)*A,t[14]=(m*o*s-a*_*s-m*n*c+e*_*c+a*n*g-e*o*g)*A,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*f+e*o*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,f=r*l,u=r*h,m=r*d,_=a*h,g=a*d,p=o*d,S=c*l,E=c*h,x=c*d,R=n.x,T=n.y,A=n.z;return s[0]=(1-(_+p))*R,s[1]=(u+x)*R,s[2]=(m-E)*R,s[3]=0,s[4]=(u-x)*T,s[5]=(1-(f+p))*T,s[6]=(g+S)*T,s[7]=0,s[8]=(m+E)*A,s[9]=(g-S)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ki.set(s[0],s[1],s[2]).length();const a=Ki.set(s[4],s[5],s[6]).length(),o=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);const l=1/r,h=1/a,d=1/o;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,e.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=$n){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let u,m;if(o===$n)u=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Xr)u=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=$n){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-r),f=(e+t)*l,u=(n+s)*h;let m,_;if(o===$n)m=(a+r)*d,_=-2*d;else if(o===Xr)m=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ki=new k,_n=new Me,Eu=new k(0,0,0),Tu=new k(1,1,1),ni=new k,fr=new k,nn=new k,Gl=new Me,Wl=new Nn;class fn{constructor(t=0,e=0,n=0,s=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class ol{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Au=0;const Xl=new k,Zi=new Nn,zn=new Me,pr=new k,Fs=new k,Cu=new k,Ru=new Nn,$l=new k(1,0,0),Yl=new k(0,1,0),ql=new k(0,0,1),jl={type:"added"},Pu={type:"removed"},Ji={type:"childadded",child:null},Sa={type:"childremoved",child:null};class Ne extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new k,e=new fn,n=new Nn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Bt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ol,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis($l,t)}rotateY(t){return this.rotateOnAxis(Yl,t)}rotateZ(t){return this.rotateOnAxis(ql,t)}translateOnAxis(t,e){return Xl.copy(t).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($l,t)}translateY(t){return this.translateOnAxis(Yl,t)}translateZ(t){return this.translateOnAxis(ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pr.copy(t):pr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Fs,pr,this.up):zn.lookAt(pr,Fs,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(zn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jl),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pu),Sa.child=t,this.dispatchEvent(Sa),Sa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jl),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,Cu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Ru,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ne.DEFAULT_UP=new k(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new k,Hn=new k,wa=new k,Vn=new k,Qi=new k,ts=new k,Kl=new k,Ea=new k,Ta=new k,Aa=new k,Ca=new Te,Ra=new Te,Pa=new Te;class dn{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vn.subVectors(t,e),s.cross(vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vn.subVectors(s,e),Hn.subVectors(n,e),wa.subVectors(t,e);const a=vn.dot(vn),o=vn.dot(Hn),c=vn.dot(wa),l=Hn.dot(Hn),h=Hn.dot(wa),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(a,Vn.y),c.addScaledVector(o,Vn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ca.setScalar(0),Ra.setScalar(0),Pa.setScalar(0),Ca.fromBufferAttribute(t,e),Ra.fromBufferAttribute(t,n),Pa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ca,r.x),a.addScaledVector(Ra,r.y),a.addScaledVector(Pa,r.z),a}static isFrontFacing(t,e,n,s){return vn.subVectors(n,e),Hn.subVectors(t,e),vn.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),vn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Qi.subVectors(s,n),ts.subVectors(r,n),Ea.subVectors(t,n);const c=Qi.dot(Ea),l=ts.dot(Ea);if(c<=0&&l<=0)return e.copy(n);Ta.subVectors(t,s);const h=Qi.dot(Ta),d=ts.dot(Ta);if(h>=0&&d<=h)return e.copy(s);const f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Qi,a);Aa.subVectors(t,r);const u=Qi.dot(Aa),m=ts.dot(Aa);if(m>=0&&u<=m)return e.copy(r);const _=u*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(ts,o);const g=h*m-u*d;if(g<=0&&d-h>=0&&u-m>=0)return Kl.subVectors(r,s),o=(d-h)/(d-h+(u-m)),e.copy(s).addScaledVector(Kl,o);const p=1/(g+_+f);return a=_*p,o=f*p,e.copy(n).addScaledVector(Qi,a).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},mr={h:0,s:0,l:0};function Da(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=uu(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Da(a,r,t+1/3),this.g=Da(a,r,t),this.b=Da(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=Mh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return ee.fromWorkingColorSpace(ze.copy(this),t),Math.round(Xt(ze.r*255,0,255))*65536+Math.round(Xt(ze.g*255,0,255))*256+Math.round(Xt(ze.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(ze.copy(this),e);const n=ze.r,s=ze.g,r=ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=$e){ee.fromWorkingColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,s=ze.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(mr);const n=pa(ii.h,mr.h,e),s=pa(ii.s,mr.s,e),r=pa(ii.l,mr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new Yt;Yt.NAMES=Mh;let Du=0;class Ds extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=ms,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=no,this.blendDst=io,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==no&&(n.blendSrc=this.blendSrc),this.blendDst!==io&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Cn extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new k,gr=new St;class wn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ho,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)gr.fromBufferAttribute(this,e),gr.applyMatrix3(t),this.setXY(e,gr.x,gr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ho&&(t.usage=this.usage),t}}class bh extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Sh extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class me extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Lu=0;const ln=new Me,La=new Ne,es=new k,sn=new er,Os=new er,Ie=new k;class tn extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vh(t)?Sh:bh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return La.lookAt(t),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rl);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(sn.min,Os.min),sn.expandByPoint(Ie),Ie.addVectors(sn.max,Os.max),sn.expandByPoint(Ie)):(sn.expandByPoint(Os.min),sn.expandByPoint(Os.max))}sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ie.fromBufferAttribute(o,l),c&&(es.fromBufferAttribute(t,l),Ie.add(es)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new k,c[P]=new k;const l=new k,h=new k,d=new k,f=new St,u=new St,m=new St,_=new k,g=new k;function p(P,w,v){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,v),f.fromBufferAttribute(r,P),u.fromBufferAttribute(r,w),m.fromBufferAttribute(r,v),h.sub(l),d.sub(l),u.sub(f),m.sub(f);const D=1/(u.x*m.y-m.x*u.y);isFinite(D)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(D),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(D),o[P].add(_),o[w].add(_),o[v].add(_),c[P].add(g),c[w].add(g),c[v].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,w=S.length;P<w;++P){const v=S[P],D=v.start,z=v.count;for(let O=D,Y=D+z;O<Y;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const E=new k,x=new k,R=new k,T=new k;function A(P){R.fromBufferAttribute(s,P),T.copy(R);const w=o[P];E.copy(w),E.sub(R.multiplyScalar(R.dot(w))).normalize(),x.crossVectors(T,w);const D=x.dot(c[P])<0?-1:1;a.setXYZW(P,E.x,E.y,E.z,D)}for(let P=0,w=S.length;P<w;++P){const v=S[P],D=v.start,z=v.count;for(let O=D,Y=D+z;O<Y;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,d=new k;if(t)for(let f=0,u=t.count;f<u;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h);let u=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?u=c[_]*o.data.stride+o.offset:u=c[_]*h;for(let p=0;p<h;p++)f[m++]=l[u++]}return new wn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new tn,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){const u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zl=new Me,yi=new al,_r=new rl,Jl=new k,vr=new k,xr=new k,yr=new k,ka=new k,Mr=new k,Ql=new k,br=new k;class $t extends Ne{constructor(t=new tn,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Mr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],d=r[c];h!==0&&(ka.fromBufferAttribute(d,t),a?Mr.addScaledVector(ka,h):Mr.addScaledVector(ka.sub(e),h))}e.add(Mr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(r),yi.copy(t.ray).recast(t.near),!(_r.containsPoint(yi.origin)===!1&&(yi.intersectSphere(_r,Jl)===null||yi.origin.distanceToSquared(Jl)>(t.far-t.near)**2))&&(Zl.copy(r).invert(),yi.copy(t.ray).applyMatrix4(Zl),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],S=Math.max(g.start,u.start),E=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let x=S,R=E;x<R;x+=3){const T=o.getX(x),A=o.getX(x+1),P=o.getX(x+2);s=Sr(this,p,t,n,l,h,d,T,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){const S=o.getX(g),E=o.getX(g+1),x=o.getX(g+2);s=Sr(this,a,t,n,l,h,d,S,E,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],S=Math.max(g.start,u.start),E=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let x=S,R=E;x<R;x+=3){const T=x,A=x+1,P=x+2;s=Sr(this,p,t,n,l,h,d,T,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){const S=g,E=g+1,x=g+2;s=Sr(this,a,t,n,l,h,d,S,E,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function ku(i,t,e,n,s,r,a,o){let c;if(t.side===Qe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===jn,o),c===null)return null;br.copy(o),br.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(br);return l<e.near||l>e.far?null:{distance:l,point:br.clone(),object:i}}function Sr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,vr),i.getVertexPosition(c,xr),i.getVertexPosition(l,yr);const h=ku(i,t,e,n,vr,xr,yr,Ql);if(h){const d=new k;dn.getBarycoord(Ql,vr,xr,yr,d),s&&(h.uv=dn.getInterpolatedAttribute(s,o,c,l,d,new St)),r&&(h.uv1=dn.getInterpolatedAttribute(r,o,c,l,d,new St)),a&&(h.normal=dn.getInterpolatedAttribute(a,o,c,l,d,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new k,materialIndex:0};dn.getNormal(vr,xr,yr,f.normal),h.face=f,h.barycoord=d}return h}class Hi extends tn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let f=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(d,2));function m(_,g,p,S,E,x,R,T,A,P,w){const v=x/A,D=R/P,z=x/2,O=R/2,Y=T/2,K=A+1,W=P+1;let J=0,X=0;const at=new k;for(let pt=0;pt<W;pt++){const Et=pt*D-O;for(let Gt=0;Gt<K;Gt++){const he=Gt*v-z;at[_]=he*S,at[g]=Et*E,at[p]=Y,l.push(at.x,at.y,at.z),at[_]=0,at[g]=0,at[p]=T>0?1:-1,h.push(at.x,at.y,at.z),d.push(Gt/A),d.push(1-pt/P),J+=1}}for(let pt=0;pt<P;pt++)for(let Et=0;Et<A;Et++){const Gt=f+Et+K*pt,he=f+Et+K*(pt+1),Z=f+(Et+1)+K*(pt+1),st=f+(Et+1)+K*pt;c.push(Gt,he,st),c.push(he,Z,st),X+=6}o.addGroup(u,X,w),u+=X,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Cs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xe(i){const t={};for(let e=0;e<i.length;e++){const n=Cs(i[e]);for(const s in n)t[s]=n[s]}return t}function Iu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const Uu={clone:Cs,merge:Xe};var Nu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pi extends Ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nu,this.fragmentShader=Fu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Iu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Eh extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new k,tc=new St,ec=new St;class hn extends Eh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,tc,ec),e.subVectors(ec,tc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ns=-90,is=1;class Ou extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(ns,is,t,e);s.layers=this.layers,this.add(s);const r=new hn(ns,is,t,e);r.layers=this.layers,this.add(r);const a=new hn(ns,is,t,e);a.layers=this.layers,this.add(a);const o=new hn(ns,is,t,e);o.layers=this.layers,this.add(o);const c=new hn(ns,is,t,e);c.layers=this.layers,this.add(c);const l=new hn(ns,is,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Th extends Ye{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ss,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bu extends Ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Th(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hi(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:hi});r.uniforms.tEquirect.value=e;const a=new $t(s,r),o=e.minFilter;return e.minFilter===Di&&(e.minFilter=Ln),new Ou(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class ll{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new ll(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class zu extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Hu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ho,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ve=new k;class Yr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Yr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ah extends Ds{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ss;const Bs=new k,rs=new k,as=new k,os=new St,zs=new St,Ch=new Me,wr=new k,Hs=new k,Er=new k,nc=new St,Ia=new St,ic=new St;class Vu extends Ne{constructor(t=new Ah){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new tn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hu(e,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new Yr(n,3,0,!1)),ss.setAttribute("uv",new Yr(n,2,3,!1))}this.geometry=ss,this.material=t,this.center=new St(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rs.setFromMatrixScale(this.matrixWorld),Ch.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-as.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Tr(wr.set(-.5,-.5,0),as,a,rs,s,r),Tr(Hs.set(.5,-.5,0),as,a,rs,s,r),Tr(Er.set(.5,.5,0),as,a,rs,s,r),nc.set(0,0),Ia.set(1,0),ic.set(1,1);let o=t.ray.intersectTriangle(wr,Hs,Er,!1,Bs);if(o===null&&(Tr(Hs.set(-.5,.5,0),as,a,rs,s,r),Ia.set(0,1),o=t.ray.intersectTriangle(wr,Er,Hs,!1,Bs),o===null))return;const c=t.ray.origin.distanceTo(Bs);c<t.near||c>t.far||e.push({distance:c,point:Bs.clone(),uv:dn.getInterpolation(Bs,wr,Hs,Er,nc,Ia,ic,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Tr(i,t,e,n,s,r){os.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(zs.x=r*os.x-s*os.y,zs.y=s*os.x+r*os.y):zs.copy(os),i.copy(t),i.x+=zs.x,i.y+=zs.y,i.applyMatrix4(Ch)}const Ua=new k,Gu=new k,Wu=new Bt;class oi{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ua.subVectors(n,e).cross(Gu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ua),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Wu.getNormalMatrix(t),s=this.coplanarPoint(Ua).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new rl,Ar=new k;class cl{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,a=new oi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],u=s[8],m=s[9],_=s[10],g=s[11],p=s[12],S=s[13],E=s[14],x=s[15];if(n[0].setComponents(c-r,f-l,g-u,x-p).normalize(),n[1].setComponents(c+r,f+l,g+u,x+p).normalize(),n[2].setComponents(c+a,f+h,g+m,x+S).normalize(),n[3].setComponents(c-a,f-h,g-m,x-S).normalize(),n[4].setComponents(c-o,f-d,g-_,x-E).normalize(),e===$n)n[5].setComponents(c+o,f+d,g+_,x+E).normalize();else if(e===Xr)n[5].setComponents(o,d,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ar.x=s.normal.x>0?t.max.x:t.min.x,Ar.y=s.normal.y>0?t.max.y:t.min.y,Ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class pe extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}class na extends Ye{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rh extends Ye{constructor(t,e,n,s,r,a,o,c,l,h=gs){if(h!==gs&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===gs&&(n=Ui),n===void 0&&h===Ts&&(n=Es),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Sn,this.minFilter=c!==void 0?c:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class hl extends tn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new k,h=new St;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(o,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Rn extends tn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let m=0;const _=[],g=n/2;let p=0;S(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(u,2));function S(){const x=new k,R=new k;let T=0;const A=(e-t)/n;for(let P=0;P<=r;P++){const w=[],v=P/r,D=v*(e-t)+t;for(let z=0;z<=s;z++){const O=z/s,Y=O*c+o,K=Math.sin(Y),W=Math.cos(Y);R.x=D*K,R.y=-v*n+g,R.z=D*W,d.push(R.x,R.y,R.z),x.set(K,A,W).normalize(),f.push(x.x,x.y,x.z),u.push(O,1-v),w.push(m++)}_.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){const v=_[w][P],D=_[w+1][P],z=_[w+1][P+1],O=_[w][P+1];(t>0||w!==0)&&(h.push(v,D,O),T+=3),(e>0||w!==r-1)&&(h.push(D,z,O),T+=3)}l.addGroup(p,T,0),p+=T}function E(x){const R=m,T=new St,A=new k;let P=0;const w=x===!0?t:e,v=x===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,g*v,0),f.push(0,v,0),u.push(.5,.5),m++;const D=m;for(let z=0;z<=s;z++){const Y=z/s*c+o,K=Math.cos(Y),W=Math.sin(Y);A.x=w*W,A.y=g*v,A.z=w*K,d.push(A.x,A.y,A.z),f.push(0,v,0),T.x=K*.5+.5,T.y=W*.5*v+.5,u.push(T.x,T.y),m++}for(let z=0;z<s;z++){const O=R+z,Y=D+z;x===!0?h.push(Y,Y+1,O):h.push(Y+1,Y,O),P+=3}l.addGroup(p,P,x===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vs extends Rn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new vs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ia extends tn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const E=new k,x=new k,R=new k;for(let T=0;T<e.length;T+=3)u(e[T+0],E),u(e[T+1],x),u(e[T+2],R),c(E,x,R,S)}function c(S,E,x,R){const T=R+1,A=[];for(let P=0;P<=T;P++){A[P]=[];const w=S.clone().lerp(x,P/T),v=E.clone().lerp(x,P/T),D=T-P;for(let z=0;z<=D;z++)z===0&&P===T?A[P][z]=w:A[P][z]=w.clone().lerp(v,z/D)}for(let P=0;P<T;P++)for(let w=0;w<2*(T-P)-1;w++){const v=Math.floor(w/2);w%2===0?(f(A[P][v+1]),f(A[P+1][v]),f(A[P][v])):(f(A[P][v+1]),f(A[P+1][v+1]),f(A[P+1][v]))}}function l(S){const E=new k;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(S),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function h(){const S=new k;for(let E=0;E<r.length;E+=3){S.x=r[E+0],S.y=r[E+1],S.z=r[E+2];const x=g(S)/2/Math.PI+.5,R=p(S)/Math.PI+.5;a.push(x,1-R)}m(),d()}function d(){for(let S=0;S<a.length;S+=6){const E=a[S+0],x=a[S+2],R=a[S+4],T=Math.max(E,x,R),A=Math.min(E,x,R);T>.9&&A<.1&&(E<.2&&(a[S+0]+=1),x<.2&&(a[S+2]+=1),R<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function u(S,E){const x=S*3;E.x=t[x+0],E.y=t[x+1],E.z=t[x+2]}function m(){const S=new k,E=new k,x=new k,R=new k,T=new St,A=new St,P=new St;for(let w=0,v=0;w<r.length;w+=9,v+=6){S.set(r[w+0],r[w+1],r[w+2]),E.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),T.set(a[v+0],a[v+1]),A.set(a[v+2],a[v+3]),P.set(a[v+4],a[v+5]),R.copy(S).add(E).add(x).divideScalar(3);const D=g(R);_(T,v+0,S,D),_(A,v+2,E,D),_(P,v+4,x,D)}}function _(S,E,x,R){R<0&&S.x===1&&(a[E]=S.x-1),x.x===0&&x.z===0&&(a[E]=R/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.vertices,t.indices,t.radius,t.details)}}class sa extends ia{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sa(t.radius,t.detail)}}class xs extends ia{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xs(t.radius,t.detail)}}class nr extends tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,f=e/c,u=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const S=p*f-a;for(let E=0;E<l;E++){const x=E*d-r;m.push(x,-S,0),_.push(0,0,1),g.push(E/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){const E=S+l*p,x=S+l*(p+1),R=S+1+l*(p+1),T=S+1+l*p;u.push(E,x,T),u.push(x,R,T)}this.setIndex(u),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nr(t.width,t.height,t.widthSegments,t.heightSegments)}}class us extends tn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let d=t;const f=(e-t)/s,u=new k,m=new St;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const p=r+g/n*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}d+=f}for(let _=0;_<s;_++){const g=_*(n+1);for(let p=0;p<n;p++){const S=p+g,E=S,x=S+n+1,R=S+n+2,T=S+1;o.push(E,x,T),o.push(x,R,T)}}this.setIndex(o),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new us(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Li extends tn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new k,f=new k,u=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const S=[],E=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){const T=R/e;d.x=-t*Math.cos(s+T*r)*Math.sin(a+E*o),d.y=t*Math.cos(a+E*o),d.z=t*Math.sin(s+T*r)*Math.sin(a+E*o),m.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),g.push(T+x,1-E),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const E=h[p][S+1],x=h[p][S],R=h[p+1][S],T=h[p+1][S+1];(p!==0||a>0)&&u.push(E,x,T),(p!==n-1||c<Math.PI)&&u.push(x,R,T)}this.setIndex(u),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Js extends tn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new k,d=new k,f=new k;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){const _=m/s*r,g=u/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){const _=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,S=(s+1)*u+m;a.push(_,g,S),a.push(g,p,S)}this.setIndex(a),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ee extends Ds{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xu extends Ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $u extends Ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ph extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Yu extends Ph{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Na=new Me,sc=new k,rc=new k;class qu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cl,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;sc.setFromMatrixPosition(t.matrixWorld),e.position.copy(sc),rc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rc),e.updateMatrixWorld(),Na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Dh extends Eh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ju extends qu{constructor(){super(new Dh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ac extends Ph{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new ju}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ku extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Zu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=oc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=oc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function oc(){return performance.now()}const lc=new Me;class Ju{constructor(t,e,n=0,s=1/0){this.ray=new al(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ol,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lc),this}intersectObject(t,e=!0,n=[]){return Go(t,this,n,e),n.sort(cc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Go(t[s],this,n,e);return n.sort(cc),n}}function cc(i,t){return i.distance-t.distance}function Go(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Go(r[a],t,e,!0)}}class hc{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Xt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Xt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Qu extends zi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function dc(i,t,e,n){const s=tf(n);switch(e){case ch:return i*t;case dh:return i*t;case uh:return i*t*2;case fh:return i*t/s.components*s.byteLength;case nl:return i*t/s.components*s.byteLength;case ph:return i*t*2/s.components*s.byteLength;case il:return i*t*2/s.components*s.byteLength;case hh:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case sl:return i*t*4/s.components*s.byteLength;case Ur:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:case vo:return Math.max(i,16)*Math.max(t,8)/4;case mo:case _o:return Math.max(i,8)*Math.max(t,8)/2;case xo:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case So:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Br:case No:case Fo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case mh:case Oo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Bo:case zo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tf(i){switch(i){case Kn:case ah:return{byteLength:1,components:1};case Zs:case oh:case tr:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case Ui:case Qo:case Xn:return{byteLength:4,components:1};case lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jo);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ef(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){const m=d[f],_=d[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){const _=d[u];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sf=`#ifdef USE_ALPHAHASH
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
#endif`,rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cf=`#ifdef USE_AOMAP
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
#endif`,hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,df=`#ifdef USE_BATCHING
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
#endif`,uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gf=`#ifdef USE_IRIDESCENCE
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
#endif`,_f=`#ifdef USE_BUMPMAP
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tf=`#define PI 3.141592653589793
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
} // validated`,Af=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cf=`vec3 transformedNormal = objectNormal;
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
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",If=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wf=`#ifdef USE_GRADIENTMAP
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
}`,Xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qf=`uniform bool receiveShadow;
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
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,ep=`struct PhysicalMaterial {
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
}`,np=`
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ap=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,up=`#if defined( USE_POINTS_UV )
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
#endif`,fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`#ifdef USE_MORPHTARGETS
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
#endif`,xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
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
#endif`,Tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hp=`float getShadowMask() {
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
}`,Vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,im=`uniform sampler2D t2D;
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`#include <common>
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
}`,cm=`#if DEPTH_PACKING == 3200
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
}`,hm=`#define DISTANCE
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
}`,dm=`#define DISTANCE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`uniform float scale;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,_m=`uniform vec3 diffuse;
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
}`,vm=`#define LAMBERT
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
}`,xm=`#define LAMBERT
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
}`,ym=`#define MATCAP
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
}`,Mm=`#define MATCAP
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
}`,bm=`#define NORMAL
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
}`,Sm=`#define NORMAL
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
}`,wm=`#define PHONG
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
}`,Em=`#define PHONG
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
}`,Tm=`#define STANDARD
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
}`,Am=`#define STANDARD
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
}`,Cm=`#define TOON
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
}`,Rm=`#define TOON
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
}`,Pm=`uniform float size;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,km=`uniform vec3 color;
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
}`,Im=`uniform float rotation;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:nf,alphahash_pars_fragment:sf,alphamap_fragment:rf,alphamap_pars_fragment:af,alphatest_fragment:of,alphatest_pars_fragment:lf,aomap_fragment:cf,aomap_pars_fragment:hf,batching_pars_vertex:df,batching_vertex:uf,begin_vertex:ff,beginnormal_vertex:pf,bsdfs:mf,iridescence_fragment:gf,bumpmap_pars_fragment:_f,clipping_planes_fragment:vf,clipping_planes_pars_fragment:xf,clipping_planes_pars_vertex:yf,clipping_planes_vertex:Mf,color_fragment:bf,color_pars_fragment:Sf,color_pars_vertex:wf,color_vertex:Ef,common:Tf,cube_uv_reflection_fragment:Af,defaultnormal_vertex:Cf,displacementmap_pars_vertex:Rf,displacementmap_vertex:Pf,emissivemap_fragment:Df,emissivemap_pars_fragment:Lf,colorspace_fragment:kf,colorspace_pars_fragment:If,envmap_fragment:Uf,envmap_common_pars_fragment:Nf,envmap_pars_fragment:Ff,envmap_pars_vertex:Of,envmap_physical_pars_fragment:jf,envmap_vertex:Bf,fog_vertex:zf,fog_pars_vertex:Hf,fog_fragment:Vf,fog_pars_fragment:Gf,gradientmap_pars_fragment:Wf,lightmap_pars_fragment:Xf,lights_lambert_fragment:$f,lights_lambert_pars_fragment:Yf,lights_pars_begin:qf,lights_toon_fragment:Kf,lights_toon_pars_fragment:Zf,lights_phong_fragment:Jf,lights_phong_pars_fragment:Qf,lights_physical_fragment:tp,lights_physical_pars_fragment:ep,lights_fragment_begin:np,lights_fragment_maps:ip,lights_fragment_end:sp,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:ap,logdepthbuf_pars_vertex:op,logdepthbuf_vertex:lp,map_fragment:cp,map_pars_fragment:hp,map_particle_fragment:dp,map_particle_pars_fragment:up,metalnessmap_fragment:fp,metalnessmap_pars_fragment:pp,morphinstance_vertex:mp,morphcolor_vertex:gp,morphnormal_vertex:_p,morphtarget_pars_vertex:vp,morphtarget_vertex:xp,normal_fragment_begin:yp,normal_fragment_maps:Mp,normal_pars_fragment:bp,normal_pars_vertex:Sp,normal_vertex:wp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Tp,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Rp,opaque_fragment:Pp,packing:Dp,premultiplied_alpha_fragment:Lp,project_vertex:kp,dithering_fragment:Ip,dithering_pars_fragment:Up,roughnessmap_fragment:Np,roughnessmap_pars_fragment:Fp,shadowmap_pars_fragment:Op,shadowmap_pars_vertex:Bp,shadowmap_vertex:zp,shadowmask_pars_fragment:Hp,skinbase_vertex:Vp,skinning_pars_vertex:Gp,skinning_vertex:Wp,skinnormal_vertex:Xp,specularmap_fragment:$p,specularmap_pars_fragment:Yp,tonemapping_fragment:qp,tonemapping_pars_fragment:jp,transmission_fragment:Kp,transmission_pars_fragment:Zp,uv_pars_fragment:Jp,uv_pars_vertex:Qp,uv_vertex:tm,worldpos_vertex:em,background_vert:nm,background_frag:im,backgroundCube_vert:sm,backgroundCube_frag:rm,cube_vert:am,cube_frag:om,depth_vert:lm,depth_frag:cm,distanceRGBA_vert:hm,distanceRGBA_frag:dm,equirect_vert:um,equirect_frag:fm,linedashed_vert:pm,linedashed_frag:mm,meshbasic_vert:gm,meshbasic_frag:_m,meshlambert_vert:vm,meshlambert_frag:xm,meshmatcap_vert:ym,meshmatcap_frag:Mm,meshnormal_vert:bm,meshnormal_frag:Sm,meshphong_vert:wm,meshphong_frag:Em,meshphysical_vert:Tm,meshphysical_frag:Am,meshtoon_vert:Cm,meshtoon_frag:Rm,points_vert:Pm,points_frag:Dm,shadow_vert:Lm,shadow_frag:km,sprite_vert:Im,sprite_frag:Um},rt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Pn={basic:{uniforms:Xe([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Xe([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Xe([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Xe([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Xe([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Xe([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Xe([rt.points,rt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Xe([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Xe([rt.common,rt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Xe([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Xe([rt.sprite,rt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Xe([rt.common,rt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Xe([rt.lights,rt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Pn.physical={uniforms:Xe([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Cr={r:0,b:0,g:0},bi=new fn,Nm=new Me;function Fm(i,t,e,n,s,r,a){const o=new Yt(0);let c=r===!0?0:1,l,h,d=null,f=0,u=null;function m(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?e:t).get(x)),x}function _(E){let x=!1;const R=m(E);R===null?p(o,c):R&&R.isColor&&(p(R,1),x=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,x){const R=m(x);R&&(R.isCubeTexture||R.mapping===ea)?(h===void 0&&(h=new $t(new Hi(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:Cs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bi.copy(x.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Nm.makeRotationFromEuler(bi)),h.material.toneMapped=ee.getTransfer(R.colorSpace)!==ae,(d!==R||f!==R.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=R,f=R.version,u=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new $t(new nr(2,2),new pi({name:"BackgroundMaterial",uniforms:Cs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ee.getTransfer(R.colorSpace)!==ae,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||f!==R.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=R,f=R.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,x){E.getRGB(Cr,wh(i)),n.buffers.color.setClear(Cr.r,Cr.g,Cr.b,x,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(E,x=1){o.set(E),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(o,c)},render:_,addToRenderList:g,dispose:S}}function Om(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(v,D,z,O,Y){let K=!1;const W=d(O,z,D);r!==W&&(r=W,l(r.object)),K=u(v,O,z,Y),K&&m(v,O,z,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,x(v,D,z,O),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,D,z){const O=z.wireframe===!0;let Y=n[v.id];Y===void 0&&(Y={},n[v.id]=Y);let K=Y[D.id];K===void 0&&(K={},Y[D.id]=K);let W=K[O];return W===void 0&&(W=f(c()),K[O]=W),W}function f(v){const D=[],z=[],O=[];for(let Y=0;Y<e;Y++)D[Y]=0,z[Y]=0,O[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:O,object:v,attributes:{},index:null}}function u(v,D,z,O){const Y=r.attributes,K=D.attributes;let W=0;const J=z.getAttributes();for(const X in J)if(J[X].location>=0){const pt=Y[X];let Et=K[X];if(Et===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(Et=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(Et=v.instanceColor)),pt===void 0||pt.attribute!==Et||Et&&pt.data!==Et.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function m(v,D,z,O){const Y={},K=D.attributes;let W=0;const J=z.getAttributes();for(const X in J)if(J[X].location>=0){let pt=K[X];pt===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(pt=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(pt=v.instanceColor));const Et={};Et.attribute=pt,pt&&pt.data&&(Et.data=pt.data),Y[X]=Et,W++}r.attributes=Y,r.attributesNum=W,r.index=O}function _(){const v=r.newAttributes;for(let D=0,z=v.length;D<z;D++)v[D]=0}function g(v){p(v,0)}function p(v,D){const z=r.newAttributes,O=r.enabledAttributes,Y=r.attributeDivisors;z[v]=1,O[v]===0&&(i.enableVertexAttribArray(v),O[v]=1),Y[v]!==D&&(i.vertexAttribDivisor(v,D),Y[v]=D)}function S(){const v=r.newAttributes,D=r.enabledAttributes;for(let z=0,O=D.length;z<O;z++)D[z]!==v[z]&&(i.disableVertexAttribArray(z),D[z]=0)}function E(v,D,z,O,Y,K,W){W===!0?i.vertexAttribIPointer(v,D,z,Y,K):i.vertexAttribPointer(v,D,z,O,Y,K)}function x(v,D,z,O){_();const Y=O.attributes,K=z.getAttributes(),W=D.defaultAttributeValues;for(const J in K){const X=K[J];if(X.location>=0){let at=Y[J];if(at===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),at!==void 0){const pt=at.normalized,Et=at.itemSize,Gt=t.get(at);if(Gt===void 0)continue;const he=Gt.buffer,Z=Gt.type,st=Gt.bytesPerElement,xt=Z===i.INT||Z===i.UNSIGNED_INT||at.gpuType===Qo;if(at.isInterleavedBufferAttribute){const ct=at.data,Lt=ct.stride,Ut=at.offset;if(ct.isInstancedInterleavedBuffer){for(let Wt=0;Wt<X.locationSize;Wt++)p(X.location+Wt,ct.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Wt=0;Wt<X.locationSize;Wt++)g(X.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Wt=0;Wt<X.locationSize;Wt++)E(X.location+Wt,Et/X.locationSize,Z,pt,Lt*st,(Ut+Et/X.locationSize*Wt)*st,xt)}else{if(at.isInstancedBufferAttribute){for(let ct=0;ct<X.locationSize;ct++)p(X.location+ct,at.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ct=0;ct<X.locationSize;ct++)g(X.location+ct);i.bindBuffer(i.ARRAY_BUFFER,he);for(let ct=0;ct<X.locationSize;ct++)E(X.location+ct,Et/X.locationSize,Z,pt,Et*st,Et/X.locationSize*ct*st,xt)}}else if(W!==void 0){const pt=W[J];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(X.location,pt);break;case 3:i.vertexAttrib3fv(X.location,pt);break;case 4:i.vertexAttrib4fv(X.location,pt);break;default:i.vertexAttrib1fv(X.location,pt)}}}}S()}function R(){P();for(const v in n){const D=n[v];for(const z in D){const O=D[z];for(const Y in O)h(O[Y].object),delete O[Y];delete D[z]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;const D=n[v.id];for(const z in D){const O=D[z];for(const Y in O)h(O[Y].object),delete O[Y];delete D[z]}delete n[v.id]}function A(v){for(const D in n){const z=n[D];if(z[v.id]===void 0)continue;const O=z[v.id];for(const Y in O)h(O[Y].object),delete O[Y];delete z[v.id]}}function P(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function Bm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let m=0;m<d;m++)u+=h[m];e.update(u,n,1)}function c(l,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)a(l[m],h[m],f[m]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_]*f[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function zm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Mn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===tr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Xn&&!P)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:x,vertexTextures:R,maxSamples:T}}function Hm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new oi,o=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const S=r?0:n,E=S*4;let x=p.clippingState||null;c.value=x,x=h(m,f,E,u);for(let R=0;R!==E;++R)x[R]=e[R];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=u+_*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,x=u;E!==_;++E,x+=4)a.copy(d[E]).applyMatrix4(S,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Vm(i){let t=new WeakMap;function e(a,o){return o===uo?a.mapping=Ss:o===fo&&(a.mapping=ws),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===uo||o===fo)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Bu(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const fs=4,uc=[.125,.215,.35,.446,.526,.582],Ci=20,Fa=new Dh,fc=new Yt;let Oa=null,Ba=0,za=0,Ha=!1;const Ti=(1+Math.sqrt(5))/2,ls=1/Ti,pc=[new k(-Ti,ls,0),new k(Ti,ls,0),new k(-ls,0,Ti),new k(ls,0,Ti),new k(0,Ti,-ls),new k(0,Ti,ls),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class mc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oa,Ba,za),this._renderer.xr.enabled=Ha,t.scissorTest=!1,Rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:tr,format:Mn,colorSpace:As,depthBuffer:!1},s=gc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gm(r)),this._blurMaterial=Wm(r,t,e)}return s}_compileMaterial(t){const e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Fa)}_sceneToCubeUV(t,e,n,s){const o=new hn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(fc),h.toneMapping=di,h.autoClear=!1;const u=new Cn({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),m=new $t(new Hi,u);let _=!1;const g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,_=!0):(u.color.copy(fc),_=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):S===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const E=this._cubeSize;Rr(s,S*E,p>2?E:0,E,E),h.setRenderTarget(s),_&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ss||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_c());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new $t(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Rr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Fa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=pc[(s-r-1)%pc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new $t(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ci-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Ci;g>Ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ci}`);const p=[];let S=0;for(let A=0;A<Ci;++A){const P=A/_,w=Math.exp(-P*P/2);p.push(w),A===0?S+=w:A<g&&(S+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:E}=this;f.dTheta.value=m,f.mipInt.value=E-n;const x=this._sizeLods[s],R=3*x*(s>E-fs?s-E+fs:0),T=4*(this._cubeSize-x);Rr(e,R,T,3*x,2*x),c.setRenderTarget(e),c.render(d,Fa)}}function Gm(i){const t=[],e=[],n=[];let s=i;const r=i-fs+1+uc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-fs?c=uc[a-i+fs-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,m=6,_=3,g=2,p=1,S=new Float32Array(_*m*u),E=new Float32Array(g*m*u),x=new Float32Array(p*m*u);for(let T=0;T<u;T++){const A=T%3*2/3-1,P=T>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];S.set(w,_*m*T),E.set(f,g*m*T);const v=[T,T,T,T,T,T];x.set(v,p*m*T)}const R=new tn;R.setAttribute("position",new wn(S,_)),R.setAttribute("uv",new wn(E,g)),R.setAttribute("faceIndex",new wn(x,p)),t.push(R),s>fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gc(i,t,e){const n=new Ni(i,t,e);return n.texture.mapping=ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Wm(i,t,e){const n=new Float32Array(Ci),s=new k(0,1,0);return new pi({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dl(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function _c(){return new pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dl(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function vc(){return new pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function dl(){return`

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
	`}function Xm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===uo||c===fo,h=c===Ss||c===ws;if(l||h){let d=t.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new mc(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const u=o.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new mc(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function $m(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&cs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ym(i,t,e,n){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];const u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const u in f)t.update(f[u],i.ARRAY_BUFFER)}function l(d){const f=[],u=d.index,m=d.attributes.position;let _=0;if(u!==null){const S=u.array;_=u.version;for(let E=0,x=S.length;E<x;E+=3){const R=S[E+0],T=S[E+1],A=S[E+2];f.push(R,T,T,A,A,R)}}else if(m!==void 0){const S=m.array;_=m.version;for(let E=0,x=S.length/3-1;E<x;E+=3){const R=E+0,T=E+1,A=E+2;f.push(R,T,T,A,A,R)}}else return;const g=new(vh(f)?Sh:bh)(f,1);g.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function qm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,n,1)}function d(f,u,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,u[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,_,0,m);let p=0;for(let S=0;S<m;S++)p+=u[S]*_[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function jm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Km(i,t,e){const n=new WeakMap,s=new Te;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let v=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var u=v;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let R=o.attributes.position.count*x,T=1;R>t.maxTextureSize&&(T=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const A=new Float32Array(R*T*4*d),P=new yh(A,R,T,d);P.type=Xn,P.needsUpdate=!0;const w=x*4;for(let D=0;D<d;D++){const z=p[D],O=S[D],Y=E[D],K=R*T*4*D;for(let W=0;W<z.count;W++){const J=W*w;m===!0&&(s.fromBufferAttribute(z,W),A[K+J+0]=s.x,A[K+J+1]=s.y,A[K+J+2]=s.z,A[K+J+3]=0),_===!0&&(s.fromBufferAttribute(O,W),A[K+J+4]=s.x,A[K+J+5]=s.y,A[K+J+6]=s.z,A[K+J+7]=0),g===!0&&(s.fromBufferAttribute(Y,W),A[K+J+8]=s.x,A[K+J+9]=s.y,A[K+J+10]=s.z,A[K+J+11]=Y.itemSize===4?s.w:1)}}f={count:d,texture:P,size:new St(R,T)},n.set(o,f),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Zm(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const kh=new Ye,xc=new Rh(1,1),Ih=new yh,Uh=new Su,Nh=new Th,yc=[],Mc=[],bc=new Float32Array(16),Sc=new Float32Array(9),wc=new Float32Array(4);function Ls(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=yc[s];if(r===void 0&&(r=new Float32Array(s),yc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ra(i,t){let e=Mc[t];e===void 0&&(e=new Int32Array(t),Mc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function t0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function e0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function n0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Le(e,n))return;wc.set(n),i.uniformMatrix2fv(this.addr,!1,wc),ke(e,n)}}function i0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Le(e,n))return;Sc.set(n),i.uniformMatrix3fv(this.addr,!1,Sc),ke(e,n)}}function s0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Le(e,n))return;bc.set(n),i.uniformMatrix4fv(this.addr,!1,bc),ke(e,n)}}function r0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function a0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function o0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function l0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function c0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function d0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function u0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function f0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xc.compareFunction=_h,r=xc):r=kh,e.setTexture2D(t||r,s)}function p0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Uh,s)}function m0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Nh,s)}function g0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ih,s)}function _0(i){switch(i){case 5126:return Jm;case 35664:return Qm;case 35665:return t0;case 35666:return e0;case 35674:return n0;case 35675:return i0;case 35676:return s0;case 5124:case 35670:return r0;case 35667:case 35671:return a0;case 35668:case 35672:return o0;case 35669:case 35673:return l0;case 5125:return c0;case 36294:return h0;case 36295:return d0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}function v0(i,t){i.uniform1fv(this.addr,t)}function x0(i,t){const e=Ls(t,this.size,2);i.uniform2fv(this.addr,e)}function y0(i,t){const e=Ls(t,this.size,3);i.uniform3fv(this.addr,e)}function M0(i,t){const e=Ls(t,this.size,4);i.uniform4fv(this.addr,e)}function b0(i,t){const e=Ls(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function S0(i,t){const e=Ls(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function w0(i,t){const e=Ls(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E0(i,t){i.uniform1iv(this.addr,t)}function T0(i,t){i.uniform2iv(this.addr,t)}function A0(i,t){i.uniform3iv(this.addr,t)}function C0(i,t){i.uniform4iv(this.addr,t)}function R0(i,t){i.uniform1uiv(this.addr,t)}function P0(i,t){i.uniform2uiv(this.addr,t)}function D0(i,t){i.uniform3uiv(this.addr,t)}function L0(i,t){i.uniform4uiv(this.addr,t)}function k0(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||kh,r[a])}function I0(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Uh,r[a])}function U0(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Nh,r[a])}function N0(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ih,r[a])}function F0(i){switch(i){case 5126:return v0;case 35664:return x0;case 35665:return y0;case 35666:return M0;case 35674:return b0;case 35675:return S0;case 35676:return w0;case 5124:case 35670:return E0;case 35667:case 35671:return T0;case 35668:case 35672:return A0;case 35669:case 35673:return C0;case 5125:return R0;case 36294:return P0;case 36295:return D0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return I0;case 35680:case 36300:case 36308:case 36293:return U0;case 36289:case 36303:case 36311:case 36292:return N0}}class O0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_0(e.type)}}class B0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F0(e.type)}}class z0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Va=/(\w+)(\])?(\[|\.)?/g;function Ec(i,t){i.seq.push(t),i.map[t.id]=t}function H0(i,t,e){const n=i.name,s=n.length;for(Va.lastIndex=0;;){const r=Va.exec(n),a=Va.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ec(e,l===void 0?new O0(o,i,t):new B0(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new z0(o),Ec(e,d)),e=d}}}class Hr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);H0(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Tc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const V0=37297;let G0=0;function W0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Ac=new Bt;function X0(i){ee._getMatrix(Ac,ee.workingColorSpace,i);const t=`mat3( ${Ac.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Wr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+W0(i.getShaderSource(t),a)}else return s}function $0(i,t){const e=X0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Y0(i,t){let e;switch(t){case qd:e="Linear";break;case jd:e="Reinhard";break;case Kd:e="Cineon";break;case Zd:e="ACESFilmic";break;case Qd:e="AgX";break;case tu:e="Neutral";break;case Jd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Pr=new k;function q0(){ee.getLuminanceCoefficients(Pr);const i=Pr.x.toFixed(4),t=Pr.y.toFixed(4),e=Pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function K0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Xs(i){return i!==""}function Rc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const J0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wo(i){return i.replace(J0,tg)}const Q0=new Map;function tg(i,t){let e=Vt[t];if(e===void 0){const n=Q0.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wo(e)}const eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(i){return i.replace(eg,ng)}function ng(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ig(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function sg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case ws:t="ENVMAP_TYPE_CUBE";break;case ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ws:t="ENVMAP_MODE_REFRACTION";break}return t}function ag(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sh:t="ENVMAP_BLENDING_MULTIPLY";break;case $d:t="ENVMAP_BLENDING_MIX";break;case Yd:t="ENVMAP_BLENDING_ADD";break}return t}function og(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=ig(e),l=sg(e),h=rg(e),d=ag(e),f=og(e),u=j0(e),m=K0(r),_=s.createProgram();let g,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Xs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Xs).join(`
`),p.length>0&&(p+=`
`)):(g=[Lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),p=[Lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?Vt.tonemapping_pars_fragment:"",e.toneMapping!==di?Y0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,$0("linearToOutputTexel",e.outputColorSpace),q0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),a=Wo(a),a=Rc(a,e),a=Pc(a,e),o=Wo(o),o=Rc(o,e),o=Pc(o,e),a=Dc(a),o=Dc(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=S+g+a,x=S+p+o,R=Tc(s,s.VERTEX_SHADER,E),T=Tc(s,s.FRAGMENT_SHADER,x);s.attachShader(_,R),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(D){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(R).trim(),Y=s.getShaderInfoLog(T).trim();let K=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,T);else{const J=Cc(s,R,"vertex"),X=Cc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+J+`
`+X)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||Y==="")&&(W=!1);W&&(D.diagnostics={runnable:K,programLog:z,vertexShader:{log:O,prefix:g},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(R),s.deleteShader(T),P=new Hr(s,_),w=Z0(s,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,V0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}let cg=0;class hg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new dg(t),e.set(t,n)),n}}class dg{constructor(t){this.id=cg++,this.code=t,this.usedTimes=0}}function ug(i,t,e,n,s,r,a){const o=new ol,c=new hg,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,v,D,z,O){const Y=z.fog,K=O.geometry,W=w.isMeshStandardMaterial?z.environment:null,J=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),X=J&&J.mapping===ea?J.image.height:null,at=m[w.type];w.precision!==null&&(u=s.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));const pt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Et=pt!==void 0?pt.length:0;let Gt=0;K.morphAttributes.position!==void 0&&(Gt=1),K.morphAttributes.normal!==void 0&&(Gt=2),K.morphAttributes.color!==void 0&&(Gt=3);let he,Z,st,xt;if(at){const re=Pn[at];he=re.vertexShader,Z=re.fragmentShader}else he=w.vertexShader,Z=w.fragmentShader,c.update(w),st=c.getVertexShaderID(w),xt=c.getFragmentShaderID(w);const ct=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),Ut=O.isInstancedMesh===!0,Wt=O.isBatchedMesh===!0,be=!!w.map,Zt=!!w.matcap,Ae=!!J,L=!!w.aoMap,rn=!!w.lightMap,qt=!!w.bumpMap,jt=!!w.normalMap,Tt=!!w.displacementMap,fe=!!w.emissiveMap,wt=!!w.metalnessMap,C=!!w.roughnessMap,y=w.anisotropy>0,H=w.clearcoat>0,Q=w.dispersion>0,et=w.iridescence>0,j=w.sheen>0,bt=w.transmission>0,ht=y&&!!w.anisotropyMap,mt=H&&!!w.clearcoatMap,Jt=H&&!!w.clearcoatNormalMap,it=H&&!!w.clearcoatRoughnessMap,gt=et&&!!w.iridescenceMap,Dt=et&&!!w.iridescenceThicknessMap,kt=j&&!!w.sheenColorMap,_t=j&&!!w.sheenRoughnessMap,Kt=!!w.specularMap,Ht=!!w.specularColorMap,de=!!w.specularIntensityMap,I=bt&&!!w.transmissionMap,ot=bt&&!!w.thicknessMap,$=!!w.gradientMap,tt=!!w.alphaMap,ut=w.alphaTest>0,dt=!!w.alphaHash,Ot=!!w.extensions;let Se=di;w.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Se=i.toneMapping);const Oe={shaderID:at,shaderType:w.type,shaderName:w.name,vertexShader:he,fragmentShader:Z,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:xt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:Wt,batchingColor:Wt&&O._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&O.instanceColor!==null,instancingMorph:Ut&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:As,alphaToCoverage:!!w.alphaToCoverage,map:be,matcap:Zt,envMap:Ae,envMapMode:Ae&&J.mapping,envMapCubeUVHeight:X,aoMap:L,lightMap:rn,bumpMap:qt,normalMap:jt,displacementMap:f&&Tt,emissiveMap:fe,normalMapObjectSpace:jt&&w.normalMapType===su,normalMapTangentSpace:jt&&w.normalMapType===gh,metalnessMap:wt,roughnessMap:C,anisotropy:y,anisotropyMap:ht,clearcoat:H,clearcoatMap:mt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:it,dispersion:Q,iridescence:et,iridescenceMap:gt,iridescenceThicknessMap:Dt,sheen:j,sheenColorMap:kt,sheenRoughnessMap:_t,specularMap:Kt,specularColorMap:Ht,specularIntensityMap:de,transmission:bt,transmissionMap:I,thicknessMap:ot,gradientMap:$,opaque:w.transparent===!1&&w.blending===ms&&w.alphaToCoverage===!1,alphaMap:tt,alphaTest:ut,alphaHash:dt,combine:w.combine,mapUv:be&&_(w.map.channel),aoMapUv:L&&_(w.aoMap.channel),lightMapUv:rn&&_(w.lightMap.channel),bumpMapUv:qt&&_(w.bumpMap.channel),normalMapUv:jt&&_(w.normalMap.channel),displacementMapUv:Tt&&_(w.displacementMap.channel),emissiveMapUv:fe&&_(w.emissiveMap.channel),metalnessMapUv:wt&&_(w.metalnessMap.channel),roughnessMapUv:C&&_(w.roughnessMap.channel),anisotropyMapUv:ht&&_(w.anisotropyMap.channel),clearcoatMapUv:mt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:_t&&_(w.sheenRoughnessMap.channel),specularMapUv:Kt&&_(w.specularMap.channel),specularColorMapUv:Ht&&_(w.specularColorMap.channel),specularIntensityMapUv:de&&_(w.specularIntensityMap.channel),transmissionMapUv:I&&_(w.transmissionMap.channel),thicknessMapUv:ot&&_(w.thicknessMap.channel),alphaMapUv:tt&&_(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(jt||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!K.attributes.uv&&(be||tt),fog:!!Y,useFog:w.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Lt,skinning:O.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Gt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:be&&w.map.isVideoTexture===!0&&ee.getTransfer(w.map.colorSpace)===ae,decodeVideoTextureEmissive:fe&&w.emissiveMap.isVideoTexture===!0&&ee.getTransfer(w.emissiveMap.colorSpace)===ae,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ue,flipSided:w.side===Qe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ot&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&w.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function p(w){const v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)v.push(D),v.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(S(v,w),E(v,w),v.push(i.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function S(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function E(w,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){const v=m[w.type];let D;if(v){const z=Pn[v];D=Uu.clone(z.uniforms)}else D=w.uniforms;return D}function R(w,v){let D;for(let z=0,O=h.length;z<O;z++){const Y=h[z];if(Y.cacheKey===v){D=Y,++D.usedTimes;break}}return D===void 0&&(D=new lg(i,v,w,r),h.push(D)),D}function T(w){if(--w.usedTimes===0){const v=h.indexOf(w);h[v]=h[h.length-1],h.pop(),w.destroy()}}function A(w){c.remove(w)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:P}}function fg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function pg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function kc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ic(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,u,m,_,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),t++,p}function o(d,f,u,m,_,g){const p=a(d,f,u,m,_,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(d,f,u,m,_,g){const p=a(d,f,u,m,_,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,f){e.length>1&&e.sort(d||pg),n.length>1&&n.sort(f||kc),s.length>1&&s.sort(f||kc)}function h(){for(let d=t,f=i.length;d<f;d++){const u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function mg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ic,i.set(n,[a])):s>=r.length?(a=new Ic,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function gg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Yt};break;case"SpotLight":e={position:new k,direction:new k,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function _g(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let vg=0;function xg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yg(i){const t=new gg,e=_g(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const s=new k,r=new Me,a=new Me;function o(l){let h=0,d=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let u=0,m=0,_=0,g=0,p=0,S=0,E=0,x=0,R=0,T=0,A=0;l.sort(xg);for(let w=0,v=l.length;w<v;w++){const D=l[w],z=D.color,O=D.intensity,Y=D.distance,K=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=z.r*O,d+=z.g*O,f+=z.b*O;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],O);A++}else if(D.isDirectionalLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const J=D.shadow,X=e.get(D);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.directionalShadow[u]=X,n.directionalShadowMap[u]=K,n.directionalShadowMatrix[u]=D.shadow.matrix,S++}n.directional[u]=W,u++}else if(D.isSpotLight){const W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(z).multiplyScalar(O),W.distance=Y,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[_]=W;const J=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,J.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[_]=J.matrix,D.castShadow){const X=e.get(D);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=K,x++}_++}else if(D.isRectAreaLight){const W=t.get(D);W.color.copy(z).multiplyScalar(O),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=W,g++}else if(D.isPointLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const J=D.shadow,X=e.get(D);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=D.shadow.matrix,E++}n.point[m]=W,m++}else if(D.isHemisphereLight){const W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(O),W.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[p]=W,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==u||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==S||P.numPointShadows!==E||P.numSpotShadows!==x||P.numSpotMaps!==R||P.numLightProbes!==A)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=x+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,P.directionalLength=u,P.pointLength=m,P.spotLength=_,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=S,P.numPointShadows=E,P.numSpotShadows=x,P.numSpotMaps=R,P.numLightProbes=A,n.version=vg++)}function c(l,h){let d=0,f=0,u=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const E=l[p];if(E.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(E.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(E.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(E.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:n}}function Uc(i){const t=new yg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Mg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Uc(i),t.set(s,[o])):r>=a.length?(o=new Uc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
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
}`;function wg(i,t,e){let n=new cl;const s=new St,r=new St,a=new Te,o=new Xu({depthPacking:iu}),c=new $u,l={},h=e.maxTextureSize,d={[jn]:Qe,[Qe]:jn,[Ue]:Ue},f=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:bg,fragmentShader:Sg}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const m=new tn;m.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new $t(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nh;let p=this.type;this.render=function(T,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const w=i.getRenderTarget(),v=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),z=i.state;z.setBlending(hi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const O=p!==Gn&&this.type===Gn,Y=p===Gn&&this.type!==Gn;for(let K=0,W=T.length;K<W;K++){const J=T[K],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const at=X.getFrameExtents();if(s.multiply(at),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,X.mapSize.y=r.y)),X.map===null||O===!0||Y===!0){const Et=this.type!==Gn?{minFilter:Sn,magFilter:Sn}:{};X.map!==null&&X.map.dispose(),X.map=new Ni(s.x,s.y,Et),X.map.texture.name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const pt=X.getViewportCount();for(let Et=0;Et<pt;Et++){const Gt=X.getViewport(Et);a.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),z.viewport(a),X.updateMatrices(J,Et),n=X.getFrustum(),x(A,P,X.camera,J,this.type)}X.isPointLightShadow!==!0&&this.type===Gn&&S(X,P),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,v,D)};function S(T,A){const P=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ni(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,P,f,_,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,P,u,_,null)}function E(T,A,P,w){let v=null;const D=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)v=D;else if(v=P.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=v.uuid,O=A.uuid;let Y=l[z];Y===void 0&&(Y={},l[z]=Y);let K=Y[O];K===void 0&&(K=v.clone(),Y[O]=K,A.addEventListener("dispose",R)),v=K}if(v.visible=A.visible,v.wireframe=A.wireframe,w===Gn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:d[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const z=i.properties.get(v);z.light=P}return v}function x(T,A,P,w,v){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Gn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const O=t.update(T),Y=T.material;if(Array.isArray(Y)){const K=O.groups;for(let W=0,J=K.length;W<J;W++){const X=K[W],at=Y[X.materialIndex];if(at&&at.visible){const pt=E(T,at,w,v);T.onBeforeShadow(i,T,A,P,O,pt,X),i.renderBufferDirect(P,null,O,pt,T,X),T.onAfterShadow(i,T,A,P,O,pt,X)}}}else if(Y.visible){const K=E(T,Y,w,v);T.onBeforeShadow(i,T,A,P,O,K,null),i.renderBufferDirect(P,null,O,K,T,null),T.onAfterShadow(i,T,A,P,O,K,null)}}const z=T.children;for(let O=0,Y=z.length;O<Y;O++)x(z[O],A,P,w,v)}function R(T){T.target.removeEventListener("dispose",R);for(const P in l){const w=l[P],v=T.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}const Eg={[so]:ro,[ao]:co,[oo]:ho,[bs]:lo,[ro]:so,[co]:ao,[ho]:oo,[lo]:bs};function Tg(i,t){function e(){let I=!1;const ot=new Te;let $=null;const tt=new Te(0,0,0,0);return{setMask:function(ut){$!==ut&&!I&&(i.colorMask(ut,ut,ut,ut),$=ut)},setLocked:function(ut){I=ut},setClear:function(ut,dt,Ot,Se,Oe){Oe===!0&&(ut*=Se,dt*=Se,Ot*=Se),ot.set(ut,dt,Ot,Se),tt.equals(ot)===!1&&(i.clearColor(ut,dt,Ot,Se),tt.copy(ot))},reset:function(){I=!1,$=null,tt.set(-1,0,0,0)}}}function n(){let I=!1,ot=!1,$=null,tt=null,ut=null;return{setReversed:function(dt){if(ot!==dt){const Ot=t.get("EXT_clip_control");ot?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);const Se=ut;ut=null,this.setClear(Se)}ot=dt},getReversed:function(){return ot},setTest:function(dt){dt?ct(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(dt){$!==dt&&!I&&(i.depthMask(dt),$=dt)},setFunc:function(dt){if(ot&&(dt=Eg[dt]),tt!==dt){switch(dt){case so:i.depthFunc(i.NEVER);break;case ro:i.depthFunc(i.ALWAYS);break;case ao:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case oo:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case co:i.depthFunc(i.GREATER);break;case ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=dt}},setLocked:function(dt){I=dt},setClear:function(dt){ut!==dt&&(ot&&(dt=1-dt),i.clearDepth(dt),ut=dt)},reset:function(){I=!1,$=null,tt=null,ut=null,ot=!1}}}function s(){let I=!1,ot=null,$=null,tt=null,ut=null,dt=null,Ot=null,Se=null,Oe=null;return{setTest:function(re){I||(re?ct(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(re){ot!==re&&!I&&(i.stencilMask(re),ot=re)},setFunc:function(re,pn,Fn){($!==re||tt!==pn||ut!==Fn)&&(i.stencilFunc(re,pn,Fn),$=re,tt=pn,ut=Fn)},setOp:function(re,pn,Fn){(dt!==re||Ot!==pn||Se!==Fn)&&(i.stencilOp(re,pn,Fn),dt=re,Ot=pn,Se=Fn)},setLocked:function(re){I=re},setClear:function(re){Oe!==re&&(i.clearStencil(re),Oe=re)},reset:function(){I=!1,ot=null,$=null,tt=null,ut=null,dt=null,Ot=null,Se=null,Oe=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},d={},f=new WeakMap,u=[],m=null,_=!1,g=null,p=null,S=null,E=null,x=null,R=null,T=null,A=new Yt(0,0,0),P=0,w=!1,v=null,D=null,z=null,O=null,Y=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,J=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=J>=2);let at=null,pt={};const Et=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),he=new Te().fromArray(Et),Z=new Te().fromArray(Gt);function st(I,ot,$,tt){const ut=new Uint8Array(4),dt=i.createTexture();i.bindTexture(I,dt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<$;Ot++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(ot+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return dt}const xt={};xt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(bs),qt(!1),jt(kl),ct(i.CULL_FACE),L(hi);function ct(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Lt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ut(I,ot){return d[I]!==ot?(i.bindFramebuffer(I,ot),d[I]=ot,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ot),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function Wt(I,ot){let $=u,tt=!1;if(I){$=f.get(ot),$===void 0&&($=[],f.set(ot,$));const ut=I.textures;if($.length!==ut.length||$[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ot=ut.length;dt<Ot;dt++)$[dt]=i.COLOR_ATTACHMENT0+dt;$.length=ut.length,tt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,tt=!0);tt&&i.drawBuffers($)}function be(I){return m!==I?(i.useProgram(I),m=I,!0):!1}const Zt={[Ai]:i.FUNC_ADD,[Rd]:i.FUNC_SUBTRACT,[Pd]:i.FUNC_REVERSE_SUBTRACT};Zt[Dd]=i.MIN,Zt[Ld]=i.MAX;const Ae={[kd]:i.ZERO,[Id]:i.ONE,[Ud]:i.SRC_COLOR,[no]:i.SRC_ALPHA,[Hd]:i.SRC_ALPHA_SATURATE,[Bd]:i.DST_COLOR,[Fd]:i.DST_ALPHA,[Nd]:i.ONE_MINUS_SRC_COLOR,[io]:i.ONE_MINUS_SRC_ALPHA,[zd]:i.ONE_MINUS_DST_COLOR,[Od]:i.ONE_MINUS_DST_ALPHA,[Vd]:i.CONSTANT_COLOR,[Gd]:i.ONE_MINUS_CONSTANT_COLOR,[Wd]:i.CONSTANT_ALPHA,[Xd]:i.ONE_MINUS_CONSTANT_ALPHA};function L(I,ot,$,tt,ut,dt,Ot,Se,Oe,re){if(I===hi){_===!0&&(Lt(i.BLEND),_=!1);return}if(_===!1&&(ct(i.BLEND),_=!0),I!==Cd){if(I!==g||re!==w){if((p!==Ai||x!==Ai)&&(i.blendEquation(i.FUNC_ADD),p=Ai,x=Ai),re)switch(I){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Il:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Il:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}S=null,E=null,R=null,T=null,A.set(0,0,0),P=0,g=I,w=re}return}ut=ut||ot,dt=dt||$,Ot=Ot||tt,(ot!==p||ut!==x)&&(i.blendEquationSeparate(Zt[ot],Zt[ut]),p=ot,x=ut),($!==S||tt!==E||dt!==R||Ot!==T)&&(i.blendFuncSeparate(Ae[$],Ae[tt],Ae[dt],Ae[Ot]),S=$,E=tt,R=dt,T=Ot),(Se.equals(A)===!1||Oe!==P)&&(i.blendColor(Se.r,Se.g,Se.b,Oe),A.copy(Se),P=Oe),g=I,w=!1}function rn(I,ot){I.side===Ue?Lt(i.CULL_FACE):ct(i.CULL_FACE);let $=I.side===Qe;ot&&($=!$),qt($),I.blending===ms&&I.transparent===!1?L(hi):L(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const tt=I.stencilWrite;o.setTest(tt),tt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),fe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(I){v!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),v=I)}function jt(I){I!==Td?(ct(i.CULL_FACE),I!==D&&(I===kl?i.cullFace(i.BACK):I===Ad?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),D=I}function Tt(I){I!==z&&(W&&i.lineWidth(I),z=I)}function fe(I,ot,$){I?(ct(i.POLYGON_OFFSET_FILL),(O!==ot||Y!==$)&&(i.polygonOffset(ot,$),O=ot,Y=$)):Lt(i.POLYGON_OFFSET_FILL)}function wt(I){I?ct(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function C(I){I===void 0&&(I=i.TEXTURE0+K-1),at!==I&&(i.activeTexture(I),at=I)}function y(I,ot,$){$===void 0&&(at===null?$=i.TEXTURE0+K-1:$=at);let tt=pt[$];tt===void 0&&(tt={type:void 0,texture:void 0},pt[$]=tt),(tt.type!==I||tt.texture!==ot)&&(at!==$&&(i.activeTexture($),at=$),i.bindTexture(I,ot||xt[I]),tt.type=I,tt.texture=ot)}function H(){const I=pt[at];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function kt(I){he.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),he.copy(I))}function _t(I){Z.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Z.copy(I))}function Kt(I,ot){let $=l.get(ot);$===void 0&&($=new WeakMap,l.set(ot,$));let tt=$.get(I);tt===void 0&&(tt=i.getUniformBlockIndex(ot,I.name),$.set(I,tt))}function Ht(I,ot){const tt=l.get(ot).get(I);c.get(ot)!==tt&&(i.uniformBlockBinding(ot,tt,I.__bindingPointIndex),c.set(ot,tt))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,pt={},d={},f=new WeakMap,u=[],m=null,_=!1,g=null,p=null,S=null,E=null,x=null,R=null,T=null,A=new Yt(0,0,0),P=0,w=!1,v=null,D=null,z=null,O=null,Y=null,he.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Lt,bindFramebuffer:Ut,drawBuffers:Wt,useProgram:be,setBlending:L,setMaterial:rn,setFlipSided:qt,setCullFace:jt,setLineWidth:Tt,setPolygonOffset:fe,setScissorTest:wt,activeTexture:C,bindTexture:y,unbindTexture:H,compressedTexImage2D:Q,compressedTexImage3D:et,texImage2D:gt,texImage3D:Dt,updateUBOMapping:Kt,uniformBlockBinding:Ht,texStorage2D:Jt,texStorage3D:it,texSubImage2D:j,texSubImage3D:bt,compressedTexSubImage2D:ht,compressedTexSubImage3D:mt,scissor:kt,viewport:_t,reset:de}}function Ag(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new St,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,y){return u?new OffscreenCanvas(C,y):$r("canvas")}function _(C,y,H){let Q=1;const et=wt(C);if((et.width>H||et.height>H)&&(Q=H/Math.max(et.width,et.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const j=Math.floor(Q*et.width),bt=Math.floor(Q*et.height);d===void 0&&(d=m(j,bt));const ht=y?m(j,bt):d;return ht.width=j,ht.height=bt,ht.getContext("2d").drawImage(C,0,0,j,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+j+"x"+bt+")."),ht}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,y,H,Q,et=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=y;if(y===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),y===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),y===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),y===i.RGBA){const bt=et?Wr:ee.getTransfer(Q);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=bt===ae?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(C,y){let H;return C?y===null||y===Ui||y===Es?H=i.DEPTH24_STENCIL8:y===Xn?H=i.DEPTH32F_STENCIL8:y===Zs&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ui||y===Es?H=i.DEPTH_COMPONENT24:y===Xn?H=i.DEPTH_COMPONENT32F:y===Zs&&(H=i.DEPTH_COMPONENT16),H}function R(C,y){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Sn&&C.minFilter!==Ln?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function T(C){const y=C.target;y.removeEventListener("dispose",T),P(y),y.isVideoTexture&&h.delete(y)}function A(C){const y=C.target;y.removeEventListener("dispose",A),v(y)}function P(C){const y=n.get(C);if(y.__webglInit===void 0)return;const H=C.source,Q=f.get(H);if(Q){const et=Q[y.__cacheKey];et.usedTimes--,et.usedTimes===0&&w(C),Object.keys(Q).length===0&&f.delete(H)}n.remove(C)}function w(C){const y=n.get(C);i.deleteTexture(y.__webglTexture);const H=C.source,Q=f.get(H);delete Q[y.__cacheKey],a.memory.textures--}function v(C){const y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let et=0;et<y.__webglFramebuffer[Q].length;et++)i.deleteFramebuffer(y.__webglFramebuffer[Q][et]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const H=C.textures;for(let Q=0,et=H.length;Q<et;Q++){const j=n.get(H[Q]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(H[Q])}n.remove(C)}let D=0;function z(){D=0}function O(){const C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function Y(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function K(C,y){const H=n.get(C);if(C.isVideoTexture&&Tt(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){const Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,C,y);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function W(C,y){const H=n.get(C);if(C.version>0&&H.__version!==C.version){Z(H,C,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function J(C,y){const H=n.get(C);if(C.version>0&&H.__version!==C.version){Z(H,C,y);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function X(C,y){const H=n.get(C);if(C.version>0&&H.__version!==C.version){st(H,C,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}const at={[Gr]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[po]:i.MIRRORED_REPEAT},pt={[Sn]:i.NEAREST,[eu]:i.NEAREST_MIPMAP_NEAREST,[or]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[fa]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},Et={[ru]:i.NEVER,[du]:i.ALWAYS,[au]:i.LESS,[_h]:i.LEQUAL,[ou]:i.EQUAL,[hu]:i.GEQUAL,[lu]:i.GREATER,[cu]:i.NOTEQUAL};function Gt(C,y){if(y.type===Xn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Ln||y.magFilter===fa||y.magFilter===or||y.magFilter===Di||y.minFilter===Ln||y.minFilter===fa||y.minFilter===or||y.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,at[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,at[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,at[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,pt[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,pt[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Et[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Sn||y.minFilter!==or&&y.minFilter!==Di||y.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function he(C,y){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",T));const Q=y.source;let et=f.get(Q);et===void 0&&(et={},f.set(Q,et));const j=Y(y);if(j!==C.__cacheKey){et[j]===void 0&&(et[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[j].usedTimes++;const bt=et[C.__cacheKey];bt!==void 0&&(et[C.__cacheKey].usedTimes--,bt.usedTimes===0&&w(y)),C.__cacheKey=j,C.__webglTexture=et[j].texture}return H}function Z(C,y,H){let Q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=i.TEXTURE_3D);const et=he(C,y),j=y.source;e.bindTexture(Q,C.__webglTexture,i.TEXTURE0+H);const bt=n.get(j);if(j.version!==bt.__version||et===!0){e.activeTexture(i.TEXTURE0+H);const ht=ee.getPrimaries(ee.workingColorSpace),mt=y.colorSpace===li?null:ee.getPrimaries(y.colorSpace),Jt=y.colorSpace===li||ht===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let it=_(y.image,!1,s.maxTextureSize);it=fe(y,it);const gt=r.convert(y.format,y.colorSpace),Dt=r.convert(y.type);let kt=E(y.internalFormat,gt,Dt,y.colorSpace,y.isVideoTexture);Gt(Q,y);let _t;const Kt=y.mipmaps,Ht=y.isVideoTexture!==!0,de=bt.__version===void 0||et===!0,I=j.dataReady,ot=R(y,it);if(y.isDepthTexture)kt=x(y.format===Ts,y.type),de&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,kt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,kt,it.width,it.height,0,gt,Dt,null));else if(y.isDataTexture)if(Kt.length>0){Ht&&de&&e.texStorage2D(i.TEXTURE_2D,ot,kt,Kt[0].width,Kt[0].height);for(let $=0,tt=Kt.length;$<tt;$++)_t=Kt[$],Ht?I&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,_t.width,_t.height,gt,Dt,_t.data):e.texImage2D(i.TEXTURE_2D,$,kt,_t.width,_t.height,0,gt,Dt,_t.data);y.generateMipmaps=!1}else Ht?(de&&e.texStorage2D(i.TEXTURE_2D,ot,kt,it.width,it.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,gt,Dt,it.data)):e.texImage2D(i.TEXTURE_2D,0,kt,it.width,it.height,0,gt,Dt,it.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ht&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,kt,Kt[0].width,Kt[0].height,it.depth);for(let $=0,tt=Kt.length;$<tt;$++)if(_t=Kt[$],y.format!==Mn)if(gt!==null)if(Ht){if(I)if(y.layerUpdates.size>0){const ut=dc(_t.width,_t.height,y.format,y.type);for(const dt of y.layerUpdates){const Ot=_t.data.subarray(dt*ut/_t.data.BYTES_PER_ELEMENT,(dt+1)*ut/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,dt,_t.width,_t.height,1,gt,Ot)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,_t.width,_t.height,it.depth,gt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,kt,_t.width,_t.height,it.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,_t.width,_t.height,it.depth,gt,Dt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,kt,_t.width,_t.height,it.depth,0,gt,Dt,_t.data)}else{Ht&&de&&e.texStorage2D(i.TEXTURE_2D,ot,kt,Kt[0].width,Kt[0].height);for(let $=0,tt=Kt.length;$<tt;$++)_t=Kt[$],y.format!==Mn?gt!==null?Ht?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,_t.width,_t.height,gt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,$,kt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?I&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,_t.width,_t.height,gt,Dt,_t.data):e.texImage2D(i.TEXTURE_2D,$,kt,_t.width,_t.height,0,gt,Dt,_t.data)}else if(y.isDataArrayTexture)if(Ht){if(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,kt,it.width,it.height,it.depth),I)if(y.layerUpdates.size>0){const $=dc(it.width,it.height,y.format,y.type);for(const tt of y.layerUpdates){const ut=it.data.subarray(tt*$/it.data.BYTES_PER_ELEMENT,(tt+1)*$/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,it.width,it.height,1,gt,Dt,ut)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,Dt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,it.width,it.height,it.depth,0,gt,Dt,it.data);else if(y.isData3DTexture)Ht?(de&&e.texStorage3D(i.TEXTURE_3D,ot,kt,it.width,it.height,it.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,Dt,it.data)):e.texImage3D(i.TEXTURE_3D,0,kt,it.width,it.height,it.depth,0,gt,Dt,it.data);else if(y.isFramebufferTexture){if(de)if(Ht)e.texStorage2D(i.TEXTURE_2D,ot,kt,it.width,it.height);else{let $=it.width,tt=it.height;for(let ut=0;ut<ot;ut++)e.texImage2D(i.TEXTURE_2D,ut,kt,$,tt,0,gt,Dt,null),$>>=1,tt>>=1}}else if(Kt.length>0){if(Ht&&de){const $=wt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,ot,kt,$.width,$.height)}for(let $=0,tt=Kt.length;$<tt;$++)_t=Kt[$],Ht?I&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,gt,Dt,_t):e.texImage2D(i.TEXTURE_2D,$,kt,gt,Dt,_t);y.generateMipmaps=!1}else if(Ht){if(de){const $=wt(it);e.texStorage2D(i.TEXTURE_2D,ot,kt,$.width,$.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Dt,it)}else e.texImage2D(i.TEXTURE_2D,0,kt,gt,Dt,it);g(y)&&p(Q),bt.__version=j.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function st(C,y,H){if(y.image.length!==6)return;const Q=he(C,y),et=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);const j=n.get(et);if(et.version!==j.__version||Q===!0){e.activeTexture(i.TEXTURE0+H);const bt=ee.getPrimaries(ee.workingColorSpace),ht=y.colorSpace===li?null:ee.getPrimaries(y.colorSpace),mt=y.colorSpace===li||bt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Jt=y.isCompressedTexture||y.image[0].isCompressedTexture,it=y.image[0]&&y.image[0].isDataTexture,gt=[];for(let tt=0;tt<6;tt++)!Jt&&!it?gt[tt]=_(y.image[tt],!0,s.maxCubemapSize):gt[tt]=it?y.image[tt].image:y.image[tt],gt[tt]=fe(y,gt[tt]);const Dt=gt[0],kt=r.convert(y.format,y.colorSpace),_t=r.convert(y.type),Kt=E(y.internalFormat,kt,_t,y.colorSpace),Ht=y.isVideoTexture!==!0,de=j.__version===void 0||Q===!0,I=et.dataReady;let ot=R(y,Dt);Gt(i.TEXTURE_CUBE_MAP,y);let $;if(Jt){Ht&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Kt,Dt.width,Dt.height);for(let tt=0;tt<6;tt++){$=gt[tt].mipmaps;for(let ut=0;ut<$.length;ut++){const dt=$[ut];y.format!==Mn?kt!==null?Ht?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut,0,0,dt.width,dt.height,kt,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut,Kt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut,0,0,dt.width,dt.height,kt,_t,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut,Kt,dt.width,dt.height,0,kt,_t,dt.data)}}}else{if($=y.mipmaps,Ht&&de){$.length>0&&ot++;const tt=wt(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Kt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(it){Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,gt[tt].width,gt[tt].height,kt,_t,gt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Kt,gt[tt].width,gt[tt].height,0,kt,_t,gt[tt].data);for(let ut=0;ut<$.length;ut++){const Ot=$[ut].image[tt].image;Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut+1,0,0,Ot.width,Ot.height,kt,_t,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut+1,Kt,Ot.width,Ot.height,0,kt,_t,Ot.data)}}else{Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,kt,_t,gt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Kt,kt,_t,gt[tt]);for(let ut=0;ut<$.length;ut++){const dt=$[ut];Ht?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut+1,0,0,kt,_t,dt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut+1,Kt,kt,_t,dt.image[tt])}}}g(y)&&p(i.TEXTURE_CUBE_MAP),j.__version=et.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function xt(C,y,H,Q,et,j){const bt=r.convert(H.format,H.colorSpace),ht=r.convert(H.type),mt=E(H.internalFormat,bt,ht,H.colorSpace),Jt=n.get(y),it=n.get(H);if(it.__renderTarget=y,!Jt.__hasExternalTextures){const gt=Math.max(1,y.width>>j),Dt=Math.max(1,y.height>>j);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,j,mt,gt,Dt,y.depth,0,bt,ht,null):e.texImage2D(et,j,mt,gt,Dt,0,bt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),jt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,et,it.__webglTexture,0,qt(y)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,et,it.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(C,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){const Q=y.depthTexture,et=Q&&Q.isDepthTexture?Q.type:null,j=x(y.stencilBuffer,et),bt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=qt(y);jt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,j,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,C)}else{const Q=y.textures;for(let et=0;et<Q.length;et++){const j=Q[et],bt=r.convert(j.format,j.colorSpace),ht=r.convert(j.type),mt=E(j.internalFormat,bt,ht,j.colorSpace),Jt=qt(y);H&&jt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,mt,y.width,y.height):jt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,mt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,mt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(y.depthTexture);Q.__renderTarget=y,(!Q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);const et=Q.__webglTexture,j=qt(y);if(y.depthTexture.format===gs)jt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(y.depthTexture.format===Ts)jt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ut(C){const y=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const Q=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){const et=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",et)};Q.addEventListener("dispose",et),y.__depthDisposeCallback=et}y.__boundDepthTexture=Q}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Lt(y.__webglFramebuffer,C)}else if(H){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=i.createRenderbuffer(),ct(y.__webglDepthbuffer[Q],C,!1);else{const et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ct(y.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(C,y,H){const Q=n.get(C);y!==void 0&&xt(Q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ut(C)}function be(C){const y=C.texture,H=n.get(C),Q=n.get(y);C.addEventListener("dispose",A);const et=C.textures,j=C.isWebGLCubeRenderTarget===!0,bt=et.length>1;if(bt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=y.version,a.memory.textures++),j){H.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[ht]=[];for(let mt=0;mt<y.mipmaps.length;mt++)H.__webglFramebuffer[ht][mt]=i.createFramebuffer()}else H.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let ht=0;ht<y.mipmaps.length;ht++)H.__webglFramebuffer[ht]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(bt)for(let ht=0,mt=et.length;ht<mt;ht++){const Jt=n.get(et[ht]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&jt(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){const mt=et[ht];H.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ht]);const Jt=r.convert(mt.format,mt.colorSpace),it=r.convert(mt.type),gt=E(mt.internalFormat,Jt,it,mt.colorSpace,C.isXRRenderTarget===!0),Dt=qt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,gt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,H.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,y);for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0)for(let mt=0;mt<y.mipmaps.length;mt++)xt(H.__webglFramebuffer[ht][mt],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else xt(H.__webglFramebuffer[ht],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);g(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let ht=0,mt=et.length;ht<mt;ht++){const Jt=et[ht],it=n.get(Jt);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),Gt(i.TEXTURE_2D,Jt),xt(H.__webglFramebuffer,C,Jt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),g(Jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ht=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,Q.__webglTexture),Gt(ht,y),y.mipmaps&&y.mipmaps.length>0)for(let mt=0;mt<y.mipmaps.length;mt++)xt(H.__webglFramebuffer[mt],C,y,i.COLOR_ATTACHMENT0,ht,mt);else xt(H.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,ht,0);g(y)&&p(ht),e.unbindTexture()}C.depthBuffer&&Ut(C)}function Zt(C){const y=C.textures;for(let H=0,Q=y.length;H<Q;H++){const et=y[H];if(g(et)){const j=S(C),bt=n.get(et).__webglTexture;e.bindTexture(j,bt),p(j),e.unbindTexture()}}}const Ae=[],L=[];function rn(C){if(C.samples>0){if(jt(C)===!1){const y=C.textures,H=C.width,Q=C.height;let et=i.COLOR_BUFFER_BIT;const j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(C),ht=y.length>1;if(ht)for(let mt=0;mt<y.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let mt=0;mt<y.length;mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[mt]);const Jt=n.get(y[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,H,Q,0,0,H,Q,et,i.NEAREST),c===!0&&(Ae.length=0,L.length=0,Ae.push(i.COLOR_ATTACHMENT0+mt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ae.push(j),L.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let mt=0;mt<y.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[mt]);const Jt=n.get(y[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function qt(C){return Math.min(s.maxSamples,C.samples)}function jt(C){const y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Tt(C){const y=a.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function fe(C,y){const H=C.colorSpace,Q=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==As&&H!==li&&(ee.getTransfer(H)===ae?(Q!==Mn||et!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}function wt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=X,this.rebindTextures=Wt,this.setupRenderTarget=be,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=jt}function Cg(i,t){function e(n,s=li){let r;const a=ee.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.BYTE;if(n===oh)return i.SHORT;if(n===Zs)return i.UNSIGNED_SHORT;if(n===Qo)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===tr)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===hh)return i.RGB;if(n===Mn)return i.RGBA;if(n===dh)return i.LUMINANCE;if(n===uh)return i.LUMINANCE_ALPHA;if(n===gs)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===fh)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===ph)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===Ur||n===Nr||n===Fr||n===Or)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mo||n===go||n===_o||n===vo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xo||n===yo||n===Mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xo||n===yo)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bo||n===So||n===wo||n===Eo||n===To||n===Ao||n===Co||n===Ro||n===Po||n===Do||n===Lo||n===ko||n===Io||n===Uo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===So)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===To)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ao)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Co)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ro)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Po)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Do)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ko)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Io)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Br||n===No||n===Fo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Br)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mh||n===Oo||n===Bo||n===zo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Br)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Rg={type:"move"};class Ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;l.inputState.pinching&&f>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dg=`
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

}`;class Lg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ye,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new pi({vertexShader:Pg,fragmentShader:Dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kg extends zi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,m=null;const _=new Lg,g=e.getContextAttributes();let p=null,S=null;const E=[],x=[],R=new St;let T=null;const A=new hn;A.viewport=new Te;const P=new hn;P.viewport=new Te;const w=[A,P],v=new Ku;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=E[Z];return st===void 0&&(st=new Ga,E[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=E[Z];return st===void 0&&(st=new Ga,E[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=E[Z];return st===void 0&&(st=new Ga,E[Z]=st),st.getHandSpace()};function O(Z){const st=x.indexOf(Z.inputSource);if(st===-1)return;const xt=E[st];xt!==void 0&&(xt.update(Z.inputSource,Z.frame,l||a),xt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Y(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<E.length;Z++){const st=x[Z];st!==null&&(x[Z]=null,E[Z].disconnect(st))}D=null,z=null,_.reset(),t.setRenderTarget(p),u=null,f=null,d=null,s=null,S=null,he.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let xt=null,ct=null,Lt=null;g.depth&&(Lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=g.stencil?Ts:gs,ct=g.stencil?Es:Ui);const Ut={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Ni(f.textureWidth,f.textureHeight,{format:Mn,type:Kn,depthTexture:new Rh(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const xt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Ni(u.framebufferWidth,u.framebufferHeight,{format:Mn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(Z){for(let st=0;st<Z.removed.length;st++){const xt=Z.removed[st],ct=x.indexOf(xt);ct>=0&&(x[ct]=null,E[ct].disconnect(xt))}for(let st=0;st<Z.added.length;st++){const xt=Z.added[st];let ct=x.indexOf(xt);if(ct===-1){for(let Ut=0;Ut<E.length;Ut++)if(Ut>=x.length){x.push(xt),ct=Ut;break}else if(x[Ut]===null){x[Ut]=xt,ct=Ut;break}if(ct===-1)break}const Lt=E[ct];Lt&&Lt.connect(xt)}}const W=new k,J=new k;function X(Z,st,xt){W.setFromMatrixPosition(st.matrixWorld),J.setFromMatrixPosition(xt.matrixWorld);const ct=W.distanceTo(J),Lt=st.projectionMatrix.elements,Ut=xt.projectionMatrix.elements,Wt=Lt[14]/(Lt[10]-1),be=Lt[14]/(Lt[10]+1),Zt=(Lt[9]+1)/Lt[5],Ae=(Lt[9]-1)/Lt[5],L=(Lt[8]-1)/Lt[0],rn=(Ut[8]+1)/Ut[0],qt=Wt*L,jt=Wt*rn,Tt=ct/(-L+rn),fe=Tt*-L;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(fe),Z.translateZ(Tt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Lt[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const wt=Wt+Tt,C=be+Tt,y=qt-fe,H=jt+(ct-fe),Q=Zt*be/C*wt,et=Ae*be/C*wt;Z.projectionMatrix.makePerspective(y,H,Q,et,wt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function at(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let st=Z.near,xt=Z.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(xt=_.depthFar)),v.near=P.near=A.near=st,v.far=P.far=A.far=xt,(D!==v.near||z!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),D=v.near,z=v.far),A.layers.mask=Z.layers.mask|2,P.layers.mask=Z.layers.mask|4,v.layers.mask=A.layers.mask|P.layers.mask;const ct=Z.parent,Lt=v.cameras;at(v,ct);for(let Ut=0;Ut<Lt.length;Ut++)at(Lt[Ut],ct);Lt.length===2?X(v,A,P):v.projectionMatrix.copy(A.projectionMatrix),pt(Z,v,ct)};function pt(Z,st,xt){xt===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(xt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Vo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let Et=null;function Gt(Z,st){if(h=st.getViewerPose(l||a),m=st,h!==null){const xt=h.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let ct=!1;xt.length!==v.cameras.length&&(v.cameras.length=0,ct=!0);for(let Ut=0;Ut<xt.length;Ut++){const Wt=xt[Ut];let be=null;if(u!==null)be=u.getViewport(Wt);else{const Ae=d.getViewSubImage(f,Wt);be=Ae.viewport,Ut===0&&(t.setRenderTargetTextures(S,Ae.colorTexture,f.ignoreDepthValues?void 0:Ae.depthStencilTexture),t.setRenderTarget(S))}let Zt=w[Ut];Zt===void 0&&(Zt=new hn,Zt.layers.enable(Ut),Zt.viewport=new Te,w[Ut]=Zt),Zt.matrix.fromArray(Wt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Wt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(be.x,be.y,be.width,be.height),Ut===0&&(v.matrix.copy(Zt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ct===!0&&v.cameras.push(Zt)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){const Ut=d.getDepthInformation(xt[0]);Ut&&Ut.isValid&&Ut.texture&&_.init(t,Ut,s.renderState)}}for(let xt=0;xt<E.length;xt++){const ct=x[xt],Lt=E[xt];ct!==null&&Lt!==void 0&&Lt.update(ct,st,l||a)}Et&&Et(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}const he=new Lh;he.setAnimationLoop(Gt),this.setAnimationLoop=function(Z){Et=Z},this.dispose=function(){}}}const Si=new fn,Ig=new Me;function Ug(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,wh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,E,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&u(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,S,E):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Qe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Qe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const S=t.get(p),E=S.envMap,x=S.envMapRotation;E&&(g.envMap.value=E,Si.copy(x),Si.x*=-1,Si.y*=-1,Si.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),g.envMapRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(Si)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=E*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ng(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,E){const x=E.program;n.uniformBlockBinding(S,x)}function l(S,E){let x=s[S.id];x===void 0&&(m(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",g));const R=E.program;n.updateUBOMapping(S,R);const T=t.render.frame;r[S.id]!==T&&(f(S),r[S.id]=T)}function h(S){const E=d();S.__bindingPointIndex=E;const x=i.createBuffer(),R=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,x),x}function d(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const E=s[S.id],x=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,A=x.length;T<A;T++){const P=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,v=P.length;w<v;w++){const D=P[w];if(u(D,T,w,R)===!0){const z=D.__offset,O=Array.isArray(D.value)?D.value:[D.value];let Y=0;for(let K=0;K<O.length;K++){const W=O[K],J=_(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,z+Y,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,Y),Y+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,E,x,R){const T=S.value,A=E+"_"+x;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{const P=R[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return R[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function m(S){const E=S.uniforms;let x=0;const R=16;for(let A=0,P=E.length;A<P;A++){const w=Array.isArray(E[A])?E[A]:[E[A]];for(let v=0,D=w.length;v<D;v++){const z=w[v],O=Array.isArray(z.value)?z.value:[z.value];for(let Y=0,K=O.length;Y<K;Y++){const W=O[Y],J=_(W),X=x%R,at=X%J.boundary,pt=X+at;x+=at,pt!==0&&R-pt<J.storage&&(x+=R-pt),z.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=J.storage}}}const T=x%R;return T>0&&(x+=R-T),S.__size=x,S.__cache={},this}function _(S){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),E}function g(S){const E=S.target;E.removeEventListener("dispose",g);const x=a.indexOf(E.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Fg{constructor(t={}){const{canvas:e=pu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const S=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=di,this.toneMappingExposure=1;const x=this;let R=!1,T=0,A=0,P=null,w=-1,v=null;const D=new Te,z=new Te;let O=null;const Y=new Yt(0);let K=0,W=e.width,J=e.height,X=1,at=null,pt=null;const Et=new Te(0,0,W,J),Gt=new Te(0,0,W,J);let he=!1;const Z=new cl;let st=!1,xt=!1;this.transmissionResolutionScale=1;const ct=new Me,Lt=new Me,Ut=new k,Wt=new Te,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function Ae(){return P===null?X:1}let L=n;function rn(M,U){return e.getContext(M,U)}try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jo}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",dt,!1),L===null){const U="webgl2";if(L=rn(U,M),L===null)throw rn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let qt,jt,Tt,fe,wt,C,y,H,Q,et,j,bt,ht,mt,Jt,it,gt,Dt,kt,_t,Kt,Ht,de,I;function ot(){qt=new $m(L),qt.init(),Ht=new Cg(L,qt),jt=new zm(L,qt,t,Ht),Tt=new Tg(L,qt),jt.reverseDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),fe=new jm(L),wt=new fg,C=new Ag(L,qt,Tt,wt,jt,Ht,fe),y=new Vm(x),H=new Xm(x),Q=new ef(L),de=new Om(L,Q),et=new Ym(L,Q,fe,de),j=new Zm(L,et,Q,fe),kt=new Km(L,jt,C),it=new Hm(wt),bt=new ug(x,y,H,qt,jt,de,it),ht=new Ug(x,wt),mt=new mg,Jt=new Mg(qt),Dt=new Fm(x,y,H,Tt,j,u,c),gt=new wg(x,j,jt),I=new Ng(L,fe,jt,Tt),_t=new Bm(L,qt,fe),Kt=new qm(L,qt,fe),fe.programs=bt.programs,x.capabilities=jt,x.extensions=qt,x.properties=wt,x.renderLists=mt,x.shadowMap=gt,x.state=Tt,x.info=fe}ot();const $=new kg(x,L);this.xr=$,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const M=qt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=qt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(M){M!==void 0&&(X=M,this.setSize(W,J,!1))},this.getSize=function(M){return M.set(W,J)},this.setSize=function(M,U,V=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=M,J=U,e.width=Math.floor(M*X),e.height=Math.floor(U*X),V===!0&&(e.style.width=M+"px",e.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(W*X,J*X).floor()},this.setDrawingBufferSize=function(M,U,V){W=M,J=U,X=V,e.width=Math.floor(M*V),e.height=Math.floor(U*V),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(D)},this.getViewport=function(M){return M.copy(Et)},this.setViewport=function(M,U,V,G){M.isVector4?Et.set(M.x,M.y,M.z,M.w):Et.set(M,U,V,G),Tt.viewport(D.copy(Et).multiplyScalar(X).round())},this.getScissor=function(M){return M.copy(Gt)},this.setScissor=function(M,U,V,G){M.isVector4?Gt.set(M.x,M.y,M.z,M.w):Gt.set(M,U,V,G),Tt.scissor(z.copy(Gt).multiplyScalar(X).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(M){Tt.setScissorTest(he=M)},this.setOpaqueSort=function(M){at=M},this.setTransparentSort=function(M){pt=M},this.getClearColor=function(M){return M.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(M=!0,U=!0,V=!0){let G=0;if(M){let F=!1;if(P!==null){const nt=P.texture.format;F=nt===sl||nt===il||nt===nl}if(F){const nt=P.texture.type,lt=nt===Kn||nt===Ui||nt===Zs||nt===Es||nt===tl||nt===el,ft=Dt.getClearColor(),vt=Dt.getClearAlpha(),It=ft.r,Nt=ft.g,At=ft.b;lt?(m[0]=It,m[1]=Nt,m[2]=At,m[3]=vt,L.clearBufferuiv(L.COLOR,0,m)):(_[0]=It,_[1]=Nt,_[2]=At,_[3]=vt,L.clearBufferiv(L.COLOR,0,_))}else G|=L.COLOR_BUFFER_BIT}U&&(G|=L.DEPTH_BUFFER_BIT),V&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Dt.dispose(),mt.dispose(),Jt.dispose(),wt.dispose(),y.dispose(),H.dispose(),j.dispose(),de.dispose(),I.dispose(),bt.dispose(),$.dispose(),$.removeEventListener("sessionstart",bl),$.removeEventListener("sessionend",Sl),gi.stop()};function tt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const M=fe.autoReset,U=gt.enabled,V=gt.autoUpdate,G=gt.needsUpdate,F=gt.type;ot(),fe.autoReset=M,gt.enabled=U,gt.autoUpdate=V,gt.needsUpdate=G,gt.type=F}function dt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ot(M){const U=M.target;U.removeEventListener("dispose",Ot),Se(U)}function Se(M){Oe(M),wt.remove(M)}function Oe(M){const U=wt.get(M).programs;U!==void 0&&(U.forEach(function(V){bt.releaseProgram(V)}),M.isShaderMaterial&&bt.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,V,G,F,nt){U===null&&(U=be);const lt=F.isMesh&&F.matrixWorld.determinant()<0,ft=id(M,U,V,G,F);Tt.setMaterial(G,lt);let vt=V.index,It=1;if(G.wireframe===!0){if(vt=et.getWireframeAttribute(V),vt===void 0)return;It=2}const Nt=V.drawRange,At=V.attributes.position;let Qt=Nt.start*It,ie=(Nt.start+Nt.count)*It;nt!==null&&(Qt=Math.max(Qt,nt.start*It),ie=Math.min(ie,(nt.start+nt.count)*It)),vt!==null?(Qt=Math.max(Qt,0),ie=Math.min(ie,vt.count)):At!=null&&(Qt=Math.max(Qt,0),ie=Math.min(ie,At.count));const Ce=ie-Qt;if(Ce<0||Ce===1/0)return;de.setup(F,G,ft,V,vt);let we,te=_t;if(vt!==null&&(we=Q.get(vt),te=Kt,te.setIndex(we)),F.isMesh)G.wireframe===!0?(Tt.setLineWidth(G.wireframeLinewidth*Ae()),te.setMode(L.LINES)):te.setMode(L.TRIANGLES);else if(F.isLine){let Rt=G.linewidth;Rt===void 0&&(Rt=1),Tt.setLineWidth(Rt*Ae()),F.isLineSegments?te.setMode(L.LINES):F.isLineLoop?te.setMode(L.LINE_LOOP):te.setMode(L.LINE_STRIP)}else F.isPoints?te.setMode(L.POINTS):F.isSprite&&te.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)te.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))te.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Rt=F._multiDrawStarts,Fe=F._multiDrawCounts,se=F._multiDrawCount,mn=vt?Q.get(vt).bytesPerElement:1,Wi=wt.get(G).currentProgram.getUniforms();for(let en=0;en<se;en++)Wi.setValue(L,"_gl_DrawID",en),te.render(Rt[en]/mn,Fe[en])}else if(F.isInstancedMesh)te.renderInstances(Qt,Ce,F.count);else if(V.isInstancedBufferGeometry){const Rt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Fe=Math.min(V.instanceCount,Rt);te.renderInstances(Qt,Ce,Fe)}else te.render(Qt,Ce)};function re(M,U,V){M.transparent===!0&&M.side===Ue&&M.forceSinglePass===!1?(M.side=Qe,M.needsUpdate=!0,ar(M,U,V),M.side=jn,M.needsUpdate=!0,ar(M,U,V),M.side=Ue):ar(M,U,V)}this.compile=function(M,U,V=null){V===null&&(V=M),p=Jt.get(V),p.init(U),E.push(p),V.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),M!==V&&M.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const G=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const nt=F.material;if(nt)if(Array.isArray(nt))for(let lt=0;lt<nt.length;lt++){const ft=nt[lt];re(ft,V,F),G.add(ft)}else re(nt,V,F),G.add(nt)}),E.pop(),p=null,G},this.compileAsync=function(M,U,V=null){const G=this.compile(M,U,V);return new Promise(F=>{function nt(){if(G.forEach(function(lt){wt.get(lt).currentProgram.isReady()&&G.delete(lt)}),G.size===0){F(M);return}setTimeout(nt,10)}qt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let pn=null;function Fn(M){pn&&pn(M)}function bl(){gi.stop()}function Sl(){gi.start()}const gi=new Lh;gi.setAnimationLoop(Fn),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(M){pn=M,$.setAnimationLoop(M),M===null?gi.stop():gi.start()},$.addEventListener("sessionstart",bl),$.addEventListener("sessionend",Sl),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(U),U=$.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,U,P),p=Jt.get(M,E.length),p.init(U),E.push(p),Lt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(Lt),xt=this.localClippingEnabled,st=it.init(this.clippingPlanes,xt),g=mt.get(M,S.length),g.init(),S.push(g),$.enabled===!0&&$.isPresenting===!0){const nt=x.xr.getDepthSensingMesh();nt!==null&&la(nt,U,-1/0,x.sortObjects)}la(M,U,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(at,pt),Zt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Zt&&Dt.addToRenderList(g,M),this.info.render.frame++,st===!0&&it.beginShadows();const V=p.state.shadowsArray;gt.render(V,M,U),st===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,F=g.transmissive;if(p.setupLights(),U.isArrayCamera){const nt=U.cameras;if(F.length>0)for(let lt=0,ft=nt.length;lt<ft;lt++){const vt=nt[lt];El(G,F,M,vt)}Zt&&Dt.render(M);for(let lt=0,ft=nt.length;lt<ft;lt++){const vt=nt[lt];wl(g,M,vt,vt.viewport)}}else F.length>0&&El(G,F,M,U),Zt&&Dt.render(M),wl(g,M,U);P!==null&&A===0&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),M.isScene===!0&&M.onAfterRender(x,M,U),de.resetDefaultState(),w=-1,v=null,E.pop(),E.length>0?(p=E[E.length-1],st===!0&&it.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function la(M,U,V,G){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Z.intersectsSprite(M)){G&&Wt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Lt);const lt=j.update(M),ft=M.material;ft.visible&&g.push(M,lt,ft,V,Wt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Z.intersectsObject(M))){const lt=j.update(M),ft=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Wt.copy(M.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Wt.copy(lt.boundingSphere.center)),Wt.applyMatrix4(M.matrixWorld).applyMatrix4(Lt)),Array.isArray(ft)){const vt=lt.groups;for(let It=0,Nt=vt.length;It<Nt;It++){const At=vt[It],Qt=ft[At.materialIndex];Qt&&Qt.visible&&g.push(M,lt,Qt,V,Wt.z,At)}}else ft.visible&&g.push(M,lt,ft,V,Wt.z,null)}}const nt=M.children;for(let lt=0,ft=nt.length;lt<ft;lt++)la(nt[lt],U,V,G)}function wl(M,U,V,G){const F=M.opaque,nt=M.transmissive,lt=M.transparent;p.setupLightsView(V),st===!0&&it.setGlobalState(x.clippingPlanes,V),G&&Tt.viewport(D.copy(G)),F.length>0&&rr(F,U,V),nt.length>0&&rr(nt,U,V),lt.length>0&&rr(lt,U,V),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function El(M,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Ni(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?tr:Kn,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const nt=p.state.transmissionRenderTarget[G.id],lt=G.viewport||D;nt.setSize(lt.z*x.transmissionResolutionScale,lt.w*x.transmissionResolutionScale);const ft=x.getRenderTarget();x.setRenderTarget(nt),x.getClearColor(Y),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),Zt&&Dt.render(V);const vt=x.toneMapping;x.toneMapping=di;const It=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),st===!0&&it.setGlobalState(x.clippingPlanes,G),rr(M,V,G),C.updateMultisampleRenderTarget(nt),C.updateRenderTargetMipmap(nt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let At=0,Qt=U.length;At<Qt;At++){const ie=U[At],Ce=ie.object,we=ie.geometry,te=ie.material,Rt=ie.group;if(te.side===Ue&&Ce.layers.test(G.layers)){const Fe=te.side;te.side=Qe,te.needsUpdate=!0,Tl(Ce,V,G,we,te,Rt),te.side=Fe,te.needsUpdate=!0,Nt=!0}}Nt===!0&&(C.updateMultisampleRenderTarget(nt),C.updateRenderTargetMipmap(nt))}x.setRenderTarget(ft),x.setClearColor(Y,K),It!==void 0&&(G.viewport=It),x.toneMapping=vt}function rr(M,U,V){const G=U.isScene===!0?U.overrideMaterial:null;for(let F=0,nt=M.length;F<nt;F++){const lt=M[F],ft=lt.object,vt=lt.geometry,It=G===null?lt.material:G,Nt=lt.group;ft.layers.test(V.layers)&&Tl(ft,U,V,vt,It,Nt)}}function Tl(M,U,V,G,F,nt){M.onBeforeRender(x,U,V,G,F,nt),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(x,U,V,G,M,nt),F.transparent===!0&&F.side===Ue&&F.forceSinglePass===!1?(F.side=Qe,F.needsUpdate=!0,x.renderBufferDirect(V,U,G,F,M,nt),F.side=jn,F.needsUpdate=!0,x.renderBufferDirect(V,U,G,F,M,nt),F.side=Ue):x.renderBufferDirect(V,U,G,F,M,nt),M.onAfterRender(x,U,V,G,F,nt)}function ar(M,U,V){U.isScene!==!0&&(U=be);const G=wt.get(M),F=p.state.lights,nt=p.state.shadowsArray,lt=F.state.version,ft=bt.getParameters(M,F.state,nt,U,V),vt=bt.getProgramCacheKey(ft);let It=G.programs;G.environment=M.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(M.isMeshStandardMaterial?H:y).get(M.envMap||G.environment),G.envMapRotation=G.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,It===void 0&&(M.addEventListener("dispose",Ot),It=new Map,G.programs=It);let Nt=It.get(vt);if(Nt!==void 0){if(G.currentProgram===Nt&&G.lightsStateVersion===lt)return Cl(M,ft),Nt}else ft.uniforms=bt.getUniforms(M),M.onBeforeCompile(ft,x),Nt=bt.acquireProgram(ft,vt),It.set(vt,Nt),G.uniforms=ft.uniforms;const At=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(At.clippingPlanes=it.uniform),Cl(M,ft),G.needsLights=rd(M),G.lightsStateVersion=lt,G.needsLights&&(At.ambientLightColor.value=F.state.ambient,At.lightProbe.value=F.state.probe,At.directionalLights.value=F.state.directional,At.directionalLightShadows.value=F.state.directionalShadow,At.spotLights.value=F.state.spot,At.spotLightShadows.value=F.state.spotShadow,At.rectAreaLights.value=F.state.rectArea,At.ltc_1.value=F.state.rectAreaLTC1,At.ltc_2.value=F.state.rectAreaLTC2,At.pointLights.value=F.state.point,At.pointLightShadows.value=F.state.pointShadow,At.hemisphereLights.value=F.state.hemi,At.directionalShadowMap.value=F.state.directionalShadowMap,At.directionalShadowMatrix.value=F.state.directionalShadowMatrix,At.spotShadowMap.value=F.state.spotShadowMap,At.spotLightMatrix.value=F.state.spotLightMatrix,At.spotLightMap.value=F.state.spotLightMap,At.pointShadowMap.value=F.state.pointShadowMap,At.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Nt,G.uniformsList=null,Nt}function Al(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=Hr.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function Cl(M,U){const V=wt.get(M);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function id(M,U,V,G,F){U.isScene!==!0&&(U=be),C.resetTextureUnits();const nt=U.fog,lt=G.isMeshStandardMaterial?U.environment:null,ft=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:As,vt=(G.isMeshStandardMaterial?H:y).get(G.envMap||lt),It=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Nt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),At=!!V.morphAttributes.position,Qt=!!V.morphAttributes.normal,ie=!!V.morphAttributes.color;let Ce=di;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ce=x.toneMapping);const we=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,te=we!==void 0?we.length:0,Rt=wt.get(G),Fe=p.state.lights;if(st===!0&&(xt===!0||M!==v)){const He=M===v&&G.id===w;it.setState(G,M,He)}let se=!1;G.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Fe.state.version||Rt.outputColorSpace!==ft||F.isBatchedMesh&&Rt.batching===!1||!F.isBatchedMesh&&Rt.batching===!0||F.isBatchedMesh&&Rt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Rt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Rt.instancing===!1||!F.isInstancedMesh&&Rt.instancing===!0||F.isSkinnedMesh&&Rt.skinning===!1||!F.isSkinnedMesh&&Rt.skinning===!0||F.isInstancedMesh&&Rt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Rt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Rt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Rt.instancingMorph===!1&&F.morphTexture!==null||Rt.envMap!==vt||G.fog===!0&&Rt.fog!==nt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==it.numPlanes||Rt.numIntersection!==it.numIntersection)||Rt.vertexAlphas!==It||Rt.vertexTangents!==Nt||Rt.morphTargets!==At||Rt.morphNormals!==Qt||Rt.morphColors!==ie||Rt.toneMapping!==Ce||Rt.morphTargetsCount!==te)&&(se=!0):(se=!0,Rt.__version=G.version);let mn=Rt.currentProgram;se===!0&&(mn=ar(G,U,F));let Wi=!1,en=!1,Is=!1;const ge=mn.getUniforms(),an=Rt.uniforms;if(Tt.useProgram(mn.program)&&(Wi=!0,en=!0,Is=!0),G.id!==w&&(w=G.id,en=!0),Wi||v!==M){Tt.buffers.depth.getReversed()?(ct.copy(M.projectionMatrix),gu(ct),_u(ct),ge.setValue(L,"projectionMatrix",ct)):ge.setValue(L,"projectionMatrix",M.projectionMatrix),ge.setValue(L,"viewMatrix",M.matrixWorldInverse);const Ke=ge.map.cameraPosition;Ke!==void 0&&Ke.setValue(L,Ut.setFromMatrixPosition(M.matrixWorld)),jt.logarithmicDepthBuffer&&ge.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ge.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),v!==M&&(v=M,en=!0,Is=!0)}if(F.isSkinnedMesh){ge.setOptional(L,F,"bindMatrix"),ge.setOptional(L,F,"bindMatrixInverse");const He=F.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),ge.setValue(L,"boneTexture",He.boneTexture,C))}F.isBatchedMesh&&(ge.setOptional(L,F,"batchingTexture"),ge.setValue(L,"batchingTexture",F._matricesTexture,C),ge.setOptional(L,F,"batchingIdTexture"),ge.setValue(L,"batchingIdTexture",F._indirectTexture,C),ge.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&ge.setValue(L,"batchingColorTexture",F._colorsTexture,C));const on=V.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&kt.update(F,V,mn),(en||Rt.receiveShadow!==F.receiveShadow)&&(Rt.receiveShadow=F.receiveShadow,ge.setValue(L,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(an.envMap.value=vt,an.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(an.envMapIntensity.value=U.environmentIntensity),en&&(ge.setValue(L,"toneMappingExposure",x.toneMappingExposure),Rt.needsLights&&sd(an,Is),nt&&G.fog===!0&&ht.refreshFogUniforms(an,nt),ht.refreshMaterialUniforms(an,G,X,J,p.state.transmissionRenderTarget[M.id]),Hr.upload(L,Al(Rt),an,C)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Hr.upload(L,Al(Rt),an,C),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ge.setValue(L,"center",F.center),ge.setValue(L,"modelViewMatrix",F.modelViewMatrix),ge.setValue(L,"normalMatrix",F.normalMatrix),ge.setValue(L,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const He=G.uniformsGroups;for(let Ke=0,ca=He.length;Ke<ca;Ke++){const _i=He[Ke];I.update(_i,mn),I.bind(_i,mn)}}return mn}function sd(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function rd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(M,U,V){wt.get(M.texture).__webglTexture=U,wt.get(M.depthTexture).__webglTexture=V;const G=wt.get(M);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,U){const V=wt.get(M);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};const ad=L.createFramebuffer();this.setRenderTarget=function(M,U=0,V=0){P=M,T=U,A=V;let G=!0,F=null,nt=!1,lt=!1;if(M){const vt=wt.get(M);if(vt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(vt.__webglFramebuffer===void 0)C.setupRenderTarget(M);else if(vt.__hasExternalTextures)C.rebindTextures(M,wt.get(M.texture).__webglTexture,wt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const At=M.depthTexture;if(vt.__boundDepthTexture!==At){if(At!==null&&wt.has(At)&&(M.width!==At.image.width||M.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(M)}}const It=M.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(lt=!0);const Nt=wt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Nt[U])?F=Nt[U][V]:F=Nt[U],nt=!0):M.samples>0&&C.useMultisampledRTT(M)===!1?F=wt.get(M).__webglMultisampledFramebuffer:Array.isArray(Nt)?F=Nt[V]:F=Nt,D.copy(M.viewport),z.copy(M.scissor),O=M.scissorTest}else D.copy(Et).multiplyScalar(X).floor(),z.copy(Gt).multiplyScalar(X).floor(),O=he;if(V!==0&&(F=ad),Tt.bindFramebuffer(L.FRAMEBUFFER,F)&&G&&Tt.drawBuffers(M,F),Tt.viewport(D),Tt.scissor(z),Tt.setScissorTest(O),nt){const vt=wt.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,vt.__webglTexture,V)}else if(lt){const vt=wt.get(M.texture),It=U;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,vt.__webglTexture,V,It)}else if(M!==null&&V!==0){const vt=wt.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,vt.__webglTexture,V)}w=-1},this.readRenderTargetPixels=function(M,U,V,G,F,nt,lt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=wt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&lt!==void 0&&(ft=ft[lt]),ft){Tt.bindFramebuffer(L.FRAMEBUFFER,ft);try{const vt=M.texture,It=vt.format,Nt=vt.type;if(!jt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-G&&V>=0&&V<=M.height-F&&L.readPixels(U,V,G,F,Ht.convert(It),Ht.convert(Nt),nt)}finally{const vt=P!==null?wt.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(L.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(M,U,V,G,F,nt,lt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=wt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&lt!==void 0&&(ft=ft[lt]),ft){const vt=M.texture,It=vt.format,Nt=vt.type;if(!jt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=M.width-G&&V>=0&&V<=M.height-F){Tt.bindFramebuffer(L.FRAMEBUFFER,ft);const At=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,At),L.bufferData(L.PIXEL_PACK_BUFFER,nt.byteLength,L.STREAM_READ),L.readPixels(U,V,G,F,Ht.convert(It),Ht.convert(Nt),0);const Qt=P!==null?wt.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(L.FRAMEBUFFER,Qt);const ie=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await mu(L,ie,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,At),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,nt),L.deleteBuffer(At),L.deleteSync(ie),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,U=null,V=0){M.isTexture!==!0&&(cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,M=arguments[1]);const G=Math.pow(2,-V),F=Math.floor(M.image.width*G),nt=Math.floor(M.image.height*G),lt=U!==null?U.x:0,ft=U!==null?U.y:0;C.setTexture2D(M,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,lt,ft,F,nt),Tt.unbindTexture()};const od=L.createFramebuffer(),ld=L.createFramebuffer();this.copyTextureToTexture=function(M,U,V=null,G=null,F=0,nt=null){M.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,M=arguments[1],U=arguments[2],nt=arguments[3]||0,V=null),nt===null&&(F!==0?(cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=F,F=0):nt=0);let lt,ft,vt,It,Nt,At,Qt,ie,Ce;const we=M.isCompressedTexture?M.mipmaps[nt]:M.image;if(V!==null)lt=V.max.x-V.min.x,ft=V.max.y-V.min.y,vt=V.isBox3?V.max.z-V.min.z:1,It=V.min.x,Nt=V.min.y,At=V.isBox3?V.min.z:0;else{const on=Math.pow(2,-F);lt=Math.floor(we.width*on),ft=Math.floor(we.height*on),M.isDataArrayTexture?vt=we.depth:M.isData3DTexture?vt=Math.floor(we.depth*on):vt=1,It=0,Nt=0,At=0}G!==null?(Qt=G.x,ie=G.y,Ce=G.z):(Qt=0,ie=0,Ce=0);const te=Ht.convert(U.format),Rt=Ht.convert(U.type);let Fe;U.isData3DTexture?(C.setTexture3D(U,0),Fe=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(C.setTexture2DArray(U,0),Fe=L.TEXTURE_2D_ARRAY):(C.setTexture2D(U,0),Fe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);const se=L.getParameter(L.UNPACK_ROW_LENGTH),mn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Wi=L.getParameter(L.UNPACK_SKIP_PIXELS),en=L.getParameter(L.UNPACK_SKIP_ROWS),Is=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,we.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,we.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,It),L.pixelStorei(L.UNPACK_SKIP_ROWS,Nt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,At);const ge=M.isDataArrayTexture||M.isData3DTexture,an=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){const on=wt.get(M),He=wt.get(U),Ke=wt.get(on.__renderTarget),ca=wt.get(He.__renderTarget);Tt.bindFramebuffer(L.READ_FRAMEBUFFER,Ke.__webglFramebuffer),Tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ca.__webglFramebuffer);for(let _i=0;_i<vt;_i++)ge&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(M).__webglTexture,F,At+_i),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(U).__webglTexture,nt,Ce+_i)),L.blitFramebuffer(It,Nt,lt,ft,Qt,ie,lt,ft,L.DEPTH_BUFFER_BIT,L.NEAREST);Tt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(F!==0||M.isRenderTargetTexture||wt.has(M)){const on=wt.get(M),He=wt.get(U);Tt.bindFramebuffer(L.READ_FRAMEBUFFER,od),Tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ld);for(let Ke=0;Ke<vt;Ke++)ge?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,on.__webglTexture,F,At+Ke):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,on.__webglTexture,F),an?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,He.__webglTexture,nt,Ce+Ke):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,He.__webglTexture,nt),F!==0?L.blitFramebuffer(It,Nt,lt,ft,Qt,ie,lt,ft,L.COLOR_BUFFER_BIT,L.NEAREST):an?L.copyTexSubImage3D(Fe,nt,Qt,ie,Ce+Ke,It,Nt,lt,ft):L.copyTexSubImage2D(Fe,nt,Qt,ie,It,Nt,lt,ft);Tt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else an?M.isDataTexture||M.isData3DTexture?L.texSubImage3D(Fe,nt,Qt,ie,Ce,lt,ft,vt,te,Rt,we.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(Fe,nt,Qt,ie,Ce,lt,ft,vt,te,we.data):L.texSubImage3D(Fe,nt,Qt,ie,Ce,lt,ft,vt,te,Rt,we):M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,nt,Qt,ie,lt,ft,te,Rt,we.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,nt,Qt,ie,we.width,we.height,te,we.data):L.texSubImage2D(L.TEXTURE_2D,nt,Qt,ie,lt,ft,te,Rt,we);L.pixelStorei(L.UNPACK_ROW_LENGTH,se),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Wi),L.pixelStorei(L.UNPACK_SKIP_ROWS,en),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Is),nt===0&&U.generateMipmaps&&L.generateMipmap(Fe),Tt.unbindTexture()},this.copyTextureToTexture3D=function(M,U,V=null,G=null,F=0){return M.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,M=arguments[2],U=arguments[3],F=arguments[4]||0),cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,U,V,G,F)},this.initRenderTarget=function(M){wt.get(M).__webglFramebuffer===void 0&&C.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?C.setTextureCube(M,0):M.isData3DTexture?C.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?C.setTexture2DArray(M,0):C.setTexture2D(M,0),Tt.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,Tt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const Nc={type:"change"},ul={type:"start"},Fh={type:"end"},Dr=new al,Fc=new oi,Og=Math.cos(70*fu.DEG2RAD),De=new k,Ze=2*Math.PI,le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wa=1e-6;class Bg extends Qu{constructor(t,e=null){super(t,e),this.state=le.NONE,this.enabled=!0,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ps.ROTATE,MIDDLE:ps.DOLLY,RIGHT:ps.PAN},this.touches={ONE:ds.ROTATE,TWO:ds.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Nn,this._lastTargetPosition=new k,this._quat=new Nn().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new hc,this._sphericalDelta=new hc,this._scale=1,this._panOffset=new k,this._rotateStart=new St,this._rotateEnd=new St,this._rotateDelta=new St,this._panStart=new St,this._panEnd=new St,this._panDelta=new St,this._dollyStart=new St,this._dollyEnd=new St,this._dollyDelta=new St,this._dollyDirection=new k,this._mouse=new St,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Hg.bind(this),this._onPointerDown=zg.bind(this),this._onPointerUp=Vg.bind(this),this._onContextMenu=jg.bind(this),this._onMouseWheel=Xg.bind(this),this._onKeyDown=$g.bind(this),this._onTouchStart=Yg.bind(this),this._onTouchMove=qg.bind(this),this._onMouseDown=Gg.bind(this),this._onMouseMove=Wg.bind(this),this._interceptControlDown=Kg.bind(this),this._interceptControlUp=Zg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Nc),this.update(),this.state=le.NONE}update(t=null){const e=this.object.position;De.copy(e).sub(this.target),De.applyQuaternion(this._quat),this._spherical.setFromVector3(De),this.autoRotate&&this.state===le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ze:n>Math.PI&&(n-=Ze),s<-Math.PI?s+=Ze:s>Math.PI&&(s-=Ze),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(De.setFromSpherical(this._spherical),De.applyQuaternion(this._quatInverse),e.copy(this.target).add(De),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=De.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const o=new k(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new k(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=De.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Dr.origin.copy(this.object.position),Dr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Dr.direction))<Og?this.object.lookAt(this.target):(Fc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Dr.intersectPlane(Fc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Wa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wa||this._lastTargetPosition.distanceToSquared(this.target)>Wa?(this.dispatchEvent(Nc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ze/60*this.autoRotateSpeed*t:Ze/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){De.setFromMatrixColumn(e,0),De.multiplyScalar(-t),this._panOffset.add(De)}_panUp(t,e){this.screenSpacePanning===!0?De.setFromMatrixColumn(e,1):(De.setFromMatrixColumn(e,0),De.crossVectors(this.object.up,De)),De.multiplyScalar(t),this._panOffset.add(De)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;De.copy(s).sub(this.target);let r=De.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ze*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new St,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function zg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Hg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Vg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fh),this.state=le.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Gg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ps.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=le.DOLLY;break;case ps.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}break;case ps.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(ul)}function Wg(i){switch(this.state){case le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Xg(i){this.enabled===!1||this.enableZoom===!1||this.state!==le.NONE||(i.preventDefault(),this.dispatchEvent(ul),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Fh))}function $g(i){this.enabled!==!1&&this._handleKeyDown(i)}function Yg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ds.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=le.TOUCH_ROTATE;break;case ds.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=le.TOUCH_PAN;break;default:this.state=le.NONE}break;case 2:switch(this.touches.TWO){case ds.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=le.TOUCH_DOLLY_PAN;break;case ds.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=le.TOUCH_DOLLY_ROTATE;break;default:this.state=le.NONE}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(ul)}function qg(i){switch(this._trackPointer(i),this.state){case le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=le.NONE}}function jg(i){this.enabled!==!1&&i.preventDefault()}function Kg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Xa={};function Vi(i,t){return Xa[i]||(Xa[i]=t()),Xa[i]}const ue=(i,t,e)=>Vi("b"+i+","+t+","+e,()=>new Hi(i,t,e)),Mt=(i,t=8)=>Vi("s"+i+","+t,()=>new Li(i,t,Math.max(5,t-2))),zt=(i,t,e,n=8)=>Vi("c"+i+","+t+","+e+","+n,()=>new Rn(i,t,e,n)),ce=(i,t,e=6)=>Vi("k"+i+","+t+","+e,()=>new vs(i,t,e)),ir=(i,t,e=16)=>Vi("t"+i+","+t+","+e,()=>new Js(i,t,6,e)),Oh=i=>Vi("o"+i,()=>new xs(i,0)),Jg=i=>Vi("d"+i,()=>new sa(i,0));function q(i,t={}){return new Ee({color:i,roughness:t.rough??.6,metalness:t.metal??.05,emissive:t.emissive??0,emissiveIntensity:t.ei??1,transparent:!!t.opacity&&t.opacity<1,opacity:t.opacity??1,side:t.side??jn,flatShading:t.flat??!0})}function B(i,t,e,n=0,s=0,r=0,a=null,o=null){const c=new $t(t,e);return c.position.set(n,s,r),a&&c.rotation.set(a[0]||0,a[1]||0,a[2]||0),o&&c.scale.set(o[0],o[1],o[2]),c.castShadow=!0,i.add(c),c}const Gi=15845797,Oc=15979184,Qg=1120295;function qe(i,t,e,n=.055,s=.026){const r=q(Qg,{rough:.3});B(i,Mt(s,6),r,-n,t,e),B(i,Mt(s,6),r,n,t,e)}function Tn(i,t){const e=t.scale??1,n=q(t.legs??4144966),s=q(t.body,{emissive:t.bodyGlow??0,ei:.25}),r=q(t.skin??Gi),a=.2*e;for(const _ of[-.075,.075])B(i,zt(.05*e,.058*e,a,6),n,_*e,.14+a/2,0),B(i,ue(.1*e,.05*e,.15*e),q(t.boots??2696484),_*e,.155,.02*e);const o=.34*e,c=.14+a+o/2;t.robe?B(i,zt(.13*e,.25*e,.56*e,8),s,0,.14+.28*e,0):(B(i,zt(.14*e,.17*e,o,7),s,0,c,0),t.belt&&B(i,zt(.172*e,.172*e,.05*e,7),q(t.belt),0,.14+a+.04*e,0));const l=t.robe?.14+.52*e:c+o/2-.02*e,h=(t.headR??.135)*e,d=l+.05*e+h,f=B(i,Mt(h,9),r,0,d,0);t.headScale&&f.scale.set(...t.headScale);const u=t.bareArms?r:s,m={};for(const _ of[-1,1]){const g=new pe;g.position.set(_*.18*e,l-.02*e,0),B(g,zt(.04*e,.045*e,.28*e,6),u,0,-.13*e,0),B(g,Mt(.045*e,6),r,0,-.28*e,0),g.rotation.z=_*(t.armOut??.18),i.add(g),m[_<0?"L":"R"]=g}return{s:e,shoulderY:l,headY:d,headR:h,head:f,arms:m,skinM:r,bodyM:s}}function aa(i,t,e=1,n=.72){const s=q(t,{side:Ue});return B(i,ue(.34*e,.5*e,.03),s,0,n-.25*e,-.15*e,[.12,0,0])}function fl(i,t,e,n,s=.5,r=-.2){const a=new pe;return a.position.set(t,e,n),a.rotation.z=r,B(a,ue(.045,s,.018),q(14870768,{metal:.7,rough:.3}),0,s/2,0),B(a,ue(.15,.035,.04),q(11817737),0,.02,0),B(a,zt(.022,.022,.1,5),q(4528643),0,-.05,0),i.add(a),a}function t_(i,t,e,n,s,r=13358561){const a=new pe;return a.position.set(t,e,n),B(a,zt(.15,.15,.035,6),q(r,{metal:.5}),0,0,0,[Math.PI/2,0,0]),B(a,zt(.12,.12,.04,6),q(s),0,0,.005,[Math.PI/2,0,0]),i.add(a),a}function e_(i,t,e=7877903,n=6333946,s=.95){return B(i,zt(.022,.026,s,5),q(e),t,.14+s/2,.08),B(i,Oh(.075),q(n,{emissive:n,ei:.9}),t,.14+s+.05,.08)}function Bh(i,t,e,n){const s=B(i,ir(.24,.022,12),q(9584654),t,e,n);return s.rotation.y=Math.PI/2,s.scale.set(1,1,1),B(i,ue(.008,.46,.008),q(16317180),t,e,n-0),B(i,zt(.03,.03,.3,5),q(7877903),-t*.6,e-.05,-.14,[.2,0,0]),s}function zh(i,t,e=1.05,n=14870768){B(i,zt(.018,.02,e,5),q(8736014),t,.14+e/2,.06),B(i,ce(.045,.16,5),q(n,{metal:.6}),t,.14+e+.07,.06)}function n_(i,t){B(i,zt(.02,.022,.7,5),q(7877903),t,.55,.06),B(i,ue(.2,.16,.03),q(13358561,{metal:.7,rough:.3}),t+.08,.84,.06)}function sr(i,t){const e=q(t.color,{side:Ue,emissive:t.emissive??0,ei:.3,rough:.7}),n=t.membrane?q(t.membrane,{side:Ue}):null,s=r=>{const a=new pe;a.position.set(r*.1,t.y,t.z??-.1);const o=t.span??.55;if(t.bat){for(let c=0;c<3;c++){const l=B(a,ce(.11-c*.015,o*(1-c*.18),3),n||e,r*o*(.42+c*.02),-c*.12,-c*.02,[0,0,r*(-Math.PI/2+.25-c*.25)],[1,1,.25]);l.castShadow=!1}B(a,zt(.018,.022,o*.9,4),e,r*o*.45,.06,0,[0,0,r*-Math.PI/2])}else for(let c=0;c<4;c++){const l=o*(1-c*.13),h=B(a,Mt(.5,7),e,r*(.12+l*.45),-c*.07,-c*.015,[0,0,r*(.15-c*.12)],[l,.13-c*.012,.035]);h.castShadow=!1}return a.rotation.z=r*(t.tilt??.35),a.rotation.y=r*(t.sweep??-.35),i.add(a),a};return{wL:s(-1),wR:s(1)}}function i_(i,t,e=16638023){const n=B(i,ir(.15,.022,18),q(e,{emissive:e,ei:1.1,metal:.4}),0,t,0,[Math.PI/2,0,0]);return n.castShadow=!1,n}function s_(i,t,e){const n=t.archer,s=Tn(i,{body:3112242,legs:5061412,belt:7877903,skin:Oc,scale:.98}),r=q(Oc);for(const a of[-1,1])B(i,ce(.05,.3,4),r,a*(s.headR+.1),s.headY+.07,-.01,[0,0,a*-1.3]).scale.set(1,1,.5);return B(i,Mt(s.headR*1.04,8),q(n?14267466:9067051),0,s.headY+.035,-.03,null,[1,.8,1]),qe(i,s.headY+.01,s.headR*.92),B(i,zt(.15,.17,.06,7),q(2054692),0,s.shoulderY+.01,0),aa(i,2054692,.95,s.shoulderY+.02),n?Bh(i,.27,.62,.12):B(i,Mt(.07,8),q(8843180,{emissive:2278750,ei:1.2}),.24,.5,.12),{top:s.headY+s.headR}}function r_(i,t,e){const s=q(t.skin??6989874),r=Tn(i,{body:t.cloth??8330525,legs:5978654,skin:t.skin??6989874,scale:.82,bareArms:!0,headR:.16,armOut:.35});for(const o of[-1,1])B(i,ce(.075,.36,4),s,o*.22,r.headY+.07,-.01,[0,0,o*-1.4]).scale.set(1,1,.45);B(i,ce(.035,.12,5),s,0,r.headY-.02,r.headR+.03,[Math.PI/2,0,0]);const a=q(16638023,{emissive:16436245,ei:.5});return B(i,Mt(.03,6),a,-.06,r.headY+.03,r.headR*.85),B(i,Mt(.03,6),a,.06,r.headY+.03,r.headR*.85),B(i,ue(.08,.02,.02),q(16710083),0,r.headY-.07,r.headR*.85),t.spear?zh(i,.24,.95):fl(i,.24,.42,.08,.3,-.5).scale.setScalar(.9),{top:r.headY+r.headR+.02}}function a_(i,t,e){const n=Tn(i,{body:14427686,legs:8330525,belt:16096779,scale:.9});return B(i,Mt(n.headR*1.02,8),q(1841431),0,n.headY+.03,-.02,null,[1,.75,1]),B(i,zt(.03,.03,.12,5),q(1841431),0,n.headY+.12,-.05),qe(i,n.headY+.01,n.headR*.92),B(i,ue(.36,.06,.05),q(16096779),0,n.shoulderY-.2,.1,[0,0,-.6]),zh(i,.25,1),{top:n.headY+n.headR+.1}}function o_(i){const t=q(7029795),e=q(4861463),n=q(13214334);B(i,Mt(.3,9),t,0,.5,-.02,null,[1.05,1.1,.95]),B(i,Mt(.2,8),q(9069120),0,.46,.14,null,[1,1.1,.6]);for(const s of[-.14,.14])B(i,zt(.08,.1,.22,6),e,s,.25,.02);for(const s of[-1,1])B(i,zt(.07,.085,.5,6),t,s*.31,.44,.06,[.15,0,s*.12]),B(i,Mt(.09,6),e,s*.35,.19,.11,null,[1,.7,1.2]),B(i,Mt(.12,7),t,s*.22,.68,0,null,[1,.9,1]);B(i,Mt(.17,8),t,0,.86,.06),B(i,Mt(.11,7),n,0,.82,.17,null,[1.1,.85,.7]),B(i,ue(.24,.05,.08),e,0,.92,.18),qe(i,.88,.21,.055,.025);for(const s of[-1,1])B(i,Mt(.045,6),n,s*.17,.86,.05,null,[.5,1,1]);return{top:1.03}}function l_(i,t={}){const e=q(t.fur??10265519),n=q(t.furD??7041664),s=q(15067115);B(i,Mt(.24,9),e,0,.46,-.04,null,[.85,.8,1.45]),B(i,Mt(.17,7),s,0,.38,0,null,[.8,.55,1.3]);for(const[r,a]of[[-.11,.2],[.11,.2],[-.11,-.26],[.11,-.26]])B(i,zt(.045,.05,.3,5),n,r,.28,a);B(i,Mt(.17,7),e,0,.58,.2,null,[.9,1,.9]),B(i,Mt(.15,8),e,0,.72,.3),B(i,ce(.075,.22,6),n,0,.68,.47,[Math.PI/2,0,0]),B(i,Mt(.035,6),q(1120295),0,.69,.58),qe(i,.76,.41,.065,.026);for(const r of[-1,1])B(i,ce(.05,.15,4),n,r*.09,.88,.27,[0,0,r*-.15]);return B(i,zt(.035,.07,.36,5),e,0,.52,-.42,[-.9,0,0]),{top:.96}}function c_(i){const t=q(5722958),e=q(4472892);B(i,Mt(.2,8),t,0,.32,-.04,null,[.9,.75,1.35]);for(const[a,o]of[[-.1,.12],[.1,.12],[-.1,-.2],[.1,-.2]])B(i,Mt(.05,5),e,a,.17,o,null,[1,.6,1.3]);B(i,Mt(.13,7),t,0,.38,.22),B(i,ce(.07,.2,6),q(7893356),0,.35,.37,[Math.PI/2,0,0]),B(i,Mt(.03,5),q(16361684),0,.35,.47);const n=q(15680580,{emissive:14427686,ei:.8});B(i,Mt(.026,6),n,-.06,.42,.31),B(i,Mt(.026,6),n,.06,.42,.31);const s=q(16361684);for(const a of[-1,1])B(i,Mt(.075,7),s,a*.1,.5,.18,null,[1,1,.3]);const r=B(i,zt(.012,.03,.5,5),q(16361684),.04,.24,-.5,[1.35,0,.15]);return r.castShadow=!1,B(i,Mt(.04,5),q(8702998),.1,.42,-.08,null,[1,.4,1]),B(i,Mt(.035,5),q(8702998),-.09,.4,-.14,null,[1,.4,1]),{top:.6}}function h_(i){const t=q(9133620);B(i,Jg(.3),t,0,.46,-.02,null,[1,.9,1.3]);for(const[n,s]of[[-.15,.2],[.15,.2],[-.15,-.24],[.15,-.24]])B(i,zt(.06,.07,.26,5),q(5978654),n,.26,s);B(i,Mt(.17,7),t,0,.62,.32),B(i,ue(.16,.12,.14),q(7029795),0,.57,.46),qe(i,.66,.45,.07);const e=q(16119284);for(const n of[-1,1])B(i,ce(.045,.26,5),e,n*.13,.8,.3,[-.3,0,n*-.5]);return{top:.92}}function d_(i,t){const e=q(12131356,{emissive:4524554,ei:.3}),n=q(8330525),s=q(16096779);B(i,Mt(.27,9),e,0,.56,-.05,null,[.95,.9,1.35]),B(i,Mt(.19,7),s,0,.5,.1,null,[.8,.7,1]);for(const[c,l]of[[-.15,.16],[.15,.16],[-.16,-.26],[.16,-.26]])B(i,zt(.06,.075,.3,5),n,c,.28,l);B(i,zt(.09,.13,.36,6),e,0,.82,.2,[.5,0,0]),B(i,Mt(.14,8),e,0,1,.32,null,[.9,.85,1.1]),B(i,ue(.15,.09,.2),e,0,.96,.48),B(i,ue(.13,.03,.16),q(4524554),0,.91,.49);const r=q(16638023,{emissive:16436245,ei:1});B(i,Mt(.03,6),r,-.07,1.03,.42),B(i,Mt(.03,6),r,.07,1.03,.42);const a=q(16708551);for(const c of[-1,1])B(i,ce(.035,.22,5),a,c*.08,1.12,.24,[-.8,0,c*-.3]);for(let c=0;c<3;c++)B(i,ce(.04,.12,4),a,0,.8-c*.02,-.02-c*.14);return B(i,ce(.09,.6,6),n,0,.5,-.62,[-Math.PI/2-.25,0,0]),B(i,ce(.06,.14,4),a,0,.58,-.92,[-Math.PI/2,0,0]),{top:1.24,flyer:!0,...sr(i,{color:10033947,membrane:15764066,bat:!0,y:.76,z:-.08,span:.8,tilt:.5,sweep:-.2}),hover:.42}}function u_(i,t,e){const n=Tn(i,{body:16317180,robe:!0,legs:16317180,skin:Gi,scale:1.02});B(i,zt(.252,.256,.05,8),q(16436245,{metal:.6,rough:.3}),0,.17,0),B(i,zt(.15,.16,.05,8),q(16436245,{metal:.6,rough:.3}),0,.46,0),B(i,Mt(n.headR*1.06,8),q(t.hair??16111470),0,n.headY+.03,-.035,null,[1,.85,1]),B(i,Mt(n.headR*.9,7),q(t.hair??16111470),0,n.headY-.06,-.09,null,[1,1.3,.6]),qe(i,n.headY+.01,n.headR*.92),i_(i,n.headY+n.headR+.14);const s=sr(i,{color:16777215,y:n.shoulderY-.02,z:-.12,span:.72,tilt:.45,sweep:-.3});return fl(i,.27,.5,.1,.55,-.15),{top:n.headY+n.headR+.26,flyer:!0,...s,hover:.5}}function f_(i,t){const e=q(t.color??6333946),n=q(14412542);B(i,Mt(.24,8),e,0,.5,0,null,[.95,1.15,.9]),B(i,Mt(.16,7),n,0,.44,.12,null,[.85,.95,.5]),B(i,Mt(.19,8),e,0,.82,.03);const s=q(16710083);for(const a of[-1,1])B(i,Mt(.06,7),s,a*.075,.85,.17,null,[1,1,.4]),B(i,Mt(.03,6),q(1120295),a*.075,.85,.2),B(i,ce(.045,.12,4),e,a*.1,1,0,[0,0,a*-.3]);B(i,ce(.04,.1,4),q(16096779),0,.79,.22,[Math.PI/2,0,0]);for(const a of[-.07,.07])B(i,zt(.02,.02,.12,4),q(16096779),a,.2,.02);return B(i,ce(.1,.22,4),e,0,.36,-.24,[-Math.PI/2-.5,0,0],[1,1,.3]),{top:1.08,flyer:!0,...sr(i,{color:9684477,y:.6,z:-.04,span:.55,tilt:.3,sweep:-.3}),hover:.45}}function p_(i){const t=Tn(i,{body:7166858,legs:4144966,skin:14075824,scale:.95});qe(i,t.headY+.01,t.headR*.92);const e=sr(i,{color:4995686,membrane:8152729,bat:!0,y:t.shoulderY,z:-.1,span:.58,tilt:.45});return{top:t.headY+t.headR,flyer:!0,...e,hover:.45}}function m_(i){const t=Tn(i,{body:2038564,legs:1118228,belt:8330525,skin:15196394,scale:1});aa(i,8330525,1.05,t.shoulderY+.04),B(i,ue(.36,.2,.03),q(8330525,{side:Ue}),0,t.shoulderY+.08,-.12,[-.2,0,0]),B(i,Mt(t.headR*1.05,8),q(789001),0,t.headY+.035,-.03,null,[1,.8,1]);const e=q(15680580,{emissive:14427686,ei:.9});B(i,Mt(.026,6),e,-.055,t.headY+.01,t.headR*.92),B(i,Mt(.026,6),e,.055,t.headY+.01,t.headR*.92),B(i,ue(.012,.035,.012),q(16777215),-.025,t.headY-.07,t.headR*.9),B(i,ue(.012,.035,.012),q(16777215),.025,t.headY-.07,t.headR*.9);const n=sr(i,{color:1841431,membrane:4995922,bat:!0,y:t.shoulderY,z:-.12,span:.72,tilt:.45});return{top:t.headY+t.headR,flyer:!0,...n,hover:.42}}function g_(i,t){const e=q(9146265,{rough:.9}),n=q(7041664,{rough:.9}),s=q(4937059,{rough:.95});B(i,ue(.86,.62,.3),s,0,.45,0);const r=[[.22,0],[.38,1],[.54,0],[.7,1]];for(const[a,o]of r)(o?[-.3,0,.3]:[-.32,-.1,.12,.33]).forEach((l,h)=>{B(i,ue(o?.27:h===0||h===3?.17:.2,.13,.33),(h+o)%2?e:n,l,a,0)});for(const a of[-.32,0,.32])B(i,ue(.2,.17,.34),e,a,.85,0);return B(i,ue(.2,.34,.02),q(t.color,{emissive:t.color,ei:.3}),0,.5,.175),B(i,ce(.07,.1,3),q(t.color,{emissive:t.color,ei:.3}),0,.3,.176,[0,0,Math.PI],[1,1,.2]),B(i,ue(.1,.025,.02),q(16639626,{emissive:16498468,ei:1.2}),0,.56,.19),{top:.95}}function __(i,t,e){const n=t.robe??2450411,s=Tn(i,{body:n,robe:!0,skin:Gi});return B(i,zt(.252,.256,.04,8),q(16436245,{metal:.5}),0,.16,0),qe(i,s.headY+.01,s.headR*.92),B(i,ce(.08,.22,6),q(t.beard??15067115),0,s.headY-.17,s.headR*.55,[Math.PI,0,0]),B(i,zt(.22,.22,.025,10),q(t.hat??n),0,s.headY+s.headR-.02,0),B(i,ce(.14,.36,8),q(t.hat??n),0,s.headY+s.headR+.16,-.01,[-.12,0,0]),B(i,zt(.145,.15,.04,8),q(16436245,{metal:.5}),0,s.headY+s.headR+.02,0),e_(i,.27,7877903,t.orb??9684477,.95),{top:s.headY+s.headR+.36}}function Hh(i,t,e){const n=Tn(i,{body:t.armor??6583435,legs:4144966,belt:7877903,skin:Gi});return qe(i,n.headY+.01,n.headR*.92),B(i,Mt(n.headR*1.08,8),q(9741240,{metal:.6,rough:.35}),0,n.headY+.025,-.01,null,[1,.85,1]),B(i,ue(.03,.1,.2),q(9741240,{metal:.6}),0,n.headY-.02,.06),t.plume&&B(i,ue(.04,.1,.22),q(t.plume),0,n.headY+n.headR+.06,-.02),fl(i,.27,.46,.08,.5,-.2),t_(i,-.27,.5,.1,e.color),{top:n.headY+n.headR+(t.plume?.12:.02)}}function v_(i,t,e){return Hh(i,{armor:t.armor??10265519,plume:t.plume??e.color},e)}function Vh(i,t={}){const e=q(t.coat??7029795),n=q(t.mane??2824718);B(i,Mt(.22,8),e,0,.5,-.02,null,[.85,.8,1.5]);for(const[s,r]of[[-.1,.2],[.1,.2],[-.1,-.24],[.1,-.24]])B(i,zt(.04,.045,.34,5),e,s,.3,r),B(i,zt(.046,.046,.06,5),n,s,.15,r);B(i,zt(.07,.1,.34,6),e,0,.72,.26,[.55,0,0]),B(i,ue(.05,.3,.06),n,0,.76,.18,[.55,0,0]),B(i,Mt(.1,7),e,0,.9,.38,null,[.8,.8,1.3]),B(i,ue(.1,.09,.1),n,0,.86,.5),qe(i,.93,.43,.07,.022);for(const s of[-1,1])B(i,ce(.03,.1,4),e,s*.05,1,.33);return B(i,zt(.03,.05,.3,5),n,0,.46,-.38,[-.5,0,0]),{coat:e}}function x_(i,t,e){Vh(i,{coat:t.coat??7029795,mane:t.mane??2824718});const n=new pe;n.position.set(0,.5,-.04),n.scale.setScalar(.78),i.add(n);const s=Tn(n,{body:t.armor??4144966,legs:2696484,skin:t.skin??Gi,armOut:.3});if(qe(n,s.headY+.01,s.headR*.92),t.devil){for(const a of[-1,1])B(n,ce(.03,.14,4),q(1841431),a*.08,s.headY+s.headR+.02,0,[0,0,a*-.4]);B(n,Mt(s.headR*1.02,7),q(10033947),0,s.headY-.005,0,null,[1.01,1.01,1.01]),qe(n,s.headY+.01,s.headR*.95)}else B(n,Mt(s.headR*1.08,8),q(t.helm??2042167,{metal:.4}),0,s.headY+.02,-.01,null,[1,.9,1]),t.hood&&B(n,ce(.16,.26,6),q(t.hood),0,s.headY+.1,-.03);aa(n,t.cape??e.color,1,s.shoulderY+.02);const r=new pe;return r.position.set(.24,.55,.05),r.rotation.x=1.15,B(r,zt(.018,.022,1,5),q(9584654),0,.2,0),B(r,ce(.04,.14,5),q(14870768,{metal:.6}),0,.76,0),n.add(r),{top:.5+(s.headY+s.headR)*.78+.05}}function y_(i,t,e){Vh(i,{coat:8145441,mane:3875604});const n=new pe;n.position.set(0,.5,.2),n.scale.setScalar(.85),i.add(n);const s=q(11565647);B(n,zt(.13,.16,.34,7),s,0,.3,0),B(n,zt(.15,.17,.12,7),q(4153874),0,.36,0);for(const r of[-1,1])B(n,zt(.045,.05,.28,6),s,r*.19,.3,.02,[0,0,r*.25]);B(n,Mt(.13,8),s,0,.58,0),B(n,Mt(.14,7),q(3875604),0,.62,-.03,null,[1,.85,1]),B(n,ce(.07,.16,5),q(3875604),0,.45,.09,[Math.PI,0,0]),qe(n,.59,.12,.05);for(const r of[-1,1])B(n,ce(.025,.1,4),q(16119284),r*.08,.72,0,[0,0,r*-.4]);return n_(n,.27),{top:.5+.74*.85}}function M_(i,t,e){const n=t.chandra!==!1,s=Tn(i,{body:n?12131356:7153881,legs:4472892,belt:16096779,skin:n?14723192:Gi,scale:1.08,armOut:.35});for(const l of[-1,1])B(i,Mt(.08,7),q(16096779,{metal:.6,rough:.3}),l*.19*1.08,s.shoulderY,0,null,[1,.7,1]);if(B(i,ue(.12,.14,.03),q(16096779,{metal:.6}),0,s.shoulderY-.12,.15),aa(i,n?8330525:4988309,1.1,s.shoulderY+.02),qe(i,s.headY+.01,s.headR*.92),n){const l=q(16347926,{emissive:15357964,ei:.7});B(i,Mt(s.headR*1.05,8),l,0,s.headY+.03,-.03,null,[1,.85,1]);const h=[[0,.2,-.02,0],[-.09,.16,-.04,.5],[.09,.16,-.04,-.5],[-.05,.17,-.1,.2],[.06,.18,-.1,-.2]];for(const[d,f,u,m]of h)B(i,ce(.045,.2,5),l,d,s.headY+f,u,[-.3,0,m]);B(i,ue(.2,.045,.04),q(7877903),0,s.headY+.07,s.headR*.85);for(const d of[-1,1])B(i,zt(.035,.035,.03,8),q(6809849,{emissive:2282478,ei:.5}),d*.05,s.headY+.07,s.headR*.95,[Math.PI/2,0,0])}else B(i,Mt(s.headR*1.05,8),q(2042167),0,s.headY+.03,-.03,null,[1,.85,1]);const r=n?16486972:10980346,a=.3,o=.78;B(i,Mt(.07,7),q(r,{emissive:r,ei:1.3}),a,o,.06),B(i,ce(.06,.18,6),q(16638023,{emissive:16436245,ei:1.2}),a,o+.12,.06);const c=B(i,ir(.4,.025,20),q(16436245,{emissive:16096779,ei:.8,metal:.5}),0,.16,0,[Math.PI/2,0,0]);return c.castShadow=!1,{top:s.headY+s.headR+(n?.24:.04),spin:c}}function b_(i,t){B(i,zt(.26,.32,.12,6),q(7893356),0,.2,0),B(i,zt(.1,.14,.4,6),q(11051678),0,.45,0);const e=B(i,Oh(.2),q(16436245,{emissive:13273604,ei:.6,metal:.5}),0,.86,0,null,[.85,1.6,.85]),n=B(i,ir(.26,.02,18),q(t.glow,{emissive:t.glow,ei:.8}),0,.86,0,[Math.PI/2,0,0]);return n.castShadow=!1,{top:1.2,spin:e}}function S_(i,t){B(i,zt(.24,.3,.1,8),q(5722958),0,.19,0);const e=B(i,ir(.26,.06,18),q(16436245,{emissive:13273604,ei:.5,metal:.7,rough:.25}),0,.62,0);return B(i,Mt(.07,7),q(t.glow,{emissive:t.glow,ei:.9}),0,.9,0),{top:1,spin:e}}const Bc=[["dragon",/dragon/],["angel",/angel/],["vampire",/vampire|nighthawk/],["rat",/\brats?\b/],["elf",/el(f|ves|vish)/],["goblin",/goblin/],["monk",/swiftspear|monk/],["wolf",/wolf|wolves/],["ape",/\bapes?\b|monkey|gorilla/],["centaur",/centaur|spellbreaker/],["rider",/rider|cavalry|knight errant|paladin.*mount|horseman/],["wall",/\bwall\b|defender/],["wizard",/wizard|sorcer|mage|shaman|warlock|druid|seer/],["bird",/bird|owl|drake|griffin|sphinx|faerie|pegasus|hawk|eagle|roc\b/],["knight",/knight|soldier|warrior|samurai|human/],["beast",/beast|bear|wurm|hydra|boar|cat|lion|spider|insect|elephant|dinosaur|hound|dog|ox|frog|lizard|crocodile|rhino|horror/]];function w_(i){if(i&&i.figure&&i.figure!=="spell")return i.figure;if(!i)return"warrior";if(i.type==="planeswalker"||i.archetype==="planeswalker")return"planeswalker";if(i.archetype==="shrine"||i.type==="enchantment")return"shrine";if(i.archetype==="relic"||i.type==="artifact")return"relic";const t=(i.name||"").toLowerCase(),e=(i.typeLine||"").toLowerCase();if(t.includes("chandra"))return"planeswalker";if(t.includes("cloudkin"))return"bird";for(const[r,a]of Bc)if(a.test(t))return r;if(e){for(const[r,a]of Bc)if(a.test(e))return r}const n=i.keywords||[],s=i.archetype||"warrior";return s==="wall"||n.includes("defender")?"wall":s==="flyer"||n.includes("flying")?"batFlyer":s==="archer"?"archer":s==="mage"?"wizard":s==="beast"?"beast":"warrior"}function E_(i,t,e){const n=Tn(i,{body:4153874,legs:5061412,belt:7877903,skin:Gi});return B(i,ce(.17,.2,7),q(3560212),0,n.headY+.06,-.01),qe(i,n.headY+.01,n.headR*.92),Bh(i,.27,.62,.12),{top:n.headY+n.headR+.08}}function T_(i,t){const e=w_(i),n=new pe;let s;switch(e){case"elf":s=s_(n,{archer:/archer/i.test(i.name||"")||i.archetype==="archer"||(i.range||1)>1});break;case"goblin":s=r_(n,{spear:/spear/i.test(i.name||"")});break;case"monk":s=a_(n);break;case"ape":s=o_(n);break;case"wolf":s=l_(n);break;case"rat":s=c_(n);break;case"beast":s=h_(n);break;case"dragon":s=d_(n);break;case"angel":s=u_(n,{sword:(/baneslayer/i.test(i.name||""),!0)});break;case"bird":s=f_(n,{});break;case"batFlyer":s=p_(n);break;case"vampire":s=m_(n);break;case"wall":s=g_(n,t);break;case"wizard":s=__(n,{robe:i.faction==="Tideborn"?165063:i.faction==="Solari"?14251782:i.faction==="Verdant"?1409085:7153881});break;case"archer":s=E_(n);break;case"knight":s=v_(n,{},t);break;case"rider":s=x_(n,{devil:/hellrider|devil/i.test((i.name||"")+(i.typeLine||"")),hood:/murderous/i.test(i.name||""),armor:/murderous/i.test(i.name||"")?2565930:8330525,coat:/hellrider/i.test(i.name||"")?2696484:7029795,cape:/murderous/i.test(i.name||"")?4144966:t.color},t);break;case"centaur":s=y_(n);break;case"planeswalker":s=M_(n,{chandra:/chandra/i.test(i.name||"")||(i.colors||[]).includes("R")});break;case"shrine":s=b_(n,t);break;case"relic":s=S_(n,t);break;default:s=Hh(n,{},t)}return n.userData.figure=e,{group:n,figure:e,...s}}const zc="hexmagic-sound-muted";let Vs=null;function A_(i){if(!Vs||Vs.sampleRate!==i.sampleRate){Vs=i.createBuffer(1,i.sampleRate*2,i.sampleRate);const e=Vs.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}const t=i.createBufferSource();return t.buffer=Vs,t.loop=!0,t}function qr(i,t,e,n,s){const r=i.gain;r.cancelScheduledValues(t),r.setValueAtTime(1e-4,t),r.exponentialRampToValueAtTime(Math.max(n,2e-4),t+e),r.exponentialRampToValueAtTime(1e-4,t+e+s)}function _e(i,t,e,n){const{type:s="sine",f:r=440,f2:a=null,dur:o=.2,a:c=.005,peak:l=.3}=n,h=i.createOscillator();h.type=s,h.frequency.setValueAtTime(r,e),a!=null&&h.frequency.exponentialRampToValueAtTime(Math.max(20,a),e+o);const d=i.createGain();return qr(d,e,c,l,o),h.connect(d).connect(t),h.start(e),h.stop(e+c+o+.05),h}function Ge(i,t,e,n){const{dur:s=.1,peak:r=.3,filter:a="bandpass",f:o=2e3,f2:c=null,q:l=1,a:h=.002}=n,d=A_(i),f=i.createBiquadFilter();f.type=a,f.frequency.setValueAtTime(o,e),c!=null&&f.frequency.exponentialRampToValueAtTime(Math.max(30,c),e+s),f.Q.value=l;const u=i.createGain();return qr(u,e,h,r,s),d.connect(f).connect(u).connect(t),d.start(e),d.stop(e+h+s+.05),d}const Gs=i=>440*Math.pow(2,(i-69)/12),$a={land(i,t,e){_e(i,t,e,{type:"sine",f:150,f2:55,dur:.22,peak:.55}),Ge(i,t,e,{dur:.09,peak:.35,filter:"lowpass",f:900}),_e(i,t,e+.05,{type:"triangle",f:330,dur:.18,peak:.08})},deploy(i,t,e){Ge(i,t,e,{dur:.22,peak:.22,filter:"bandpass",f:500,f2:2600,q:1.2,a:.08}),_e(i,t,e+.16,{type:"sine",f:120,f2:60,dur:.16,peak:.4}),[523,659,784].forEach((n,s)=>_e(i,t,e+.2+s*.055,{type:"triangle",f:n,dur:.22,peak:.13}))},cast(i,t,e){[659,880,1175,1568].forEach((n,s)=>_e(i,t,e+s*.06,{type:"sine",f:n,dur:.35,peak:.16})),Ge(i,t,e,{dur:.4,peak:.08,filter:"highpass",f:3e3,a:.15})},spellResolve(i,t,e){Ge(i,t,e,{dur:.3,peak:.3,filter:"bandpass",f:3500,f2:400,q:.8}),_e(i,t,e+.02,{type:"sawtooth",f:300,f2:90,dur:.28,peak:.12})},diceRoll(i,t,e,n=1){let s=e,r=.045;for(;s<e+n-.05;)Ge(i,t,s,{dur:.035,peak:.16+Math.random()*.1,filter:"bandpass",f:1800+Math.random()*2600,q:2.5}),_e(i,t,s,{type:"triangle",f:700+Math.random()*500,f2:300,dur:.03,peak:.06}),s+=r*(.8+Math.random()*.5),r*=1.07},diceSettle(i,t,e){for(let n=0;n<2;n++){const s=e+n*.07;Ge(i,t,s,{dur:.05,peak:.28,filter:"bandpass",f:2400-n*600,q:3}),_e(i,t,s,{type:"triangle",f:520-n*120,f2:260,dur:.06,peak:.14})}},hit(i,t,e){_e(i,t,e,{type:"sine",f:190,f2:60,dur:.18,peak:.6}),Ge(i,t,e,{dur:.09,peak:.45,filter:"lowpass",f:1800,f2:300}),Ge(i,t,e,{dur:.04,peak:.25,filter:"highpass",f:2500})},miss(i,t,e){Ge(i,t,e,{dur:.26,peak:.3,filter:"bandpass",f:700,f2:3200,q:1.4,a:.05}),_e(i,t,e+.12,{type:"sine",f:420,f2:300,dur:.12,peak:.05})},crit(i,t,e){_e(i,t,e,{type:"sine",f:220,f2:45,dur:.32,peak:.75}),Ge(i,t,e,{dur:.16,peak:.5,filter:"lowpass",f:3e3,f2:250}),[1319,1760,2093,2637].forEach((n,s)=>_e(i,t,e+.03+s*.045,{type:"triangle",f:n,dur:.3,peak:.14}))},death(i,t,e){_e(i,t,e,{type:"sawtooth",f:330,f2:70,dur:.55,peak:.16}),_e(i,t,e,{type:"triangle",f:247,f2:62,dur:.55,peak:.18}),Ge(i,t,e+.3,{dur:.25,peak:.22,filter:"lowpass",f:700,f2:150})},towerHit(i,t,e){_e(i,t,e,{type:"sine",f:95,f2:32,dur:.6,peak:.85}),Ge(i,t,e,{dur:.35,peak:.45,filter:"lowpass",f:600,f2:90}),_e(i,t,e+.01,{type:"triangle",f:1240,f2:1180,dur:.7,peak:.07}),_e(i,t,e+.01,{type:"triangle",f:1860,f2:1790,dur:.5,peak:.04})},counter(i,t,e){_e(i,t,e,{type:"square",f:1400,f2:180,dur:.32,peak:.1}),Ge(i,t,e,{dur:.3,peak:.3,filter:"bandpass",f:4e3,f2:500,q:1.5}),_e(i,t,e+.22,{type:"sine",f:300,f2:120,dur:.2,peak:.25})},move(i,t,e){Ge(i,t,e,{dur:.07,peak:.12,filter:"lowpass",f:700}),Ge(i,t,e+.12,{dur:.07,peak:.1,filter:"lowpass",f:650})},win(i,t,e){[523,659,784,1047].forEach((n,s)=>{const r=e+s*.15;_e(i,t,r,{type:"triangle",f:n,dur:s===3?1.1:.3,peak:.28}),_e(i,t,r,{type:"sine",f:n*2,dur:s===3?.9:.25,peak:.08})}),[523,659,784].forEach(n=>_e(i,t,e+.6,{type:"sawtooth",f:n,dur:1.2,peak:.05,a:.1}))},lose(i,t,e){[392,370,311,262].forEach((n,s)=>{const r=e+s*.24;_e(i,t,r,{type:"triangle",f:n,dur:s===3?1.2:.35,peak:.26}),_e(i,t,r,{type:"sine",f:n/2,dur:s===3?1.2:.35,peak:.12})})}},C_={diceRoll:300,diceSettle:120,hit:90,miss:90,crit:90,death:160,towerHit:140,move:200,land:150,deploy:150,cast:120,counter:200,spellResolve:150,win:2e3,lose:2e3},R_={win:5,lose:5,crit:4,towerHit:4,counter:4,death:3,hit:3,miss:2,diceSettle:2,diceRoll:2,deploy:2,cast:2,land:2,spellResolve:1,move:1},P_=76,ai=60/P_,Lr=ai*4,D_=[[50,57,62,65],[46,53,58,62],[53,57,60,65],[48,55,60,64],[50,57,62,65],[46,53,58,62],[43,50,55,58],[45,52,57,61]],L_=[38,34,41,36,38,34,43,33],k_=[[0,0,74,1.5],[0,1.5,77,.5],[0,2,76,1],[0,3,74,1],[1,0,72,2],[1,2,70,1],[1,3,69,1],[2,0,69,1],[2,1,72,1],[2,2,77,2],[3,0,76,1.5],[3,1.5,74,.5],[3,2,72,2],[4,0,74,1],[4,1,77,1],[4,2,81,1.5],[4,3.5,79,.5],[5,0,77,2],[5,2,74,2],[6,0,70,1],[6,1,74,1],[6,2,79,2],[7,0,76,1],[7,1,73,1],[7,2,69,2]],I_=8;class U_{constructor(){this.ctx=null,this.muted=!1;try{this.muted=localStorage.getItem(zc)==="1"}catch{}this.history=[],this.started=[],this.lastAt={},this.recentStarts=[],this.musicOn=!1,this.musicTimer=null,this.nextBarTime=0,this.barIndex=0}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;const e=new t;this.ctx=e,this.master=e.createGain(),this.master.gain.value=this.muted?0:1,this.limiter=e.createDynamicsCompressor(),this.limiter.threshold.value=-10,this.limiter.knee.value=12,this.limiter.ratio.value=6,this.limiter.attack.value=.003,this.limiter.release.value=.2,this.master.connect(this.limiter).connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.8,this.sfxBus.connect(this.master),this.musicBus=e.createGain(),this.musicBus.gain.value=1e-4,this.musicFilter=e.createBiquadFilter(),this.musicFilter.type="lowpass",this.musicFilter.frequency.value=3200,this.delay=e.createDelay(1),this.delay.delayTime.value=ai*.75,this.fb=e.createGain(),this.fb.gain.value=.28,this.wet=e.createGain(),this.wet.gain.value=.22,this.musicBus.connect(this.musicFilter).connect(this.master),this.musicFilter.connect(this.delay),this.delay.connect(this.fb).connect(this.delay),this.delay.connect(this.wet).connect(this.master)}return this.ctx.state!=="running"&&this.ctx.resume().then(()=>this.startMusic()).catch(()=>{}),this.startMusic(),!0}startMusic(){if(!this.ctx||this.musicOn||this.ctx.state!=="running")return;this.musicOn=!0;const t=this.ctx.currentTime;this.musicBus.gain.cancelScheduledValues(t),this.musicBus.gain.setValueAtTime(1e-4,t),this.musicBus.gain.exponentialRampToValueAtTime(.16,t+3),this.nextBarTime=t+.1,this.barIndex=0,this.scheduleMusic(),this.musicTimer=setInterval(()=>this.scheduleMusic(),250)}scheduleMusic(){if(this.ctx)for(;this.nextBarTime<this.ctx.currentTime+1.2;)this.scheduleBar(this.barIndex%I_,this.nextBarTime),this.nextBarTime+=Lr,this.barIndex++}scheduleBar(t,e){const n=this.ctx,s=this.musicBus,r=D_[t];for(const o of r)for(const c of[-6,6]){const l=n.createOscillator();l.type="sawtooth",l.frequency.value=Gs(o),l.detune.value=c;const h=n.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.exponentialRampToValueAtTime(.045,e+.9),h.gain.setValueAtTime(.045,e+Lr-.6),h.gain.exponentialRampToValueAtTime(1e-4,e+Lr+.3),l.connect(h).connect(s),l.start(e),l.stop(e+Lr+.4)}for(const o of[0,2]){const c=e+o*ai,l=n.createOscillator();l.type="triangle",l.frequency.value=Gs(L_[t]);const h=n.createGain();qr(h,c,.03,.22,ai*1.8),l.connect(h).connect(s),l.start(c),l.stop(c+ai*2)}const a=[0,1,2,3,2,1,2,3];for(let o=0;o<8;o++){const c=e+o*ai*.5,l=r[a[o]]+12,h=n.createOscillator();h.type="triangle",h.frequency.value=Gs(l);const d=n.createGain();qr(d,c,.004,.07,.55),h.connect(d).connect(s),h.start(c),h.stop(c+.6)}for(const[o,c,l,h]of k_){if(o!==t)continue;const d=e+c*ai,f=h*ai,u=n.createOscillator();u.type="sine",u.frequency.value=Gs(l);const m=n.createOscillator();m.frequency.value=5.2;const _=n.createGain();_.gain.value=4,m.connect(_).connect(u.detune);const g=n.createOscillator();g.type="triangle",g.frequency.value=Gs(l);const p=n.createGain();p.gain.setValueAtTime(1e-4,d),p.gain.exponentialRampToValueAtTime(.11,d+.08),p.gain.setValueAtTime(.11,d+Math.max(.1,f-.12)),p.gain.exponentialRampToValueAtTime(1e-4,d+f+.05);const S=n.createGain();S.gain.value=.25,u.connect(p),g.connect(S).connect(p),p.connect(s),u.start(d),g.start(d),m.start(d),u.stop(d+f+.1),g.stop(d+f+.1),m.stop(d+f+.1)}}setMuted(t){this.muted=!!t;try{localStorage.setItem(zc,this.muted?"1":"0")}catch{}if(this.ctx){const e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(this.muted?0:1,e,.03)}return this.muted}toggleMute(){return this.setMuted(!this.muted)}play(t,e={}){const n={name:t,played:!1,reason:"",t:Math.round(performance.now()),delay:e.delay||0};if(this.history.push(n),this.history.length>300&&this.history.shift(),!$a[t])return n.reason="unknown",!1;if(!this.ctx)return n.reason="locked",!1;if(this.ctx.state!=="running")return n.reason="suspended",this.ctx.resume().catch(()=>{}),!1;if(this.muted)return n.reason="muted",!1;const s=performance.now(),r=C_[t]??80;if(!e.delay&&this.lastAt[t]!=null&&s-this.lastAt[t]<r)return n.reason="throttled",!1;this.recentStarts=this.recentStarts.filter(c=>s-c.t<140);const a=R_[t]??2;if(this.recentStarts.length>=4&&a<5){const c=Math.min(...this.recentStarts.map(l=>l.pr));if(a<=c)return n.reason="crowded",!1}this.lastAt[t]=s,this.recentStarts.push({t:s,pr:a});const o=this.ctx.currentTime+.01+(e.delay||0)/1e3;try{t==="diceRoll"?$a.diceRoll(this.ctx,this.sfxBus,o,(e.dur||1e3)/1e3):$a[t](this.ctx,this.sfxBus,o)}catch{return n.reason="error",!1}return n.played=!0,this.started.push(n),this.started.length>300&&this.started.shift(),!0}debug(){return{hasContext:!!this.ctx,state:this.ctx?this.ctx.state:"none",muted:this.muted,musicOn:this.musicOn,masterGain:this.master?+this.master.gain.value.toFixed(3):null,musicGain:this.musicBus?+this.musicBus.gain.value.toFixed(3):null,history:this.history.slice(-80),played:this.started.slice(-80).map(t=>t.name)}}}const ne=new U_,xn=1,wi=.24;function We(i,t){const e=xn*1.54*i,n=xn*Math.sqrt(3)*1.03*(t+.5*(i&1)),s=xn*1.54*3,r=xn*Math.sqrt(3)*1.03*(3+.5);return new k(e-s,0,n-r)}function Ei(i,t="#0f172a",e="#94a3b8",n="#f8fafc",s=1.1){const r=document.createElement("canvas");r.width=320,r.height=104;const a=r.getContext("2d");a.clearRect(0,0,320,104),a.fillStyle=t,a.strokeStyle=e,a.lineWidth=7,a.beginPath(),a.roundRect(10,12,300,80,20),a.fill(),a.stroke(),a.fillStyle=n,a.font="800 32px system-ui, -apple-system, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(i,160,53);const o=new na(r);o.needsUpdate=!0;const c=new Ah({map:o,transparent:!0,depthTest:!1}),l=new Vu(c);return l.scale.set(s*1.55,s*.5,1),l.renderOrder=20,l}function N_(i,t){const e=Math.min(255,Math.round((i>>16&255)*t)),n=Math.min(255,Math.round((i>>8&255)*t)),s=Math.min(255,Math.round((i&255)*t));return e<<16|n<<8|s}function Hc(i=1){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");let n=i*9973+17;const s=()=>(n=n*16807%2147483647,(n-1)/2147483646);e.fillStyle="#6fad45",e.fillRect(0,0,128,128);for(let a=0;a<900;a++){const o=s()*128,c=s()*128,l=120+Math.floor(s()*80);e.fillStyle=`rgba(${40+Math.floor(s()*40)}, ${l}, ${30+Math.floor(s()*30)}, ${.25+s()*.45})`,e.fillRect(o,c,1+s()*2,2+s()*4)}for(let a=0;a<18;a++)e.fillStyle=s()>.5?"rgba(244, 214, 90, 0.75)":"rgba(236, 240, 220, 0.7)",e.beginPath(),e.arc(s()*128,s()*128,1.1,0,Math.PI*2),e.fill();const r=new na(t);return r.wrapS=r.wrapT=Gr,r.colorSpace=$e,r.needsUpdate=!0,r}function F_(){const i=document.createElement("canvas");i.width=16,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#7eb6e6"),e.addColorStop(.45,"#b7d7ef"),e.addColorStop(.72,"#e7efc8"),e.addColorStop(1,"#c5d89a"),t.fillStyle=e,t.fillRect(0,0,16,256);const n=new na(i);return n.colorSpace=$e,n.needsUpdate=!0,n}const Ya=new Map;function Vc(i,t="normal"){const e=i+":"+t;if(Ya.has(e))return Ya.get(e);const n=document.createElement("canvas");n.width=128,n.height=128;const s=n.getContext("2d"),r=t==="crit"?"#fef3c7":t==="hit"?"#dcfce7":t==="miss"?"#e2e8f0":"#f8fafc",a=t==="crit"?"#d97706":t==="hit"?"#16a34a":t==="miss"?"#64748b":"#94a3b8",o=t==="crit"?"#b45309":t==="hit"?"#15803d":t==="miss"?"#475569":"#0f172a";s.fillStyle=r,s.fillRect(0,0,128,128),s.strokeStyle=a,s.lineWidth=10,s.beginPath(),s.roundRect(7,7,114,114,18),s.stroke();const c={1:[[64,64]],2:[[36,36],[92,92]],3:[[36,36],[64,64],[92,92]],4:[[36,36],[92,36],[36,92],[92,92]],5:[[36,36],[92,36],[64,64],[36,92],[92,92]],6:[[36,32],[92,32],[36,64],[92,64],[36,96],[92,96]]};s.fillStyle=o;for(const[h,d]of c[i]||[])s.beginPath(),s.arc(h,d,i===1?14:11,0,Math.PI*2),s.fill();const l=new na(n);return l.colorSpace=$e,l.needsUpdate=!0,Ya.set(e,l),l}const Gc=[3,4,1,6,2,5];function O_(i,t=0){const e=new fn(0,0,0,"XYZ");i===1?e.set(0,0,0):i===6?e.set(Math.PI,0,0):i===2?e.set(-Math.PI/2,0,0):i===5?e.set(Math.PI/2,0,0):i===3?e.set(0,0,Math.PI/2):i===4&&e.set(0,0,-Math.PI/2);const n=new Nn().setFromEuler(e);return new Nn().setFromAxisAngle(new k(0,1,0),t).multiply(n)}class B_{constructor(t,e){this.container=t,this.onHexClick=e,this.scene=new zu,this.scene.background=F_(),this.scene.fog=new ll(13229488,28,62);const n=t.clientWidth||800,s=t.clientHeight||600;this.camera=new hn(42,n/s,.1,120),this.renderer=new Fg({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(n,s),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ih,t.appendChild(this.renderer.domElement),this.controls=new Bg(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.maxPolarAngle=Math.PI*.45,this.controls.minDistance=6,this.controls.maxDistance=44,this.resetCamera();const r=new Yu(15267071,7049018,1.25);this.scene.add(r);const a=new ac(16775149,1.45);a.position.set(8,18,10),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.camera.near=2,a.shadow.camera.far=45,a.shadow.camera.left=-12,a.shadow.camera.right=12,a.shadow.camera.top=12,a.shadow.camera.bottom=-12,this.scene.add(a);const o=new ac(16770992,.45);o.position.set(-10,10,-8),this.scene.add(o);const c=new nr(46,36),l=new Ee({map:Hc(7),color:16777215,roughness:.95,metalness:0}),h=new $t(c,l);h.rotation.x=-Math.PI/2,h.position.y=-.18,h.receiveShadow=!0,this.scene.add(h),this.hexMeshes=new Map,this.hexPickables=[],this.unitGroup=new pe,this.stackGroup=new pe,this.vfxGroup=new pe,this.towerGroup=new pe,this.battleDiceGroup=new pe,this.scene.add(this.unitGroup,this.stackGroup,this.vfxGroup,this.towerGroup,this.battleDiceGroup),this.leylineRefs=[],this.battleCam={active:!1,saved:null,camTween:null,focusMid:null,camSide:null},this.battleDice=[],this.towerRefs=[null,null],this.unitViews=new Map,this.ghosts=new Map,this.fxTweens=[],this.pendingAttacks=new Map,this.fxEngine=null,this.fxRestoredAt=0,this.fxLayer=document.getElementById("fx-layer"),this.fxLayer||(this.fxLayer=document.createElement("div"),this.fxLayer.id="fx-layer",document.body.appendChild(this.fxLayer)),this.vfxParticles=[],this.animatedUnits=[],this.animatedStack=[],this.buildBoard(),this.buildScenery(),this.buildTowers(),this.setupPointer(),window.addEventListener("resize",()=>this.onResize()),this.clock=new Zu,this.animate()}isPortraitView(){const t=this.container.clientWidth||800,e=this.container.clientHeight||600;return t/e<.92}resetCamera(){const t=this.container.clientWidth||800,e=this.container.clientHeight||600,n=t/e;if(n<.92){this.camera.fov=44,this.camera.aspect=n,this.camera.updateProjectionMatrix();const a=Math.tan(44*Math.PI/360),c=5.45/(a*n),l=10.5/a,h=Math.max(c,l,22)*1.2,d=0,f=1.06;this.camera.position.set(0,Math.sin(f)*h,d-Math.cos(f)*h),this.controls.target.set(0,.2,d)}else{this.camera.fov=42,this.camera.aspect=n,this.camera.updateProjectionMatrix();const a=Math.tan(42*Math.PI/360),c=6.4/(a*n),l=10.2/a,h=Math.max(c,l,22),d=.98,f=-.35;this.camera.position.set(0,Math.sin(d)*h,f-Math.cos(d)*h),this.controls.target.set(0,.2,f)}this.camera.lookAt(this.controls.target),this.controls.update()}buildBoard(){const t=new Rn(xn*.96,xn*.99,wi,6);t.rotateY(Math.PI/6);const e=new us(xn*.72,xn*.88,6);e.rotateX(-Math.PI/2);for(let n=0;n<$s;n++)for(let s=0;s<Ys;s++){if(!An(n,s))continue;const r=We(n,s),a=qn.some(m=>m.c===n&&m.r===s),o=yt({c:n,r:s},qs),c=yt({c:n,r:s},js);let l=8172354;o<=2?l=6989903:c<=2&&(l=9419866),(n+s)%2===0&&(l=N_(l,.92)),a&&(l=4168312);const h=new Ee({map:Hc(n*13+s*7+3),color:l,roughness:.92,metalness:0,emissive:new Yt(0),emissiveIntensity:.45}),d=new Ee({color:7031338,roughness:.95,metalness:0}),f=[d,h,d],u=new $t(t,f);if(u.position.set(r.x,0,r.z),u.receiveShadow=!0,u.userData={c:n,r:s,baseColor:l,isLey:a,topMat:h},this.scene.add(u),this.hexMeshes.set(`${n},${s}`,u),this.hexPickables.push(u),a){const m=new pe;m.position.set(r.x,wi/2,r.z);const _=new Cn({color:3003583,side:Ue,transparent:!0,opacity:.9}),g=new $t(e,_);g.position.y=.018,m.add(g);const p=new Cn({color:1357990,transparent:!0,opacity:.34,side:Ue}),S=new $t(new hl(xn*.72,6),p);S.rotation.x=-Math.PI/2,S.rotation.z=Math.PI/6,S.position.y=.014,m.add(S);const E=new Cn({color:6220500,transparent:!0,opacity:0,side:Ue}),x=new $t(new us(xn*.65,xn*.82,6),E);x.rotation.x=-Math.PI/2,x.position.y=.03,m.add(x);const R=new pe,T=[],A=new xs(.19,0);for(let w=0;w<3;w++){const v=w*Math.PI*2/3+.4,D=new Ee({color:6220500,emissive:1357990,emissiveIntensity:.85,roughness:.15,metalness:.2}),z=new $t(A,D);z.scale.set(.85,1.5,.85),z.position.set(Math.cos(v)*.74,.42,Math.sin(v)*.74),R.add(z),T.push({mesh:z,mat:D,phase:w*2.1})}m.add(R);const P=Ei("💎 +1 SPARK","#042f2e","#2dd4bf","#ccfbf1",.86);P.position.set(0,.56,-.78),m.add(P),this.scene.add(m),this.leylineRefs.push({c:n,r:s,grp:m,rMat:_,poolMat:p,pulseRing:x,pulseMat:E,crystalOrbit:R,crystals:T,label:P,lastOwner:-2})}}}buildScenery(){const t=new pe,e=new Ee({color:7029795,roughness:.9}),n=[new Ee({color:3107634,roughness:.85}),new Ee({color:4028984,roughness:.85}),new Ee({color:2382892,roughness:.85})],s=new Ee({color:9276026,roughness:.95}),r=new Ee({color:4160820,roughness:.9}),a=new Ee({color:7313992,roughness:1}),o=(d,f,u,m)=>{const _=new pe,g=new $t(new Rn(.12,.18,.7,6),e);g.position.y=.35,g.castShadow=!0,_.add(g);const p=new $t(new vs(.62,1.35,7),n[m%3]);p.position.y=1.25,p.castShadow=!0,_.add(p);const S=new $t(new vs(.46,.95,7),n[(m+1)%3]);S.position.y=1.85,S.castShadow=!0,_.add(S),_.position.set(d,-.05,f),_.scale.setScalar(u),t.add(_)},c=(d,f,u)=>{const m=new $t(new sa(.38*u,0),s);m.position.set(d,.12*u,f),m.rotation.set(.4,u,.2),m.castShadow=!0,t.add(m)},l=(d,f,u)=>{const m=new $t(new Li(.38*u,7,6),r);m.position.set(d,.22*u,f),m.scale.y=.7,m.castShadow=!0,t.add(m)};[[-7.4,-5.6,1.15,0],[-8.2,-2.4,.95,1],[-7.8,1.2,1.25,2],[-8.4,4.4,1,0],[-6.6,6.6,1.1,1],[-3.2,7.4,.9,2],[.4,7.8,1.2,0],[3.6,7.3,1,1],[6.8,6.4,1.15,2],[8.2,3.6,.95,0],[7.6,.2,1.2,1],[8.4,-3.2,1.05,2],[7.2,-6,1.1,0],[3.8,-7.2,.95,1],[.2,-7.6,1.2,2],[-3.4,-7,1,0]].forEach(([d,f,u,m])=>o(d,f,u,m)),[[-6.4,-4.2],[6.5,4.8],[-6.8,3.4],[6.2,-4.6],[-5.2,6.2],[5.4,-6.4]].forEach(([d,f],u)=>c(d,f,.8+u%3*.25)),[[-6,.4],[6.1,-1.2],[-4.6,-6.2],[4.8,6.4],[-7.2,-.6],[7,1.8]].forEach(([d,f],u)=>l(d,f,.85+u%2*.3)),[[-16,-8,5.5],[15,6,6.2],[-14,10,4.8],[13,-12,5.2],[0,16,7]].forEach(([d,f,u])=>{const m=new $t(new Li(u,12,8),a);m.position.set(d,-u*.62,f),m.scale.y=.45,t.add(m)}),this.scene.add(t)}buildTowers(){[qs,js].forEach((t,e)=>{const n=We(t.c,t.r),s=new pe;s.position.set(n.x,wi/2,n.z);const r=e===0?3900150:15680580,a=e===0?6333946:16281969,o=new Ee({color:4674921,roughness:.65,metalness:.25}),c=new Ee({color:r,emissive:r,emissiveIntensity:.25,roughness:.35,metalness:.4}),l=new Ee({color:a,emissive:a,emissiveIntensity:.9,roughness:.2}),h=new $t(new Rn(.68,.8,.55,6),o);h.position.y=.275,h.castShadow=!0,s.add(h);const d=new $t(new Rn(.45,.56,1.05,6),o);d.position.y=1.05,d.castShadow=!0,s.add(d);const f=new $t(new Rn(.56,.56,.16,6),c);f.position.y=1.58,s.add(f);const u=new $t(new xs(.34,0),l);u.position.y=2.18,s.add(u);const m=new pe;s.add(m);const g=Ei(e===0?"YOU · 20 HP":"VEX · 20 HP",e===0?"#1e3a8a":"#7f1d1d",e===0?"#60a5fa":"#f87171","#ffffff",1.28);g.position.y=3.05,s.add(g),this.towerGroup.add(s),this.towerRefs[e]={grp:s,crystal:u,manaGroup:m,hpSprite:g,lastHp:20,lastLands:0,lastName:e===0?"YOU":"VEX"}})}updateTowers(t){t.forEach((e,n)=>{const s=this.towerRefs[n];if(!s)return;const r=e.name.toUpperCase();if((s.lastHp!==e.hp||s.lastName!==r)&&(s.lastHp=e.hp,s.lastName=r,s.grp.remove(s.hpSprite),s.hpSprite.material.map.dispose(),s.hpSprite.material.dispose(),s.hpSprite=Ei(`${r} · ${Math.max(0,e.hp)} HP`,n===0?"#1e3a8a":"#7f1d1d",n===0?"#60a5fa":"#f87171","#ffffff",1.28),s.hpSprite.position.y=3.05,s.grp.add(s.hpSprite)),s.lastLands!==e.lands){for(s.lastLands=e.lands;s.manaGroup.children.length;)s.manaGroup.remove(s.manaGroup.children[0]);const a=Math.min(e.lands,10),o=n===0?3718648:16486972,c=new Ee({color:o,emissive:o,emissiveIntensity:.6});for(let l=0;l<a;l++){const h=l/Math.max(a,6)*Math.PI*2,d=new $t(new vs(.09,.36,5),c);d.position.set(Math.cos(h)*.78,.24,Math.sin(h)*.78),s.manaGroup.add(d)}}})}buildUnitModel(t,e,n,s=!1){const r=new pe,a=t.owner===0?2450411:14427686,o=t.owner===0?6333946:16281969;t.owner;const c=new Ee({color:a,emissive:a,emissiveIntensity:t.sick?.05:.22,roughness:.4,metalness:.25});new Ee({color:15857145,roughness:.28,metalness:.72}),new Ee({color:3359061,roughness:.65}),new Ee({color:16436245,emissive:13273604,emissiveIntensity:.4,metalness:.6,roughness:.25});const l=new $t(new Rn(.5,.56,.14,18),c);l.position.y=.07,l.castShadow=!0,r.add(l);const h=new $t(new us(.52,.64,24),new Cn({color:s?4906624:o,side:Ue,transparent:!0,opacity:s?.95:.75}));h.rotation.x=-Math.PI/2,h.position.y=.02,r.add(h),s&&this.animatedUnits.push({type:"pulse",obj:h,phase:t.id});const d=T_(t.card,{color:a,glow:o}),f=d.group;if(f.scale.set(1.95,1.8,1.95),f.rotation.y=t.owner===0?Math.PI*.84:-Math.PI*.84,r.add(f),d.flyer&&d.wL&&d.wR){const u=d.hover??.45;f.position.y=u,this.animatedUnits.push({type:"flyer",obj:f,wL:d.wL,wR:d.wR,phase:t.id*1.3,baseY:u,wLz:d.wL.rotation.z,wRz:d.wR.rotation.z})}if(d.spin&&this.animatedUnits.push({type:"spin",obj:d.spin,phase:t.id}),t.tapped&&(f.rotation.y+=Math.PI/4,f.rotation.z=-.22),t.pacified){const u=new $t(new Js(.46,.045,6,16),new Cn({color:14870768}));u.rotation.x=Math.PI/2,u.position.y=.42,r.add(u)}if(t.isCombatant){const u=[];t.keywords.includes("soar")||t.keywords.includes("blink")?u.push("✦"):t.range>1&&u.push("◎"),t.keywords.includes("bane")&&u.push("☠"),t.keywords.includes("quickstrike")&&u.push("⚡"),t.keywords.includes("lifelink")&&u.push("♥"),t.keywords.includes("defender")&&u.push("🛡");const m=u.length?" "+u.slice(0,2).join(""):"",_=Math.max(0,n-t.damage),g=t.card.type==="planeswalker"?`PW ${_}${m}`:`${e}/${_}${m}`,p=t.sick?"#334155":t.owner===0?"#1d4ed8":"#b91c1c",S=t.tapped?"#64748b":t.movedDist>=2?"#facc15":s?"#4ade80":t.owner===0?"#93c5fd":"#fca5a5",E=Ei(g,p,S,"#ffffff",.72);E.position.set(0,.36,-.32),r.add(E)}else{const u=Ei("PILLAR","#422006","#facc15","#fef08a",.66);u.position.set(0,.42,-.32),r.add(u)}return r}updateLeylines(t){for(const e of this.leylineRefs){const n=t.units.find(h=>h.isCombatant&&h.c===e.c&&h.r===e.r),s=n?n.owner:null;if(e.lastOwner===s)continue;e.lastOwner=s;const r=s===0?3718648:s===1?16281969:3003583,a=s===0?165063:s===1?14427686:1357990;e.rMat.color.setHex(r),e.poolMat.color.setHex(r),e.poolMat.opacity=s!==null?.52:.34,e.pulseMat.color.setHex(r);for(const h of e.crystals)h.mat.color.setHex(r),h.mat.emissive.setHex(a),h.mat.emissiveIntensity=s!==null?1.15:.85;e.grp.remove(e.label),e.label.material.map&&e.label.material.map.dispose(),e.label.material.dispose();const o=s===0?"💎 +1 SPARK · YOU":s===1?"💎 +1 SPARK · VEX":"💎 +1 SPARK",c=s===0?"#0c4a6e":s===1?"#7f1d1d":"#042f2e",l=s===0?"#38bdf8":s===1?"#f87171":"#2dd4bf";e.label=Ei(o,c,l,"#f0fdfa",.84),e.label.position.set(0,.56,-.78),e.grp.add(e.label)}}syncState(t,e={}){this.updateTowers(t.players),this.updateLeylines(t);const n={deploy:2278750,move:3718648,attack:15680580,spell:16096779,selected:16436245,declared:16486972,target:15680580,attacker:15680580,blocker:4906624,blockable:16020150,blocking:3718648,opp:16638023,oppfrom:16498468,opptarget:16478597};for(const[l,h]of this.hexMeshes.entries()){const d=e[l],f=h.userData.topMat||h.material;d&&n[d]?(f.emissive.setHex(n[d]),f.emissiveIntensity=d==="selected"||d==="opp"||d==="oppfrom"||d==="opptarget"?.95:.65):(f.emissive.setHex(0),f.emissiveIntensity=0)}const s=t.fxEvents?t.fxEvents.splice(0):[],r=this.fxEngine!==t||this.fxRestoredAt!==(t.restoredAt||0);r&&(this.fxEngine=t,this.fxRestoredAt=t.restoredAt||0,this.clearFx());const a=new Set;if(!r)for(const l of s)l.type==="attack"&&(l.defDied&&l.targetUnitId!=null&&a.add(l.targetUnitId),l.attDied&&a.add(l.attackerId));const o=new Set(t.units.map(l=>l.id)),c=this.unitViews||new Map;for(;this.unitGroup.children.length;)this.unitGroup.remove(this.unitGroup.children[0]);this.animatedUnits=[],this.unitViews=new Map;for(const[l,h]of c.entries())o.has(l)||this.ghosts.has(l)||(this.vfxGroup.add(h.group),this.ghosts.set(l,{group:h.group,c:h.c,r:h.r,held:a.has(l)}));for(const l of t.units){const h=We(l.c,l.r),d=t.winner===null&&t.stack.length===0&&(l.owner===t.activePlayer&&(t.mode!=="ai"||l.owner===0)||t.phase==="COMBAT"&&t.combat&&t.combat.step==="block"&&l.owner===1-t.activePlayer&&!(t.mode==="ai"&&l.owner===1))&&l.isCombatant&&!l.tapped&&!l.pacified&&(!l.sick||t.combat&&t.combat.step==="block")&&(t.phase==="MOVE"&&l.moveLeft>0||t.phase==="COMBAT"&&!l.attacked&&t.getAttackableTargets(l).length>0||t.phase==="COMBAT"&&t.combat&&t.combat.step==="block"&&l.owner===1-t.activePlayer&&t.legalBlocksFor(l.id).length>0),f=this.buildUnitModel(l,t.getUnitPower(l),t.getUnitToughness(l),d);f.position.set(h.x,wi/2,h.z),f.userData.unitId=l.id,this.unitGroup.add(f),this.unitViews.set(l.id,{group:f,c:l.c,r:l.r})}for(r||this.playFxEvents(s);this.stackGroup.children.length;)this.stackGroup.remove(this.stackGroup.children[0]);for(this.animatedStack=[],t.stack.forEach((l,h)=>{const d=l.target&&l.target.c!=null?l.target:t.players[l.caster].tower,f=We(d.c,d.r),u=new pe;u.position.set(f.x,wi/2+1.1+h*.45,f.z);const m=l.card.effect==="counter"?3718648:l.card.effect==="burn"?16347926:l.card.effect==="aoe_wrath"?16777215:12616956,_=new Ee({color:m,emissive:m,emissiveIntensity:.9,transparent:!0,opacity:.9}),g=new $t(new xs(.32,0),_),p=new $t(new Js(.54,.045,8,22),_);p.rotation.x=Math.PI/2,u.add(g,p);const S=Ei(`⚡ ${l.card.name}`,"#2e1065","#c084fc","#f3e8ff",1.12);S.position.y=.72,u.add(S),this.stackGroup.add(u),this.animatedStack.push({grp:u,orb:g,ring:p,phase:h*1.4})});t.lastVfx.length>0;){const l=t.lastVfx.shift();l.hex&&l.hex.c!=null&&this.spawnBurst(l.hex.c,l.hex.r,l.color||16096779)}}spawnBurst(t,e,n){const s=We(t,e),r=new Li(.09,6,6),a=new Cn({color:n,transparent:!0,opacity:1});for(let o=0;o<14;o++){const c=new $t(r,a.clone());c.position.set(s.x,.7,s.z);const l=Math.random()*Math.PI*2,h=1.6+Math.random()*2.4,d=1.5+Math.random()*2.5;this.vfxGroup.add(c),this.vfxParticles.push({mesh:c,vx:Math.cos(l)*h,vy:d,vz:Math.sin(l)*h,life:.65})}}setupPointer(){const t=new Ju,e=new St;let n=0,s=0;const r=this.renderer.domElement;r.addEventListener("pointerdown",a=>{n=a.clientX,s=a.clientY}),r.addEventListener("pointerup",a=>{if(Math.hypot(a.clientX-n,a.clientY-s)>10)return;const c=r.getBoundingClientRect();e.x=(a.clientX-c.left)/c.width*2-1,e.y=-((a.clientY-c.top)/c.height)*2+1,t.setFromCamera(e,this.camera);const l=t.intersectObjects(this.hexPickables,!1);if(l.length>0){const{c:h,r:d}=l[0].object.userData;this.onHexClick&&this.onHexClick(h,d)}})}onResize(){const t=this.container.clientWidth||800,e=this.container.clientHeight||600;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.battleCam.active||this.resetCamera()}clearFx(){for(const t of this.ghosts.values())this.vfxGroup.remove(t.group);this.ghosts.clear(),this.fxTweens=[],this.pendingAttacks.clear(),this.fxLayer&&(this.fxLayer.innerHTML="")}addTween(t,e,n){this.fxTweens.push({t0:performance.now(),dur:t,update:e,done:n})}updateFxTweens(){const t=performance.now();for(let e=this.fxTweens.length-1;e>=0;e--){const n=this.fxTweens[e],s=Math.min(1,(t-n.t0)/n.dur);try{n.update(s)}catch{}if(s>=1&&(this.fxTweens.splice(e,1),n.done))try{n.done()}catch{}}}hexScreen(t,e,n=1.6){const s=We(t,e);s.y=n,s.project(this.camera);const r=this.renderer.domElement.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(-s.y+1)/2*r.height}}floatText(t,e,n,s="",r=0){if(!this.fxLayer)return;const a=document.createElement("div");a.className=("dmg-float "+s).trim(),a.textContent=n;const o=this.hexScreen(t,e,1.9);a.style.left=o.x+"px",a.style.top=o.y+"px",a.style.animationDelay=r+"ms",this.fxLayer.appendChild(a),setTimeout(()=>a.remove(),1200+r)}flashObject(t,e=16726843,n=3){if(!t)return;const s=[];t.traverse(r=>{r.isMesh&&r.material&&!Array.isArray(r.material)&&r.material.emissive&&s.push({m:r.material,e:r.material.emissive.getHex(),i:r.material.emissiveIntensity})}),s.length&&this.addTween(480,r=>{const a=r<1&&Math.floor(r*n*2)%2===0;for(const o of s)a?(o.m.emissive.setHex(e),o.m.emissiveIntensity=1.8):(o.m.emissive.setHex(o.e),o.m.emissiveIntensity=o.i)},()=>{for(const r of s)r.m.emissive.setHex(r.e),r.m.emissiveIntensity=r.i})}shakeObject(t){if(!t)return;const e=t.position.x;this.addTween(420,n=>{t.position.x=e+Math.sin(n*Math.PI*6)*.13*(1-n)},()=>{t.position.x=e})}viewGroup(t){const e=this.unitViews.get(t);if(e)return e.group;const n=this.ghosts.get(t);return n?n.group:null}lunge(t,e,n,s){const r=this.viewGroup(t);if(!r||!e||!n)return;const a=We(e.c,e.r),o=We(n.c,n.r),c=o.x-a.x,l=o.z-a.z,h=s?.12:.45,d=r.position.y;this.flashObject(r,16775086,1),this.addTween(s?300:380,f=>{const u=f<.4?f/.4:1-(f-.4)/.6;r.position.x=a.x+c*h*u,r.position.z=a.z+l*h*u,r.position.y=d+(s?0:.18*u)},()=>{r.position.x=a.x,r.position.z=a.z,r.position.y=d}),s&&this.spawnShot(e,n)}spawnShot(t,e){const n=We(t.c,t.r),s=We(e.c,e.r),r=new $t(new Li(.13,8,8),new Cn({color:16638023}));r.position.set(n.x,1,n.z),this.vfxGroup.add(r),this.addTween(220,a=>{r.position.set(n.x+(s.x-n.x)*a,1+Math.sin(a*Math.PI)*.4,n.z+(s.z-n.z)*a)},()=>{this.vfxGroup.remove(r),r.material.dispose()})}slideUnit(t,e,n){const s=this.unitViews.get(t);if(!s||!e||e.c==null)return;ne.play("move");const r=s.group,a=We(e.c,e.r),o=We(n.c,n.r),c=r.position.y;r.position.x=a.x,r.position.z=a.z,this.addTween(300,l=>{const h=1-Math.pow(1-l,3);r.position.x=a.x+(o.x-a.x)*h,r.position.z=a.z+(o.z-a.z)*h,r.position.y=c+Math.sin(l*Math.PI)*.22},()=>{r.position.x=o.x,r.position.z=o.z,r.position.y=c})}releaseGhost(t,e=0){const n=this.ghosts.get(t);n&&(n.held=!1,n.scheduled=!0,setTimeout(()=>this.fadeGhost(t),e))}fadeGhost(t){const e=this.ghosts.get(t);if(!e||e.fading)return;e.fading=!0,ne.play("death");const n=e.group,s=[];n.traverse(o=>{const c=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(const l of c)l.transparent=!0,s.push({m:l,o:l.opacity})});const r=n.position.y,a=Math.random()<.5?1:-1;this.addTween(620,o=>{n.rotation.z=a*o*1.45,n.position.y=r-o*.35;for(const c of s)c.m.opacity=c.o*(1-o)},()=>{this.vfxGroup.remove(n),this.ghosts.delete(t)})}hitTower(t,e,n,s,r,a=0,o="towerHit"){setTimeout(()=>{const c=this.towerRefs[t];c&&(this.flashObject(c.grp,s>0?16726843:16777215,3),s>0&&this.shakeObject(c.grp)),s>0?ne.play(o):o!=="towerHit"&&ne.play("miss"),this.spawnBurst(e,n,s>0?15680580:9741240),s>0?(this.floatText(e,n,"-"+s,"tower-hit"),r!=null&&this.floatText(e,n,Math.max(0,r)+" HP left","hp-left",280)):this.floatText(e,n,"MISS","miss")},a)}hitUnit(t,e,n,s,r={}){const a=r.delay||0,o=r.label||null;setTimeout(()=>{const c=this.viewGroup(t);r.sfx!==!1&&ne.play(s>0?"hit":"miss"),s>0?(this.flashObject(c,16726843,3),this.shakeObject(c),this.spawnBurst(e,n,16347926),this.floatText(e,n,"-"+s,"unit-hit"),o&&this.floatText(e,n,o,"hp-left",260)):this.floatText(e,n,"MISS","miss")},a)}playFxEvents(t){const e=new Set;for(const n of t)n.type==="attack"&&(n.defDied&&n.targetUnitId!=null&&e.add(n.targetUnitId),n.attDied&&e.add(n.attackerId));for(const n of t)if(n.type==="move")this.slideUnit(n.unitId,n.from,n.to);else if(n.type==="damage")n.kind==="tower"?this.hitTower(n.owner,n.c,n.r,n.amount,n.hpAfter):this.hitUnit(n.unitId,n.c,n.r,n.amount);else if(n.type==="death")e.has(n.unitId)||this.releaseGhost(n.unitId,260);else if(n.type==="attack"){const s=n.counterDmg!=null;this.pendingAttacks.set(n.fxId,{ev:n,attackDone:!1,counterDone:!s}),setTimeout(()=>this.finishAttackFx(n.fxId),12e4)}for(const[n,s]of this.ghosts.entries())!s.held&&!s.fading&&!s.scheduled&&this.releaseGhost(n,200)}onAttackDiceSettled(t){const e=this.pendingAttacks.get(t);if(!e||e.attackDone)return;e.attackDone=!0;const n=e.ev,s=n.attackerHex&&n.targetHex&&yt(n.attackerHex,n.targetHex)>1;this.lunge(n.attackerId,n.attackerHex,n.targetHex,s);const r=160;{const a=!!n.crits;if(n.targetKind!=="tower"){const o=n.dmg>0?a?"crit":"hit":"miss";setTimeout(()=>ne.play(o),r)}}n.targetKind==="tower"?this.hitTower(n.targetOwner,n.targetHex.c,n.targetHex.r,n.dmg,n.hpAfter,r,n.crits?"crit":"towerHit"):(this.hitUnit(n.targetUnitId,n.targetHex.c,n.targetHex.r,n.dmg,{sfx:!1,delay:r,label:n.lethal&&n.dmg>0?"Deathtouch":null}),n.defDied&&!e.deferDeaths&&setTimeout(()=>this.releaseGhost(n.targetUnitId,420),r),n.trample&&this.hitTower(n.trample.owner,n.trample.c,n.trample.r,n.trample.amount,n.trample.hpAfter,r+350)),e.counterDone&&this.completeAttack(t)}onCounterDiceSettled(t){const e=this.pendingAttacks.get(t);if(!e||e.counterDone)return;e.counterDone=!0;const n=e.ev;e.attackDone||this.onAttackDiceSettled(t),this.lunge(n.targetUnitId,n.targetHex,n.attackerHex,!1),this.hitUnit(n.attackerId,n.attackerHex.c,n.attackerHex.r,n.counterDmg||0,{sfx:!1,delay:160}),setTimeout(()=>ne.play((n.counterDmg||0)>0?n.counterCrits?"crit":"hit":"miss"),160),n.attDied&&!e.deferDeaths&&setTimeout(()=>this.releaseGhost(n.attackerId,460),160),this.completeAttack(t)}finishAttackFx(t){const e=this.pendingAttacks.get(t);e&&(e.attackDone||this.onAttackDiceSettled(t),e.counterDone||this.onCounterDiceSettled(t),this.completeAttack(t))}completeAttack(t){const e=this.pendingAttacks.get(t);!e||!e.attackDone||!e.counterDone||this.pendingAttacks.delete(t)}releaseBattleDeaths(t){if(t){if(t.defDied&&t.targetUnitId!=null){const e=this.ghosts.get(t.targetUnitId);e&&!e.scheduled&&!e.fading&&this.releaseGhost(t.targetUnitId,0)}if(t.attDied){const e=this.ghosts.get(t.attackerId);e&&!e.scheduled&&!e.fading&&this.releaseGhost(t.attackerId,0)}}}applyBattleFacing(){const t=this.battleCam&&this.battleCam.facing;if(!t)return;const e=this.battleCam.facingSaved||(this.battleCam.facingSaved=new Map);for(const[n,s]of t){const r=this.viewGroup(n);if(!r)continue;const a=r.children.find(o=>o.userData&&o.userData.figure);a&&(e.has(a)||e.set(a,{y:a.rotation.y,z:a.rotation.z}),a.rotation.y=s-r.rotation.y,a.rotation.z=0)}}restoreBattleFacing(){const t=this.battleCam.facingSaved;if(t){for(const[e,n]of t)e.rotation.y=n.y,e.rotation.z=n.z;t.clear()}this.battleCam.facing=null}isBattleCameraActive(){return!!this.battleCam.active}tweenCameraTo(t,e,n,s=360,r=null){const a=this.camera.position.clone(),o=this.controls.target.clone(),c=this.camera.fov,l=t.clone(),h=e.clone(),d=n;this.battleCam.camTween={t0:performance.now(),dur:s,update:f=>{const u=f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2;this.camera.position.lerpVectors(a,l,u),this.controls.target.lerpVectors(o,h,u),this.camera.fov=c+(d-c)*u,this.camera.updateProjectionMatrix(),this.camera.lookAt(this.controls.target)},done:r}}enterBattleCamera(t){const e=this.pendingAttacks.get(t);if(!e||!e.ev||!e.ev.attackerHex||!e.ev.targetHex)return!1;const n=e.ev;e.deferDeaths=!0,this.restoreBattleFacing(),this.battleCam.active||(this.battleCam.saved=this.battleCam.returning||{pos:this.camera.position.clone(),target:this.controls.target.clone(),fov:this.camera.fov},this.battleCam.returning=null),this.battleCam.active=!0,this.controls.enabled=!1;const s=We(n.attackerHex.c,n.attackerHex.r),r=We(n.targetHex.c,n.targetHex.r),a=s.clone().add(r).multiplyScalar(.5),o=r.clone().sub(s);o.y=0;const c=Math.max(1.2,o.length());o.lengthSq()<.001&&o.set(0,0,1),o.normalize(),this.battleCam.facing=[[n.attackerId,Math.atan2(o.x,o.z)]],n.targetKind!=="tower"&&n.targetUnitId!=null&&this.battleCam.facing.push([n.targetUnitId,Math.atan2(-o.x,-o.z)]),this.applyBattleFacing();const l=new k(-o.z,0,o.x),h=new k(o.z,0,-o.x),d=this.camera.position.clone().sub(a);d.y=0;const f=d.dot(l)>=d.dot(h)?l:h,u=this.isPortraitView(),m=(u?8.2:6)+Math.min(2.4,(c-1.5)*.8),_=u?3.55:2.65,g=u?44:38,p=a.clone().addScaledVector(f,m);p.y=_;const S=a.clone();return S.y=.82,this.battleCam.focusMid=a.clone(),this.battleCam.camSide=f.clone(),this.battleCam.fightDir=o.clone(),this.tweenCameraTo(p,S,g,n.counterDmg!=null?650:750),!0}exitBattleCamera(t=!1){if(this.clearBattleDice(),!this.battleCam.active){t&&this.battleCam.returning&&(this.battleCam.returning=null,this.battleCam.camTween=null,this.controls.enabled=!0,this.resetCamera());return}this.restoreBattleFacing(),this.battleCam.active=!1;const e=this.battleCam.saved;if(this.battleCam.saved=null,t||!e){this.battleCam.camTween=null,this.battleCam.returning=null,this.controls.enabled=!0,this.resetCamera();return}this.battleCam.returning=e,this.tweenCameraTo(e.pos,e.target,e.fov,this.battleCam.returnMs||700,()=>{this.battleCam.returning=null,this.controls.enabled=!0,this.controls.update()})}clearBattleDice(){for(const t of this.battleDice)this.battleDiceGroup.remove(t.mesh),t.halo&&this.battleDiceGroup.remove(t.halo),t.mesh.geometry.dispose(),Array.isArray(t.mesh.material)&&t.mesh.material.forEach(e=>e.dispose()),t.halo&&(t.halo.geometry.dispose(),t.halo.material.dispose());this.battleDice=[]}rollBattleDice(t,e=!1,n=820){if(this.clearBattleDice(),!t||t.length===0)return;const s=this.battleCam.focusMid?this.battleCam.focusMid.clone():new k(0,0,0),r=this.battleCam.camSide?this.battleCam.camSide.clone():new k(0,0,-1),a=this.battleCam.fightDir?this.battleCam.fightDir.clone():new k(1,0,0),o=Math.min(t.length,8),c=o>5?.36:.44,l=c*1.38,h=s.clone().addScaledVector(r,1.15),d=performance.now();for(let f=0;f<o;f++){const u=t[f],m=(f-(o-1)/2)*l,_=h.clone().addScaledVector(a,m);_.y=wi/2+c/2+.04;const g=new Hi(c,c,c),p=Gc.map(w=>new Ee({map:Vc(w,"normal"),roughness:.32,metalness:.05})),S=new $t(g,p);S.castShadow=!0;const E=_.clone();E.y+=2.1+f%3*.25,E.addScaledVector(r,-.5),S.position.copy(E);const x=Math.atan2(r.x,r.z)+(Math.random()-.5)*.22,R=O_(u.val,x),T=u.crit?16436245:u.hit?2278750:6583435,A=new Cn({color:T,transparent:!0,opacity:0,side:Ue}),P=new $t(new us(c*.56,c*.84,24),A);P.rotation.x=-Math.PI/2,P.position.set(_.x,wi/2+.025,_.z),this.battleDiceGroup.add(S,P),this.battleDice.push({mesh:S,halo:P,haloMat:A,d:u,startPos:E,landPos:_,targetQuat:R,t0:d+f*40,dur:Math.max(480,n-f*40),spin:new k((Math.random()>.5?1:-1)*(10+Math.random()*6),(Math.random()>.5?1:-1)*(8+Math.random()*5),(Math.random()>.5?1:-1)*(9+Math.random()*6)),settled:!1})}}settleOneDie(t){if(t.settled)return;t.settled=!0,t.mesh.position.copy(t.landPos),t.mesh.quaternion.copy(t.targetQuat);const e=t.d.crit?"crit":t.d.hit?"hit":"miss",n=Gc.indexOf(t.d.val);n>=0&&Array.isArray(t.mesh.material)&&(t.mesh.material[n].map=Vc(t.d.val,e),t.mesh.material[n].emissive=new Yt(t.d.crit?16096779:t.d.hit?1483594:0),t.mesh.material[n].emissiveIntensity=t.d.crit?.35:t.d.hit?.22:0,t.mesh.material[n].needsUpdate=!0),t.haloMat.opacity=t.d.hit?.92:.45}skipBattleDice(){for(const t of this.battleDice)this.settleOneDie(t)}updateBattleDice(t){for(const e of this.battleDice){if(e.settled)continue;const n=t-e.t0;if(n<0)continue;const s=Math.min(1,n/e.dur);if(s>=1){this.settleOneDie(e);continue}const r=1-Math.pow(1-s,2.2);e.mesh.position.x=e.startPos.x+(e.landPos.x-e.startPos.x)*r,e.mesh.position.z=e.startPos.z+(e.landPos.z-e.startPos.z)*r;let a=0;if(s<.52){const c=s/.52;a=(1-c*c)*2.1}else if(s<.8){const c=(s-.52)/.28;a=Math.sin(c*Math.PI)*.62}else{const c=(s-.8)/.2;a=Math.sin(c*Math.PI)*.16}e.mesh.position.y=e.landPos.y+a;const o=new Nn().setFromEuler(new fn(e.spin.x*s,e.spin.y*s,e.spin.z*s));if(s<.72)e.mesh.quaternion.copy(o);else{const c=(s-.72)/.28;e.mesh.quaternion.copy(o).slerp(e.targetQuat,c*c*(3-2*c))}}}animate(){requestAnimationFrame(()=>this.animate());const t=Math.min(this.clock.getDelta(),.05),e=this.clock.elapsedTime;for(const s of this.towerRefs)s&&(s.crystal.rotation.y=e*1.1,s.crystal.position.y=2.18+Math.sin(e*2.2)*.08);for(const s of this.animatedUnits)if(s.type==="flyer")s.obj.position.y=s.baseY+Math.sin(e*3+s.phase)*.08,s.wL.rotation.z=s.wLz+Math.sin(e*6.5+s.phase)*.22,s.wR.rotation.z=s.wRz-Math.sin(e*6.5+s.phase)*.22;else if(s.type==="spin")s.obj.rotation.y=e*1.4+s.phase;else if(s.type==="pulse"){const r=1+Math.sin(e*4.5+s.phase)*.08;s.obj.scale.set(r,r,1)}for(const s of this.animatedStack)s.orb.rotation.y=e*2.5+s.phase,s.ring.rotation.z=-e*1.8;for(let s=this.vfxParticles.length-1;s>=0;s--){const r=this.vfxParticles[s];r.life-=t,r.mesh.position.x+=r.vx*t,r.mesh.position.y+=r.vy*t,r.mesh.position.z+=r.vz*t,r.vy-=6.5*t,r.mesh.material.opacity=Math.max(0,r.life/.65),r.life<=0&&(this.vfxGroup.remove(r.mesh),r.mesh.material.dispose(),this.vfxParticles.splice(s,1))}for(const s of this.leylineRefs){s.crystalOrbit.rotation.y=e*(s.lastOwner!==null?1.5:.75);for(const r of s.crystals)r.mesh.position.y=.42+Math.sin(e*2.6+r.phase)*.07,r.mesh.rotation.y=e*1.8+r.phase;if(s.lastOwner!==null){const r=e*.85%1,a=.9+r*.55;s.pulseRing.scale.set(a,a,1),s.pulseRing.position.y=.03+r*.55,s.pulseMat.opacity=(1-r)*.75}else s.pulseMat.opacity=0}const n=performance.now();if(this.battleCam.active&&this.applyBattleFacing(),this.battleCam.camTween){const s=this.battleCam.camTween,r=Math.min(1,(n-s.t0)/s.dur);s.update(r),r>=1&&(this.battleCam.camTween=null,s.done&&s.done())}this.battleDice.length>0&&this.updateBattleDice(n),this.updateFxTweens(),!this.battleCam.active&&!this.battleCam.camTween&&this.controls.update(),this.renderer.render(this.scene,this.camera)}}const Gh=[{icon:"🏰",title:"Two Citadels, 20 HP each",text:"Your blue Citadel is at the bottom, Vex's red Citadel is at the top. Destroy the enemy Citadel to win."},{icon:"✨",title:"Play Conduits, cast with Spark",text:"In a Main Phase, tap a Conduit in your hand to preview and play it (one Conduit per turn). Conduits give you Spark to deploy Champions and cast Surges or Rites."},{icon:"💎",title:"Fight for the Wellsprings",text:"The two glowing crystal hexes on the flanks are Wellsprings. Hold one with a Champion at the start of your turn for +1 bonus Spark (up to +2 for both)."},{icon:"🛡️",title:"Deploy near your Citadel",text:"Deploy Champions onto a glowing empty hex within 2 hexes of your Citadel. New Champions are Unsettled until your next turn, unless they have Swift."},{icon:"👣",title:"Move up to 2 hexes",text:"In the Move phase, tap one of your Ready Champions, then a glowing hex. Ground units stop for Lock-In when stepping next to an enemy; Soar and Blink bypass it."},{icon:"⚔️",title:"Declare attackers",text:"In Combat, tap your Champions to declare attacks, then press Confirm Attackers. If nobody attacks, combat is skipped."},{icon:"🛡️",title:"Defender assigns blockers",text:"After attackers are confirmed, the defender can block. A blocked attack hits the blocker instead of its target. When Vex attacks, you choose the blocks."},{icon:"🎲",title:"3D battle dice & Shatters",text:"Each fight zooms in and rolls 1d6 per Might. Melee hits on 3+, a 2-hex Charge hits on 2+, and Volley shots hit on 4+. Every 6 is a Shatter for 2 damage."},{icon:"🔁",title:"You're ready for Shardreach!",text:"Each turn goes Main 1 → Move → Combat → Main 2, then Vex takes a turn. Pick any of the 5 mono-faction Orders from Decks, or replay this tutorial anytime."}],Wh="hexmagic.tutorialSeen",z_=i=>i.replace(/^\[T\d+\]\s*/,"");function H_(i,t){for(let e=0;e<=t.length;e++){const n=t.slice(e);if(n.length<=i.length&&n.every((s,r)=>s===i[r]))return t.slice(0,e).reverse()}return[]}function Rs(i){return{log:i.log.slice(),units:i.units.map(t=>({id:t.id,name:t.card.name,owner:t.owner,c:t.c,r:t.r,tapped:t.tapped})),stack:i.stack.map(t=>({id:t.id,caster:t.caster,name:t.card.name,type:t.card.type,target:t.target?{...t.target}:null})),attacks:(i.combat&&i.combat.attacks||[]).map(t=>({attackerId:t.attackerId,blockerId:t.blockerId,target:{...t.target}})),active:i.activePlayer,phase:i.phase,turn:i.turn,hp:i.players.map(t=>t.hp)}}function Xh(i){return i===0?"your Citadel":"Vex's Citadel"}function hs(i,t,e){const n=i.players[0].tower,s=i.players[1].tower;if(t===n.c&&e===n.r)return"on your Citadel";if(t===s.c&&e===s.r)return"on Vex's Citadel";if(qn.some(o=>o.c===t&&o.r===e))return"on a Wellspring";const r=yt({c:t,r:e},n),a=yt({c:t,r:e},s);return a===1?"right next to Vex's Citadel":r===1?"right next to your Citadel":a===2?"near Vex's Citadel":r===2?"near your Citadel":"in the middle of the board"}function $h(i,t){for(const e of i){const n=e.find(t);if(n)return n}return null}function V_(i,t,e,n){const s=t&&t.target;if(!s)return{words:"",hexes:[]};if(s.kind==="tower")return{words:"targeting "+Xh(s.owner??(s.c===i.players[0].tower.c&&s.r===i.players[0].tower.r?0:1)),hexes:[[s.c,s.r]]};if(s.kind==="unit"||s.unitId!=null){const r=$h([n.units,e.units],o=>o.id===s.unitId);return{words:"targeting "+(r?(r.owner===0?"your ":"its own ")+r.name:"a unit"),hexes:[[s.c,s.r]]}}if(s.kind==="stack"){const r=e.stack[e.stack.length-1];return{words:r?"to counter "+r.name:"to counter a spell",hexes:[]}}return s.kind==="hex"&&(t.type==="champion"||t.type==="pillar"||t.type==="boon")?{words:"",hexes:[[s.c,s.r]]}:s.kind==="hex"?{words:"aimed at a spot "+hs(i,s.c,s.r),hexes:[[s.c,s.r]]}:{words:"",hexes:[]}}function G_(i,t,e={}){const n=Rs(i),s=H_(t.log,n.log).map(z_),r=[],a=[n.units,t.units],o=(d,f)=>$h(a,u=>u.name===d&&(f==null||u.owner===f)),c=d=>d?[[d.c,d.r]]:[];let l=t.active===1?"gb":"you";for(const d of s){const f=d;let u;if(u=f.match(/^(.+) played (.+) \((\d+) lands\)\.$/)){if(u[1]!=="Vex")continue;r.push({by:"gb",text:"Vex played a land: "+u[2]+" ("+u[3]+" land"+(u[3]==="1"?"":"s")+" now).",hexes:[],kind:"land"})}else if(u=f.match(/^Vex tapped (.+) for \+1 mana\.$/)){const m=o(u[1],1);r.push({by:"gb",text:"Vex tapped "+u[1]+" for +1 Spark.",hexes:c(m),kind:"mana"})}else if(u=f.match(/^(.+) cast (.+) → onto The Weave!$/)){if(u[1]!=="Vex")continue;const m=n.stack.find(g=>g.caster===1&&g.name===u[2])||t.stack.find(g=>g.caster===1&&g.name===u[2]),_=V_(i,m,t,n);r.push({by:"gb",text:"Vex cast "+u[2]+(_.words?" "+_.words:"")+".",hexes:_.hexes,kind:"cast"})}else if(u=f.match(/^(.+) countered (.+)!$/))r.push({by:"gb",text:u[1]+" countered "+u[2]+", so "+u[2]+" did nothing.",hexes:[],kind:"spell"});else if(u=f.match(/^(.+) deployed at \((\d+),(\d+)\)\.$/)){const m=+u[2]-1,_=+u[3]-1,g=n.units.find(p=>p.c===m&&p.r===_);if(g&&g.owner!==1)continue;r.push({by:"gb",text:"Vex deployed "+u[1]+" "+hs(i,m,_)+".",hexes:[[m,_]],kind:"deploy"})}else if(u=f.match(/^Vex drew a card from (.+)\.$/))r.push({by:"gb",text:"Vex drew a card from "+u[1]+".",hexes:[],kind:"minor"});else if(u=f.match(/^(.+) resolved as a 3D (Relic|Shrine)!$/)){const m=n.units.find(_=>_.name===u[1]&&_.owner===1);if(!m&&!t.stack.some(_=>_.name===u[1]&&_.caster===1))continue;r.push({by:"gb",text:"Vex put "+u[1]+" ("+u[2]+") on the board"+(m?" "+hs(i,m.c,m.r):"")+".",hexes:c(m),kind:"deploy"})}else if(u=f.match(/^(.+) resolved (.+) \(drew (\d+)\)\.$/)){if(u[1]!=="Vex")continue;r.push({by:"gb",text:u[2]+" resolved: Vex drew "+u[3]+" card"+(u[3]==="1"?"":"s")+".",hexes:[],kind:"spell"})}else if(u=f.match(/^(.+) got \+(\d+)\/\+(\d+)!$/)){const m=o(u[1]);r.push({by:"gb",text:u[1]+" got +"+u[2]+"/+"+u[3]+".",hexes:c(m),kind:"spell"})}else if(u=f.match(/^(.+) enchanted (.+) \(/)){const m=o(u[2]);r.push({by:"gb",text:u[1]+" enchanted "+u[2]+".",hexes:c(m),kind:"spell"})}else if(u=f.match(/^(.+) was Pacified!$/)){const m=o(u[1]);r.push({by:"gb",text:u[1]+" was Pacified and can't attack or block.",hexes:c(m),kind:"spell"})}else if(u=f.match(/^(.+) removed (.+)!$/)){const m=t.units.find(_=>_.name===u[2]);r.push({by:"gb",text:u[1]+" removed "+u[2]+" from the board.",hexes:c(m),kind:"spell"})}else if(u=f.match(/^(.+) dealt (\d+) damage to (.+)'s Tower \((\d+) HP\)!$/)){const m=u[3]==="You"?0:1,_=i.players[m].tower;r.push({by:"gb",text:u[1]+" dealt "+u[2]+" damage to "+Xh(m)+" ("+u[4]+" HP left).",hexes:[[_.c,_.r]],kind:"damage"})}else if(u=f.match(/^(.+) burned (.+) for (\d+) \(destroyed\)!$/)){const m=t.units.find(_=>_.name===u[2]);r.push({by:"gb",text:u[1]+" burned "+u[2]+" for "+u[3]+" and destroyed it.",hexes:c(m),kind:"damage"})}else if(u=f.match(/^(.+) dealt (\d+) to (.+)\.$/)){const m=o(u[3]);r.push({by:"gb",text:u[1]+" dealt "+u[2]+" damage to "+u[3]+".",hexes:c(m),kind:"damage"})}else if(u=f.match(/^(.+) blasted radius (\d+) at \((\d+),(\d+)\) — (\d+) units destroyed!$/)){const m=+u[3]-1,_=+u[4]-1;r.push({by:"gb",text:u[1]+" blasted the area "+hs(i,m,_)+": "+u[5]+" unit"+(u[5]==="1"?"":"s")+" destroyed.",hexes:[[m,_]],kind:"damage"})}else if(u=f.match(/^(.+) moved to \((\d+),(\d+)\)( \[CHARGED!\])?\.$/)){const m=+u[2]-1,_=+u[3]-1,g=n.units.find(A=>A.c===m&&A.r===_&&A.name===u[1]);if(g&&g.owner!==1)continue;const p=g?t.units.find(A=>A.id===g.id):t.units.find(A=>A.name===u[1]&&A.owner===1),S=p?hs(i,p.c,p.r):null,E=hs(i,m,_),x=A=>A.startsWith("near ")?"a spot "+A:A.startsWith("on ")?"a hex "+A:A.startsWith("in ")?A.slice(3):A;let R="Vex moved "+u[1]+(S&&S!==E?" from "+x(S):"")+" to "+x(E)+".";u[4]&&(R+=" It charged!");const T=[[m,_]];p&&T.push([p.c,p.r]),r.push({by:"gb",text:R,hexes:T,from:p?[p.c,p.r]:null,kind:"move"})}else if(u=f.match(/^(.+) attacks (.+) \(declared\)\.$/)){const m=n.attacks.find(S=>{const E=n.units.find(x=>x.id===S.attackerId);return E&&E.name===u[1]}),_=o(u[1]);if(_&&_.owner!==1&&t.active!==1)continue;const g=u[2]==="Your Tower"?"your Citadel":u[2],p=c(_);m&&p.push([m.target.c,m.target.r]),r.push({by:"gb",text:"Vex's "+u[1]+" declared an attack on "+g+".",hexes:p,kind:"attack"})}else if(!/assign blockers\.$/.test(f))if(u=f.match(/^(.+)'s attack on (.+) fizzled/))r.push({by:t.active===1?"gb":"you",text:u[1]+"'s attack on "+u[2]+" fizzled because the target was already destroyed.",hexes:[],kind:"minor"});else if(u=f.match(/^🛡 (.+) blocks (.+)!/)){const m=o(u[1]),_=o(u[2]),g=m&&m.owner===1?"Vex's ":"Your ";r.push({by:m&&m.owner===1?"gb":"you",text:g+u[1]+" blocks "+u[2]+", so the attack hits "+u[1]+" instead.",hexes:[...c(m),...c(_)],kind:"block"})}else if(u=f.match(/^(.+?) (CHARGED )?attacked (.+) for (\d+) dmg \((\d+) HP left\)!$/)){const m=o(u[1]),_=u[3]==="Your Tower"?"your Citadel":u[3],g=c(m),p=u[3]==="Your Tower"?i.players[0].tower:u[3]==="Vex's Citadel"?i.players[1].tower:null;p&&g.push([p.c,p.r]);const S=m?m.owner===1?"Vex's ":"Your ":"";r.push({by:m?m.owner===1?"gb":"you":"gb",text:S+u[1]+(u[2]?" charged and":"")+" hit "+_+" for "+u[4]+" damage ("+u[5]+" HP left).",hexes:g,kind:"damage"})}else if(u=f.match(/^(.+?) (CHARGED )?hit (.+) for (\d+)( \(Deathtouch!\))?( \| Counter: (\d+))?$/)){const m=o(u[1]),_=o(u[3]);let p=(m?m.owner===1?"Vex's ":"Your ":"")+u[1]+(u[2]?" charged and":"")+" hit "+u[3]+" for "+u[4]+" damage"+(u[5]?" (Deathtouch)":"")+".";u[7]!=null&&(p+=" "+u[3]+" struck back for "+u[7]+"."),r.push({by:m?m.owner===1?"gb":"you":"gb",text:p,hexes:[...c(m),...c(_)],kind:"damage"})}else(u=f.match(/^(.+) was felled!$/))?r.push({by:l,text:u[1]+" was felled.",hexes:[],kind:"damage"}):(u=f.match(/^(.+) fell to the counter-strike!$/))?r.push({by:l,text:u[1]+" fell to the counter-strike.",hexes:[],kind:"damage"}):(u=f.match(/^Overrun dealt (\d+) excess damage to (.+)'s Tower \((\d+) HP\)!$/))?r.push({by:l,text:"Overrun dealt "+u[1]+" extra damage to "+(u[2]==="You"?"your":u[2]+"'s")+" Tower ("+u[3]+" HP left).",hexes:[],kind:"damage"}):(u=f.match(/^Vex gained \+(\d+) Wellspring Spark!$/))?r.push({by:"gb",text:"Vex gained +"+u[1]+" Spark from a Wellspring.",hexes:qn.map(m=>[m.c,m.r]),kind:"minor"}):/WINS!|decked out/.test(f)&&r.push({by:/^You /.test(f.replace(/🏆\s*/,""))?"you":"gb",text:f.replace(/🏆\s*/,""),hexes:[],kind:"damage"})}{let d=t.active===1?"gb":"you";for(const f of r)if(f.kind!=="block"){if(/ was destroyed/.test(f.text)||/^Overrun/.test(f.text)){f.by=d;continue}(f.kind==="damage"||f.kind==="attack")&&(d=f.by)}}const h=r.some(d=>d.kind!=="minor");return{events:r,meaningful:h,after:n,phaseChanged:n.phase!==t.phase||n.active!==t.active}}let b=null,Ct=null,xe=null,oa=null,ve=null,Je=null,ki=[],ye=null,Ft=null,kr=Vr(ci[th]),Ir=Vr(ci[eh]),Ws="ai";const N=i=>document.getElementById(i);function kn(){ki=[]}function fi(){!b||b.winner!==null||b.mode==="ai"&&b.activePlayer!==0||(ki.push(b.snapshot()),ki.length>20&&ki.shift())}function Wc(){if(ki.length===0||!b)return;Je&&clearTimeout(Je),ye=null,xe=null,ve=null,Ft=null;const i=ki.pop();b.restore(i),mi(),je(!1),Pt()}function qa(i,t,e){Je&&clearTimeout(Je),xe=null,ve=null,ye=null,Ft=null,kn(),b=new Ed(i,t,e),mv(),N("victory-modal").classList.add("hidden"),ov(),Jr=!1,ys=null,je(!1),N("p1-name").textContent=e==="ai"?"You":"Player 1",N("p2-name").textContent=e==="ai"?"Vex":"Player 2",Yh(),Pt()}function pl(){return!!b&&b.winner===null&&b.phase==="COMBAT"&&b.combatStep()==="block"}function Zn(){return pl()&&!b.defenderIsAi()}function Jn(){return b.declaredAttacks()}function ks(){return Zn()?b.defenderIdx():b.mode==="ai"?0:b.stack.length>0?b.priorityPlayer:b.activePlayer}function Yh(){const i=new Set;for(const t of b.players)for(const e of t.hand)i.add(e.name);for(const t of b.units)i.add(t.card.name);i.forEach(t=>{ta(t)||fetchScryfallCard(t).then(()=>ml())})}function W_(){const i={},t=ks();if(xe!==null){const e=b.players[t].hand[xe];if(e&&e.type!=="conduit"){const n=b.getValidSpellTargets(t,e);for(const s of n)if(s.c!=null){const r=e.type==="champion"||e.type==="pillar"?"deploy":"spell";i[`${s.c},${s.r}`]=r}}return i}if(pl()){const e=Jn();for(const n of e){const s=b.units.find(r=>r.id===n.attackerId);if(s&&(i[`${s.c},${s.r}`]="attacker"),i[`${n.target.c},${n.target.r}`]="target",n.blockerId!=null){const r=b.units.find(a=>a.id===n.blockerId);r&&(i[`${r.c},${r.r}`]="blocking")}}if(Zn())if(Ft&&Ft.kind==="blocker"){const n=b.units.find(s=>s.id===Ft.id);n&&(i[`${n.c},${n.r}`]="selected");for(const s of b.legalBlocksFor(Ft.id)){const r=b.units.find(a=>a.id===s);r&&(i[`${r.c},${r.r}`]="blockable")}}else if(Ft&&Ft.kind==="attacker"){const n=b.units.find(s=>s.id===Ft.id);n&&(i[`${n.c},${n.r}`]="selected");for(const s of b.legalBlockersFor(Ft.id)){const r=b.units.find(a=>a.id===s);r&&!e.some(a=>a.blockerId===s)&&(i[`${r.c},${r.r}`]="blocker")}}else for(const n of b.units)n.owner===b.defenderIdx()&&(e.some(s=>s.blockerId===n.id)||b.legalBlocksFor(n.id).length>0&&(i[`${n.c},${n.r}`]="blocker"));return i}if(b.phase==="COMBAT"&&b.combatStep()==="declare")for(const e of Jn()){const n=b.units.find(s=>s.id===e.attackerId);n&&(i[`${n.c},${n.r}`]="declared"),i[`${e.target.c},${e.target.r}`]||(i[`${e.target.c},${e.target.r}`]="target")}if(ve!==null){const e=b.units.find(n=>n.id===ve);if(e&&(i[`${e.c},${e.r}`]="selected",e.owner===b.activePlayer&&b.stack.length===0&&(b.mode!=="ai"||e.owner===0))){if(b.phase==="MOVE")for(const n of b.getReachableHexes(e))i[`${n.c},${n.r}`]="move";else if(b.phase==="COMBAT")for(const n of b.getAttackableTargets(e))i[`${n.c},${n.r}`]="attack"}}return gv(i),i}function Xc(i,{urgent:t=!1,actions:e=[]}={}){const n=N("hint-banner"),s=N("hint-text"),r=N("hint-actions");if(!i){n.classList.add("hidden"),n.classList.remove("urgent"),r.innerHTML="";return}s.textContent=i,n.classList.toggle("urgent",t),r.innerHTML="";for(const a of e){const o=document.createElement("button");o.className=a.cls||"btn-accent",o.textContent=a.label,o.addEventListener("click",a.onClick),r.appendChild(o)}n.classList.remove("hidden")}function X_(){if(b.winner!==null)return null;if(ye){if(ye.kind==="stack"&&b.stack.length>0){const t=b.stack[b.stack.length-1];return{text:`⚡ ${b.players[t.caster].name} cast ${t.card.name}! Tap a glowing Surge to respond, or let it resolve.`,urgent:!0,actions:[{label:"✓ Let Resolve",cls:"btn-accent",onClick:jr}]}}if(ye.kind==="before_combat")return{text:"⚡ Vex is entering Combat! Tap a glowing Surge to respond, or continue.",urgent:!0,actions:[{label:"✓ Continue",cls:"btn-accent",onClick:jr}]}}if(Zn()){const t=Jn(),e=t.filter(a=>a.blockerId!=null).length,n={label:e>0?`✓ Confirm Blocks (${e})`:"✓ No Blocks",cls:"btn-accent",onClick:Jh};let s;if(Ft&&Ft.kind==="blocker"){const a=b.units.find(o=>o.id===Ft.id);s=`🛡 Tap a glowing attacker for ${a?a.card.name:"this unit"} to block.`}else if(Ft&&Ft.kind==="attacker"){const a=b.units.find(o=>o.id===Ft.id);s=`🛡 Tap a glowing unit to block ${a?a.card.name:"this attacker"}.`}else s=`🛡 Vex declared ${t.length} attack${t.length===1?"":"s"}! Tap your glowing unit, then the attacker it blocks.`;const r=[n];return Ft&&r.push({label:"Cancel",cls:"btn-mini",onClick:()=>{Ft=null,Pt()}}),{text:s,urgent:!0,actions:r}}const i=ks();if(xe!==null){const t=b.players[i].hand[xe];if(t){const e=[{label:"Cancel",cls:"btn-mini",onClick:()=>{xe=null,Pt()}}];return t.effect==="counter"||t.effect==="draw"?(e.unshift({label:`Cast ${t.name}`,cls:"btn-accent",onClick:()=>Kh(i,xe)}),{text:`Ready to cast ${t.name} (${t.cmc} Spark).`,actions:e}):{text:`Tap a glowing hex on the board to ${t.type==="champion"||t.type==="pillar"?"deploy":"target"} ${t.name}.`,actions:e}}}if(b.mode==="ai"&&b.activePlayer===1)return Ii?{text:`🤖 ${Ii}`}:{text:`🤖 Vex is taking its ${b.phase} phase...`};if(b.stack.length>0)return{text:`⚡ ${b.stack[b.stack.length-1].card.name} is on The Weave.`,actions:[{label:"Resolve",cls:"btn-accent",onClick:qo}]};if(b.phase==="MAIN1"||b.phase==="MAIN2"){const t=b.players[i];return!t.landPlayedThisTurn&&t.hand.some(s=>s.type==="conduit")?{text:"Tap a glowing Conduit in your hand to play it, then cast spells or advance."}:t.hand.some(s=>s.type!=="conduit"&&s.cmc<=t.mana&&b.getValidSpellTargets(i,s).length>0)?{text:"Tap a glowing card in your hand to cast it, or advance to the next phase."}:{text:b.phase==="MAIN1"?"Tap Move → to move your units.":"Tap End Turn → to pass to Vex."}}if(b.phase==="MOVE"){if(ve!==null){const e=b.units.find(n=>n.id===ve);if(e&&e.owner===i)return{text:`Tap a glowing blue hex to move ${e.card.name} (2 hexes = Charge 2+!).`}}const t=b.units.filter(e=>e.owner===i&&e.isCombatant&&!e.sick&&!e.tapped&&!e.pacified&&e.moveLeft>0);return t.length>0?{text:`Tap a green-ringed unit on the board to move (${t.length} ready), or tap Combat →.`}:{text:"No units left to move. Tap Combat → to attack!"}}if(b.phase==="COMBAT"){const t=b.combatStep()==="declare"?Jn():[];if(t.length>0&&b.combatStep()==="declare"){const n={label:`✓ Confirm Attackers (${t.length})`,cls:"btn-accent",onClick:Zh};if(ve!==null){const s=b.units.find(r=>r.id===ve);if(s&&s.owner===i&&t.some(r=>r.attackerId===s.id))return{text:`${s.card.name} is declared as an attacker.`,urgent:!0,actions:[{label:"Undo this attack",cls:"btn-mini",onClick:()=>{fi(),b.undeclareAttack(s.id),ve=null,Pt()}},n]};if(s&&s.owner===i&&b.getAttackableTargets(s).length>0)return{text:`Tap a red-highlighted target to attack with ${s.card.name}, or confirm your attackers.`,urgent:!0,actions:[n]}}return{text:`${t.length} attack${t.length===1?"":"s"} declared. Add more, or confirm attackers so blocks can be assigned.`,urgent:!0,actions:[n]}}if(b.combatStep()==="resolved")return{text:"Combat resolved. Tap Main 2 → to continue."};if(ve!==null){const n=b.units.find(s=>s.id===ve);if(n&&n.owner===i)return{text:`Tap a red-highlighted target to attack with ${n.card.name}!`}}const e=b.units.filter(n=>n.owner===i&&n.isCombatant&&!n.sick&&!n.tapped&&!n.pacified&&!n.attacked&&b.getAttackableTargets(n).length>0);return e.length>0?{text:`Tap a green-ringed unit to attack (${e.length} ready), or tap Main 2 →.`}:{text:"No attacks available. Tap Main 2 → to continue."}}return null}let ri=null,ys=null;function $_(i,t){for(let e=0;e<=t.length;e++){const n=t.slice(e);if(n.length<=i.length&&n.every((s,r)=>s===i[r]))return t.slice(0,e).reverse()}return[]}function qh(){if(!ys)return;const i=ys;ys=null,setTimeout(()=>ne.play(i),350)}function Y_(){if(!b)return;const i=b.restoredAt||0,t=!ri||ri.engine!==b||ri.restored!==i,e=b.log.slice();if(t){ri={engine:b,restored:i,log:e,winner:b.winner},ys=null;return}const n=$_(ri.log,e);ri.log=e;for(const s of n)/ played .+ \(\d+ Conduits\)\.$/.test(s)?ne.play("land"):/ cast .+ onto The Weave!$/.test(s)?ne.play("cast"):/ deployed at /.test(s)?ne.play("deploy"):/ countered /.test(s)?ne.play("counter"):(/ resolved as a 3D /.test(s)||/ got \+/.test(s)||/ enchanted /.test(s)||/ was Pacified!$/.test(s))&&ne.play("spellResolve");b.winner!==null&&ri.winner===null&&(ys=(b.mode==="ai"?b.winner===0:!0)?"win":"lose",_l()||qh()),ri.winner=b.winner}function Pt(){Y_(),vv();const i=b.players[0],t=b.players[1];N("p1-hp").textContent=Math.max(0,i.hp),N("p1-mana").textContent=`${i.mana}/${i.lands+i.manaRocks}`,N("p2-hp").textContent=Math.max(0,t.hp),N("p2-mana").textContent=`${t.mana}/${t.lands+t.manaRocks}`,N("p1-pill").classList.toggle("active-turn",b.activePlayer===0),N("p2-pill").classList.toggle("active-turn",b.activePlayer===1);const e=N("p1-compact-name"),n=N("p2-compact-name");e&&(e.textContent=`${i.name} · `),n&&(n.textContent=`${t.name} · `);const s=b.mode==="ai"?b.activePlayer===0?"Your Turn":"Vex":b.players[b.activePlayer].name;N("turn-label").textContent=`Turn ${b.turn} · ${s}`;const r={MAIN1:"Main 1",MOVE:"Move",COMBAT:"Combat",MAIN2:"Main 2"},a=N("turn-compact");a&&(a.textContent=`Turn ${b.turn} · ${r[b.phase]||b.phase}`),document.querySelectorAll("#phase-pills span").forEach(f=>{f.classList.toggle("active",f.dataset.p===b.phase)});const o=ki.length===0||b.mode==="ai"&&b.activePlayer===1||b.winner!==null;N("btn-undo").disabled=o;const c=N("m-btn-undo");c&&(c.disabled=o);const l=N("btn-next");if(ye)l.textContent=ye.kind==="stack"?"✓ Let Resolve":"✓ Continue",l.disabled=!1;else if(Zn()){const f=Jn().filter(u=>u.blockerId!=null).length;l.textContent=f>0?"✓ Confirm Blocks":"✓ No Blocks",l.disabled=!1}else if(b.phase==="COMBAT"&&b.combatStep()==="declare"&&Jn().length>0&&!(b.mode==="ai"&&b.activePlayer===1))l.textContent="✓ Confirm Attackers",l.disabled=!1;else if(b.mode==="ai"&&b.activePlayer===1)l.textContent="Vex...",l.disabled=!0;else{l.disabled=b.winner!==null;const f={MAIN1:"Move →",MOVE:"Combat →",COMBAT:"Main 2 →",MAIN2:"End Turn →"};l.textContent=b.stack.length>0?"Resolve Weave":f[b.phase]||"Next →"}const h=N("stack-panel");b.stack.length>0?(h.classList.remove("hidden"),N("stack-items").innerHTML=b.stack.slice().reverse().map((f,u)=>`<div class="stack-item"><strong>#${b.stack.length-u} ${f.card.name}</strong><br/><span style="color:#cbd5e1">${b.players[f.caster].name}</span></div>`).join("")):h.classList.add("hidden"),N("log-lines").innerHTML=b.log.slice(0,40).map(f=>`<div>${f}</div>`).join("");const d=X_();if(d?Xc(d.text,d):Xc(""),ml(),Ct.syncState(b,W_()),b.winner!==null){Je&&clearTimeout(Je),ye=null;const f=b.players[b.winner];N("victory-title").textContent=b.mode==="ai"?b.winner===0?"🏆 You Beat Vex!":"🤖 Vex Wins!":`🏆 ${f.name} Wins!`,N("victory-sub").textContent=`Match finished on Turn ${b.turn}. Your Citadel: ${Math.max(0,i.hp)} HP · ${t.name}'s Citadel: ${Math.max(0,t.hp)} HP.`,_l()?Jr=!0:N("victory-modal").classList.remove("hidden")}}function jh(i,t){if(b.winner!==null)return!1;const e=b.players[i];return t.type==="conduit"?i===b.activePlayer&&(b.phase==="MAIN1"||b.phase==="MAIN2")&&!e.landPlayedThisTurn&&b.stack.length===0:e.mana<t.cmc||!(t.type==="surge"||(t.keywords||[]).includes("flash"))&&(i!==b.activePlayer||b.phase!=="MAIN1"&&b.phase!=="MAIN2"||b.stack.length>0)?!1:b.getValidSpellTargets(i,t).length>0}function ml(){const i=ks(),t=b.players[i],e=t.hand.length;N("hand-title").innerHTML=`<span class="hand-badge">${e}</span> ${i===0&&b.mode==="ai"?"Hand":t.name+"'s Hand"} · <strong>Spark: ${t.mana}</strong>`;const n=N("hand-cards");n.innerHTML="";const s=e<=3?"6px":e<=5?"-14px":e<=7?"-22px":"-28px";n.style.setProperty("--mob-overlap",s),t.hand.forEach((r,a)=>{const o=jh(i,r),c=document.createElement("div"),l=o&&ye&&r.type==="surge",h=xe===a||oa===a;c.className="card-tile"+(l?" instant-ready":o?" playable":" unplayable")+(h?" selected":"");const d=a-(e-1)/2,f=Math.max(-14,Math.min(14,d*(e>5?3.2:4.2))),u=Math.min(16,Math.abs(d)*Math.abs(d)*1.15);c.style.setProperty("--fan-rot",f.toFixed(2)+"deg"),c.style.setProperty("--fan-y",u.toFixed(1)+"px"),c.style.zIndex=String(h?50+a:a+1);const m=Un[r.faction];m&&c.style.setProperty("--faction-color",m.color);const _=ta(r.name),g=r.type==="champion"?`<span class="card-pt">${r.power}/${r.toughness}</span>`:r.type==="planeswalker"?`<span class="card-pt">PW ${r.loyalty||r.toughness}</span>`:"";c.innerHTML=`
      ${_?`<img class="card-bg" src="${_}" alt="" />`:""}
      <div class="card-top">
        <span class="card-name">${r.name}</span>
        ${r.type!=="conduit"?`<span class="card-cmc">${r.cmc}</span>`:""}
      </div>
      <div class="card-foot">
        <span class="card-type">${Qa(r.type)}</span>
        ${g}
      </div>
    `,c.addEventListener("click",()=>K_(a)),n.appendChild(c)})}function Kh(i,t){const e=b.players[i].hand[t];e&&(e.effect==="counter"?(fi(),b.castSpell(i,t,{kind:"stack"}).ok&&(xe=null,Xo())):e.effect==="draw"&&(fi(),b.castSpell(i,t,{kind:"self",c:b.players[i].tower.c,r:b.players[i].tower.r}).ok&&(xe=null,Xo())))}function mi(){oa=null;const i=N("card-preview");i&&i.classList.add("hidden"),document.body.classList.remove("preview-open")}function q_(i,t){const e=b.players[i];if(b.mode==="ai"&&b.activePlayer===1&&!ye)return"Wait for your turn";if(t.type==="conduit")return b.phase!=="MAIN1"&&b.phase!=="MAIN2"?"Main Phase only":e.landPlayedThisTurn?"Already played a Conduit":b.stack.length>0?"Resolve The Weave first":"Not playable now";if(e.mana<t.cmc)return`Need ${t.cmc} Spark (have ${e.mana})`;const n=t.type==="surge"||(t.keywords||[]).includes("flash");return!n&&b.phase!=="MAIN1"&&b.phase!=="MAIN2"?"Main Phase only":!n&&b.stack.length>0?"Resolve The Weave first":"No valid targets"}function j_(i,t){const e=ks();oa=t,je(!1);const n=ta(i.name);N("cp-art-wrap").innerHTML=n?`<img class="cp-art" src="${n}" alt="${un(i.name)}" />`:`<div class="cp-art-fallback">${un(i.name)}</div>`,N("cp-name").textContent=i.name,N("cp-cmc").textContent=i.type==="conduit"?"CONDUIT":String(i.cmc);const s=Un[i.faction],r=document.querySelector("#card-preview .cp-card");r&&s&&(r.style.borderColor=s.color);const a=i.type==="champion"?` · ${i.power}/${i.toughness} · Mv ${i.move??2}${(i.range||1)>1?" · Rng "+i.range:""}`:"",o=(i.keywords||[]).length?` · ${dd(i.keywords)}`:"";N("cp-sub").textContent=`${s?s.emblem+" "+i.faction+" · ":""}${Qa(i.type).toUpperCase()}${a}${o}`;const c=i.flavor?`<div class="cp-flavor">“${un(i.flavor)}”</div>`:"";N("cp-text").innerHTML=un(i.text||"")+c;const l=N("cp-actions");if(l.innerHTML="",jh(e,i)&&!(b.mode==="ai"&&b.activePlayer===1&&!ye)){const f=document.createElement("button");f.id="cp-btn-play",f.className="btn-primary cp-play-btn",f.type="button",f.textContent=i.type==="conduit"?"▶ Play Conduit":i.type==="champion"?"▶ Deploy Champion":i.type==="pillar"?"▶ Erect Pillar":"▶ Cast "+Qa(i.type),f.onclick=()=>{mi(),i.type==="conduit"?(fi(),b.playLand(e,t).ok&&(xe=null,Pt())):i.effect==="counter"||i.effect==="draw"?Kh(e,t):(ve=null,xe=t,Pt())},l.appendChild(f)}else{const f=document.createElement("span");f.className="cp-reason",f.textContent=q_(e,i),l.appendChild(f)}const d=document.createElement("button");d.id="cp-btn-close",d.className="btn-cancel cp-close-btn",d.type="button",d.textContent="Close",d.onclick=()=>{mi(),xe===t&&(xe=null),Pt()},l.appendChild(d),N("card-preview").classList.remove("hidden"),document.body.classList.add("preview-open"),ml()}function K_(i){if(b&&b.activePlayer===0&&Ml(),b.winner!==null)return;const t=ks(),e=b.players[t].hand[i];if(e){if(oa===i){mi(),xe=null,Pt();return}ve=null,j_(e,i)}}function Xo(){if(je(!1),ye){const i=ye.kind;ye=null,b.mode==="ai"&&b.aiMayRespondToStack(1)&&kn(),Pt(),Z_(i);return}if(b.mode==="ai"){const i=Rs(b);if(b.aiMayRespondToStack(1)){Qs(i,{defense:!0}),kn(),Pt(),b.getPlayableInstants(0).length>0?(ye={kind:"stack"},Pt()):Je=setTimeout(()=>{for(;b.stack.length>0&&b.winner===null;)b.resolveTopOfStack();Pt()},750);return}Pt(),Je=setTimeout(()=>{b.stack.length>0&&b.winner===null&&(b.resolveTopOfStack(),Pt())},420)}else Pt()}function Z_(i){Je=setTimeout(()=>{for(;b.stack.length>0&&b.winner===null;)b.resolveTopOfStack();Pt(),b.winner===null&&b.mode==="ai"&&b.activePlayer===1&&En()},650)}function jr(){if(!ye)return;const i=ye.kind;if(ye=null,xe=null,i==="stack"){for(;b.stack.length>0&&b.winner===null;)b.resolveTopOfStack();Pt(),b.winner===null&&b.mode==="ai"&&b.activePlayer===1&&En()}else i==="before_combat"&&(Pt(),b.winner===null&&b.mode==="ai"&&b.activePlayer===1&&En())}function J_(i,t){if(b&&b.activePlayer===0&&Ml(),b.winner!==null)return;const e=ks();if(xe!==null){const s=b.players[e].hand[xe],a=b.getValidSpellTargets(e,s).find(o=>o.c===i&&o.r===t);if(a){fi(),b.castSpell(e,xe,a).ok&&(xe=null,Xo());return}else{xe=null,Pt();return}}if(pl()){if(Zn())Q_(i,t);else{const s=b.getUnitAt(i,t);s&&Ms(s)}return}if(b.mode==="ai"&&b.activePlayer===1){mi();const s=b.getUnitAt(i,t);s?Ms(s):qn.some(r=>r.c===i&&r.r===t)&&$c(i,t);return}if(ve!==null&&b.stack.length===0){const s=b.units.find(r=>r.id===ve);if(s&&s.owner===b.activePlayer){if(b.phase==="MOVE"){if(b.getReachableHexes(s).find(a=>a.c===i&&a.r===t)){fi(),b.moveUnit(s.id,i,t),s.moveLeft<=0&&(ve=null),Pt();return}}else if(b.phase==="COMBAT"&&b.combatStep()==="declare"){const r=b.getAttackableTargets(s).find(a=>a.c===i&&a.r===t);if(r){fi(),b.declareAttack(s.id,r),ve=null,je(!1),Pt();return}}}}mi();const n=b.getUnitAt(i,t);n?(ve=n.id,Ms(n),Pt()):qn.some(s=>s.c===i&&s.r===t)?(ve=null,$c(i,t),Pt()):(ve=null,je(!1),Pt())}function Q_(i,t){const e=b.defenderIdx(),n=Jn(),s=b.getUnitAt(i,t),r=s?n.find(a=>a.attackerId===s.id):null;if(Ft&&Ft.kind==="blocker"){if(r&&b.legalBlocksFor(Ft.id).includes(r.attackerId)){b.assignBlock(Ft.id,r.attackerId),Ft=null,Pt();return}}else if(Ft&&Ft.kind==="attacker"&&s&&s.owner===e&&b.legalBlocksFor(s.id).includes(Ft.id)){b.assignBlock(s.id,Ft.id),Ft=null,Pt();return}if(s&&s.owner===e){if(n.find(o=>o.blockerId===s.id)&&!(Ft&&Ft.kind==="blocker"&&Ft.id===s.id)){b.unassignBlock(s.id),Ft=null,Pt();return}if(b.legalBlocksFor(s.id).length>0){Ft=Ft&&Ft.kind==="blocker"&&Ft.id===s.id?null:{kind:"blocker",id:s.id},Ms(s),Pt();return}}if(r){Ft=Ft&&Ft.kind==="attacker"&&Ft.id===s.id?null:{kind:"attacker",id:r.attackerId},Ms(s),Pt();return}Ft=null,s?Ms(s):je(!1),Pt()}function gl(i){for(const t of i||[])nv(t)}function Zh(){if(!b||b.phase!=="COMBAT"||b.combatStep()!=="declare"||b.mode==="ai"&&b.activePlayer!==0||b.stack.length>0||Jn().length===0)return;ve=null,xe=null,je(!1);const i=Rs(b),t=b.finishDeclarations();Qs(i,{defense:!0}),t.waitingForBlocks||kn(),Pt(),t.waitingForBlocks||gl(t.rolls)}function Jh(){if(!Zn())return;Ft=null,ve=null,je(!1);const i=Rs(b),t=b.confirmBlocks();Qs(i),kn(),Pt(),gl(t.rolls),b.winner===null&&b.mode==="ai"&&b.activePlayer===1&&En()}function je(i){N("inspector").classList.toggle("hidden",!i),document.body.classList.toggle("insp-open",!!i)}function Ms(i){const t=ta(i.card.name);N("insp-img-wrap").innerHTML=t?`<img src="${t}" alt="${i.card.name}" />`:"";const e=b.getUnitPower(i),n=b.getUnitToughness(i),s=[i.sick?"Unsettled":"Ready",i.tapped?"Spent":null,i.pacified?"Pacified":null,i.movedDist>=2?"CHARGED (2+)":null].filter(Boolean).join(" · "),r=i.isCombatant&&qn.some(c=>c.c===i.c&&c.r===i.r);N("insp-meta").innerHTML=`
    <strong>${i.card.name}</strong> <span class="insp-sub">(${b.players[i.owner].name})</span><br/>
    ${i.isCombatant?`<strong>${e}/${n-i.damage}</strong> · Move ${i.moveLeft}/${i.move} · Range ${i.range} · `:""}<em>${s}</em>
    ${r?'<br/><span class="insp-ley">💎 Holding Wellspring (+1 Spark at turn start)</span>':""}
  `;const a=N("insp-actions");a.innerHTML="",i.owner===b.activePlayer&&(b.mode!=="ai"||i.owner===0)&&!i.sick&&!i.tapped&&i.pacified;const o=document.createElement("button");o.className="btn-cancel",o.type="button",o.textContent="Close",o.onclick=()=>{ve=null,je(!1),Pt()},a.appendChild(o),je(!0)}function $c(i,t){const e=b.units.find(a=>a.isCombatant&&a.c===i&&a.r===t),n=e?`Controlled by ${b.players[e.owner].name} (+1 Spark at turn start)`:"Uncontrolled — move a Champion here to claim it!";N("insp-img-wrap").innerHTML='<div class="insp-ley-icon">💎</div>',N("insp-meta").innerHTML=`
    <strong>💎 Wellspring (Spark Well)</strong><br/>
    Stand a Champion here at the start of your turn for <strong>+1 bonus Spark</strong> (+2 for both).<br/>
    <span class="insp-ley">${n}</span>
  `;const s=N("insp-actions");s.innerHTML="";const r=document.createElement("button");r.className="btn-cancel",r.type="button",r.textContent="Close",r.onclick=()=>{je(!1),Pt()},s.appendChild(r),je(!0)}const $o=850,Yc=750,tv=1250;let In=[],Pe=null;function ev(i){const t={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]},e=new Set(t[i]||[]);let n="";for(let s=0;s<9;s++)n+='<i class="'+(e.has(s)?"on":"")+'"></i>';return n}function Ri(i,t){return i.dice.map(e=>{const n=t?e.val:1+Math.floor(Math.random()*6),s=t?e.crit?"crit":e.hit?"hit":"miss":"rolling",r=t?e.crit?"SHATTER":e.hit?"HIT":"MISS":"&nbsp;";return'<span class="die-wrap"><span class="die '+s+'"><span class="pips">'+ev(n)+"</span><b>"+n+'</b></span><span class="die-label '+(t?s:"")+'">'+r+"</span></span>"}).join("")}function Kr(i){return!i||!i.dice||i.dice.length===0?"":i.dice.map(t=>{const e=t.crit?"crit":t.hit?"hit":"miss",n=t.crit?"SHATTER":t.hit?"HIT":"MISS";return'<span class="b-pill '+e+'"><strong>'+t.val+"</strong> "+n+"</span>"}).join("")}function qc(i){return i.isRanged?"Ranged · Hits on 4+":i.charged?"Charge! Melee · Hits on 2+":"Melee · Hits on 3+"}function Wn(i){const t=i.dice.length;if(t===0)return"No dice (0 Power)";let n=(i.hits||0)+" of "+t+" hit · <strong>"+i.dmg+" damage</strong>";return i.crits&&(n+=" · "+i.crits+" Shatter"+(i.crits>1?"s":"")+" (6 = 2 dmg)"),i.lethal&&(n+=" · ☠ Deathtouch!"),n}function Fi(i,t,e,n,s,r,a=""){const o=N(i);if(!o)return;const c=r>0?Math.max(0,Math.min(100,Math.round(s/r*100))):0,l=e===0?"p-you":"p-vex",h=e===0?b.mode==="ai"?"YOU":"P1":b.mode==="ai"?"VEX":"P2";o.className="battle-plate "+l,o.innerHTML='<div class="bp-top"><span class="bp-who">'+h+"</span>"+(a?'<span class="bp-badge">'+un(a)+"</span>":"")+'</div><div class="bp-name">'+un(t)+'</div><div class="bp-bar-wrap"><div class="bp-bar" style="width:'+c+'%"></div></div><div class="bp-stats"><span>♥ '+Math.max(0,s)+"/"+r+"</span>"+(n>0?"<span>⚔ "+n+"</span>":"")+"</div>"}function _l(){return!!Pe||In.length>0}function nv(i){i&&(In.push(i),Pe||Qh())}function vl(i){if(i){for(const t of i.timers)clearInterval(t),clearTimeout(t);i.timers=[]}}function iv(i){const t=Ct&&i.fxId!=null?Ct.pendingAttacks.get(i.fxId):null,e=t?t.ev:null,n=[];return((e?e.defDied:i.targetKind==="unit"&&i.targetHpAfter<=0)||i.targetKind==="tower"&&i.targetHpAfter<=0)&&n.push(i.targetName),(e?e.attDied:i.counterRoll&&i.attackerHpAfter<=0)&&n.push(i.attackerName),n}function sv(i,t){const e=Ct&&i.fxId!=null?Ct.pendingAttacks.get(i.fxId):null,n=e?e.ev:rv(i);Ct&&n&&Ct.releaseBattleDeaths(n),N("battle-result").textContent="☠ "+t.map(s=>s+" was destroyed").join(" · "),N("battle-pills").innerHTML="",t.includes(i.targetName)&&Fi("battle-def-plate",i.targetName,i.targetOwner??1-i.attackerOwner,i.targetPower??0,0,i.targetMaxHp??20,"☠ DESTROYED"),i.counterRoll&&t.includes(i.attackerName)&&i.attackerHpAfter<=0&&(i.charged||i.isRanged,Fi("battle-att-plate",i.attackerName,i.attackerOwner,i.attackerPower??i.attRoll.dice.length,0,i.attackerMaxHp??1,"☠ DESTROYED"))}function rv(i){return Pe&&Pe.roll===i?Pe.battleEv:null}function jc(i,t,e,n,s,r,a){const o=N(i),c=o?o.querySelector(".bp-bar"):null,l=c?c.style.width:null;Fi(i,t,e,n,s,r,a);const h=o?o.querySelector(".bp-bar"):null;if(!h||l==null)return;const d=h.style.width;h.style.transition="none",h.style.width=l,h.offsetWidth,h.style.transition="width 0.55s ease-out 0.16s",h.style.width=d}function Qh(){const i=N("dice-tray"),t=N("battle-hud");if(In.length===0){Pe=null;return}mi(),je(!1);const e=In.shift(),n=!!(e.fxId!=null&&Ct&&Ct.enterBattleCamera(e.fxId)),s={roll:e,timers:[],settledAttack:!1,settledCounter:!1,battleCam:n};if(n){const l=Ct.pendingAttacks.get(e.fxId);s.battleEv=l?l.ev:null}Pe=s;const r=e.attackerOwner===0?b.mode==="ai"?"You":"Player 1":b.mode==="ai"?"Vex":"Player 2",a=!!e.counterRoll;if(n&&t){i.classList.add("hidden"),document.body.classList.remove("dice-open"),document.body.classList.add("battle-open"),t.classList.remove("hidden"),t.classList.toggle("ai-roll",e.attackerOwner===1);const l=e.charged?"CHARGE 2+":e.isRanged?"RANGED 4+":"ATTACK",h=e.blocked?"🛡 BLOCKED":e.targetKind==="tower"?"CITADEL":"DEFENDER";Fi("battle-att-plate",e.attackerName,e.attackerOwner,e.attackerPower??e.attRoll.dice.length,e.attackerHpBefore??1,e.attackerMaxHp??1,l),Fi("battle-def-plate",e.targetName,e.targetOwner??1-e.attackerOwner,e.targetPower??0,e.targetHpBefore??20,e.targetMaxHp??20,h),N("battle-thresh").textContent=e.attackerName+" → "+e.targetName+" · "+qc(e)+" · 6 = Shatter (2 dmg)",N("battle-result").textContent=e.attackerName+" attacks "+e.targetName,N("battle-pills").innerHTML="";const d=N("btn-battle-skip");d&&(d.textContent="Skip ⏭"),Ct.clearBattleDice();const f=a?{zoom:650,intro:400,roll:850,result:500,hit:600,cRoll:700,cResult:450,cHit:550,death:750,back:650}:{zoom:750,intro:600,roll:1250,result:800,hit:1e3,cRoll:0,cResult:0,cHit:0,death:850,back:700};Ct.battleCam.returnMs=f.back;const u=iv(e),m=[[f.zoom,()=>{N("battle-result").textContent=e.attackerName+" attacks "+e.targetName}],[f.intro,()=>{N("battle-result").textContent="Rolling 3D dice…",Ct.rollBattleDice(e.attRoll.dice,!1,f.roll),ne.play("diceRoll",{dur:f.roll})}],[f.roll,()=>{Ct.skipBattleDice(),s.settledAttack=!0,N("battle-result").innerHTML=Wn(e.attRoll),N("battle-pills").innerHTML=Kr(e.attRoll),ne.play("diceSettle")}],[f.result,()=>{N("battle-result").innerHTML=e.attRoll.dmg>0?un(e.attackerName)+" hits for <strong>"+e.attRoll.dmg+" damage</strong>":un(e.attackerName)+" misses",jc("battle-def-plate",e.targetName,e.targetOwner??1-e.attackerOwner,e.targetPower??0,e.targetHpAfter??0,e.targetMaxHp??20,h),e.fxId!=null&&Ct&&Ct.onAttackDiceSettled(e.fxId)}]];a&&m.push([f.hit,()=>{N("battle-thresh").textContent="Counter-strike: "+e.targetName+" → "+e.attackerName+" · Melee · Hits on 3+",N("battle-result").textContent="Rolling counter-strike…",N("battle-pills").innerHTML="",Ct.rollBattleDice(e.counterRoll.dice,!0,f.cRoll),ne.play("diceRoll",{dur:f.cRoll})}],[f.cRoll,()=>{Ct.skipBattleDice(),s.settledCounter=!0,N("battle-result").innerHTML="Counter: "+Wn(e.counterRoll),N("battle-pills").innerHTML=Kr(e.counterRoll),ne.play("diceSettle")}],[f.cResult,()=>{N("battle-result").innerHTML=e.counterRoll.dmg>0?un(e.targetName)+" strikes back for <strong>"+e.counterRoll.dmg+" damage</strong>":un(e.targetName)+"'s counter-strike misses",jc("battle-att-plate",e.attackerName,e.attackerOwner,e.attackerPower??e.attRoll.dice.length,e.attackerHpAfter??0,e.attackerMaxHp??1,l),e.fxId!=null&&Ct&&Ct.onCounterDiceSettled(e.fxId)}]);const _=a?f.cHit:f.hit,g=()=>{s.finalResult=!0,d&&(d.textContent=In.length>0?"Next ⏭":"Done ✓")};if(u.length)m.push([_,()=>{sv(e,u),g()}]),m.push([f.death,()=>Zr(s,!1)]);else{const E=m[m.length-1],x=E[1];E[1]=()=>{x(),g()},m.push([_,()=>Zr(s,!1)])}let p=0;const S=()=>{if(Pe!==s||p>=m.length)return;const[E,x]=m[p++];s.timers.push(setTimeout(()=>{Pe===s&&(x(),Pe===s&&S())},E))};S();return}i.className="rolling-tray"+(e.attackerOwner===1?" ai-roll":""),document.body.classList.add("dice-open"),i.innerHTML='<div class="dice-who">'+r+' attacks</div><div class="dice-title">'+e.attackerName+" → "+e.targetName+(e.blocked?" 🛡 blocked"+(e.declaredTargetName?" (was → "+e.declaredTargetName+")":""):"")+'</div><div class="dice-thresh">'+qc(e)+' · 1d6 per Power · 6 = crit (2 dmg)</div><div class="dice-cols"><div class="dice-col"><div class="dice-row" id="dice-att-row">'+Ri(e.attRoll,!1)+'</div><div class="dice-sub" id="dice-att-res">Rolling…</div></div>'+(a?'<div class="dice-counter dice-col hidden" id="dice-counter-block"><div class="dice-sub dice-counter-head">Counter-strike: '+e.targetName+' · Melee, hits on 3+</div><div class="dice-row" id="dice-ctr-row">'+Ri(e.counterRoll,!1)+'</div><div class="dice-sub" id="dice-ctr-res">Rolling…</div></div>':"")+'</div><div class="dice-dismiss">Tap to dismiss</div>';const o=(l,h)=>{const d=N(l);d&&(d.innerHTML=Ri(h,!1))};ne.play("diceRoll",{dur:$o});const c=setInterval(()=>o("dice-att-row",e.attRoll),90);s.timers.push(c),s.timers.push(setTimeout(()=>{clearInterval(c);const l=N("dice-att-row");l&&(l.innerHTML=Ri(e.attRoll,!0));const h=N("dice-att-res");h&&(h.innerHTML=Wn(e.attRoll)),i.classList.add("settled"),s.settledAttack=!0,ne.play("diceSettle"),e.fxId!=null&&Ct&&Ct.onAttackDiceSettled(e.fxId),a?s.timers.push(setTimeout(()=>{const d=N("dice-counter-block");d&&d.classList.remove("hidden");const f=setInterval(()=>o("dice-ctr-row",e.counterRoll),90);s.timers.push(f),ne.play("diceRoll",{dur:Yc}),s.timers.push(setTimeout(()=>{clearInterval(f);const u=N("dice-ctr-row");u&&(u.innerHTML=Ri(e.counterRoll,!0));const m=N("dice-ctr-res");m&&(m.innerHTML="Counter: "+Wn(e.counterRoll)),s.settledCounter=!0,ne.play("diceSettle"),e.fxId!=null&&Ct&&Ct.onCounterDiceSettled(e.fxId),Yo(s)},Yc))},300)):Yo(s)},$o))}function Yo(i){i.timers.push(setTimeout(()=>Zr(i,!1),tv))}function Zr(i,t){if(!i||Pe!==i)return;vl(i);const e=i.roll;if(e.fxId!=null&&Ct&&Ct.finishAttackFx(e.fxId),i.battleCam&&Ct&&i.battleEv&&Ct.releaseBattleDeaths(i.battleEv),Pe=null,t||In.length===0){N("dice-tray").classList.add("hidden"),document.body.classList.remove("dice-open");const n=N("battle-hud");n&&n.classList.add("hidden"),document.body.classList.remove("battle-open"),Ct&&Ct.exitBattleCamera(!1)}In.length>0?setTimeout(()=>{Pe||Qh()},220):(lv(),qh())}function ja(){const i=Pe;if(!i){N("dice-tray").classList.add("hidden"),document.body.classList.remove("dice-open");const t=N("battle-hud");t&&t.classList.add("hidden"),document.body.classList.remove("battle-open"),Ct&&Ct.exitBattleCamera(!1);return}if(i.battleCam?!i.finalResult:!i.settledAttack||i.roll.counterRoll&&!i.settledCounter){av(i);return}Zr(i,In.length===0)}function av(i){vl(i);const t=i.roll;if(i.settledAttack=!0,t.counterRoll&&(i.settledCounter=!0),i.battleCam){if(i.finalResult=!0,Ct){const r=Ct.battleCam.camTween;r&&(r.update(1),Ct.battleCam.camTween=null,r.done&&r.done()),Ct.battleDice.length||Ct.rollBattleDice(t.attRoll.dice,!1,$o),Ct.skipBattleDice()}const e=t.charged?"CHARGE 2+":t.isRanged?"RANGED 4+":"ATTACK",n=t.blocked?"🛡 BLOCKED":t.targetKind==="tower"?"CITADEL":"DEFENDER";Fi("battle-def-plate",t.targetName,t.targetOwner??1-t.attackerOwner,t.targetPower??0,t.targetHpAfter??0,t.targetMaxHp??20,n),t.counterRoll?(Fi("battle-att-plate",t.attackerName,t.attackerOwner,t.attackerPower??t.attRoll.dice.length,t.attackerHpAfter??0,t.attackerMaxHp??1,e),N("battle-result").innerHTML=Wn(t.attRoll)+" · Counter: "+Wn(t.counterRoll),N("battle-pills").innerHTML=Kr(t.attRoll)):(N("battle-result").innerHTML=Wn(t.attRoll),N("battle-pills").innerHTML=Kr(t.attRoll));const s=N("btn-battle-skip");s&&(s.textContent=In.length>0?"Next ⏭":"Done ✓")}else{const e=N("dice-tray"),n=N("dice-att-row");n&&(n.innerHTML=Ri(t.attRoll,!0));const s=N("dice-att-res");if(s&&(s.innerHTML=Wn(t.attRoll)),e.classList.add("settled"),t.counterRoll){const r=N("dice-counter-block");r&&r.classList.remove("hidden");const a=N("dice-ctr-row");a&&(a.innerHTML=Ri(t.counterRoll,!0));const o=N("dice-ctr-res");o&&(o.innerHTML="Counter: "+Wn(t.counterRoll))}}if(t.fxId!=null&&Ct&&Ct.finishAttackFx(t.fxId),i.battleCam&&Ct&&i.battleEv){Ct.releaseBattleDeaths(i.battleEv);const e=[];(i.battleEv.defDied||t.targetKind==="tower"&&t.targetHpAfter<=0)&&e.push(t.targetName),i.battleEv.attDied&&e.push(t.attackerName),e.length&&(N("battle-result").innerHTML+=" · ☠ "+e.map(n=>un(n)+" was destroyed").join(" · "))}ne.play("diceSettle"),Yo(i)}function ov(){Pe&&(vl(Pe),Pe.battleCam&&Ct&&Pe.battleEv&&Ct.releaseBattleDeaths(Pe.battleEv)),Pe=null,In=[],N("dice-tray").classList.add("hidden"),document.body.classList.remove("dice-open");const i=N("battle-hud");i&&i.classList.add("hidden"),document.body.classList.remove("battle-open"),Ct&&Ct.exitBattleCamera(!0)}let Jr=!1;function lv(){Jr&&(Jr=!1,b&&b.winner!==null&&N("victory-modal").classList.remove("hidden"))}function qo(){if(ye){jr();return}b.resolveTopOfStack(),Pt(),b.mode==="ai"&&b.activePlayer===1&&b.winner===null&&En()}let Kc=0;function En(i){Je&&clearTimeout(Je),!(b.winner!==null||b.mode!=="ai"||b.activePlayer!==1)&&(Je=setTimeout(()=>{var a;if(b.winner!==null||b.activePlayer!==1)return;if(_l()&&!ye){En();return}kn();const t=b.phase,e=((a=b.lastDiceRoll)==null?void 0:a.ts)||0,n=Rs(b),s=b.runAiPhaseStep(1);Qs(n);const r=(b.combatRollSeq||0)!==Kc?(Kc=b.combatRollSeq||0,b.lastCombatRolls||[]):b.lastDiceRoll&&b.lastDiceRoll.ts!==e?[b.lastDiceRoll]:[];if(r.length>0&&(Pt(),gl(r)),s==="blocks"){Ft=null,Pt();return}if(s==="cast"&&b.stack.length>0){if(Pt(),b.getPlayableInstants(0).length>0){ye={kind:"stack"},Pt();return}Je=setTimeout(()=>{if(b.stack.length>0&&b.winner===null){const o=Rs(b);b.resolveTopOfStack(),Qs(o),Pt()}b.winner===null&&b.activePlayer===1&&En(Qc())},Ko);return}if(t==="MOVE"&&b.phase==="COMBAT"&&b.winner===null&&b.getPlayableInstants(0).length>0){ye={kind:"before_combat"},Pt();return}Pt(),b.winner===null&&b.activePlayer===1?En(Qc()):b.winner===null&&b.activePlayer===0&&(Yh(),Pt())},i??pv))}function Zc(){const i=N("btn-sound");i&&(i.innerHTML=ne.muted?'🔇<span class="snd-word"> Muted</span>':'🔊<span class="snd-word"> Sound</span>',i.classList.toggle("muted",ne.muted),i.setAttribute("aria-pressed",ne.muted?"true":"false"),i.title=ne.muted?"Sound is off. Tap to turn music and effects on":"Sound is on. Tap to mute music and effects");const t=N("m-btn-sound");t&&(t.textContent=ne.muted?"🔇 Muted":"🔊 Sound",t.setAttribute("aria-pressed",ne.muted?"true":"false"))}window.addEventListener("DOMContentLoaded",()=>{Ct=new B_(N("canvas-wrap"),J_);const i=()=>{ne.unlock()};window.addEventListener("pointerdown",i,{capture:!0,passive:!0}),window.addEventListener("touchend",i,{capture:!0,passive:!0}),window.addEventListener("keydown",i,{capture:!0}),Zc();const t=a=>{a.stopPropagation(),ne.unlock(),ne.toggleMute(),Zc()};N("btn-sound").addEventListener("click",t);const e=N("btn-menu"),n=N("mobile-menu"),s=a=>{!n||!e||(n.classList.toggle("hidden",!a),e.setAttribute("aria-expanded",a?"true":"false"))};e&&n&&(e.addEventListener("click",a=>{a.stopPropagation(),s(n.classList.contains("hidden"))}),document.addEventListener("click",a=>{!n.classList.contains("hidden")&&!n.contains(a.target)&&a.target!==e&&s(!1)}),N("m-btn-undo").addEventListener("click",()=>{Wc(),s(!1)}),N("m-btn-log").addEventListener("click",()=>{N("log-drawer").classList.toggle("hidden"),s(!1)}),N("m-btn-decks").addEventListener("click",()=>{N("btn-decks").click(),s(!1)}),N("m-btn-rules").addEventListener("click",()=>{N("btn-rules").click(),s(!1)}),N("m-btn-tutorial").addEventListener("click",()=>{s(!1),Qr("menu")}),N("m-btn-sound").addEventListener("click",a=>{t(a),s(!1)}),N("m-btn-cam").addEventListener("click",()=>{Ct.resetCamera(),s(!1)})),window.__hexmagic={getEngine:()=>b,audio:()=>ne.debug(),scene:()=>Ct,hexToScreen:(a,o)=>{const c=We(a,o);c.y=.14,c.project(Ct.camera);const l=Ct.renderer.domElement.getBoundingClientRect();return{x:l.left+(c.x+1)/2*l.width,y:l.top+(-c.y+1)/2*l.height}}},N("btn-next").addEventListener("click",()=>{if(b&&b.activePlayer===0&&!Zn()&&Ml(),ye){jr();return}if(b.winner!==null)return;if(Zn()){Jh();return}if(b.phase==="COMBAT"&&b.combatStep()==="declare"&&Jn().length>0&&!(b.mode==="ai"&&b.activePlayer===1)){Zh();return}if(xe=null,ve=null,je(!1),b.stack.length>0){qo();return}const a=b.phase;if(fi(),b.mode==="ai"&&b.activePlayer===0&&a==="MOVE"){if(b.nextPhase(),b.aiMayCastOpponentTurnInstant("before_combat",1)){kn(),Pt(),b.getPlayableInstants(0).length>0?(ye={kind:"stack"},Pt()):Je=setTimeout(()=>{for(;b.stack.length>0&&b.winner===null;)b.resolveTopOfStack();Pt()},700);return}Pt();return}if(b.mode==="ai"&&b.activePlayer===0&&a==="MAIN2"){if(b.aiMayCastOpponentTurnInstant("end_of_turn",1))for(kn();b.stack.length>0&&b.winner===null;)b.resolveTopOfStack();kn(),b.nextPhase(),Pt(),b.winner===null&&b.activePlayer===1&&En();return}b.nextPhase(),Pt(),b.mode==="ai"&&b.activePlayer===1&&b.winner===null&&(kn(),En())}),N("btn-resolve-stack").addEventListener("click",qo),N("btn-undo").addEventListener("click",Wc),N("btn-cam").addEventListener("click",()=>Ct.resetCamera()),N("dice-tray").addEventListener("click",ja),N("btn-battle-skip")&&N("btn-battle-skip").addEventListener("click",a=>{a.stopPropagation(),ja()}),N("battle-bar")&&N("battle-bar").addEventListener("click",ja),N("cp-backdrop")&&N("cp-backdrop").addEventListener("click",()=>{mi(),Pt()}),N("btn-log").addEventListener("click",()=>N("log-drawer").classList.toggle("hidden")),N("btn-close-log").addEventListener("click",()=>N("log-drawer").classList.add("hidden")),N("btn-toggle-hand").addEventListener("click",()=>{const a=N("hand-drawer");a.classList.toggle("collapsed"),N("btn-toggle-hand").textContent=a.classList.contains("collapsed")?"▲ Show":"▼ Hide"}),N("btn-close-insp").addEventListener("click",()=>N("inspector").classList.add("hidden")),N("btn-decks").addEventListener("click",()=>{N("sel-mode").value=Ws,N("import-status").textContent="",N("import-status").classList.remove("err"),N("deck-modal").classList.remove("hidden")}),N("btn-rules").addEventListener("click",()=>N("rules-modal").classList.remove("hidden")),N("btn-tutorial").addEventListener("click",()=>Qr("menu")),uv(),N("btn-rematch").addEventListener("click",()=>qa(kr,Ir,Ws)),N("btn-change-decks").addEventListener("click",()=>{N("victory-modal").classList.add("hidden"),N("deck-modal").classList.remove("hidden")}),document.querySelectorAll("[data-close]").forEach(a=>{a.addEventListener("click",()=>N(a.dataset.close).classList.add("hidden"))});const r=()=>{const a=Object.values(Un).find(c=>c.deckName===N("sel-p1-deck").value),o=Object.values(Un).find(c=>c.deckName===N("sel-p2-deck").value);N("p1-deck-desc")&&a&&(N("p1-deck-desc").textContent=a.tagline),N("p2-deck-desc")&&o&&(N("p2-deck-desc").textContent=o.tagline)};N("sel-p1-deck").addEventListener("change",r),N("sel-p2-deck").addEventListener("change",r),N("btn-start-decks").addEventListener("click",()=>{Ws=N("sel-mode").value,kr=Vr(ci[N("sel-p1-deck").value]||ci[th]),Ir=Vr(ci[N("sel-p2-deck").value]||ci[eh]),N("deck-modal").classList.add("hidden"),qa(kr,Ir,Ws)}),qa(kr,Ir,Ws),document.body.classList.add("splash-open")});let cn=0,td=!1;function cv(){try{return localStorage.getItem(Wh)==="1"}catch{return!1}}function hv(){try{localStorage.setItem(Wh,"1")}catch{}}function ed(){const i=N("splash");return!!i&&!i.classList.contains("gone")}function jo(){const i=Gh;cn=Math.max(0,Math.min(cn,i.length-1));const t=i[cn];N("tut-icon").textContent=t.icon||"",N("tut-title").textContent=t.title||"",N("tut-text").textContent=t.text||"",N("tut-count").textContent=`${cn+1} / ${i.length}`,N("tut-dots").innerHTML=i.map((n,s)=>`<i class="${s===cn?"on":""}"></i>`).join(""),N("tut-back").disabled=cn===0;const e=cn===i.length-1;N("tut-next").textContent=e?ed()?"▶ Start Game":"✓ Let's Play":"Next →"}function Qr(i){td=i==="splash",cn=0,jo(),N("tutorial").classList.remove("hidden")}function Ka(){N("tutorial").classList.add("hidden"),hv()}function nd(){const i=N("splash");!i||i.classList.contains("gone")||(i.classList.add("leaving"),setTimeout(()=>{i.classList.add("gone"),i.classList.remove("leaving"),document.body.classList.remove("splash-open")},280))}function dv(){const i=!cv();nd(),i&&Qr("launch")}function uv(){N("splash-start").addEventListener("click",dv),N("splash-tutorial").addEventListener("click",()=>Qr("splash")),N("tut-back").addEventListener("click",()=>{cn--,jo()}),N("tut-skip").addEventListener("click",()=>Ka()),N("tut-next").addEventListener("click",()=>{if(cn<Gh.length-1){cn++,jo();return}const i=td&&ed();Ka(),i&&nd()}),window.addEventListener("keydown",i=>{N("tutorial").classList.contains("hidden")||(i.key==="Escape"?Ka():i.key==="ArrowRight"?N("tut-next").click():i.key==="ArrowLeft"&&cn>0&&N("tut-back").click())})}const Ko=2e3,Za=1300,fv=450,pv=800;let Ii="",bn=[],Oi=[],xl=null,Bi=!1,Ps=!1,Jc=null;function mv(){Ii="",bn=[],Oi=[],xl=null,Bi=!1,Ps=!1,yl()}function Qs(i,t={}){if(!b||!i||b.mode!=="ai")return null;const e=G_(b,i,t);xl=e;const n=e.events.filter(s=>s.by!=="you");if(t.defense&&n.length===0)return e;if(n.length>0){for(const r of n)bn.push(r);bn.length>30&&(bn=bn.slice(-30)),Ii=n.slice(-2).map(r=>r.text).join(" "),Ii.length>150&&(Ii=n[n.length-1].text);const s=[];for(const r of n)(r.hexes||[]).forEach((a,o)=>{if(!a||a[0]==null)return;let c="opp";r.kind==="move"&&r.from&&o===1&&(c="oppfrom"),(r.kind==="attack"||r.kind==="cast")&&o>0&&(c="opptarget"),r.kind==="block"&&o>0&&(c="opptarget"),s.push({c:a[0],r:a[1],mode:c})});Oi=s,Bi=!0,b.activePlayer===1||(Ps=!0)}else e.after.active,i.active;return e}function Qc(){const i=xl;return i?i.events.length===0?i.after&&i.phaseChanged?Za:fv:i.events.some(t=>t.kind==="damage")?Za:i.meaningful?Ko:Za:Ko}function gv(i){if(!(!Bi||Oi.length===0))for(const t of Oi){const e=`${t.c},${t.r}`;Zn()&&i[e]||(i[e]=t.mode)}}function _v(){return!(!b||b.mode!=="ai"||!Bi||bn.length===0)}function yl(){const i=N("opp-feed");if(!i)return;const t=_v();if(i.classList.toggle("hidden",!t),!t)return;const e=N("opp-feed-title"),n=b.activePlayer===1;e.textContent=n?"🤖 Vex's turn":"🤖 Vex's last actions";const s=N("opp-feed-list");let r=Math.min(bn.length,6);const a=N("opp-feed-more"),o=()=>{const c=bn.slice(-r);s.innerHTML=c.map((h,d)=>`<li class="${d===c.length-1?"latest":""} k-${h.kind}">${un(h.text)}</li>`).join("");const l=bn.length-r;a&&(a.textContent=l>0?`+${l} earlier`:"",a.classList.toggle("hidden",l===0))};for(o();r>1&&s.scrollHeight>s.clientHeight+1;)r--,o()}function un(i){return String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}let Ja=null;function vv(){b&&(Jc!==b&&(Jc=b,Ja=b.activePlayer),b.activePlayer!==Ja&&(b.activePlayer===1?(bn=[],Ii="",Oi=[],Bi=!1,Ps=!1):(bn.length>0&&(Ps=!0,Bi=!0),Oi=[]),Ja=b.activePlayer),yl())}function Ml(){Ps&&b&&b.activePlayer===0&&(Bi=!1,Oi=[],Ps=!1,yl())}
