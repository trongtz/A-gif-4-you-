/* eslint-disable @next/next/no-img-element -- static SVG illustration */
import { ORNAMENT_ART } from "./sceneLayout";
import type { TreePoint } from "./treeAnchors";

type Colour = keyof typeof ORNAMENT_ART;
type Props = { colour: Colour; anchor: TreePoint; index: number };

/** A bauble swinging from a branch tip. Decoration only: letters are read by opening a gift. */
export function TreeOrnament({ colour, anchor, index }: Props) {
  return (
    <span
      className={`tree-ornament ornament-${colour}`}
      style={{ left: `${anchor.x}%`, top: `${anchor.y}%`, animationDuration: `${3.6 + (index % 4) * 0.55}s`, animationDelay: `${-index * 0.7}s` }}
      aria-hidden="true"
    >
      <img src={ORNAMENT_ART[colour]} alt="" draggable={false} />
    </span>
  );
}
