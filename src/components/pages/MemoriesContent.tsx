"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Bookmark, Heart, MailOpen, Send } from "lucide-react";
import { getMemories, type MemoryItem, type MemoryTab } from "@/app/actions/memories";
import { WishCard } from "@/components/wishes/WishCard";
import { MessageModal } from "@/components/christmas/MessageModal";
import { StatePanel } from "@/components/ui/StatePanel";
import { asMessage } from "@/lib/letterView";

const TABS: { id: MemoryTab; label: string; icon: typeof MailOpen; empty: [string, string] }[] = [
  { id: "received", label: "Đã nhận", icon: MailOpen, empty: ["Bạn chưa mở món quà nào", "Những lời nhắn bạn nhận được sẽ được cất giữ ở đây."] },
  { id: "saved", label: "Đã lưu", icon: Bookmark, empty: ["Chưa có lời nhắn được lưu", "Khi một lời nhắn chạm đến bạn, hãy lưu lại để tìm thấy ở đây."] },
  { id: "sent", label: "Đã gửi", icon: Send, empty: ["Bạn chưa gửi lời nhắn nào", "Những điều bạn gửi đi sẽ được cất giữ ở góc nhỏ này."] },
  { id: "liked", label: "Đã thích", icon: Heart, empty: ["Bạn chưa thả tim lời nhắn nào", "Những lời nhắn bạn thả tim sẽ nằm ở đây."] },
];

const STATUS: Record<NonNullable<MemoryItem["status"]>, string> = {
  pending: "Chờ duyệt",
  approved: "Đã đăng",
  rejected: "Không được duyệt",
  hidden: "Đã gỡ",
};

/** The visitor's own letters and keepsakes. Visible to them only, in this browser only. */
export function MemoriesContent() {
  const [active, setActive] = useState<MemoryTab>("received");
  const [items, setItems] = useState<Partial<Record<MemoryTab, MemoryItem[]>>>({});
  const [failed, setFailed] = useState<MemoryTab | null>(null);
  const [selected, setSelected] = useState<MemoryItem | null>(null);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let live = true;
    getMemories(active).then((result) => {
      if (!live) return;
      if (result.status === "ok") { setItems((current) => ({ ...current, [active]: result.items })); setFailed(null); }
      else setFailed(active);
    });
    return () => { live = false; };
  }, [active, reload]);

  const tab = TABS.find((t) => t.id === active)!;
  const list = items[active];

  return <>
    <div className="memory-tabs" role="tablist" aria-label="Loại kỷ niệm">{TABS.map(({ id, label, icon: Icon }) => <button key={id} role="tab" aria-selected={active === id} className={active === id ? "memory-tab-active" : ""} onClick={() => setActive(id)}><Icon size={16} />{label}</button>)}</div>
    <p className="memory-privacy"><span className="privacy-dot" /> Chỉ mình bạn nhìn thấy, và chỉ trên trình duyệt này.</p>
    {failed === active && !list && <StatePanel kind="error" title="Chưa tải được kỷ niệm" description="Có chút trục trặc. Thử lại sau giây lát nhé." action={<button className="button button-quiet" onClick={() => setReload((n) => n + 1)}>Thử lại</button>} />}
    {!list && failed !== active && <StatePanel kind="loading" title="Đang mở hộp kỷ niệm…" description="Chờ một chút nhé." />}
    {list && list.length === 0 && <StatePanel kind="empty" title={tab.empty[0]} description={tab.empty[1]} />}
    {list && list.length > 0 && <div className="wish-grid memory-grid">
      {list.map((item) => active === "sent"
        ? <WishCard key={item.id} message={asMessage({ id: item.id, body: item.body, at: item.at })} showHearts={false}
            badge={<>{STATUS[item.status ?? "pending"]}{item.status === "approved" && <> · {item.recipientCount ?? 0}/100 người đã nhận</>}</>} />
        : <WishCard key={item.id} message={asMessage({ id: item.id, body: item.body, at: item.at })} showHearts={false} onOpen={() => setSelected(item)} />)}
    </div>}
    <AnimatePresence>{selected && <MessageModal message={asMessage({ id: selected.id, body: selected.body, at: selected.at })} letterId={selected.id} onClose={() => { setSelected(null); setReload((n) => n + 1); }} />}</AnimatePresence>
  </>;
}
