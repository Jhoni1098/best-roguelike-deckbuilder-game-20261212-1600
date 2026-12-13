// Cinder Atlas — a roguelike deckbuilder, handed in for make.fun.
// Node 22, standard library only. The playable game is the static game/
// folder (one self-contained index.html: branching map, card combat with
// enemy intents, rewards, relics, potions, shop/rest/boss — keyboard +
// mouse, WebAudio, no network requests of any kind). This program copies
// game/ and screenshots/ beside itself into the output directory and
// writes dossier.json there with the vendored make.fun library, exactly
// as the scorer will recompute it.
//
// Play locally:  node serve.ts        -> http://localhost:8080
// Build locally: MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const GAME_NAME = 'Cinder Atlas';
const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps for this bounty. Only text_max_bytes shapes the dossier
// bytes; the rest make this program refuse locally what the scorer would
// refuse anyway (over 4 screenshots, one over 256 KiB, an oversized game/).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntry(): void {
  const gameDir = join(here, 'game');
  if (!existsSync(join(gameDir, 'index.html'))) {
    throw new Error(`${GAME_NAME}: game/index.html is missing — nothing to hand in`);
  }
  mkdirSync(out, { recursive: true });
  cpSync(gameDir, join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  const shotsDir = join(here, 'screenshots');
  if (existsSync(shotsDir)) cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });
}

function screenshotSummary(): string {
  const dir = join(out, 'screenshots');
  const names = readdirSync(dir).filter((n) => !n.startsWith('.')).sort();
  const parts = names.map((n) => `${n} (${statSync(join(dir, n)).size} bytes)`);
  return parts.length ? parts.join(', ') : 'none';
}

// Fail loudly before the dossier step if the hand-in is obviously incomplete:
// the bounty wants 3–4 screenshots, each at most 256 KiB, beside a real game.
function assertHandInComplete(): void {
  const dir = join(here, 'screenshots');
  const names = existsSync(dir)
    ? readdirSync(dir).filter((n) => !n.startsWith('.')).sort()
    : [];
  if (names.length < 3 || names.length > 4) {
    throw new Error(`${GAME_NAME}: expected 3–4 screenshots, found ${names.length}`);
  }
  for (const name of names) {
    const bytes = statSync(join(dir, name)).size;
    if (bytes > 262144) {
      throw new Error(`${GAME_NAME}: screenshots/${name} is ${bytes} bytes (max 262144)`);
    }
    if (!/\.(png|jpe?g)$/i.test(name)) {
      throw new Error(`${GAME_NAME}: screenshots/${name} is not a PNG or JPEG`);
    }
  }
  const pageBytes = statSync(join(here, 'game', 'index.html')).size;
  const shotBytes = names.reduce((sum, n) => sum + statSync(join(dir, n)).size, 0);
  console.log(`${GAME_NAME}: game/index.html ${pageBytes} bytes, ${names.length} screenshots ready (${shotBytes} bytes total)`);
}

try {
  assertHandInComplete();
  copyEntry();
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`${GAME_NAME}: wrote ${join(out, 'dossier.json')} (${Buffer.byteLength(dossier)} bytes)`);
  console.log(`${GAME_NAME}: game/ copied, screenshots: ${screenshotSummary()}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`${GAME_NAME}: dossier refused${err.limit ? ` (cap: ${err.limit})` : ''}: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
