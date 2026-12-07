"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bookmark, Heart, MessageCircle, X } from "lucide-react";
import { LetterReplies } from "./LetterReplies";
import { ReportButton } from "./ReportButton";
import { ANONYMOUS_SIGNATURE, type WishMessage } from "@/data/demo/messages";
import { getLetterState, setHeart, setSave } from "@/app/actions/social";

/** letterId: a real letter; enables hearts and saves backed by the database. Without it the modal only reads. */
type Props = { message: WishMessage; onClose: () => void; reveal?: boolean; letterId?: string };

type Social = { hearts: number; hearted: boolean; saved: boolean };

export function MessageModal({ message, onClose, reveal = false, letterId }: Props) {
  const [social, setSocial] = useState<Social | null>(null);
  const [notice, setNotice] = useState("");
  const [showReplies, setShowReplies] = useState(false);
  // One request at a time per button: a double-click is one heart, not heart-then-unheart.
  const busy = useRef({ heart: false, save: false });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!letterId) return;
    let live = true;
    getLetterState(letterId).then((state) => { if (live && state.status === "ok") setSocial({ hearts: state.hearts, hearted: state.hearted, saved: state.saved }); });
    return () => { live = false; };
  }, [letterId]);

  async function toggleHeart() {
    if (!letterId || !social || busy.current.heart) return;
    busy.current.heart = true;
    const before = social;
    const on = !before.hearted;
    setSocial({ ...before, hearted: on, hearts: Math.max(0, before.hearts + (on ? 1 : -1)) });
    const result = await setHeart(letterId, on).finally(() => { busy.current.heart = false; });
    if (result.status === "ok") setSocial((now) => now && { ...now, hearts: result.hearts, hearted: result.hearted });
    else { setSocial(before); setNotice(result.status === "not_readable" ? "Lá thư này không còn mở cho mọi người." : "Chưa lưu được. Thử lại sau giây lát."); }
  }

  async function toggleSave() {
    if (!letterId || !social || busy.current.save) return;
    busy.current.save = true;
    const before = social;
    setSocial({ ...before, saved: !before.saved });
    const result = await setSave(letterId, !before.saved).finally(() => { busy.current.save = false; });
    if (result.status === "ok") setSocial((now) => now && { ...now, saved: result.saved });
    else { setSocial(before); setNotice(result.status === "not_readable" ? "Lá thư này không còn mở cho mọi người." : "Chưa lưu được. Thử lại sau giây lát."); }
  }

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
        {letterId && social && <div className="modal-social-row">
          <button className={`social-action ${social.hearted ? "is-liked" : ""}`} onClick={toggleHeart} aria-pressed={social.hearted} aria-label={social.hearted ? "Bỏ thả tim" : "Thả tim"}><Heart size={18} fill={social.hearted ? "currentColor" : "none"} /><span>{social.hearts}</span></button>
          <button className="social-action" onClick={() => setShowReplies((value) => !value)} aria-expanded={showReplies}><MessageCircle size={18} /><span>Hồi âm</span></button>
          <button className={`social-action save-action ${social.saved ? "is-saved" : ""}`} onClick={toggleSave} aria-pressed={social.saved}><Bookmark size={18} fill={social.saved ? "currentColor" : "none"} /><span>{social.saved ? "Đã lưu" : "Lưu lại"}</span></button>
        </div>}
        <AnimatePresence>{letterId && social && showReplies && <motion.div className="replies-panel" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}><LetterReplies letterId={letterId} /></motion.div>}</AnimatePresence>
        {notice && <p className="modal-notice" role="status">{notice}</p>}
        <div className="modal-signoff">Gửi đi một chút ấm áp <span>✦</span></div>
        {letterId && social && <div className="modal-report"><ReportButton targetType="letter" targetId={letterId} /></div>}
      </motion.section>
    </motion.div>
  );
}
