import { AssetSlot } from "./AssetSlot";
import { christmasAssets } from "./assetManifest";

const decorations = [
  { ...christmasAssets.giftRed, className: "decoration-gift decoration-gift-left" },
  { ...christmasAssets.giftGold, className: "decoration-gift decoration-gift-right" },
];

export function DecorationsLayer() {
  return (
    <div className="scene-layer scene-decorations" aria-hidden="true">
      {decorations.map((item) => <AssetSlot key={item.src} {...item} sizes="(max-width: 600px) 16vw, 9vw" />)}
    </div>
  );
}
