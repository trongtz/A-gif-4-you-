# The Wish Tree artwork slots

Add the supplied files to this directory using these names. The page is already wired to these slots. Once artwork arrives, set its `ready` flag to `true` in `src/components/christmas/layers/assetManifest.ts`; the page composition and interactions do not need to be rewritten.

| File | Recommended canvas | Requirements |
| --- | --- | --- |
| `background.webp` | 1920 × 1080, 16:9 | Full-bleed winter village scene; keep the visual center and upper title area calm enough for UI overlay. A wide, center-safe crop is preferred for mobile. |
| `christmas-tree.webp` | 900 × 1100, approx. 640:780 | Full tree, star and lights; transparent background; no text, gifts, or UI. |
| `gift-red.webp` | 600 × 600 | Single red gift; transparent background. |
| `gift-gold.webp` | 600 × 600 | Single gold gift; transparent background. |
| `ornament-gold.webp` | 256 × 256 | Single gold hanging ornament; transparent background. |
| `ornament-rose.webp` | 256 × 256 | Single rose ornament; transparent background. |
| `ornament-ice.webp` | 256 × 256 | Single icy blue ornament; transparent background. |
| `ornament-berry.webp` | 256 × 256 | Single berry red ornament; transparent background. |

Use PNG when alpha transparency is needed and WebP when its alpha channel is preserved. Keep the same lighting direction, material treatment, and illustration style across the individual assets. For PNG delivery, change only that asset's `src` extension in the manifest. The empty slots show their intended proportions until files are provided.
