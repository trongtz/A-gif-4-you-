import { Feather, Gift } from "lucide-react";
import type { EventPhase, EventWindow } from "@/lib/eventWindow";
import { SeasonBanner } from "./SeasonClosed";

type Props = { letterCount: number | null; phase: EventPhase; eventWindow: EventWindow | null; onSendWish: () => void; onOpenGift: () => void };

const countFormat = new Intl.NumberFormat("vi-VN");

/** Title block and the two primary actions. Decorative copy never blocks the tree. */
export function HeroActions({ letterCount, phase, eventWindow, onSendWish, onOpenGift }: Props) {
  return (
    <>
      <section className="hero-copy" aria-labelledby="hero-title">
        <p className="hero-eyebrow"><span aria-hidden="true" />Mùa Giáng Sinh 2026</p>
        <h1 id="hero-title">The <em>Wish</em> Tree</h1>
        <p className="hero-subtitle">Một điều ước nhỏ, một chút ấm áp.</p>
        {phase !== "open" && <SeasonBanner phase={phase} window={eventWindow} />}
        <p className="hero-lede">Mở một món quà để đọc lời nhắn từ một người lạ — hoặc treo lên cây lời nhắn của riêng bạn.</p>
        {letterCount !== null && <p className="hero-hint"><span aria-hidden="true">✦</span> {countFormat.format(letterCount)} lời nhắn đang treo trên cây</p>}
      </section>
      <div className="hero-actions">
        <button type="button" className="hero-cta cta-primary" onClick={onSendWish}><Feather size={17} aria-hidden="true" /><span>Gửi lời nhắn</span></button>
        <button type="button" className="hero-cta cta-secondary" onClick={onOpenGift}><Gift size={17} aria-hidden="true" /><span>Mở một món quà</span></button>
      </div>
    </>
  );
}
