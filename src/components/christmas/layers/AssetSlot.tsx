"use client";

import Image from "next/image";
import { useState } from "react";

type AssetSlotProps = {
  src: string;
  label: string;
  ready?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/** A real asset takes over this slot as soon as its file is added to public/. */
export function AssetSlot({ src, label, ready = false, className = "", sizes = "100vw", priority = false }: AssetSlotProps) {
  const [failed, setFailed] = useState(!ready);

  return (
    <div className={`asset-slot ${className}${failed ? " asset-slot-empty" : ""}`} data-asset-path={src}>
      {!failed && ready && <Image src={src} alt="" fill sizes={sizes} priority={priority} onError={() => setFailed(true)} />}
      {failed && <span className="asset-slot-label" aria-hidden="true">{label}</span>}
    </div>
  );
}
