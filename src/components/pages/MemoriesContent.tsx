"use client";

import { useState } from "react";
import { Bookmark, Heart, MailOpen, Send } from "lucide-react";
import { demoMessages, type WishMessage } from "@/data/demo/messages";
import { WishCard } from "@/components/wishes/WishCard";
import { MessageModal } from "@/components/christmas/MessageModal";
import { AnimatePresence } from "motion/react";
import { StatePanel } from "@/components/ui/StatePanel";

const tabs = [
  { id: "received", label: "Đã nhận", icon: MailOpen },
  { id: "saved", label: "Đã lưu", icon: Bookmark },
  { id: "sent", label: "Đã gửi", icon: Send },
  { id: "liked", label: "Đã thích", icon: Heart },
];

export function MemoriesContent() {
  const [active, setActive] = useState("received");
  const [selected, setSelected] = useState<WishMessage | null>(null);
  const showExamples = active === "received" || active === "liked";
  return <>
    <div className="memory-tabs" role="tablist" aria-label="Loại kỷ niệm">{tabs.map(({ id, label, icon: Icon }) => <button key={id} role="tab" aria-selected={active === id} className={active === id ? "memory-tab-active" : ""} onClick={() => setActive(id)}><Icon size={16} />{label}</button>)}</div>
    <p className="memory-privacy"><span className="privacy-dot" /> Những kỷ niệm này chỉ mình bạn nhìn thấy.</p>
    {showExamples ? <div className="wish-grid">{demoMessages.slice(0, active === "received" ? 3 : 2).map((message) => <WishCard key={message.id} message={message} onOpen={() => setSelected(message)} />)}</div> : <StatePanel kind="empty" title={active === "saved" ? "Chưa có lời nhắn được lưu" : "Bạn chưa gửi lời ước nào"} description={active === "saved" ? "Khi một lời nhắn chạm đến bạn, hãy lưu lại để tìm thấy ở đây." : "Những điều bạn gửi đi sẽ được cất giữ ở góc nhỏ này."} />}
    <div className="demo-notice"><span className="notice-spark">✦</span> Đây là bản xem trước với kỷ niệm minh họa; dữ liệu thật sẽ gắn với phiên đăng nhập của bạn.</div>
    <AnimatePresence>{selected && <MessageModal message={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
  </>;
}
