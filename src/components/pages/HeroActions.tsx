import { Feather, Gift } from "lucide-react";

type Props = { ornamentCount: number; onSendWish: () => void; onOpenGift: () => void };

/** Title block and the two primary actions. Decorative copy never blocks the tree. */
export function HeroActions({ ornamentCount, onSendWish, onOpenGift }: Props) {
  return (
    <>
      <section className="hero-copy" aria-labelledby="hero-title">
        <p className="hero-eyebrow"><span aria-hidden="true" />Mùa Giáng Sinh 2026</p>
        <h1 id="hero-title">The <em>Wish</em> Tree</h1>
        <p className="hero-subtitle">Một điều ước nhỏ, một chút ấm áp.</p>
        <p className="hero-lede">Chạm vào một quả châu để đọc lời nhắn từ một người lạ — hoặc treo lên cây lời nhắn của riêng bạn.</p>
        <p className="hero-hint"><span aria-hidden="true">✦</span> {ornamentCount} lời nhắn đang treo trên cây</p>
      </section>
      <div className="hero-actions">
        <button type="button" className="hero-cta cta-primary" onClick={onSendWish}><Feather size={17} aria-hidden="true" /><span>Gửi lời nhắn</span></button>
        <button type="button" className="hero-cta cta-secondary" onClick={onOpenGift}><Gift size={17} aria-hidden="true" /><span>Mở một món quà</span></button>
      </div>
    </>
  );
}
