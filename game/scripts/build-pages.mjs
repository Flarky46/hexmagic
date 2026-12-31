// Build the game and copy the result into the repository root for GitHub Pages.
// This only changes local files. It does not commit or push.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";

const gameDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const root = path.resolve(gameDir, "..");
const dist = path.join(gameDir, "dist");

if (path.basename(gameDir) !== "game" || !fs.existsSync(path.join(root, "game", "package.json"))) {
  throw new Error("Expected the development project to be in the repository's game/ folder.");
}

await build({ root: gameDir, configFile: path.join(gameDir, "vite.config.js") });

const builtIndex = path.join(dist, "index.html");
if (!fs.existsSync(builtIndex)) throw new Error("Build did not produce index.html.");

const rootAssets = path.join(root, "assets");
for (const p of [rootAssets, path.join(root, "index.html")]) {
  if (fs.existsSync(p) && fs.lstatSync(p).isSymbolicLink()) {
    throw new Error("Refusing to overwrite a symbolic link: " + p);
  }
}

// Replace only the generated site files. Leave godot/, kit/, docs/ and game/ alone.
fs.rmSync(rootAssets, { recursive: true, force: true });
fs.cpSync(path.join(dist, "assets"), rootAssets, { recursive: true });
fs.copyFileSync(builtIndex, path.join(root, "index.html"));
const nojekyll = path.join(root, ".nojekyll");
if (!fs.existsSync(nojekyll)) fs.writeFileSync(nojekyll, "");

console.log("Updated the built site in the repository root. Review with 'git status', then commit and push when ready.");
