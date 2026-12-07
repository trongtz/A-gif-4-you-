"use client";

import type { WishMessage } from "@/data/demo/messages";
import { AssetSlot } from "./layers/AssetSlot";
import { christmasAssets } from "./layers/assetManifest";

type Props = { messages: WishMessage[]; onSelect: (message: WishMessage) => void };

const ornamentPositions = [
  { x: 50, y: 20 }, { x: 39, y: 29 }, { x: 62, y: 33 }, { x: 30, y: 43 },
  { x: 53, y: 42 }, { x: 72, y: 48 }, { x: 23, y: 57 }, { x: 41, y: 59 },
  { x: 63, y: 62 }, { x: 79, y: 66 }, { x: 31, y: 73 }, { x: 50, y: 76 },
  { x: 69, y: 79 }, { x: 43, y: 86 },
];

const ornamentAssets: Record<WishMessage["ornament"], (typeof christmasAssets)[keyof typeof christmasAssets]> = {
  gold: christmasAssets.ornamentGold,
  rose: christmasAssets.ornamentRose,
  ice: christmasAssets.ornamentIce,
  berry: christmasAssets.ornamentBerry,
};

export function ChristmasTree({ messages, onSelect }: Props) {
  return (
    <div className="tree-illustration" aria-label="Cây thông điều ước được trang trí bằng những quả châu thông điệp">
      <AssetSlot {...christmasAssets.tree} className="tree-art-slot" sizes="(max-width: 600px) 82vw, (max-width: 1100px) 55vh, 66vh" />
      <div className="tree-message-hotspots">
        {messages.map((message, index) => {
          const position = ornamentPositions[index % ornamentPositions.length];
          return (
            <button
              key={message.id}
              type="button"
              className={`tree-ornament ornament-${message.ornament}`}
              style={{ left: `${position.x}%`, top: `${position.y}%` }}
              onClick={() => onSelect(message)}
              aria-label={`Mở điều ước: ${message.label}`}
              title={`Mở điều ước: ${message.label}`}
            >
              <AssetSlot {...ornamentAssets[message.ornament]} className="ornament-art-slot" sizes="36px" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
