"use client";

import { useState } from "react";
import { CircleHelp, Menu, Music2, VolumeX, X } from "lucide-react";

export type HeaderView = "home" | "community" | "memories";

type Props = {
  active: HeaderView;
  /** Approved letters on the tree; null hides the counter rather than show a wrong number. */
  wishCount: number | null;
  soundOn: boolean;
  onToggleSound: () => void;
  onNavigate: (view: HeaderView) => void;
  onOpenHelp: () => void;
};

const NAV: { view: HeaderView; label: string }[] = [
  { view: "home", label: "Trang chủ" },
  { view: "community", label: "Cộng đồng" },
  { view: "memories", label: "Kỷ niệm" },
];

const countFormat = new Intl.NumberFormat("vi-VN");

export function SiteHeader({ active, wishCount, soundOn, onToggleSound, onNavigate, onOpenHelp }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const go = (view: HeaderView) => { setMenuOpen(false); onNavigate(view); };

  return (
    <header className="site-bar">
      <button type="button" className="site-brand" onClick={() => go("home")} aria-label="The Wish Tree — về cây thông">
        <span className="site-brand-mark" aria-hidden="true">
          <svg viewBox="0 0 34 42"><path d="m17 1 2.6 5.6 6.1.7-4.5 4.1 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.1 6.1-.7z" /><path d="M17 15 6 29h6.5L4 37.5h10.5V41h5v-3.5H30L21.5 29H28z" /></svg>
        </span>
        <span className="site-brand-text"><b>The Wish Tree</b><i>Mơ ước, lan tỏa yêu thương</i></span>
      </button>

      <nav className={`site-nav${menuOpen ? " is-open" : ""}`} aria-label="Điều hướng chính">
        {NAV.map(({ view, label }) => (
          <button key={view} type="button" className={active === view ? "is-active" : ""} aria-current={active === view ? "page" : undefined} onClick={() => go(view)}>{label}</button>
        ))}
        <button type="button" className="site-nav-help" onClick={() => { setMenuOpen(false); onOpenHelp(); }}>Hướng dẫn</button>
      </nav>

      <div className="site-tools">
        {wishCount !== null && <div className="wish-counter" aria-label={`${countFormat.format(wishCount)} lời nhắn trên cây`}>
          <span className="wish-counter-spark" aria-hidden="true">✦</span>
          <b>{countFormat.format(wishCount)}</b>
          <span>lời nhắn</span>
        </div>}
        <button type="button" className="round-tool tool-help" onClick={onOpenHelp} aria-label="Hướng dẫn" title="Hướng dẫn"><CircleHelp size={17} /></button>
        <button type="button" className={`round-tool${soundOn ? " is-on" : ""}`} onClick={onToggleSound} aria-pressed={soundOn} aria-label={soundOn ? "Tắt âm thanh" : "Bật âm thanh"} title={soundOn ? "Tắt âm thanh" : "Bật âm thanh"}>
          {soundOn ? <Music2 size={17} /> : <VolumeX size={17} />}
          {soundOn && <span className="sound-wave" aria-hidden="true"><i /><i /><i /></span>}
        </button>
        <button type="button" className="round-tool tool-menu" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? "Đóng menu" : "Mở menu"}>
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
    </header>
  );
}
