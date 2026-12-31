# Shardreach

**Shardreach** (formerly **HexMagic**) is a dark-fantasy card game played on a 3D hex board. You play cards, move your Champions across the battlefield, and try to destroy the enemy Citadel. It's a browser game built with [Three.js](https://threejs.org/), [Vite](https://vite.dev/), and plain JavaScript modules. There are 80 cards across five factions: **Solari**, **Tideborn**, **Hollow**, **Cinder**, and **Verdant**.

- **Play it:** [Shardreach playtest](https://flarky46.github.io/hexmagic/)
- **Rules:** see [How to play](#how-to-play) below, press **How to Play** on the start screen, or open **Rules** in the game menu.
- **Design doc:** [docs/CARDSET.md](docs/CARDSET.md) covers the setting, keywords, factions, and full deck lists.

You mostly play against **Vex**, the AI opponent. There's also a two-player hotseat mode for passing one device back and forth. Online multiplayer isn't implemented.

> **Heads up for collaborators:** this repository has no license yet. You're welcome to look around, but please ask Matthias Staley before reusing or redistributing the code or art. See [License](#license).

## Quick start

You'll need [Git](https://git-scm.com/), a modern browser with WebGL, and Node.js with npm. Node.js **22 or newer** is recommended. Vite 6 also supports Node 18.0+ and 20.0+ (check with \`node --version\`).

\`\`\`bash
git clone https://github.com/Flarky46/hexmagic.git
cd hexmagic/game
npm install
npm run dev
\`\`\`

If you forked the repo, use your fork's URL in \`git clone\`.

Open the local address Vite prints, usually \`http://localhost:5173/\`. Saved changes reload in the browser automatically.

Other commands, all run from \`game/\`:

| Command | What it does |
|---|---|
| \`npm ci\` | Installs the exact dependency versions in \`package-lock.json\`. |
| \`npm run dev\` | Starts the development server. |
| \`npm run build\` | Builds the production game into \`game/dist/\`. |
| \`npm run preview\` | Serves the last \`game/dist/\` build at \`http://127.0.0.1:4173/\`. |
| \`npm run build:pages\` | Builds and copies the new build into the repository root for GitHub Pages. This doesn't commit or push. |

The project uses relative paths (\`base: "./"\` in [game/vite.config.js](game/vite.config.js)), so the build works at \`/hexmagic/\`, under a differently named fork, or at the root of a site.

## How to play

1. Press **Start Game**, or **How to Play** for the tutorial. Use **Decks** to choose your faction and Vex's faction, or to start a hotseat game. Each faction has its own 40-card deck.
2. Destroy the enemy **Citadel**. Both start with 20 HP. You also lose if you need to draw and your deck is empty.
3. The battle takes place on a 37-hex board. Your Citadel is blue and, against Vex, is at the bottom; Vex's is red at the top.
4. Each turn goes **Main 1 → Move → Combat → Main 2**. Use the main action button to move to the next phase.
   - **Main phases:** Tap a card in your hand to preview and play it. You can play one **Conduit** per turn. Conduits give you **Spark**, which pays for other cards. Deploy Champions and Pillars on a highlighted empty hex within 2 hexes of your Citadel.
   - **Move:** Tap one of your Ready Champions, then tap a highlighted hex. Most Champions move up to 2 hexes.
   - **Combat:** Tap your Champions to declare attacks, then press **Confirm Attackers**. The defender chooses blockers. If nobody attacks, combat is skipped.
5. Combat uses six-sided dice: one die per point of **Might**. Melee hits on 3+, or on 2+ after moving 2 hexes (a Charge). **Volley** shots hit on 4+. Every 6 is a **Shatter** and deals 2 damage instead of 1.
6. A Champion that attacks becomes **Spent** until the start of your next turn, unless it has **Sentinel**. Spent Champions look gray and carry a **SPENT** label. Used Conduits turn sideways and dim in the Spark display above your hand.
7. Hold the two crystal **Wellsprings** on the sides of the board at the start of your turn for bonus Spark.

**Surges** are fast spells you can cast even during Vex's turn. The menu also has Undo, a battle log, sound controls, and a button to reset the camera.

## Repository map

The repository root is the published GitHub Pages site. **Edit the project in \`game/\`**, not the built files at the root.

\`\`\`text
hexmagic/
├── index.html              Built game served by GitHub Pages
├── assets/                 Built JavaScript, CSS, and card images
├── .nojekyll               Tells GitHub Pages to serve files as they are
├── game/                   The development project — start here
│   ├── package.json        Dependencies and npm commands
│   ├── package-lock.json   Locked dependency versions
│   ├── vite.config.js      Vite configuration
│   ├── index.html          Source HTML for the game's interface
│   ├── lineup.html         Development-only viewer for 3D models
│   ├── scripts/            Script that copies a build into the repo root
│   └── src/                Game code, styles, and card art
│       └── assets/cards/   One WebP painting per card
├── docs/
│   └── CARDSET.md          Design doc for the current 80-card set
├── godot/                  Built web export of an old, abandoned Godot experiment
├── kit/                    Printable PDFs for the early tabletop version
├── RULES.md                Early tabletop rules using Magic: The Gathering decks
├── PLAYTEST_REPORT.md/.pdf Early simulation report for that tabletop version
├── .gitignore
└── README.md
\`\`\`

- **\`godot/\`** is kept so the old experiment can still be opened at [the Godot playtest](https://flarky46.github.io/hexmagic/godot/). Only the exported web build is here; the Godot project files aren't in this repository. It's no longer developed.
- **\`kit/\`** contains \`hex-board.pdf\` (a printable board) and \`quick-reference.pdf\` (a rules summary).
- **\`RULES.md\`, \`PLAYTEST_REPORT.md\` / \`.pdf\`, and \`kit/\`** come from the first HexMagic prototype. That version used a 7×5 board and Magic: The Gathering terminology. They're useful as history and for printing a tabletop prototype, but they don't match every current rule. For the current game, use the in-game rules, [docs/CARDSET.md](docs/CARDSET.md), and \`game/src/engine.js\`.
- **\`game/lineup.html\`** is an older developer page for looking at 3D figures. Open \`/lineup.html\` on the dev server. It still uses names from the early prototype and isn't included in production builds.

## Code tour

All of these files are in [game/src/](game/src/).

| File | What it does |
|---|---|
| \`engine.js\` | The rules engine. Defines the hex board and distances, turns and phases, playing cards, The Weave, movement, attacks, blocking, dice, and winning. \`HexMagicEngine\` holds the state of a match. |
| \`ai.js\` | Vex, the computer opponent. Scores units, attacks, deployment hexes, spell targets, and moves, and decides when to respond with Surges. \`runSmartAiStep\` runs one decision at a time. |
| \`cards.js\` | Factions, keyword descriptions, all 80 cards, and the five preset decks. Also builds decks and generates fallback SVG card art. |
| \`scene3d.js\` | The Three.js scene: camera, board, Citadels, unit placement, highlights, clicking hexes, battle close-ups, and 3D dice. |
| \`models.js\` | Builds the 3D figures from basic shapes. \`pickFigure\` chooses a figure for a card and \`buildFigure\` creates it. |
| \`atmosphere.js\` | The darker battlefield look: worn ground textures, scenery, stone fortresses, and ambient effects. |
| \`main.js\` | The user interface and game loop. Connects clicks and taps to the engine, renders the hand and HUD, runs Vex's turns, and coordinates battle animations. |
| \`narration.js\` | Compares the game state before and after each of Vex's actions and writes plain-language descriptions of what Vex did. |
| \`tutorial.js\` | The text and order of the tutorial steps. Keep it consistent with the Quick Rules (\`#rules-modal\`) in \`game/index.html\`. |
| \`audio.js\` | Music and sound effects, generated in the browser with the Web Audio API. There are no audio files. |
| \`cardArt.js\` | Imports the card paintings and maps each card name to its image. |
| \`sparkView.js\` | Lists the Spark sources shown above the hand: Conduits, Pillars, Wellsprings, and Sparkweavers. It only affects the display. |
| \`style.css\` | Interface styling, including card frames and phone and desktop layouts. |

The engine and AI still use some older internal names. For example, \`mana\` means Spark, \`playLand\` plays a Conduit, \`power\` and \`toughness\` are Might and Vitality, \`tapped\` means Spent, \`stack\` is The Weave, and \`tower\` means Citadel.

## Adding or editing a card

All cards are in the \`RAW_CARDS\` array in [game/src/cards.js](game/src/cards.js). For example:

\`\`\`js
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
}
\`\`\`

| Field | Meaning |
|---|---|
| \`name\` | Unique card name. Also the key used for artwork. |
| \`faction\` | \`Solari\`, \`Tideborn\`, \`Hollow\`, \`Cinder\`, or \`Verdant\`. Decides which deck the card goes into. |
| \`type\` | \`conduit\`, \`champion\`, \`surge\`, \`rite\`, \`pillar\`, or \`boon\`. |
| \`cost\` | Spark cost. |
| \`count\` | Number of copies in that faction's deck. |
| \`power\`, \`toughness\` | Champion Might and Vitality. |
| \`move\`, \`range\` | Movement and attack range, in hexes. |
| \`keywords\` | Lowercase keyword keys from \`KEYWORDS_INFO\`, such as \`soar\`, \`swift\`, or \`sentinel\`. |
| \`figure\` | 3D model, such as \`warrior\`, \`knight\`, \`wizard\`, \`archer\`, \`dragon\`, or \`wolf\`. See \`buildFigure\` in \`models.js\`. |
| \`effect\` | Spell or ability for non-Champion cards, such as \`pump\`, \`burn\`, \`draw\`, or \`anthem\`. Extra fields like \`dmg\`, \`bonus\`, \`bonusT\`, and \`radius\` set the numbers. |
| \`text\`, \`flavor\` | Rules text and flavor text shown on the card. |

To change an existing card, edit its numbers or text and save. Update \`text\` yourself when you change the mechanics, because the displayed text is written by hand.

To add a card:

1. Copy an existing card that's similar to the one you want, paste it into \`RAW_CARDS\`, and give it a unique name.
2. Adjust its stats. For a spell, reuse an existing \`effect\` and copy that spell's extra fields. Changing \`text\` alone doesn't change what a card does. New effects or keywords need to be implemented in \`engine.js\` (targeting is in \`getValidSpellTargets\`, and resolution starts in \`resolveTopOfStack\`), and you may want to teach Vex about them in \`ai.js\`. New keywords also need an entry in \`KEYWORDS_INFO\`.
3. Set \`count\`, and reduce another card's \`count\` in the same faction if you want to keep the deck at 40 cards.
4. Optionally add artwork (below). A card without artwork uses a generated SVG illustration.

### Card artwork

The current images are 512×384 WebP files in \`game/src/assets/cards/\`. To replace an image, overwrite the existing file. To add one for a new card, save it in that folder and edit [game/src/cardArt.js](game/src/cardArt.js):

\`\`\`js
import art80 from "./assets/cards/my_new_champion.webp";

// Add this entry inside CARD_ART:
"My New Champion": art80,
\`\`\`

If you rename a card, update its key in \`CARD_ART\` and anywhere else that uses the name, such as the \`conduit\` field in \`FACTIONS\`.

## Editing decks

Decks are built automatically from the cards. Every card goes into its faction's deck, with as many copies as its \`count\`. There are five decks with 16 different cards each and 40 cards in total. The guide at the bottom of the card list in \`cards.js\` creates \`PRESET_DECKS\`; an unknown card name passed to \`buildDeckFromList\` is skipped silently, so check spelling.

- To change how many copies are in a deck, change that card's \`count\`.
- To customize a deck more freely, assign a new list right after \`PRESET_DECKS\` is filled in:

  \`\`\`js
  PRESET_DECKS[FACTIONS.Solari.deckName] = [
    [16, "Solar Conduit"],
    [4, "Sunspire Recruit"],
    // ...the rest of the deck, as [copies, card name]
  ];
  \`\`\`

- The starting decks are \`DEFAULT_P1_DECK\` (Solari) and \`DEFAULT_P2_DECK\` (Cinder). The initial selections in the Decks dialog are the \`<option>\` elements of \`sel-p1-deck\` and \`sel-p2-deck\` in \`game/index.html\`. If you rename a deck in \`FACTIONS\`, update both selectors to match.

Update [docs/CARDSET.md](docs/CARDSET.md) too if you want the design doc to stay in sync. It's documentation only and isn't read by the game.

## Deploying your fork to GitHub Pages

GitHub Pages serves the built files from the root of the \`main\` branch. Changing the source in \`game/\` doesn't update the live site until you rebuild those files.

1. Click **Fork** on GitHub, then clone your fork.
2. Make your changes and run:

   \`\`\`bash
   cd game
   npm install
   npm run build:pages
   cd ..
   git status
   git add -A
   git commit -m "Update Shardreach and rebuild the site"
   git push
   \`\`\`

   \`build:pages\` replaces the root \`index.html\` and \`assets/\` and keeps \`godot/\`, \`kit/\`, \`docs/\`, and \`game/\`. Check \`git status\` before adding files if you have other changes you don't want to commit.

3. In your fork on GitHub, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select \`main\` and \`/(root)\`, and save.
4. After a minute or two, your game will be at \`https://<your-username>.github.io/<your-repo-name>/\`.

If you need to use a fixed path, you can change \`base\` in \`game/vite.config.js\` to something like \`"/hexmagic/"\`, but the default relative path works without changes. To serve the game from \`https://<your-username>.github.io/\`, the relative default works there too.

If you don't need the old Godot experiment, you can remove \`godot/\` from your fork to make it smaller.

## Glossary

| Term | Meaning |
|---|---|
| **Order / faction** | One of the five groups: Solari, Tideborn, Hollow, Cinder, and Verdant. |
| **Citadel** | A player's 20 HP stronghold. Destroy the enemy Citadel to win. |
| **Spark** | Energy used to play cards. It refreshes at the start of your turn. |
| **Conduit** | A resource card. Play one per turn in a Main phase for +1 Spark. |
| **Wellspring** | One of two crystal hexes on the sides of the board. Holding one with a Champion at the start of your turn gives +1 bonus Spark. |
| **Champion** | A unit deployed near your Citadel that moves and fights. |
| **Pillar** | A structure deployed on a hex, usually giving army-wide bonuses or extra Spark. |
| **Boon** | A spell that attaches to a Champion and changes it, for better or worse. |
| **Surge** | A fast spell that can be played at any time, including on the opponent's turn. |
| **Rite** | A spell that can only be cast during your Main phase when The Weave is empty. |
| **The Weave** | The chain of spells waiting to resolve. The last spell added resolves first. |
| **Signal Reach** | The range of most spells: within 4 hexes of your Citadel or 3 hexes of a friendly Champion. |
| **Might / Vitality** | Might is the number of dice a Champion rolls in combat. Vitality is how much damage it takes to defeat the Champion. |
| **Ready / Spent** | A Ready Champion can move, attack, and block. A Spent Champion can't do those things until it refreshes at the start of its owner's turn. |
| **Sentinel** | A keyword that lets a Champion attack without becoming Spent. |
| **Unsettled** | A newly deployed Champion. It can't move or attack until your next turn unless it has Swift. |
| **Lock-In** | A ground Champion stops moving when it steps next to an enemy. Soar and Blink get around this. |
| **Charge** | A melee attack after moving 2 hexes, which hits on 2+ instead of 3+. |
| **Shatter** | A roll of 6 on a combat die, dealing 2 damage. |
| **Citadel Garrison** | Ground Champions next to their own Citadel can block Soar Champions attacking it. |
| **Ashpile** | The discard pile for fallen Champions and resolved spells. |

The full list of keywords is in [docs/CARDSET.md](docs/CARDSET.md#3-hex-relevant-keywords) and in \`KEYWORDS_INFO\` in \`game/src/cards.js\`.

## License

Shardreach doesn't have a license yet. The repository is public so people can view and fork it, but that doesn't grant permission to reuse, redistribute, or sell the code or art. Please ask Matthias Staley first.

## Credits

- **Shardreach** is a game by Matthias Staley.
- **Card art** is original artwork generated with AI for Shardreach, with a separate painting for each of the 80 cards.
- **Music and sound effects** are synthesized in code.
- Built with [Three.js](https://threejs.org/) and [Vite](https://vite.dev/). Third-party libraries remain under their own licenses.
