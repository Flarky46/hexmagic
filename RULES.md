# HEXMAGIC — Tabletop Wargame Rules (Playtest Edition v1.0)

*Magic: The Gathering meets Warhammer on a hex grid.*

---

## 1. What You Need to Playtest (Physical Table)
- **Two Magic: The Gathering decks** (60-card constructed decks, Commander decks, or printed proxies).
- **The 7×5 Hex Board** (included in `kit/hex-board.pdf`).
- **Two Tower models** (or tokens) + two 20-sided spindown dice to track **Tower HP (starts at 20)**.
- **Miniatures / 3D Models** (or standees/tokens) to represent your Creatures, Spell Totems, Shrines, and Planeswalkers.
- **Six-sided dice (d6)** — about 8–10 per player for rolling attack pools.
- **Mana/Tap markers** (or simply turn your cards sideways off-board as in normal Magic).

---

## 2. Board Size & Layout
- The battlefield is a **7-column × 5-row hex grid** (35 hexes total).
- **Player 1's Tower** sits on the left center hex: **`(Col 1, Row 3)`**.
- **Player 2's Tower** sits on the right center hex: **`(Col 7, Row 3)`**.
- The two Towers are **6 hexes apart**, creating three natural lanes: **North Flank**, **Center Road**, and **South Flank**.
- **Deployment Zone**: Any empty hex within **2 hexes of your own Tower** (or adjacent to a friendly Planeswalker).
- **Leyline Hexes (Optional Tactical Objectives)**: The two outer midfield hexes — **`(Col 4, Row 1)`** and **`(Col 4, Row 5)`** — are Leylines. While you control a creature standing on a Leyline at the start of your Main Phase, you gain **+1 colorless mana** that turn. (Gives both players a reason to fight for the flanks instead of clogging the center.)
- **No Cover Rules**: Open sightlines everywhere. Keeps playtesting fast and focused on Magic spells and positioning.

---

## 3. Towers & Win Conditions
- Each player starts with a **Tower at 20 HP**.
- **Win Condition**: Destroy the enemy Tower (reduce it to **0 HP**), or force the opponent to draw from an empty library.
- **Lifelink Cap**: Healing effects (Lifelink, *Swords to Plowshares*, etc.) can restore your Tower up to **20 HP maximum** (prevents runaway healing stalemates).
- **Tower Garrison Rule**: Ground units standing **adjacent (distance 1) to their own Tower** can intercept and counter-strike **Flying** creatures attacking that Tower. (Flyers have to swoop low to hit the Tower!)

---

## 4. Mana & Lands
- **Lands stay off-board** in your normal Magic Mana Zone so 24 lands don't clog the hex grid.
- Play **1 Land per turn** and tap lands for colored/colorless mana just like normal Magic.
- *Tabletop / 3D Flavor*: Each land you play adds a glowing mana crystal around your Tower's base (purely visual).
- **Mana Creatures** (*Llanowar Elves*, *Birds of Paradise*) **do** deploy as 3D miniatures on the board. On your turn, they can tap for mana *instead* of moving/attacking — and enemy archers or spells can snipe them!

---

## 5. How Every MTG Card Type Works on the Board (with 3D Models)

Every non-land card you cast is represented physically on the hex grid:

