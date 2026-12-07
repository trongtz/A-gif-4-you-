/** Village houses: artwork, chimney point (% of the house box) and placement class. */
export const HOUSES = [
  { src: "/assets/christmas/house-3.svg", aspect: 240 / 210, chimney: { x: (121 / 240) * 100, y: (56 / 210) * 100 }, className: "house-a" },
  { src: "/assets/christmas/house-1.svg", aspect: 220 / 210, chimney: { x: (149 / 220) * 100, y: (46 / 210) * 100 }, className: "house-b" },
  { src: "/assets/christmas/house-2.svg", aspect: 220 / 210, chimney: { x: (78 / 220) * 100, y: (22 / 210) * 100 }, className: "house-c" },
  { src: "/assets/christmas/house-1.svg", aspect: 220 / 210, chimney: { x: (149 / 220) * 100, y: (46 / 210) * 100 }, className: "house-d" },
] as const;

export const ORNAMENT_ART = {
  gold: "/assets/christmas/ornament-gold.svg",
  rose: "/assets/christmas/ornament-rose.svg",
  ice: "/assets/christmas/ornament-ice.svg",
  berry: "/assets/christmas/ornament-berry.svg",
} as const;

export const GIFT_ART = [1, 2, 3, 4, 5].map((i) => `/assets/christmas/gift-${i}.svg`);
