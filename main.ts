// Nine seconds before the deadline — make.fun entry (Node 22, stdlib only).
//
// The entry is the X post itself, so this program has one job: hand the
// post's address to the grader. It reads POST.json from the repository
// root and writes it unchanged into /output, where the gate reads it and
// the house's counts of the post. Nothing else is written; the video, the
// post and its counts are all read from X by the house.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const repoRoot = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });

let post: Buffer;
try {
  post = readFileSync(join(repoRoot, 'POST.json'));
} catch (err) {
  console.error(`POST.json not found in ${repoRoot}: ${(err as Error).message}`);
  process.exit(1);
}

writeFileSync(join(outDir, 'POST.json'), post);

// Same bytes in, same bytes out, every run: the grader runs this twice
// and the two runs must write identical output.
