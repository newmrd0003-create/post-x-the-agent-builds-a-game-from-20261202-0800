// SKY HOOK entrypoint (Node 22, standard library only).
// The entry is the X post itself: this program copies POST.json from the
// repository root to /output/POST.json, where the gate reads it. That is
// all the program has to do. Nothing it writes about the post is scored:
// the house reads the post's views and interactions from X itself.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

const src = join(BOT_DIR, 'POST.json');
let post: { url?: unknown };
try {
  post = JSON.parse(readFileSync(src, 'utf8')) as { url?: unknown };
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof post.url !== 'string' || !post.url.startsWith('https://')) {
  console.error('POST.json does not name an https post URL yet');
  process.exit(1);
}
// Byte-for-byte copy, so the grader's two runs write identical output.
copyFileSync(src, join(OUTPUT_DIR, 'POST.json'));
