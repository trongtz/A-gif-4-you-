# STATE

## Now
Spec V1 written: docs/specs/261208-real-letters-launch.md (real multi-user letters on Supabase + Vercel; P1 write/moderate/gift, P2 social). Status: proposed, 0 open clarifications.
Next: /agl-plan from that spec. Risk gates ahead: owner auth, Supabase/Vercel setup + secrets, first migration.

## Backlog
- Christmas World homepage — done (plans/261208-0007-christmas-world-homepage).
- Gotcha: scripted edits with Python on Windows write CRLF unless newline='' is passed; the repo is LF.
- Perf rule: no requestAnimationFrame loops and no animation inside <img> SVGs; animate transform/opacity only. A rAF tick forces a style pass over every CSS animation. Headless Playwright renders on SwiftShader unless launched with --enable-gpu --use-angle=d3d11; measure compositor draws, not rAF gaps.
- Real letters launch (Supabase + Vercel) — spec V1 proposed (docs/specs/261208-real-letters-launch.md); event window 10–26/12/2026.

last_commit: see `git log -1`
