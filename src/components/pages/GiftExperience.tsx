"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Gift, Sparkles } from "lucide-react";
import type { WishMessage } from "@/data/demo/messages";
import { openGift as requestGift } from "@/app/actions/gifts";
import type { GiftLetter } from "@/lib/giftResult";
import { MessageModal } from "@/components/christmas/MessageModal";
import { GIFT_OPEN_MS, GIFT_OPEN_REDUCED_MS, GiftOpeningAnimation } from "@/components/christmas/GiftOpeningAnimation";
import { usePrefersReducedMotion } from "@/components/christmas/hooks/usePrefersReducedMotion";
import { StatePanel } from "@/components/ui/StatePanel";

type Phase = "ready" | "opening" | "revealed" | "empty" | "closed" | "rate_limited" | "error";

const STATES: Record<"empty" | "closed" | "rate_limited" | "error", { kind: "empty" | "error"; title: string; description: string }> = {
  empty: { kind: "empty", title: "Hết quà mới rồi", description: "Hết quà mới, quay lại sau nhé. Những lời nhắn mới vẫn đang được duyệt mỗi ngày." },
  closed: { kind: "empty", title: "Mùa quà đang tạm đóng", description: "Hộp quà chỉ mở trong mùa Giáng Sinh. Hẹn bạn khi khu rừng mở cửa lại." },
  rate_limited: { kind: "empty", title: "Chậm lại một chút nhé", description: "Bạn đang mở quà hơi nhanh. Nghỉ một phút rồi mở tiếp nhé." },
  error: { kind: "error", title: "Chưa mở được món quà", description: "Có chút trục trặc khi tìm lời nhắn. Hãy thử lại sau giây lát." },
};

const NOTE_KEY = "wish-tree:identity-note-seen";
const ORNAMENTS: WishMessage["ornament"][] = ["gold", "rose", "ice", "berry"];
const DAY = new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", timeZone: "Asia/Ho_Chi_Minh" });

/** Shapes a received letter for the modal; the ornament colour is decoration picked from its id. */
function asMessage(letter: GiftLetter): WishMessage {
  const seed = [...letter.id].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return { id: letter.id, content: letter.body, category: "random", label: "Lời nhắn từ một người lạ", ornament: ORNAMENTS[seed % ORNAMENTS.length], likes: 0, comments: 0, time: DAY.format(new Date(letter.approvedAt)) };
}

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

export function GiftExperience() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [message, setMessage] = useState<WishMessage | null>(null);
  const [showMessage, setShowMessage] = useState(false);
  const [showNote, setShowNote] = useState(false);
  const reduced = usePrefersReducedMotion();
  const [round, setRound] = useState(0);
  const mounted = useRef(true);

  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);

  async function openGift() {
    if (phase === "opening") return;
    if (phase === "revealed") setRound((value) => value + 1);
    setShowMessage(false);
    setPhase("opening");
    // The box plays its full opening while the server picks; the letter shows once both are done.
    const [result] = await Promise.all([requestGift().catch(() => ({ status: "error" as const })), wait(reduced ? GIFT_OPEN_REDUCED_MS : GIFT_OPEN_MS)]);
    if (!mounted.current) return;
    if (result.status !== "delivered") { setPhase(result.status); return; }
    setMessage(asMessage(result.letter));
    setPhase("revealed");
    setShowMessage(true);
    try { if (!window.localStorage.getItem(NOTE_KEY)) setShowNote(true); } catch { /* storage blocked: skip the note */ }
  }

  function dismissNote() {
    setShowNote(false);
    try { window.localStorage.setItem(NOTE_KEY, "1"); } catch { /* storage blocked */ }
  }

  const giftPhase = phase === "opening" || phase === "revealed" ? phase : "ready";
  const state = phase === "empty" || phase === "closed" || phase === "rate_limited" || phase === "error" ? STATES[phase] : null;

  return <>
    <section className="gift-experience">
      <div className="gift-orbit orbit-one" aria-hidden="true" /><div className="gift-orbit orbit-two" aria-hidden="true" />
      <div className="gift-sparkle sparkle-a" aria-hidden="true">✦</div><div className="gift-sparkle sparkle-b" aria-hidden="true">✧</div><div className="gift-sparkle sparkle-c" aria-hidden="true">✦</div>
      {!state && <GiftOpeningAnimation key={round} phase={giftPhase} reduced={reduced} onOpen={openGift} />}
      {phase === "ready" && <div className="gift-instruction"><span className="page-eyebrow">MỘT MÓN QUÀ ĐANG CHỜ</span><h2>Có một lời nhắn nhỏ<br />dành riêng cho bạn.</h2><p>Chạm vào món quà để mở ra nhé.</p></div>}
      {phase === "opening" && <div className="gift-instruction gift-opening-copy" aria-live="polite"><Sparkles size={18} /><p>Đang tìm một lời nhắn thật dịu dàng…</p></div>}
      {phase === "revealed" && <div className="gift-instruction"><span className="page-eyebrow">MỘT MÓN QUÀ DÀNH CHO BẠN</span><h2>Hy vọng lời nhắn này<br />sưởi ấm ngày đông.</h2><div className="gift-revealed-actions"><button className="text-button" onClick={() => setShowMessage(true)}>Đọc lại thông điệp <span>↗</span></button><button className="text-button" onClick={openGift}>Mở món quà khác <span>✦</span></button></div></div>}
      {state && <StatePanel kind={state.kind} title={state.title} description={state.description} action={<button className="button button-quiet" onClick={() => setPhase("ready")}>Thử lại</button>} />}
      <div className="gift-bottom-note"><Gift size={14} /> Mỗi món quà là một lời nhắn ẩn danh từ một người lạ.</div>
    </section>
    {showNote && <div className="demo-notice identity-note" role="note"><span className="notice-spark">✦</span> Những món quà bạn đã nhận chỉ được lưu trên trình duyệt này. Xoá dữ liệu trình duyệt sẽ mất chúng. <button className="text-button" onClick={dismissNote}>Đã hiểu</button></div>}
    <AnimatePresence>{showMessage && phase === "revealed" && message && <MessageModal message={message} reveal letterId={message.id} onClose={() => setShowMessage(false)} />}</AnimatePresence>
  </>;
}
