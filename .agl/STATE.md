# STATE

## Now
Building plans/261208-0212-real-letters-launch/plan.md (/agl-build auto, approved "2 go" 2026-12-08). P1 checkpoint reached: T0–T10 done (T4 signed off 2026-12-08). P2 checkpoint reached (T11–T16 done); T17 done. STOPPED at T18 (risk: secrets/deploy/irreversible) — owner at the keyboard; hard stop at T18. Local owner: owner@wish-tree.local / local-owner-password (seed, needs db:reset).
Prereq: Docker Desktop running (local Supabase stack). Hard stops: T4 (auth), T18 (secrets/deploy/irreversible).

## Backlog
- Christmas World homepage — done (plans/261208-0007-christmas-world-homepage).
- Gotcha: scripted edits with Python on Windows write CRLF unless newline='' is passed; the repo is LF.
- Perf rule: no requestAnimationFrame loops and no animation inside <img> SVGs; animate transform/opacity only. A rAF tick forces a style pass over every CSS animation. Headless Playwright renders on SwiftShader unless launched with --enable-gpu --use-angle=d3d11; measure compositor draws, not rAF gaps.
- Real letters launch (Supabase + Vercel) — spec V1 proposed (docs/specs/261208-real-letters-launch.md); event window 10–26/12/2026.

last_commit: see `git log -1`
