"use client";

import { useState } from "react";
import { Bookmark, Heart, MessageCircle } from "lucide-react";
import { ANONYMOUS_SIGNATURE, type WishMessage } from "@/data/demo/messages";

export function WishCard({ message, onOpen }: { message: WishMessage; onOpen: () => void }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <article className="wish-card">
      <button className="wish-card-open" onClick={onOpen} aria-label={`Đọc thông điệp: ${message.label}`}>
        <div className="wish-card-meta"><span className={`category-pill pill-${message.ornament}`}>{message.label}</span><span>{message.time}</span></div>
        <p className="wish-card-quote">“{message.content}”</p>
        <span className="wish-card-author">{ANONYMOUS_SIGNATURE}</span>
      </button>
      <div className="wish-card-footer">
        <button className={`card-action ${liked ? "is-liked" : ""}`} onClick={() => setLiked((value) => !value)} aria-pressed={liked}><Heart size={16} fill={liked ? "currentColor" : "none"} />{message.likes + Number(liked)}</button>
        <button className="card-action" onClick={onOpen}><MessageCircle size={16} />{message.comments}</button>
        <button className={`card-action card-save ${saved ? "is-saved" : ""}`} onClick={() => setSaved((value) => !value)} aria-label={saved ? "Bỏ lưu" : "Lưu thông điệp"} aria-pressed={saved}><Bookmark size={16} fill={saved ? "currentColor" : "none"} /></button>
      </div>
    </article>
  );
}
