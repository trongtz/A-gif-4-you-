/* eslint-disable @next/next/no-img-element -- static SVG illustration */
import type { HangerKind, TreePoint } from "./treeAnchors";

type Props = { kind: HangerKind; src: string; anchor: TreePoint; index: number };

/**
 * A decoration hanging from a branch by a string. The whole piece swings about
 * the hook point; period and amplitude differ per index so no two move in step.
 */
export function HangingGift({ kind, src, anchor, index }: Props) {
  const style = {
    left: `${anchor.x}%`,
    top: `${anchor.y}%`,
    "--swing-amp": `${3.5 + (index % 3) * 1.6}deg`,
    "--string": `${kind === "gift" ? 70 + (index % 2) * 45 : 38}%`,
    animationDuration: `${3.2 + index * 0.45}s`,
    animationDelay: `${-index * 1.1}s`,
  } as React.CSSProperties;
  return (
    <span className={`hanging-item hanging-${kind}`} style={style} aria-hidden="true">
      <span className="hanging-string" />
      <img src={src} alt="" draggable={false} />
    </span>
  );
}
