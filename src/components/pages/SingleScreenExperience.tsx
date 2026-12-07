"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Send, X } from "lucide-react";
import { ChristmasScene } from "@/components/christmas/ChristmasScene";
import { ChristmasTree } from "@/components/christmas/ChristmasTree";
import { MessageModal } from "@/components/christmas/MessageModal";
import { ORNAMENT_ANCHORS } from "@/components/christmas/treeAnchors";
import { useAmbientSound } from "@/components/christmas/useAmbientSound";
import { SiteHeader, type HeaderView } from "@/components/layout/SiteHeader";
import { CommunityContent } from "@/components/pages/CommunityContent";
import { GiftExperience } from "@/components/pages/GiftExperience";
import { MemoriesContent } from "@/components/pages/MemoriesContent";
import { WriteWishForm } from "@/components/pages/WriteWishForm";
import { HeroActions } from "@/components/pages/HeroActions";
import { demoMessages, type WishMessage } from "@/data/demo/messages";

type Panel = "community" | "write" | "memories" | "gift" | "help" | null;

const panelInfo: Record<Exclude<Panel, null>, { eyebrow: string; title: string }> = {
  community: { eyebrow: "NHỮNG ĐIỀU ƯỚC ĐANG NỞ", title: "Lời nhắn từ khu rừng" },
  write: { eyebrow: "TREO MỘT ĐIỀU ƯỚC", title: "Gửi chút ấm áp đi xa" },
  memories: { eyebrow: "NHỮNG KỶ NIỆM NHỎ", title: "Những điều muốn giữ" },
  gift: { eyebrow: "CHỌN MỘT MÓN QUÀ", title: "Một món quà cho bạn" },
  help: { eyebrow: "CHÀO MỪNG ĐẾN VỚI KHU RỪNG", title: "Một chút tử tế, chuyền tay nhau" },
};

export function SingleScreenExperience() {
  const [panel, setPanel] = useState<Panel>(null);
  const [message, setMessage] = useState<WishMessage | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  useAmbientSound(soundOn);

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

  const activeView: HeaderView = panel === "community" || panel === "memories" ? panel : "home";
  const navigate = (view: HeaderView) => {
    if (view === "home") { setPanel(null); setMessage(null); return; }
    setPanel(view);
  };

  return (
    <main className="one-screen" aria-label="The Wish Tree">
      <ChristmasScene paused={panel !== null || message !== null}>
        <ChristmasTree messages={demoMessages} onSelect={setMessage} />
      </ChristmasScene>
      <SiteHeader
        active={activeView}
        wishCount={demoMessages.length}
        soundOn={soundOn}
        onToggleSound={() => setSoundOn((value) => !value)}
        onNavigate={navigate}
        onOpenHelp={() => setPanel("help")}
      />
      <HeroActions
        ornamentCount={Math.min(demoMessages.length, ORNAMENT_ANCHORS.length)}
        onSendWish={() => setPanel("write")}
        onOpenGift={() => setPanel("gift")}
      />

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
    </main>
  );
}
