"use client";

import { Heart, MessageCircle } from "lucide-react";
import { ANONYMOUS_SIGNATURE, type WishMessage } from "@/data/demo/messages";

/**
 * A letter as a card. `message.likes` is the real heart count; hearting,
 * saving and replying happen in the letter itself, which the card opens.
 * `badge` is an optional status line (e.g. a sent letter's moderation state).
 */
export function WishCard({ message, onOpen, badge, showHearts = true }: { message: WishMessage; onOpen?: () => void; badge?: React.ReactNode; showHearts?: boolean }) {
  const body = <>
    <div className="wish-card-meta"><span className={`category-pill pill-${message.ornament}`}>{ANONYMOUS_SIGNATURE}</span><span>{message.time}</span></div>
    <p className="wish-card-quote">“{message.content}”</p>
    {badge && <span className="wish-card-badge">{badge}</span>}
  </>;
  return (
    <article className="wish-card">
      {onOpen ? <button className="wish-card-open" onClick={onOpen} aria-label={`Đọc lời nhắn: ${message.content.slice(0, 40)}`}>{body}</button> : <div className="wish-card-open">{body}</div>}
      {(showHearts || onOpen) && <div className="wish-card-footer">
        {showHearts && <span className="card-action card-hearts" aria-label={`${message.likes} lượt thả tim`}><Heart size={16} fill={message.likes > 0 ? "currentColor" : "none"} />{message.likes}</span>}
        {onOpen && <button className="card-action" onClick={onOpen}><MessageCircle size={16} />Đọc và hồi âm</button>}
      </div>}
    </article>
  );
}
