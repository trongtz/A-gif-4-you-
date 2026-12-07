# Spec: Christmas World homepage

Source: owner brief (2026-12-08), formalized. Acceptance IDs map 1:1 to the brief's sections; nothing here is added beyond it except the recorded decisions D1–D4.

## Goal

Turn the homepage into an illustrated, living Christmas night world where the wish tree is the main character, while every existing feature keeps working.

## Decisions recorded at spec time

- **D1. No Supabase exists.** The codebase has no Supabase client, API routes or auth. All lists read `src/data/demo/messages.ts`; likes, saves and comment toggles are local component state; the write form does not persist. "Keep Supabase/auth/likes/comments/saved" therefore means: keep these existing behaviors and the existing data source exactly as they are. No backend work is in scope.
- **D2. Reference image not received.** The "Thư Trong Chai" screenshot did not arrive. Art direction is derived from the brief alone.
- **D3. No image-generation tool in this environment.** All illustration assets are hand-authored SVG and are described as such, never as AI-generated.
- **D4. Sound.** The brief asks for a sound on/off button. No audio asset exists. Assumption: ambient sound is synthesized in the browser (Web Audio, soft bells), starts only after the user turns it on, and is off by default.

## Acceptance criteria

### Assets (brief §1)
- **AC-1** `public/assets/christmas/` holds separate SVG files in one consistent style (shared palette, light from the tree and moon): large multi-tier decorated tree, ≥4 gift variants (different shapes, colors, ribbons), reindeer + sleigh, glowing star, distant snowy pines, ≥3 small houses with lit windows, bell, stocking, 4 ornament colors.
- **AC-2** Tree, ornaments, gifts and the reindeer/sleigh are separate files or groups that can be animated and clicked independently. No single flattened background holds them.

### World (brief §2)
- **AC-3** Night scene with a deep navy sky, a soft moon, stars, snowy forest, centered giant tree, warm lights and snow-covered ground, built from ≥4 depth layers.
- **AC-4** Layers move in parallax on pointer movement (desktop). Parallax is off on touch devices and with reduced motion.

### Animation (brief §3)
- **AC-5** Snowfall: continuous, ≥3 size/speed depth tiers, horizontal wind drift, blurred near-camera flakes, rendered on one canvas.
- **AC-6** Reindeer + sleigh fly across the sky at intervals (not continuous), entering and leaving off-screen, with a gentle vertical bob.
- **AC-7** Hanging gifts hang from branches by a visible string, pivot at the hang point, and sway with a different period and angle per gift.
- **AC-8** Tree lights pulse slowly (cycle ≥ 2 s); some bulbs peak brighter, then settle.
- **AC-9** Stars twinkle softly; a shooting star crosses occasionally.
- **AC-10** Chimney smoke rises, branches sway slightly, glowing particles drift around the tree, and the tree's glow spills onto its surroundings.

### Homepage (brief §4)
- **AC-11** Header: The Wish Tree logo, Home, Community, Memories, wish count, sound toggle.
- **AC-12** Hero: title "The Wish Tree", subtitle "A little wish, a little warmth.", the tree central and dominant, and two primary buttons, Send a Wish and Open a Gift.

### Interaction (brief §5)
- **AC-13** Clicking an ornament opens that ornament's message.
- **AC-14** Send a Wish opens the existing write-wish form.
- **AC-15** Open a Gift plays a gift-opening animation, then shows a randomly chosen message.
- **AC-16** Existing behavior is unchanged: community filter, sort and pagination; memories tabs; like, save and comment toggles; write-form validation; panel focus trap and Escape-to-close. Data still comes from the same module (D1).

### Technical (brief §6)
- **AC-17** Components exist and are not duplicated: ChristmasScene, ChristmasTree, TreeOrnament, HangingGift, FlyingReindeer, SnowfallCanvas, TwinklingStars, ChristmasLights, GiftOpeningAnimation, MessageModal. Superseded scene components are removed.
- **AC-18** Performance: particles (snow, glow, stars) are drawn on canvas, not as DOM nodes. No per-frame React state. Every rAF loop and timer is cleaned up on unmount and paused while the tab is hidden.
- **AC-19** `prefers-reduced-motion`: the scene renders static (no snowfall motion, flights, sway or parallax), and all features stay usable.
- **AC-20** Responsive at 375×812, 768×1024 and 1440×900: the tree stays the hero, and no animation layer covers or intercepts the header controls, CTAs or ornaments.
- **AC-21** `npm run typecheck`, `npm run lint` and `npm run build` pass.
