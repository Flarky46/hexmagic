// HexMagic launch tutorial content.
//
// EASY TO UPDATE: the tutorial is just this list. To change the tutorial,
// edit, add, remove, or reorder entries below. Each step has:
//   icon  - a small emoji shown above the title
//   title - short heading
//   text  - one or two short sentences (keep it phone-friendly)
// The step counter, Back / Next / Skip buttons and the "replay from the menu"
// note are added automatically.
//
// Keep this in sync with the in-game Quick Rules (index.html, #rules-modal).

export const TUTORIAL_STEPS = [
  {
    icon: "🏰",
    title: "Two towers, 20 HP each",
    text: "Your blue tower is at the bottom, Vex's red tower is at the top. Destroy the enemy tower to win.",
  },
  {
    icon: "🌲",
    title: "Play lands, cast with mana",
    text: "In a Main Phase, tap a land in your hand to preview and play it (one land per turn). Lands give you mana to cast creatures and spells.",
  },
  {
    icon: "💎",
    title: "Fight for the Leylines",
    text: "The two glowing crystal hexes on the sides are Leylines. Have a creature standing on one at the start of your turn for +1 extra mana (up to +2 for both).",
  },
  {
    icon: "🛡️",
    title: "Deploy near your tower",
    text: "Cast creatures onto a glowing empty hex within 2 hexes of your tower. New creatures can't move or attack until your next turn, unless they have Haste.",
  },
  {
    icon: "👣",
    title: "Move about 2 hexes",
    text: "In the Move phase, tap one of your ready creatures, then a glowing hex. Most creatures move up to 2 hexes, and ground units stop when they step next to an enemy.",
  },
  {
    icon: "⚔️",
    title: "Declare attackers",
    text: "In Combat, tap your creatures to declare attacks, then press Confirm Attackers. If nobody attacks, combat is skipped.",
  },
  {
    icon: "🛡️",
    title: "Defender assigns blockers",
    text: "After attackers are confirmed, the defender can block. A blocked attack hits the blocker instead of its target. When Vex attacks, you choose the blocks.",
  },
  {
    icon: "🎲",
    title: "3D battle dice decide hits",
    text: "Each fight zooms in and rolls 1d6 per Power. Melee hits on 3+, a 2-hex charge hits on 2+, and ranged shots hit on 4+. Every 6 is a crit for 2 damage.",
  },
  {
    icon: "🔁",
    title: "You're ready!",
    text: "Each turn goes Main 1 → Move → Combat → Main 2, then Vex takes a turn. You can skip this tutorial anytime and replay it later from the menu (Tutorial).",
  },
];

export const TUTORIAL_SEEN_KEY = "hexmagic.tutorialSeen";
