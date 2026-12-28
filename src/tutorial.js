// Shardreach launch tutorial content (HexMagic).
// Keep this in sync with the in-game Quick Rules (index.html, #rules-modal).

export const TUTORIAL_STEPS = [
  {
    icon: "🏰",
    title: "Two Citadels, 20 HP each",
    text: "Your blue Citadel is at the bottom, Vex's red Citadel is at the top. Destroy the enemy Citadel to win.",
  },
  {
    icon: "✨",
    title: "Play Conduits, cast with Spark",
    text: "In a Main Phase, tap a Conduit in your hand to preview and play it (one Conduit per turn). Conduits give you Spark to deploy Champions and cast Surges or Rites.",
  },
  {
    icon: "💎",
    title: "Fight for the Wellsprings",
    text: "The two glowing crystal hexes on the flanks are Wellsprings. Hold one with a Champion at the start of your turn for +1 bonus Spark (up to +2 for both).",
  },
  {
    icon: "🛡️",
    title: "Deploy near your Citadel",
    text: "Deploy Champions onto a glowing empty hex within 2 hexes of your Citadel. New Champions are Unsettled until your next turn, unless they have Swift.",
  },
  {
    icon: "👣",
    title: "Move up to 2 hexes",
    text: "In the Move phase, tap one of your Ready Champions, then a glowing hex. Ground units stop for Lock-In when stepping next to an enemy; Soar and Blink bypass it.",
  },
  {
    icon: "⚔️",
    title: "Declare attackers",
    text: "In Combat, tap your Champions to declare attacks, then press Confirm Attackers. If nobody attacks, combat is skipped.",
  },
  {
    icon: "🛡️",
    title: "Defender assigns blockers",
    text: "After attackers are confirmed, the defender can block. A blocked attack hits the blocker instead of its target. When Vex attacks, you choose the blocks.",
  },
  {
    icon: "🎲",
    title: "3D battle dice & Shatters",
    text: "Each fight zooms in and rolls 1d6 per Might. Melee hits on 3+, a 2-hex Charge hits on 2+, and Volley shots hit on 4+. Every 6 is a Shatter for 2 damage.",
  },
  {
    icon: "🔁",
    title: "You're ready for Shardreach!",
    text: "Each turn goes Main 1 → Move → Combat → Main 2, then Vex takes a turn. Pick any of the 5 mono-faction Orders from Decks, or replay this tutorial anytime.",
  },
];

export const TUTORIAL_SEEN_KEY = "hexmagic.tutorialSeen";
