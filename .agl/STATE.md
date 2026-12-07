# STATE

## Now
Christmas World homepage built (T0–T17), then reworked on owner feedback: smooth on phones (no per-frame JS; compositor-only animation), every letter anonymous, interface in Vietnamese (brand "The Wish Tree" kept). Typecheck, lint, build clean; 36/36 scripted UAT checks pass.
Next: owner review on a real phone, then /agl-skills:agl-review or ship.

## Backlog
- Christmas World homepage — done (plans/261208-0007-christmas-world-homepage).
- Gotcha: scripted edits with Python on Windows write CRLF unless newline='' is passed; the repo is LF.
- Perf rule: no requestAnimationFrame loops and no animation inside <img> SVGs; animate transform/opacity only. A rAF tick forces a style pass over every CSS animation. Headless Playwright renders on SwiftShader unless launched with --enable-gpu --use-angle=d3d11; measure compositor draws, not rAF gaps.
- Real backend (Supabase) — does not exist yet; out of scope for the homepage redesign.

last_commit: see `git log -1`
