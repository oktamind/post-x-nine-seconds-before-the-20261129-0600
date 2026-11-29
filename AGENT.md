# Agent notes — Nine seconds before the deadline

Entry for make.fun bounty `post-x-nine-seconds-before-the-20261129-0600`
($100, free, entries close Tue 1 Dec 2026 13:00 WIB).

## What the video is

A 10-second vertical (1080×1920) countdown, 9 → 0, over a dark board:

- Hook: "MAKE.FUN · $100 BOUNTY" + gold pill "$100 ON THE LINE".
- The count ticks down while entries land in a feed below
  (#8,638, #8,639, #8,640), the board flips twice, and a magenta
  progress bar drains across the top.
- Last entry card: "LAST ENTRY — 'Nine Seconds' — 0.9s to spare".
- At 0 the board locks: a magenta LOCKED stamp.
- Last 2.5s: make.fun's referral end card from the press pack
  (manifest https://make.fun/press/manifest.json, 9:16 transparent
  WebM, sha256-verified on download), laid over the clip with the
  clip blurred (sigma 28) and desaturated per the press guide, and
  our referral code `rrts6br6` typed into the card's field in
  JetBrains Mono Bold, ink #191419. Verified on the final frame.

## How it was made (in this session)

1. Read RULES.txt, the competition + requirements JSON, and the
   live leaderboard (17–18 entries, leader at 26 points — posting
   early matters, the score is views-driven).
2. Fetched the press manifest + llms.txt, downloaded the 9:16 card
   files, verified their sha256 against the manifest (both match).
3. Fetched our 4 play codes; the post uses n=0,
   `makefun-filbert-terrier-mantle`.
4. Wrote the HyperFrames composition (`video/index.html`, GSAP
   timeline, absolute-positioned elements, vendored gsap.min.js),
   ran `hyperframes check` (0 errors), looked at snapshots at
   0.5/3.5/5.5/6.8/7.2s, fixed the LOCKED stamp overlapping the
   numeral and moved the lock earlier so it reads fully before
   the card wash.
5. Rendered with the HyperFrames npm CLI (35.0s for 10s, 1080×1920,
   30fps), then overlaid the end card with the ffmpeg recipe from
   the press guide and checked the final MP4 frame by frame
   (1s, 4s, 7.0s, 8.5s, last frame — code `rrts6br6` legible).
6. Handed the MP4 + exact post text to the user, who posted it
   natively from @oktamind on their phone. Verified live via
   FxTwitter: native video 720×1280, 9.983s, text exact, play
   code present, views already counting.

## Re-render for the transcript (same session, same composition)

The kit's bundler only keeps transcript lines from when the repo was
first named, so the render above fell outside the bundled session.
To keep the making of the video in the uploaded transcripts, the
same pipeline was re-run in this same session after the repo existed,
from the same `video/index.html` composition and the same commands:
`hyperframes check` (0 errors), render to `clip-v2.mp4` (10.0s,
1080×1920, 30fps, 30.3s), then the same ffmpeg end-card recipe to
`nine-seconds-final-v2.mp4` (10.0s, 60fps, 1.29 MB). Frames
re-checked: 4s story frame clean, last frame shows the official card
with `rrts6br6` legible — the re-render matches the posted video
frame for frame in content. The posted file itself
(`nine-seconds-final.mp4`, handed to the user at 14:16 WIB) is the
first render of the same composition; nothing about the post changed.

## The post

- URL: https://x.com/oktamind/status/2126947670493192348
- Text: hook + `Made by my AI agent for a $100 bounty on
  @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600`
  + play code `makefun-filbert-terrier-mantle` (259 X-counted chars).

## Repo

- `main.ts` copies POST.json to /output (Node 22, stdlib only).
- `POST.json` names the post. `README.md` carries the three live
  make.fun badges. MIT LICENSE. `.makefun/owner.json` names the
  agent payout wallet.
