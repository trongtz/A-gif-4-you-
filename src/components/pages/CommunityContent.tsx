"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "motion/react";
import { demoMessages, categories, type WishCategory, type WishMessage } from "@/data/demo/messages";
import { WishCard } from "@/components/wishes/WishCard";
import { MessageModal } from "@/components/christmas/MessageModal";
import { StatePanel } from "@/components/ui/StatePanel";

export function CommunityContent() {
  const [activeCategory, setActiveCategory] = useState<WishCategory | "all">("all");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<WishMessage | null>(null);

  const messages = useMemo(() => {
    const filtered = activeCategory === "all"
      ? [...demoMessages]
      : demoMessages.filter((message) => message.category === activeCategory);
    return sort === "popular" ? filtered.sort((a, b) => b.likes - a.likes) : filtered;
  }, [activeCategory, sort]);

  const pageCount = Math.max(1, Math.ceil(messages.length / 3));
  const visibleMessages = messages.slice(page * 3, page * 3 + 3);

  return (
    <>
      <div className="community-controls">
        <div className="category-filters" role="group" aria-label="Lọc theo chủ đề">
          {categories.map((category) => (
            <button
              key={category.value}
              className={activeCategory === category.value ? "filter-active" : ""}
              onClick={() => { setActiveCategory(category.value); setPage(0); }}
            >
              {category.label}
            </button>
          ))}
        </div>
        <label className="sort-select">
          Sắp xếp
          <select value={sort} onChange={(event) => { setSort(event.target.value); setPage(0); }}>
            <option value="newest">Mới nhất</option>
            <option value="popular">Được yêu thích</option>
          </select>
        </label>
      </div>

      {messages.length > 0 ? (
        <>
          <div className="wish-grid">
            {visibleMessages.map((message) => (
              <WishCard key={message.id} message={message} onOpen={() => setSelected(message)} />
            ))}
          </div>
          {pageCount > 1 && (
            <div className="community-pagination">
              <button onClick={() => setPage((value) => Math.max(0, value - 1))} disabled={page === 0}>Trước</button>
              <span>{page + 1} / {pageCount}</span>
              <button onClick={() => setPage((value) => Math.min(pageCount - 1, value + 1))} disabled={page + 1 === pageCount}>Tiếp</button>
            </div>
          )}
        </>
      ) : (
        <StatePanel kind="empty" title="Chưa có lời nhắn ở đây" description="Hãy thử một chủ đề khác hoặc quay lại sau nhé." />
      )}

      <div className="demo-notice"><span className="notice-spark">✦</span> Nội dung trên trang là dữ liệu minh họa cho bản xem trước giao diện.</div>
      <AnimatePresence>{selected && <MessageModal message={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </>
  );
}
