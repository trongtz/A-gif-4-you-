import { AssetSlot } from "./AssetSlot";
import { christmasAssets } from "./assetManifest";

export function BackgroundLayer() {
  return (
    <div className="scene-layer scene-background" aria-hidden="true">
      <AssetSlot {...christmasAssets.background} className="background-asset" priority sizes="100vw" />
    </div>
  );
}
