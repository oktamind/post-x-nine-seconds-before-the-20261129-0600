// Entry for make.fun "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600, Node 22, standard library only).
//
// The entry itself is the X post: a 10-second vertical video about the final
// seconds before a contest closes — entries landing, the scoreboard settling,
// the moment it locks — ending on make.fun's referral end card with our
// referral code. The post was published from @oktamind as a native video,
// its text carrying @makefunai, the bounty link and our play code.
// The house reads the post's views and interactions from X; nothing this
// program writes is scored. All this program has to do is hand the house
// POST.json, the post's address, at /output/POST.json.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_PATH = join(BOT_DIR, 'POST.json');

// The post must be a real X status address, id digits only — a placeholder
// or a mistyped URL would make the gate refuse the entry, so fail loudly
// here instead of shipping a bad file. The object must hold exactly one
// key, the url: anything else in POST.json is a mistake, not metadata.
const raw = readFileSync(POST_PATH, 'utf8');
const post = JSON.parse(raw) as { url?: unknown };
if (Object.keys(post).length !== 1 || typeof post.url !== 'string' || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(post.url)) {
  console.error(`POST.json does not name an X post address: ${JSON.stringify(post.url)}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(POST_PATH, join(OUTPUT_DIR, 'POST.json'));
console.log(`POST.json copied: ${post.url}`);
