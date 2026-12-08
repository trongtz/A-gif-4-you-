# STATE

## Now
LAUNCHED 2026-12-08: plan complete (T0–T18 ✅). Production https://wish-tree-nu.vercel.app (Supabase wish-tree-prod wdmpyaxbfxamugynwfbn); staging wish-tree-staging wdnttpcmwofbsvjmiwae = Vercel Preview. CI on GitHub (trongtz/A-gif-4-you-), CD via Vercel Git. Season opens 10/12 00:00 HCM. Cloud passwords + owner logins + Vercel bypass in git-ignored .env.cloud.
Since launch: letters unlimited per day, anti-script guard 30/min; CLI linked to staging by default. 2026-12-08: production season opened early (from 14:54 HCM, owner request); /admin password change; Vercel Web Analytics added (owner enables it in the dashboard). No donations (owner decision).

## Backlog
- Christmas World homepage — done (plans/261208-0007-christmas-world-homepage).
- Gotcha: scripted edits with Python on Windows write CRLF unless newline='' is passed; the repo is LF.
- Perf rule: no requestAnimationFrame loops and no animation inside <img> SVGs; animate transform/opacity only. A rAF tick forces a style pass over every CSS animation. Headless Playwright renders on SwiftShader unless launched with --enable-gpu --use-angle=d3d11; measure compositor draws, not rAF gaps.
- Real letters launch (Supabase + Vercel) — spec V1 proposed (docs/specs/261208-real-letters-launch.md); event window 10–26/12/2026.

last_commit: see `git log -1`
