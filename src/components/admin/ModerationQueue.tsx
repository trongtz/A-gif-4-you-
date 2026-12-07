"use client";

import { useState, useTransition } from "react";
import { decideLetter, decideReply, hideLetter, type ModerationCode } from "@/app/admin/actions";

export type PendingLetter = { id: string; body: string; created_at: string };
export type ApprovedLetter = { id: string; body: string; approved_at: string; recipient_count: number };
export type PendingReply = { id: string; body: string; created_at: string; letter_body: string };

const ERRORS: Record<ModerationCode, string> = {
  forbidden: "Phiên đăng nhập đã hết. Hãy tải lại trang và đăng nhập lại.",
  not_found: "Không tìm thấy lá thư này nữa.",
  invalid_transition: "Lá thư này đã được xử lý rồi. Tải lại trang để xem trạng thái mới.",
  invalid_decision: "Thao tác không hợp lệ.",
  server: "Không kết nối được máy chủ. Thử lại sau giây lát.",
};

const WHEN = new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ho_Chi_Minh" });

function useItemAction() {
  const [busy, setBusy] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [, startTransition] = useTransition();
  const run = (id: string, action: () => Promise<{ ok: true } | { ok: false; code: ModerationCode }>) => {
    setBusy(id);
    setErrors((current) => ({ ...current, [id]: "" }));
    startTransition(async () => {
      const result = await action();
      if (!result.ok) setErrors((current) => ({ ...current, [id]: ERRORS[result.code] }));
      setBusy(null);
    });
  };
  return { busy, errors, run };
}

export function ModerationQueue({ pending, approved, replies }: { pending: PendingLetter[]; approved: ApprovedLetter[]; replies: PendingReply[] }) {
  const queue = useItemAction();
  const replyQueue = useItemAction();
  const published = useItemAction();

  return (
    <>
      <section className="admin-card" aria-labelledby="queue-title">
        <h2 id="queue-title">Chờ duyệt <span className="admin-count">{pending.length}</span></h2>
        {pending.length === 0 && <p className="admin-empty">Không còn lá thư nào chờ duyệt.</p>}
        <ol className="admin-list">
          {pending.map((letter) => (
            <li key={letter.id} className="admin-item">
              <p className="admin-body">{letter.body}</p>
              <div className="admin-item-meta">
                <time dateTime={letter.created_at}>Gửi lúc {WHEN.format(new Date(letter.created_at))}</time>
                <div className="admin-item-actions">
                  <button className="button button-gold" disabled={queue.busy === letter.id} onClick={() => queue.run(letter.id, () => decideLetter(letter.id, "approve"))}>Duyệt</button>
                  <button className="button button-quiet" disabled={queue.busy === letter.id} onClick={() => queue.run(letter.id, () => decideLetter(letter.id, "reject"))}>Từ chối</button>
                </div>
              </div>
              {queue.errors[letter.id] && <p className="form-error" role="alert">{queue.errors[letter.id]}</p>}
            </li>
          ))}
        </ol>
      </section>

      <section className="admin-card" aria-labelledby="replies-title">
        <h2 id="replies-title">Hồi âm chờ duyệt <span className="admin-count">{replies.length}</span></h2>
        {replies.length === 0 && <p className="admin-empty">Không còn hồi âm nào chờ duyệt.</p>}
        <ol className="admin-list">
          {replies.map((reply) => (
            <li key={reply.id} className="admin-item">
              <p className="admin-context">Trả lời thư: “{reply.letter_body}”</p>
              <p className="admin-body">{reply.body}</p>
              <div className="admin-item-meta">
                <time dateTime={reply.created_at}>Gửi lúc {WHEN.format(new Date(reply.created_at))}</time>
                <div className="admin-item-actions">
                  <button className="button button-gold" disabled={replyQueue.busy === reply.id} onClick={() => replyQueue.run(reply.id, () => decideReply(reply.id, "approve"))}>Duyệt</button>
                  <button className="button button-quiet" disabled={replyQueue.busy === reply.id} onClick={() => replyQueue.run(reply.id, () => decideReply(reply.id, "reject"))}>Từ chối</button>
                </div>
              </div>
              {replyQueue.errors[reply.id] && <p className="form-error" role="alert">{replyQueue.errors[reply.id]}</p>}
            </li>
          ))}
        </ol>
      </section>

      <section className="admin-card" aria-labelledby="approved-title">
        <h2 id="approved-title">Đang là quà <span className="admin-count">{approved.length}</span></h2>
        {approved.length === 0 && <p className="admin-empty">Chưa có lá thư nào được duyệt.</p>}
        <ol className="admin-list">
          {approved.map((letter) => (
            <li key={letter.id} className="admin-item">
              <p className="admin-body">{letter.body}</p>
              <div className="admin-item-meta">
                <span>Duyệt lúc {WHEN.format(new Date(letter.approved_at))} · {letter.recipient_count}/100 người đã nhận</span>
                <div className="admin-item-actions">
                  <button className="button button-quiet" disabled={published.busy === letter.id} onClick={() => { if (window.confirm("Ẩn lá thư này? Nó sẽ không được gửi hay hiển thị cho ai nữa.")) published.run(letter.id, () => hideLetter(letter.id)); }}>Ẩn</button>
                </div>
              </div>
              {published.errors[letter.id] && <p className="form-error" role="alert">{published.errors[letter.id]}</p>}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
