"use client";

/* eslint-disable @next/next/no-img-element -- static SVG illustrations */
import type { WishMessage } from "@/data/demo/messages";
import { ChristmasLights } from "./ChristmasLights";
import { HangingGift } from "./HangingGift";
import { TreeGlow } from "./TreeGlow";
import { TreeOrnament } from "./TreeOrnament";
import { GIFT_ART } from "./sceneLayout";
import { HANGER_ANCHORS, ORNAMENT_ANCHORS, STAR_ANCHOR } from "./treeAnchors";

type Props = { messages: WishMessage[]; onSelect: (message: WishMessage) => void };

const HANGER_ART = { gift: [GIFT_ART[0], GIFT_ART[4], GIFT_ART[1]], bell: ["/assets/christmas/bell.svg"], stocking: ["/assets/christmas/stocking.svg"] };
const HANGERS = HANGER_ANCHORS.map((hanger, index) => {
  const sameKindBefore = HANGER_ANCHORS.slice(0, index).filter((h) => h.kind === hanger.kind).length;
  const art = HANGER_ART[hanger.kind];
  return { ...hanger, src: art[sameKindBefore % art.length] };
});

/** Presents resting on the snow at the foot of the tree (left → right). */
const FLOOR_GIFTS = [
  { src: GIFT_ART[2], className: "floor-gift fg-1" },
  { src: GIFT_ART[1], className: "floor-gift fg-2" },
  { src: GIFT_ART[0], className: "floor-gift fg-3" },
  { src: GIFT_ART[3], className: "floor-gift fg-4" },
  { src: GIFT_ART[4], className: "floor-gift fg-5" },
];

/** The hero: the wish tree, with message ornaments one per wish (up to the anchors available). */
export function ChristmasTree({ messages, onSelect }: Props) {
  return (
    <div className="tree-stage">
      <div className="tree-halo" aria-hidden="true" />
      <TreeGlow />
      <img className="tree-art" src="/assets/christmas/christmas-tree.svg" alt="" draggable={false} />
      <div className="tree-star" style={{ left: `${STAR_ANCHOR.x}%`, top: `${STAR_ANCHOR.y}%` }} aria-hidden="true">
        <span className="star-rays" />
        <img src="/assets/christmas/tree-star.svg" alt="" draggable={false} />
      </div>
      <ChristmasLights />
      {HANGERS.map((hanger, index) => <HangingGift key={index} kind={hanger.kind} src={hanger.src} anchor={hanger} index={index} />)}
      <div className="tree-floor" aria-hidden="true">
        {FLOOR_GIFTS.map((gift) => <img key={gift.className} className={gift.className} src={gift.src} alt="" draggable={false} />)}
      </div>
      <div className="tree-ornaments" role="group" aria-label="Những quả châu lời nhắn">
        {messages.slice(0, ORNAMENT_ANCHORS.length).map((message, index) => (
          <TreeOrnament key={message.id} message={message} anchor={ORNAMENT_ANCHORS[index]} index={index} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}
