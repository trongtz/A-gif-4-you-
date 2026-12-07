"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Send, X } from "lucide-react";
import { ChristmasTree } from "@/components/christmas/ChristmasTree";
import { BackgroundLayer } from "@/components/christmas/layers/BackgroundLayer";
import { DecorationsLayer } from "@/components/christmas/layers/DecorationsLayer";
import { SnowEffectsLayer } from "@/components/christmas/layers/SnowEffectsLayer";
import { MessageModal } from "@/components/christmas/MessageModal";
import { CommunityContent } from "@/components/pages/CommunityContent";
import { GiftExperience } from "@/components/pages/GiftExperience";
import { MemoriesContent } from "@/components/pages/MemoriesContent";
import { WriteWishForm } from "@/components/pages/WriteWishForm";
import { HomepageUI } from "@/components/pages/HomepageUI";
import { demoMessages, type WishMessage } from "@/data/demo/messages";

type Panel = "community" | "write" | "memories" | "gift" | "help" | null;

const panelInfo: Record<Exclude<Panel, null>, { eyebrow: string; title: string }> = {
  community: { eyebrow: "NHỮNG ĐIỀU ƯỚC ĐANG NỞ", title: "Lời nhắn từ khu rừng" },
  write: { eyebrow: "TREO MỘT ĐIỀU ƯỚC", title: "Gửi chút ấm áp đi xa" },
  memories: { eyebrow: "MY LITTLE MEMORIES", title: "Những điều muốn giữ" },
  gift: { eyebrow: "PICK A GIFT", title: "Một món quà cho bạn" },
  help: { eyebrow: "CHÀO MỪNG ĐẾN VỚI KHU RỪNG", title: "Một chút tử tế, chuyền tay nhau" },
};

export function SingleScreenExperience() {
  const [panel, setPanel] = useState<Panel>(null);
  const [message, setMessage] = useState<WishMessage | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const panelRef = useRef<HTMLElement>(null);

  function closePanel() { setPanel(null); }

  useEffect(() => {
    if (!panel) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const focusables = () => Array.from(panelRef.current?.querySelectorAll<HTMLElement>("button:not(:disabled), a[href], input:not(:disabled), textarea:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex='-1'])") ?? []);
    focusables()[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); setPanel(null); return; }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1)?.focus(); }
      else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0]?.focus(); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => { window.removeEventListener("keydown", onKeyDown); previousFocus?.focus(); };
  }, [panel]);

  return (
    <main className="one-screen" aria-label="The Wish Tree">
      <BackgroundLayer />
      <HomepageUI
        soundOn={soundOn}
        onToggleSound={() => setSoundOn((value) => !value)}
        onOpenHelp={() => setPanel("help")}
        onOpenCommunity={() => setPanel("community")}
        onOpenMemories={() => setPanel("memories")}
        onOpenWrite={() => setPanel("write")}
        onOpenGift={() => setPanel("gift")}
        onHome={() => { setPanel(null); setMessage(null); }}
      />

      <section className="tree-world" aria-label="Cây thông điều ước">
        <div className="tree-stage"><ChristmasTree messages={demoMessages} onSelect={setMessage} /></div>
        <DecorationsLayer />
      </section>
      <SnowEffectsLayer />

      <AnimatePresence>
        {panel && <motion.div className="screen-panel-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) closePanel(); }}>
          <motion.section ref={panelRef} className={`screen-panel panel-${panel}`} role="dialog" aria-modal="true" aria-labelledby="screen-panel-title" initial={{ opacity: 0, y: 16, scale: .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: .985 }} transition={{ duration: .2 }}>
            <div className="panel-topline"><span>{panelInfo[panel].eyebrow}</span><button onClick={closePanel} aria-label="Đóng cửa sổ"><X size={17} /></button></div>
            {panel !== "gift" && <h2 id="screen-panel-title">{panelInfo[panel].title}</h2>}
            {panel === "gift" && <h2 id="screen-panel-title" className="sr-only">{panelInfo[panel].title}</h2>}
            {panel === "community" && <CommunityContent />}
            {panel === "write" && <WriteWishForm />}
            {panel === "memories" && <MemoriesContent />}
            {panel === "gift" && <GiftExperience />}
            {panel === "help" && <div className="help-copy"><p>Chọn một quả châu để đọc lời nhắn. Gửi đi điều bạn muốn trao, hoặc mở một món quà từ người lạ.</p><div className="help-actions"><button onClick={() => setPanel("write")}><Send size={15} /> Gửi một điều ước</button><button onClick={() => setPanel("gift")}><Heart size={15} /> Nhận lời nhắn</button></div><small>Những lời nhắn được kiểm duyệt trước khi xuất hiện công khai.</small></div>}
          </motion.section>
        </motion.div>}
      </AnimatePresence>
      <AnimatePresence>{message && <MessageModal message={message} onClose={() => setMessage(null)} />}</AnimatePresence>
      <div className="preview-mark">BẢN XEM TRƯỚC</div>
    </main>
  );
}
