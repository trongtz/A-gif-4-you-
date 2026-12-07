"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { listCommunity, type CommunityLetter } from "@/app/actions/community";
import { WishCard } from "@/components/wishes/WishCard";
import { MessageModal } from "@/components/christmas/MessageModal";
import { StatePanel } from "@/components/ui/StatePanel";
import { asMessage } from "@/lib/letterView";

const PAGE_SIZE = 3;

/** The 50 most-hearted letters, for everyone. Reading here is not a gift and counts toward nothing. */
export function CommunityContent() {
  const [letters, setLetters] = useState<CommunityLetter[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<CommunityLetter | null>(null);

  const load = useCallback(async () => {
    const result = await listCommunity();
    if (result.status === "ok") { setLetters(result.letters); setFailed(false); } else setFailed(true);
  }, []);

  useEffect(() => {
    let live = true;
    listCommunity().then((result) => { if (!live) return; if (result.status === "ok") setLetters(result.letters); else setFailed(true); });
    return () => { live = false; };
  }, []);

  if (failed && !letters) return <StatePanel kind="error" title="Chưa tải được cộng đồng" description="Có chút trục trặc khi tải lời nhắn. Thử lại sau giây lát nhé." action={<button className="button button-quiet" onClick={load}>Thử lại</button>} />;
  if (!letters) return <StatePanel kind="loading" title="Đang tải lời nhắn…" description="Những lời được yêu thương nhất đang tới." />;
  if (letters.length === 0) return <StatePanel kind="empty" title="Chưa có lời nhắn nào ở đây" description="Khi một món quà được thả tim, lời nhắn ấy sẽ xuất hiện ở đây cho mọi người cùng đọc." />;

  const pageCount = Math.ceil(letters.length / PAGE_SIZE);
  const current = Math.min(page, pageCount - 1);
  const visible = letters.slice(current * PAGE_SIZE, current * PAGE_SIZE + PAGE_SIZE);

  return (
    <>
      <p className="community-intro">Những lời nhắn được thả tim nhiều nhất, ai cũng có thể đọc.</p>
      <div className="wish-grid">
        {visible.map((letter) => (
          <WishCard key={letter.id} message={asMessage({ id: letter.id, body: letter.body, at: letter.approvedAt, hearts: letter.hearts })} onOpen={() => setSelected(letter)} />
        ))}
      </div>
      {pageCount > 1 && (
        <div className="community-pagination">
          <button onClick={() => setPage(Math.max(0, current - 1))} disabled={current === 0}>Trước</button>
          <span>{current + 1} / {pageCount}</span>
          <button onClick={() => setPage(Math.min(pageCount - 1, current + 1))} disabled={current + 1 === pageCount}>Tiếp</button>
        </div>
      )}
      <AnimatePresence>{selected && <MessageModal message={asMessage({ id: selected.id, body: selected.body, at: selected.approvedAt })} letterId={selected.id} onClose={() => { setSelected(null); load(); }} />}</AnimatePresence>
    </>
  );
}