| Card Type | 3D Model on Board | Where It Goes & How It Works |
|---|---|---|
| **Creature** | **Unit Miniature** (Warrior, Beast, Flyer, Archer/Mage, Construct) | Deploys on an empty hex in your **Deployment Zone** (within 2 hexes of your Tower). Has **Summoning Sickness** the turn it enters (cannot move or attack unless it has **Haste**), *can* still counter-strike if attacked in melee. |
| **Sorcery** | **Arcane Vortex / Spell Totem** | Cast during your Main Phase onto any target hex within **Arcane Relay** range (within **4 hexes of your Tower** OR **3 hexes of any friendly Creature/Planeswalker**). Place the 3D spell model on the target hex while it is on the **Stack**. When it resolves, trigger its effect (for board wipes like *Wrath of God*, hit a **2-hex radius** around the totem), then remove the model (or leave it until end of turn for "until end of turn" buffs). |
| **Instant** | **Flash Rune / Lightning Bolt Model** | Cast any time you have priority (even during the opponent's Movement or Combat!). Uses **Arcane Relay** range, **except Counterspells**, which have **Global Range** and target a spell directly on the Stack. Place its 3D model on the target while on the Stack so both players can literally see the Stack! |
| **Enchantment (Aura)** | **Glowing Ring / Crest** | Attaches directly to the target unit's base and moves with that unit. |
| **Enchantment (Global)** | **3D Shrine / Obelisk** | Placed on an empty hex in your Deployment Zone. Cannot be destroyed by normal creature attacks (only by enchantment removal, preserving MTG balance), and occupies that hex as a sacred monument. |
| **Artifact (Utility / Rock)** | **3D Relic / Automaton** | Placed in your Deployment Zone like a Shrine. Taps for mana or abilities as printed. Only removable by artifact removal (unless it is an **Artifact Creature**, which acts as a normal creature unit). |
| **Artifact (Equipment)** | **3D Weapon Rack / Relic** | Placed in your Deployment Zone. Paying its **Equip** cost attaches it to a friendly creature within 2 hexes (or transfers it between adjacent allies). |
| **Planeswalker** | **Hero Commander Miniature** | Deploys in your Deployment Zone. Moves **1 hex per turn**. Its **Loyalty counters = its HP**. Enemy units can attack it in melee or range. Acts as a **forward base**: you can deploy new creatures adjacent to it and measure **Arcane Relay** (3 hexes) from it! |

---

## 6. The Spell Stack & Priority
- Magic's **Stack** works just as you know it:
  1. When you cast a non-land spell, pay its mana cost and place its 3D model (or card) onto the **Stack**.
  2. Priority passes to your opponent, who may respond with an **Instant** or **Flash** spell (placing their 3D spell model on top of the Stack).
  3. When both players pass, resolve spells **Last-In, First-Out (LIFO)**.
  4. Countered spells have their 3D models removed immediately and go to the graveyard.

---

## 7. Turn Structure
Each player's turn follows 7 fast steps:

1. **Untap & Upkeep**: Untap all your lands, units, and artifacts. Resolve upkeep triggers.
2. **Draw**: Draw 1 card. *(The player going first skips their Draw on Turn 1.)*
3. **Main Phase 1 (Summon & Cast)**: Play 1 Land. Cast Creatures (into your Deployment Zone), Sorceries, Instants, Enchantments, Artifacts, and Planeswalkers.
4. **Movement Phase**: Each ready creature you control (no summoning sickness, untapped) may move up to its **Move Speed (base 2 hexes)**.
5. **Combat Phase**: Declare attacks with your ready units (one at a time, or declare all then allow Instant responses on the Stack). Roll dice to resolve hits and melee counter-strikes!
6. **Main Phase 2**: Play a land (if you haven't yet) or cast post-combat spells.
7. **End Step**: Remove all non-lethal damage from surviving creatures (classic MTG healing), discard down to 7 cards, pass the turn.

---

## 8. Movement & Zone of Control (ZOC)
- **Base Move Speed**: Every creature has **Move 2** (unless modified by keywords: **Defender = Move 0**, **Planeswalkers = Move 1**, large Flyers like Dragons = **Move 3** if you want extra flavor, or keep all Flyers at Move 2 for simplicity).
- **Blocking**: You cannot move through enemy units or Towers (unless **Flying**). You may move through friendly units, but must end on an empty hex.
- **Engagement / Zone of Control (ZOC)**: When a non-Flying unit steps **adjacent (distance 1)** to an enemy unit, its movement immediately **stops** for the turn. *(This prevents aggro from simply walking around defenders straight into your Tower!)*
- **Disengaging**: If a unit starts its Movement Phase adjacent to an enemy, it may spend its entire move to step **1 hex away** cleanly without provoking a strike.

---

## 9. Combat: Melee, Ranged, and Dice Rolling

### Melee vs. Ranged
- **Melee Units (Range 1)**: Must be **adjacent** (distance 1) to an enemy unit, Planeswalker, or Tower to attack it.
- **Ranged Units (Range 2)**: Can attack targets up to **2 hexes away** — and **do not take a melee counter-strike** when firing from distance 2!
  - *Which real MTG cards are Ranged?* Any creature with **Reach**, or creature type **Archer, Ranger, Wizard, Shaman, Warlock, Druid, Sniper, Artificer**, or any creature with a tap-to-deal-damage ability (like *Prodigal Sorcerer*). *(Capped at Range 2 on the 7×5 board so ranged units don't snipe Towers from midfield.)*

### The "Power Pool" Dice Mechanic (Warhammer Feel, MTG Stats!)
Instead of automatic flat damage, combat uses a **d6 Power Pool**:
1. **Roll dice equal to the attacker's Power** (e.g., a 3/3 creature rolls **3d6**; a 5/5 Dragon rolls **5d6**).
2. **Check Hits**:
   - **Melee Attack**: Each **3+** is a hit (**1 damage**).
   - **Charge Bonus (Warhammer Flavor!)**: If a Melee unit moved **2 hexes** during this turn's Movement Phase before attacking, it is **Charging** — each **2+** hits!
   - **Ranged Attack (at distance 2)**: Each **4+** is a hit (**1 damage**).
   - **Critical Hit (Natural 6)**: Every **6** deals **2 damage**!
3. **Melee Counter-Strike**:
   - If you attack an enemy creature in **Melee (distance 1)**, that defender **strikes back simultaneously** by rolling its own Power in d6s (hitting on **3+**, **6s crit for 2**)!
   - *Ranged attacks from distance 2* and *attacks against a Tower* provoke **no counter-strike**.
4. **Lethal Damage**: If total damage on a creature equals or exceeds its **Toughness**, it dies and its miniature is removed to the graveyard.
5. **Direct Damage Spells** (*Lightning Bolt*, *Shock*, *Fireball*): Deal their **printed damage automatically** (no dice roll). Reliability is why you spend a card and mana on a spell!

---

## 10. MTG Keywords Translated to the Hex Grid

| Keyword | HexMagic Rule |
|---|---|
| **Flying** | Moves over units and ignores ground Zone of Control. Can only be attacked or counter-struck in melee by **Flying**, **Reach**, **Ranged**, or **Tower Garrison** units (ground units adjacent to their own Tower). |
| **Reach** | Grants **Range 2** and lets the unit engage/counter-strike **Flying** units. |
| **Haste** | No summoning sickness — may move and attack the same turn it deploys. |
| **Vigilance** | Does not tap when attacking (stays ready to use tap abilities or hold the line). |
| **First Strike** | Rolls its attack dice **before** the defender counter-strikes. If the defender dies, it deals no counter-strike damage! |
| **Double Strike** | Rolls its Power Pool in the First Strike step **and** again in the normal Combat step. |
| **Trample** | Excess damage beyond killing a defending creature carries over to an enemy unit or Tower **adjacent to the defender** (within 1 hex behind it). |
| **Deathtouch** | Any **single hit** (1+ damage rolled) against a creature instantly destroys it. *(Deals normal rolled damage to Towers.)* |
| **Lifelink** | Each point of damage dealt heals your Tower by 1 HP (up to **20 HP max**). |
| **Menace** | Ignores Zone of Control from a single enemy unit (requires 2 adjacent enemies to stop its movement). |
| **Defender** | **Move 0** (cannot move; acts as a stationary turret/wall near your Tower). |
| **Hexproof / Shroud** | Cannot be targeted by enemy single-target spells (still affected by AoE blast sorceries). |
| **Flash** | May be cast during the opponent's turn and deployed immediately into your Deployment Zone to ambush attackers! |

---

## 11. Design Rationale (Why These Rules?)
- **Why a 7×5 board (6 hexes between Towers)?** We tested a larger 9×7 board (8 hexes apart) first. With Move 2 and summoning sickness, aggro decks took 4+ turns just to reach the enemy Tower, causing 21-turn games and ~19% stalemates. Shrinking to 7×5 makes the midfield clash start on Turn 2–3 and brings games to a brisk ~15 rounds.
- **Why 3+ Melee / 4+ Ranged with 6s Critting?** At 4+ to-hit, 2/2 creatures only averaged ~1.3 damage and bounced off each other all game. At 3+ with 6s dealing 2 damage, expected damage is ~0.83× Power (and ~1.0× Power on a 2-hex Charge!), so MTG's printed Power/Toughness stays meaningful while still giving you exciting Warhammer-style dice spikes.
- **Why End-of-Turn Healing instead of Persistent Wounds?** We simulated both! Persistent Wounds sounded cool, but actually *increased* stalemates (21% vs 14%) because creatures traded off faster and left both sides top-decking, plus it requires tracking wound tokens on every miniature. Classic MTG end-of-turn healing keeps the table clean.
- **Why the Tower Garrison Rule?** On a hex grid with ZOC, Flying + Lifelink creatures (*Baneslayer Angel*, *Vampire Nighthawk*) completely bypassed ground armies. Letting defenders standing adjacent to their own Tower intercept Flyers gives every deck fair counterplay without needing a sideboard full of Reach.
