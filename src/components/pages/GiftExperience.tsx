"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Gift, Sparkles } from "lucide-react";
import { demoMessages } from "@/data/demo/messages";
import { MessageModal } from "@/components/christmas/MessageModal";
import { StatePanel } from "@/components/ui/StatePanel";

type Phase = "ready" | "opening" | "revealed" | "empty" | "error";

export function GiftExperience() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [messageIndex, setMessageIndex] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const reduceMotion = useReducedMotion();
  const message = demoMessages[messageIndex % demoMessages.length];

  function openGift() {
    if (phase === "opening") return;
    setPhase("opening");
    window.setTimeout(() => {
      if (demoMessages.length === 0) { setPhase("empty"); return; }
      setMessageIndex((index) => (index + 1) % demoMessages.length);
      setPhase("revealed");
      setShowMessage(true);
    }, reduceMotion ? 80 : 1550);
  }

  return <>
    <section className="gift-experience">
      <div className="gift-orbit orbit-one" aria-hidden="true" /><div className="gift-orbit orbit-two" aria-hidden="true" />
      <div className="gift-sparkle sparkle-a" aria-hidden="true">✦</div><div className="gift-sparkle sparkle-b" aria-hidden="true">✧</div><div className="gift-sparkle sparkle-c" aria-hidden="true">✦</div>
      <AnimatePresence mode="wait">
        {phase !== "empty" && phase !== "error" && <motion.button key={phase === "revealed" ? `opened-${messageIndex}` : "gift"} className={`gift-box ${phase === "opening" ? "gift-box-opening" : ""} ${phase === "revealed" ? "gift-box-opened" : ""}`} onClick={phase === "ready" || phase === "revealed" ? openGift : undefined} disabled={phase === "opening"} aria-label={phase === "opening" ? "Đang mở quà" : "Chạm để mở món quà"} initial={{ opacity: 0, scale: 0.85, y: 14 }} animate={{ opacity: 1, scale: phase === "opening" ? [1, 1.05, 1] : 1, y: phase === "opening" ? [0, -9, 0] : 0, rotate: phase === "opening" ? [-2, 2, -2] : 0 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: phase === "opening" ? 1.3 : 0.35 }}>
          <span className="gift-aura" /><span className="gift-lid"><i /></span><span className="gift-body"><i /><b /></span><span className="gift-bow" />
        </motion.button>}
      </AnimatePresence>
      {phase === "ready" && <div className="gift-instruction"><span className="page-eyebrow">MỘT MÓN QUÀ ĐANG CHỜ</span><h2>Có một lời nhắn nhỏ<br />dành riêng cho bạn.</h2><p>Chạm vào món quà để mở ra nhé.</p></div>}
      {phase === "opening" && <div className="gift-instruction gift-opening-copy" aria-live="polite"><Sparkles size={18} /><p>Đang tìm một lời nhắn thật dịu dàng…</p></div>}
      {phase === "revealed" && <div className="gift-instruction"><span className="page-eyebrow">MỘT MÓN QUÀ DÀNH CHO BẠN</span><h2>Hy vọng lời nhắn này<br />sưởi ấm ngày đông.</h2><button className="text-button" onClick={() => setShowMessage(true)}>Đọc lại thông điệp <span>↗</span></button></div>}
      {phase === "empty" && <StatePanel kind="empty" title="Hộp quà đang nghỉ một chút" description="Hiện chưa có lời nhắn mới để gửi tặng. Hãy ghé lại sau nhé." action={<button className="button button-quiet" onClick={() => setPhase("ready")}>Thử lại</button>} />}
      {phase === "error" && <StatePanel kind="error" title="Chưa mở được món quà" description="Có chút trục trặc khi tìm lời nhắn. Hãy thử lại sau giây lát." action={<button className="button button-quiet" onClick={() => setPhase("ready")}>Thử lại</button>} />}
      <div className="gift-bottom-note"><Gift size={14} /> Mỗi món quà là một lời nhắn ẩn danh từ cộng đồng.</div>
    </section>
    <div className="demo-notice"><span className="notice-spark">✦</span> Nội dung đang dùng dữ liệu minh họa; chức năng chọn quà thật sẽ kết nối backend.</div>
    <AnimatePresence>{showMessage && phase === "revealed" && <MessageModal message={message} reveal onClose={() => setShowMessage(false)} />}</AnimatePresence>
  </>;
}
