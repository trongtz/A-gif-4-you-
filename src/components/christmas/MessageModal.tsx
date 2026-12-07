"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bookmark, Heart, MessageCircle, X } from "lucide-react";
import { ANONYMOUS_SIGNATURE, type WishMessage } from "@/data/demo/messages";

/** social: hearts, replies and saves. Off until they are backed by real data (P2). */
type Props = { message: WishMessage; onClose: () => void; reveal?: boolean; social?: boolean };

export function MessageModal({ message, onClose, reveal = false, social = true }: Props) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showComments, setShowComments] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <motion.section className="wish-modal" role="dialog" aria-modal="true" aria-labelledby="wish-modal-title" initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.24 }}>
        <button className="modal-close" onClick={onClose} aria-label="Đóng thông điệp"><X size={18} /></button>
        {reveal && <div className="modal-kicker"><span className="kicker-star">✦</span> MỘT MÓN QUÀ DÀNH CHO BẠN</div>}
        {!reveal && <div className="modal-kicker">MỘT LỜI NHẮN NHỎ</div>}
        <div className={`modal-ornament ornament-${message.ornament}`} aria-hidden="true"><span /></div>
        <div className="modal-author">{ANONYMOUS_SIGNATURE}<span className="author-separator">·</span>{message.time}</div>
        <h2 id="wish-modal-title">{message.label}</h2>
        <p className="modal-message">“{message.content}”</p>
        <div className="modal-rule"><span /></div>
        {social && <>
        <div className="modal-social-row">
          <button className={`social-action ${liked ? "is-liked" : ""}`} onClick={() => setLiked((value) => !value)} aria-pressed={liked}><Heart size={17} fill={liked ? "currentColor" : "none"} /><span>{message.likes + (liked ? 1 : 0)}</span></button>
          <button className="social-action" onClick={() => setShowComments((value) => !value)} aria-expanded={showComments}><MessageCircle size={17} /><span>{message.comments} lời hồi âm</span></button>
          <button className={`social-action save-action ${saved ? "is-saved" : ""}`} onClick={() => setSaved((value) => !value)} aria-pressed={saved}><Bookmark size={17} fill={saved ? "currentColor" : "none"} /><span>{saved ? "Đã lưu" : "Lưu lại"}</span></button>
        </div>
        <AnimatePresence>{showComments && <motion.div className="demo-comment-panel" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p>Những lời hồi âm sẽ xuất hiện ở đây khi kết nối cộng đồng được bật.</p></motion.div>}</AnimatePresence>
        </>}
        <div className="modal-signoff">Gửi đi một chút ấm áp <span>✦</span></div>
      </motion.section>
    </motion.div>
  );
}
