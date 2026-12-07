/** Flip ready to true for each supplied artwork file; layer components need no edits. */
export const christmasAssets = {
  background: { src: "/assets/christmas/background.webp", label: "Background · 16:9", ready: false },
  tree: { src: "/assets/christmas/christmas-tree.webp", label: "Christmas tree · transparent · 640 × 780", ready: false },
  giftRed: { src: "/assets/christmas/gift-red.webp", label: "Gift · 1:1", ready: false },
  giftGold: { src: "/assets/christmas/gift-gold.webp", label: "Gift · 1:1", ready: false },
  ornamentGold: { src: "/assets/christmas/ornament-gold.webp", label: "", ready: false },
  ornamentRose: { src: "/assets/christmas/ornament-rose.webp", label: "", ready: false },
  ornamentIce: { src: "/assets/christmas/ornament-ice.webp", label: "", ready: false },
  ornamentBerry: { src: "/assets/christmas/ornament-berry.webp", label: "", ready: false },
} as const;

export type ChristmasAssetKey = keyof typeof christmasAssets;
