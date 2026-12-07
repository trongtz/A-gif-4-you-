"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Gift, Sparkles } from "lucide-react";
import { demoMessages, type WishMessage } from "@/data/demo/messages";
import { MessageModal } from "@/components/christmas/MessageModal";
import { GIFT_OPEN_MS, GIFT_OPEN_REDUCED_MS, GiftOpeningAnimation } from "@/components/christmas/GiftOpeningAnimation";
import { usePrefersReducedMotion } from "@/components/christmas/hooks/usePrefersReducedMotion";
import { StatePanel } from "@/components/ui/StatePanel";

type Phase = "ready" | "opening" | "revealed" | "empty" | "error";

/** A random message, never the same one twice in a row. */
function pickRandom(messages: WishMessage[], previousId: string | null) {
  const pool = messages.length > 1 ? messages.filter((message) => message.id !== previousId) : messages;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function GiftExperience() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [message, setMessage] = useState<WishMessage | null>(null);
  const [showMessage, setShowMessage] = useState(false);
  const reduced = usePrefersReducedMotion();
  const [round, setRound] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  const lastId = useRef<string | null>(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function openGift() {
    if (phase === "opening") return;
    if (phase === "revealed") setRound((value) => value + 1);
    setShowMessage(false);
    setPhase("opening");
    timer.current = window.setTimeout(() => {
      if (demoMessages.length === 0) { setPhase("empty"); return; }
      const next = pickRandom(demoMessages, lastId.current);
      lastId.current = next.id;
      setMessage(next);
      setPhase("revealed");
      setShowMessage(true);
    }, reduced ? GIFT_OPEN_REDUCED_MS : GIFT_OPEN_MS);
  }

  const giftPhase = phase === "opening" || phase === "revealed" ? phase : "ready";

  return <>
    <section className="gift-experience">
      <div className="gift-orbit orbit-one" aria-hidden="true" /><div className="gift-orbit orbit-two" aria-hidden="true" />
      <div className="gift-sparkle sparkle-a" aria-hidden="true">✦</div><div className="gift-sparkle sparkle-b" aria-hidden="true">✧</div><div className="gift-sparkle sparkle-c" aria-hidden="true">✦</div>
      {phase !== "empty" && phase !== "error" && <GiftOpeningAnimation key={round} phase={giftPhase} reduced={reduced} onOpen={openGift} />}
      {phase === "ready" && <div className="gift-instruction"><span className="page-eyebrow">MỘT MÓN QUÀ ĐANG CHỜ</span><h2>Có một lời nhắn nhỏ<br />dành riêng cho bạn.</h2><p>Chạm vào món quà để mở ra nhé.</p></div>}
      {phase === "opening" && <div className="gift-instruction gift-opening-copy" aria-live="polite"><Sparkles size={18} /><p>Đang tìm một lời nhắn thật dịu dàng…</p></div>}
      {phase === "revealed" && <div className="gift-instruction"><span className="page-eyebrow">MỘT MÓN QUÀ DÀNH CHO BẠN</span><h2>Hy vọng lời nhắn này<br />sưởi ấm ngày đông.</h2><div className="gift-revealed-actions"><button className="text-button" onClick={() => setShowMessage(true)}>Đọc lại thông điệp <span>↗</span></button><button className="text-button" onClick={openGift}>Mở món quà khác <span>✦</span></button></div></div>}
      {phase === "empty" && <StatePanel kind="empty" title="Hộp quà đang nghỉ một chút" description="Hiện chưa có lời nhắn mới để gửi tặng. Hãy ghé lại sau nhé." action={<button className="button button-quiet" onClick={() => setPhase("ready")}>Thử lại</button>} />}
      {phase === "error" && <StatePanel kind="error" title="Chưa mở được món quà" description="Có chút trục trặc khi tìm lời nhắn. Hãy thử lại sau giây lát." action={<button className="button button-quiet" onClick={() => setPhase("ready")}>Thử lại</button>} />}
      <div className="gift-bottom-note"><Gift size={14} /> Mỗi món quà là một lời nhắn ẩn danh từ cộng đồng.</div>
    </section>
    <div className="demo-notice"><span className="notice-spark">✦</span> Nội dung đang dùng dữ liệu minh họa; chức năng chọn quà thật sẽ kết nối backend.</div>
    <AnimatePresence>{showMessage && phase === "revealed" && message && <MessageModal message={message} reveal onClose={() => setShowMessage(false)} />}</AnimatePresence>
  </>;
}
