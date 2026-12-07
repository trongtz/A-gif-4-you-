# Plan: Christmas World homepage

Source spec: docs/specs/261208-christmas-world-homepage.md

## Art direction (decided here, applied by every asset task)

**"Storybook nocturne."** Flat vector illustration with soft gradients and no outlines. Atmospheric perspective: far layers are bluer, lighter and lower-contrast; near layers are darker and richer. Warm gold appears only where light is emitted (tree lights, windows, star, lanterns), so the eye always returns to the tree. Snow is white with blue-violet shadows, never pure gray.

| Role | Colors |
|---|---|
| Sky | `#070f26` → `#14244f` → `#2a3d6e` (horizon haze) |
| Far forest / hills | `#3a5585`, `#2b4470` (bluish) |
| Mid forest | `#163a45`, `#1d4a4f` |
| Hero tree | `#0f3b33` → `#1f5c48`, snow caps `#e8f0fb` / shadow `#9fb2d8` |
| Warm light | `#ffd88a`, `#ffb24d`, glow `rgba(255,190,90,.35)` |
| Accents | berry `#b8323f`, rose `#d98a86`, ice `#9fd3e3`, gold `#e9c46a` |

Shared SVG rules: viewBox in whole pixels, a common light direction (upper-right moon, plus the tree as the warm source), shared gradient IDs prefixed per file to avoid collisions when inlined, and no `<script>`.

## Assumptions (correct now or I proceed with these)

1. **D1.** No backend exists, so "keep Supabase" = keep the current demo data module and local like/save state. Nothing is wired to a server.
2. **D4.** The sound toggle drives a soft Web Audio ambience (synthesized bells and wind, off by default). No audio files are added.
3. **Inline vs `<img>`.** Assets that animate internally (tree with lights, houses with windows, reindeer legs) are authored as SVG files in `public/assets/christmas/` and also mirrored as React components only where per-part animation needs DOM access. Pure backdrops are loaded with `<img>`/`next/image` `unoptimized`.
4. **Live verification** uses Playwright via `npx` (a temporary download; it is not added to `package.json`). If the owner declines it, the live rung becomes the owner checking the dev server.

## Phase 0: Setup

### T0. Safety net: initialize git and commit a baseline  `risk: irreversible-guard`
- acceptance: `git init`, a `.gitignore` covering `node_modules/`, `.next/` and `*.tsbuildinfo`, and one baseline commit of the current tree. `git status` is clean afterwards. **Needs owner OK** (creates a repo in their folder).
- covers: (enabler for revertability of every task)
- files: `.gitignore`
- depends: —

## Phase 1: Foundational (blocks all slices)

### T1. Split the stylesheet: keep feature CSS, drop dead homepage layers
- acceptance: `globals.css` keeps only base tokens, buttons/eyebrows, content panels, community, memories, write form, gift panel, modal, state panels and their responsive rules. Every `.one-screen`/`.tree-stage`/`.screen-*`-hero/`.asset-slot`/`.decoration-*`/`.discover-*` rule is gone. New scene styles live in `src/components/christmas/christmas-scene.css`, imported by `ChristmasScene`. Opening each panel (community, memories, write, gift, help) looks identical to before at 1440 and 375 widths.
- covers: AC-16
- files: `src/app/globals.css`, `src/components/christmas/christmas-scene.css`
- depends: T0

