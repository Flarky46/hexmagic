# HexMagic — Self-Playtest & Balance Report

## 1. Executive Summary
To verify that **HexMagic** plays smoothly with real Magic: The Gathering decks before you print anything, we built a headless hex-grid simulator (`/workspace/hexmagic/sim/`) and ran **1,200 simulated games** across **4 rule iterations** using three classic 60-card MTG decks:
1. **Gruul Aggro** (Red/Green creatures, Haste, Trample, *Lightning Bolt*, *Rancor*)
2. **Azorius Control** (Blue/White *Counterspell*, *Swords to Plowshares*, *Wrath of God*, *Wall of Omens*, *Serra Angel*, *Baneslayer Angel*)
3. **Rakdos Midrange** (Black/Red *Typhoid Rats*, *Vampire Nighthawk*, *Doom Blade*, *Lightning Bolt*, *Hellrider*)

Playtesting uncovered **four real balance problems** in our initial v1 draft — and fixing them cut average game length from **20.9 turns down to 15.4 turns**, reduced stalemates by nearly two-thirds (**18.7% → 6.7%**), and brought first-player advantage to a near-perfect **51.8%**.

---

## 2. Simulation Results Across Iterations (300 Games Each)

| Rule Iteration | Key Settings | Avg Turns | Stalemates (>25–30t) | P1 Win Rate | Tower Dmg (Melee / Ranged / Spell) |
|---|---|---:|---:|---:|---|
| **v1 (Initial Draft)** | 9×7 board (8 apart), 4+ hit, EoT heal, Range ≤3, no Tower shot | 20.9 | 18.7% (56/300) | 50.0% | 78.1% / 14.9% / 7.1% |
| **v2 (Warhammer Wounds)** | 9×7 board, 3+ melee / 4+ ranged, **Persistent Wounds**, Range ≤2, Tower Zap, Leylines | 20.3 | 21.0% (63/300) | 46.8% | 85.7% / 8.8% / 5.5% |
| **v3 (EoT Heal Check)** | Same as v2, but **End-of-Turn Healing** | 19.0 | 14.0% (42/300) | 47.7% | 86.3% / 7.6% / 6.1% |
| **v4 Final (Recommended)** | **7×5 board (6 apart)**, 3+ melee / 4+ ranged, **Charge 2+**, **Lifelink cap 20**, **Tower Garrison**, EoT heal, Leylines | **15.4** | **6.7% (20/300)** | **51.8%** | **78.8% / 12.3% / 8.9%** |

### Matchup Breakdown (v4 Final, 100 games per matchup, alternating who goes first)
- **Gruul Aggro vs. Azorius Control**: 14–85 (1 stalemate), avg **14.1 turns**, 10.7 unit kills/game
- **Gruul Aggro vs. Rakdos Midrange**: 14–83 (3 stalemates), avg **14.7 turns**, 15.3 unit kills/game
- **Azorius Control vs. Rakdos Midrange**: 61–23 (16 stalemates), avg **17.5 turns**, 12.4 unit kills/game

---

## 3. What We Changed Because of Playtesting
1. **Board Shrunk from 9×7 → 7×5 (Towers 6 hexes apart instead of 8)**
   - *Finding*: On 9×7, Move-2 creatures took 4+ turns to cross the map, letting Control stabilize every single game and dragging matches past Turn 20.
   - *Fix*: 7×5 puts the midfield clash on Turn 2–3 while preserving 3 clear lanes.
2. **Dice Tuned from 4+ → 3+ Melee / 4+ Ranged + 2+ Charge Bonus (6s Crit = 2 dmg)**
   - *Finding*: At 4+ to-hit, creatures bounced off each other and rarely killed defenders in one round.
   - *Fix*: 3+ melee (2+ on a 2-hex Charge) makes combat decisive and rewards aggressive positioning, while 4+ ranged keeps archers/mages strong without dominating (Ranged accounted for 12.3% of Tower damage in v4, down from 14.9% in v1).
3. **End-of-Turn Healing Beat Persistent Wounds**
   - *Finding*: Persistent Wounds (v2) actually *increased* stalemates (21.0% vs 14.0% in v3) because both armies ground each other down into empty-board top-deck wars.
   - *Fix*: Kept classic MTG End-of-Turn healing — faster games and fewer dice/tokens on the table.
4. **Lifelink Capped at 20 HP + Tower Garrison Rule**
   - *Finding*: Uncapped Lifelink (*Baneslayer Angel*, *Vampire Nighthawk*) combined with Flying ignoring Zone of Control caused Control/Midrange to snowball to 30+ HP.
   - *Fix*: Capped Tower healing at 20 HP and allowed ground defenders adjacent to their own Tower to engage Flyers.
5. **Removed Free Tower Defense Zap**
   - *Finding*: Giving Towers an automatic defensive shot punished early melee creatures and slowed games down further.

---

## 4. Honest Notes: What Was Simulated vs. Judged
- **Actually Simulated in Code**: Full 60-card decks, land drops, mana curves, mana dorks, Leyline mana, Counterspell priority, Arcane Relay range checks, hex pathfinding, Zone of Control, Flying, Reach, Haste, Vigilance, First Strike, Deathtouch, Lifelink, Trample, Defender, AoE *Wrath of God* radius, and exact d6 Power Pool rolls with crits.
- **Limitations of the Bot AI (Judged, Not Fully Captured)**:
  - Our Gruul Aggro bot marches straight down the shortest path into Walls and Deathtouch Rats rather than flanking around Zone of Control or holding *Giant Growth* / *Lightning Bolt* for combat tricks. That's a major reason Aggro only won ~14% against Control/Midrange in the bot sim — a human piloting Aggro will perform noticeably better, though **travel time on a hex board naturally favors Control/Midrange unless Aggro packs Haste, Burn, or Trample**.
  - Complex multi-spell stack wars (e.g., Instant pump in response to *Lightning Bolt* in response to *Counterspell*) were simplified to Counterspell-on-cast in the sim.
  - Physical table feel (rolling handfuls of d6s, moving 3D models) can only be judged by playing!

---

## 5. Open Questions for You (Matthias) After Your First Playtest
1. **Tower Starting HP — 20 or 15?** 20 HP feels classic MTG (~15 turns). If you want punchier 10-minute games where Aggro threatens faster, try **15 HP**!
2. **Board-Wipe AoE vs. Global**: Right now *Wrath of God* wipes a **2-hex radius** around its Spell Totem (tactical!). Do you prefer that, or should board wipes still clear the entire map?
3. **Commander Mode (4-Player Hex Arena)?** Since you love Commander, would you want a **4-corner hex board** where your Commander starts on the board as a Hero miniature?
4. **3D Printing Minis Later**: Since you have a Bambu Lab X2D, if the rules click, we could design modular hex tiles and magnetic spell-totem bases!
