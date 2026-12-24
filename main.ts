// EMBERVALE — the program that hands the game in.
//
// Node 22, standard library only. It takes this repository's game/
// (plain static files: game/index.html and its ES modules, three.js
// vendored under game/vendor/, nothing fetched over the network) and
// screenshots/, copies both into the output directory, and writes
// output/dossier.json with the kit's vendored library — the summary
// the judge reads.
//
// Try the game first with `node serve.ts`, then open
// http://localhost:8080. Outside the grader's container the output
// directory comes from MAKEFUN_OUTPUT_DIR, standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

// Where this file lives, and where the entry goes.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const at = (rel: string) => join(outDir, rel);

// The scorer's caps, in the same units buildDossier expects: the game
// stays under 993 files and 48 MiB, the screenshots under 4 files of
// 256 KiB each, and the dossier text under 160 KiB. An entry this
// program writes fits them all.
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'game'), at('game'), { recursive: true });
mkdirSync(at('screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), at('screenshots'), { recursive: true });
}

writeFileSync(at('dossier.json'), buildDossier(outDir, DOSSIER_LIMITS));
