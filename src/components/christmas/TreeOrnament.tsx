/* eslint-disable @next/next/no-img-element -- static SVG illustration */
import type { WishMessage } from "@/data/demo/messages";
import { ORNAMENT_ART } from "./sceneLayout";
import type { TreePoint } from "./treeAnchors";

type Props = { message: WishMessage; anchor: TreePoint; index: number; onSelect: (message: WishMessage) => void };

/** A message ornament hanging from a branch tip. Clicking it opens that message. */
export function TreeOrnament({ message, anchor, index, onSelect }: Props) {
  return (
    <button
      type="button"
      className={`tree-ornament ornament-${message.ornament}`}
      style={{ left: `${anchor.x}%`, top: `${anchor.y}%`, animationDuration: `${3.6 + (index % 4) * 0.55}s`, animationDelay: `${-index * 0.7}s` }}
      onClick={() => onSelect(message)}
      aria-label={`Mở lời nhắn: ${message.label}`}
    >
      <img src={ORNAMENT_ART[message.ornament]} alt="" draggable={false} />
      <span className="ornament-tag" aria-hidden="true">{message.label}</span>
    </button>
  );
}
