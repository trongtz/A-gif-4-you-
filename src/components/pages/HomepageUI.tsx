"use client";

import { CircleHelp, Home, MessageCircle, Music2, ScrollText, Send, VolumeX } from "lucide-react";

type Props = {
  soundOn: boolean;
  onToggleSound: () => void;
  onOpenHelp: () => void;
  onOpenCommunity: () => void;
  onOpenMemories: () => void;
  onOpenWrite: () => void;
  onOpenGift: () => void;
  onHome: () => void;
};

export function HomepageUI({ soundOn, onToggleSound, onOpenHelp, onOpenCommunity, onOpenMemories, onOpenWrite, onOpenGift, onHome }: Props) {
  return (
    <>
      <header className="screen-header">
        <div className="screen-brand" aria-label="The Wish Tree — Mơ ước, lan tỏa yêu thương">
          <span className="screen-brand-mark" aria-hidden="true"><svg viewBox="0 0 34 42"><path d="m17 1 4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z"/><path d="M17 15 5 31h8L4 38h11v3h4v-3h11l-9-7h8z"/></svg></span>
          <span className="brand-lockup"><b>THE WISH TREE</b><i>Mơ ước, lan tỏa yêu thương</i></span>
        </div>
        <div className="screen-title"><h1>The Wish Tree</h1><p>A little wish, a little warmth.</p></div>
        <nav className="screen-tools" aria-label="Các hoạt động">
          <div className="wish-count" title="Số điều ước trong bản xem trước"><span className="count-wave" aria-hidden="true">✦</span><span className="count-number">1.284</span><span className="count-caption">điều ước</span></div>
          <button className="round-tool" onClick={onOpenHelp} aria-label="Trợ giúp" title="Trợ giúp"><CircleHelp size={18} /></button>
          <button className="round-tool" onClick={onOpenCommunity} aria-label="Mở cộng đồng" title="Cộng đồng"><MessageCircle size={18} /></button>
          <button className="round-tool" onClick={onOpenMemories} aria-label="Mở kỷ niệm" title="Kỷ niệm"><ScrollText size={18} /></button>
          <button className={`round-tool sound-tool ${soundOn ? "tool-active" : ""}`} onClick={onToggleSound} aria-label={soundOn ? "Tắt âm thanh" : "Bật âm thanh"} aria-pressed={soundOn} title="Âm thanh"><span className="sound-icon-stack">{soundOn ? <Music2 size={18} /> : <VolumeX size={18} />}</span></button>
          <button className="round-tool home-tool" onClick={onHome} aria-label="Về cây thông" title="Về cây thông"><Home size={18} /></button>
        </nav>
      </header>
      <div className="screen-actions">
        <button className="screen-cta screen-cta-secondary" onClick={onOpenWrite}><Send size={16} /><span>Treo điều ước</span></button>
        <button className="screen-cta screen-cta-primary" onClick={onOpenGift}><span className="present-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 10h18v11H3zM2 7h20v3H2zM12 7v14M12 7H8.5a2 2 0 1 1 2-2.5L12 7Zm0 0h3.5a2 2 0 1 0-2-2.5L12 7Z" /></svg></span><span>Nhận một món quà</span></button>
      </div>
      <div className="screen-caption" aria-hidden="true"><span>RỪNG THÔNG ĐÊM ĐÔNG</span><i /><span>MÙA GIÁNG SINH 2026</span></div>
    </>
  );
}