### T2. Shared motion primitives
- acceptance: one hook, `useAnimationFrame(cb, {enabled})`, that pauses on `document.hidden`, stops under reduced motion and cancels on unmount; one hook, `usePrefersReducedMotion()` (wraps `motion/react`'s `useReducedMotion`). Snow, stars, glow particles and reindeer all use them; no other rAF loop exists in `src/`.
- covers: AC-18, AC-19
- files: `src/components/christmas/hooks/useAnimationFrame.ts`, `src/components/christmas/hooks/usePrefersReducedMotion.ts`
- depends: T0

## Phase 2: Asset set (all [P])

### T3. Backdrop layers [P]
- acceptance: `sky-moon.svg`, `hills-far.svg`, `forest-far.svg` (snowy pines), `forest-mid.svg`, `ground-snow.svg` render seamlessly stacked at 16:9 and still compose when cropped to 9:19.5 (center-safe). Each is < 40 KB gzipped.
- covers: AC-1, AC-3
- files: `public/assets/christmas/sky-moon.svg`, `hills-far.svg`, `forest-far.svg`, `forest-mid.svg`, `ground-snow.svg`
- depends: T0

### T4. Village houses with chimneys [P]
- acceptance: `house-1.svg`, `house-2.svg` and `house-3.svg` have distinct silhouettes, snowy roofs, warm windows (window group id'd `windows` for glow) and a chimney whose top point is documented in the file for smoke placement.
- covers: AC-1, AC-10
- files: `public/assets/christmas/house-1.svg`, `house-2.svg`, `house-3.svg`
- depends: T0

### T5. Hero tree [P]
- acceptance: `christmas-tree.svg` has ≥5 tiers, snow-tipped branches, a trunk, and each tier as its own `<g id="tier-N">` so tiers can sway independently. `tree-star.svg` is separate. Light-bulb and ornament anchor points are exported as a coordinate list (`treeAnchors.ts`) in the tree's viewBox space.
- covers: AC-1, AC-2
- files: `public/assets/christmas/christmas-tree.svg`, `public/assets/christmas/tree-star.svg`, `src/components/christmas/treeAnchors.ts`
- depends: T0

### T6. Gifts, ornaments and small props [P]
- acceptance: `gift-1..5.svg` (cube, tall, flat, round hatbox, cube with a big bow; each a different color/ribbon combination), `ornament-gold|rose|ice|berry.svg`, `bell.svg`, `stocking.svg`. All share one highlight/shadow recipe.
- covers: AC-1, AC-2
- files: `public/assets/christmas/gift-*.svg`, `ornament-*.svg`, `bell.svg`, `stocking.svg`
- depends: T0

### T7. Reindeer and sleigh [P]
- acceptance: `reindeer-sleigh.svg` shows 4 reindeer + sleigh with a gift sack and reins, with leg groups (`legs-a`, `legs-b`) for a gallop cycle. It reads clearly at 180 px wide.
- covers: AC-1, AC-2
- files: `public/assets/christmas/reindeer-sleigh.svg`
- depends: T0

Then **update `ASSET_GUIDE.md`** to the new file list (in T7).

## Phase 3: Build

### T8. ChristmasScene with parallax layers
- acceptance: `ChristmasScene` stacks sky → stars → far hills → far forest → village → mid forest → tree → ground → snow, with depth-weighted pointer parallax via CSS variables (one listener, rAF-throttled, no React state). Parallax is off on `pointer: coarse` and with reduced motion. Decorative layers are `pointer-events: none`.
- covers: AC-3, AC-4, AC-20
- files: `src/components/christmas/ChristmasScene.tsx`, `christmas-scene.css`
- depends: T1, T2, T3, T4

### T9. TwinklingStars (canvas) + shooting star
- acceptance: a single canvas with ~120 stars (≈60 on mobile) on soft sine twinkles; a shooting star every 12–28 s with a fading tail. The canvas draws one static frame under reduced motion.
- covers: AC-9, AC-18
- files: `src/components/christmas/TwinklingStars.tsx`
- depends: T2

### T10. SnowfallCanvas rework
- acceptance: 3 depth tiers (far: small and slow; mid; near: large, fast, blurred via a pre-rendered blurred sprite rather than per-frame `filter`), gusting wind drift. The flake count scales with viewport area. Nothing renders under reduced motion.
- covers: AC-5, AC-18, AC-19
- files: `src/components/christmas/SnowfallCanvas.tsx`
- depends: T2

### T11. ChristmasTree, ChristmasLights, TreeOrnament, HangingGift
- acceptance: the tree is centered and takes ≥55% of the viewport height on all three breakpoints. Tiers sway ≤1.2° on staggered periods. `ChristmasLights` pulses bulbs from `treeAnchors` (2.4–5 s cycles; ~20% "hero" bulbs peak brighter). `TreeOrnament` is a `<button>` per message (hit area ≥ 32 px, focus ring, hover lift) that opens that message. 3–4 `HangingGift`s hang by a string from branch anchors and swing about the top pivot with per-gift period and amplitude. The radial glow plus a canvas of ~25 drifting light motes surrounds the tree.
- covers: AC-7, AC-8, AC-10, AC-12, AC-13, AC-17, AC-18
- files: `src/components/christmas/ChristmasTree.tsx`, `ChristmasLights.tsx`, `TreeOrnament.tsx`, `HangingGift.tsx`, `TreeGlow.tsx`
- depends: T5, T6, T8

### T12. FlyingReindeer + chimney smoke
- acceptance: a flight crosses in 9–12 s, then waits 25–45 s (first flight after ~6 s). Direction alternates, it bobs ±8 px, and legs gallop. It is only mounted while flying, `pointer-events: none`, and stays in the upper sky band above the title. Smoke is 3 soft CSS puffs per chimney, rising and fading. Neither appears under reduced motion.
- covers: AC-6, AC-10, AC-19, AC-20
- files: `src/components/christmas/FlyingReindeer.tsx`, `christmas-scene.css`
- depends: T7, T8

### T13. Homepage shell: header, hero, CTAs
- acceptance: the header shows logo, Home / Community / Memories (Home closes panels; the other two open the existing panels), wish count (= the module's message count, formatted) and sound toggle. The hero has the title and exact subtitle, and the CTAs Send a Wish → write panel and Open a Gift → gift panel. On mobile the header collapses to logo + count + sound + menu, and the CTAs are pinned bottom inside the safe area. `HomepageUI` is replaced (rename, not duplicated). `AssetSlot`, `assetManifest`, `BackgroundLayer`, `DecorationsLayer`, `SnowEffectsLayer`, the unused `Navbar`, `Footer` and `HomeWishes` are deleted after grep confirms no imports.
- covers: AC-11, AC-12, AC-14, AC-16, AC-17, AC-20
- files: `src/components/pages/SingleScreenExperience.tsx`, `src/components/pages/HomepageUI.tsx` → `src/components/layout/SiteHeader.tsx` + `src/components/pages/HeroActions.tsx`; deletions listed above
- depends: T8, T11

### T14. GiftOpeningAnimation (random gift)
- acceptance: Open a Gift shows a hero gift (art from T6). On click it shakes, the lid lifts, the ribbon unties, light bursts and sparkles spread, then the `MessageModal` reveals a **random** message, never the same one twice in a row. It handles empty and error states as before. Under reduced motion it cross-fades straight to the message. `GiftExperience` hosts `GiftOpeningAnimation`; no duplicate gift markup remains in CSS.
- covers: AC-15, AC-16, AC-17, AC-19
- files: `src/components/christmas/GiftOpeningAnimation.tsx`, `src/components/pages/GiftExperience.tsx`, `src/app/globals.css` (gift block)
- depends: T6, T1

### T15. Sound toggle (Web Audio ambience)
- acceptance: off by default. Turning it on starts a quiet synthesized ambience (wind noise + sparse bells, ≤ −24 dBFS), and turning it off fades out in 400 ms. The `AudioContext` is created only on first user click and closed on unmount. `aria-pressed` reflects the state.
- covers: AC-11
- files: `src/components/christmas/useAmbientSound.ts`, `src/components/layout/SiteHeader.tsx`
- depends: T13

**Checkpoint: the homepage is a complete, living Christmas world with every feature wired. Shippable.**

## Phase 4: Polish

### T16. Reduced-motion, layering and responsive pass
- acceptance: with reduced motion emulated, no canvas animates and no CSS animation runs in the scene, and every button still works. At 375/768/1440: no decorative layer intercepts clicks (verified by `elementFromPoint` on each CTA and ornament center), the title doesn't collide with the star or the reindeer band, and there is no horizontal scroll. A short-landscape case (≤650 px tall) stays usable.
- covers: AC-19, AC-20
- files: `src/components/christmas/christmas-scene.css`, touched components as needed
- depends: T13, T14

### T17. Build gate and live UAT
- acceptance: `npm run typecheck`, `npm run lint` and `npm run build` are clean. On the dev server, Playwright screenshots at the 3 viewports (plus reduced motion) are saved to the scratchpad and reviewed. A scripted pass clicks an ornament → modal; Send a Wish → submit validation error → valid submit; Open a Gift → message; Community → filter/paginate; Memories → tab switch; like/save toggles; Esc closes. Console has no errors.
- covers: AC-16, AC-20, AC-21
- files: — (verification only)
- depends: T15, T16

## Verification

Evidence rung for the feature: **build clean + live UAT** (UI change). The project has no unit-test runner, and adding one isn't in the spec, so the DoD "test that fails without the change" is covered by the scripted Playwright pass in T17, not by unit tests. This is an explicit deviation; adding Vitest/Playwright to the repo is a separate decision.

## Contracts

None. The feature crosses no wire boundary: no HTTP/API, IPC or file-format exchange exists (D1). The only "format" is the SVG asset set, specified in T3–T7.

## Constitution Check

No `.agl/CONSTITUTION.md`. Not applicable.

## Status

| Task | Title | Status |
|---|---|---|
| T0 | Git init + baseline commit | ✅ |
| T1 | Stylesheet split | ✅ |
| T2 | Motion hooks | ✅ |
| T3 | Backdrop layers | ✅ |
| T4 | Houses | ✅ |
| T5 | Hero tree + anchors | ✅ |
| T6 | Gifts, ornaments, props | ✅ |
| T7 | Reindeer + sleigh | ✅ |
| T8 | ChristmasScene + parallax | ⬜ |
| T9 | TwinklingStars | ⬜ |
| T10 | SnowfallCanvas | ⬜ |
| T11 | Tree, lights, ornaments, hanging gifts | ⬜ |
| T12 | FlyingReindeer + smoke | ⬜ |
| T13 | Header + hero + cleanup | ⬜ |
| T14 | GiftOpeningAnimation | ⬜ |
| T15 | Sound toggle | ⬜ |
| T16 | Reduced-motion/responsive pass | ⬜ |
| T17 | Build gate + live UAT | ⬜ |
