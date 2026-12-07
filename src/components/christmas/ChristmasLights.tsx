import { memo } from "react";
import { LIGHT_ANCHORS } from "./treeAnchors";

/**
 * Warm bulbs along the tree's light wires. Each bulb breathes on its own slow
 * cycle (2.4–5 s); roughly one in five is a "hero" bulb whose peak is brighter.
 * Pure CSS opacity/transform animation: no JS per frame.
 */
export const ChristmasLights = memo(function ChristmasLights() {
  return (
    <div className="tree-lights" aria-hidden="true">
      {LIGHT_ANCHORS.map((point, index) => {
        const hero = index % 5 === 2;
        const duration = 2.4 + ((index * 37) % 26) / 10;
        const delay = -((index * 53) % 47) / 10;
        const tone = index % 7 === 3 ? "bulb-white" : index % 4 === 1 ? "bulb-amber" : "bulb-gold";
        return (
          <span
            key={index}
            className={`tree-bulb ${tone}${hero ? " bulb-hero" : ""}`}
            style={{ left: `${point.x}%`, top: `${point.y}%`, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
          />
        );
      })}
    </div>
  );
});
