"use client";

import { useEffect, useState } from "react";
import { Send, Trash2 } from "lucide-react";
import { addReply, deleteMyReply, listReplies, type AddReplyResult, type Reply } from "@/app/actions/social";
import { ANONYMOUS_SIGNATURE } from "@/data/demo/messages";
import { ReportButton } from "./ReportButton";

const ERRORS: Record<Extract<AddReplyResult, { status: "error" }>["code"], string> = {
  too_short: "Hồi âm cần có ít nhất một ký tự.",
  too_long: "Hồi âm không thể dài quá 300 ký tự.",
  rate_limited: "Bạn đã gửi 10 hồi âm trong một giờ. Nghỉ một chút rồi viết tiếp nhé.",
  not_readable: "Lá thư này không còn mở cho mọi người.",
  server: "Chưa gửi được. Thử lại sau giây lát.",
};

/** Replies under a letter: approved ones for everyone, your own pending ones for you, and a reply box. */
export function LetterReplies({ letterId }: { letterId: string }) {
  const [replies, setReplies] = useState<Reply[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");

  async function load() {
    const result = await listReplies(letterId);
    if (result.status === "ok") { setReplies(result.replies); setFailed(false); } else setFailed(true);
  }

  useEffect(() => {
    let live = true;
    listReplies(letterId).then((result) => { if (!live) return; if (result.status === "ok") setReplies(result.replies); else setFailed(true); });
    return () => { live = false; };
  }, [letterId]);

  async function send(event: React.FormEvent) {
    event.preventDefault();
    if (sending) return;
    const text = body.trim();
    if (!text) { setMessage(ERRORS.too_short); return; }
    if (text.length > 300) { setMessage(ERRORS.too_long); return; }
    setSending(true);
    const result = await addReply(letterId, text);
    setSending(false);
    if (result.status === "pending") { setBody(""); setMessage("Đã gửi. Hồi âm sẽ hiện cho mọi người sau khi được duyệt."); await load(); }
    else setMessage(ERRORS[result.code]);
  }

  async function remove(id: string) {
    if (!window.confirm("Xoá hồi âm này?")) return;
    const result = await deleteMyReply(id);
    if (result.ok) await load(); else setMessage("Chưa xoá được. Thử lại sau giây lát.");
  }

  return (
    <div className="letter-replies">
      {failed && <p className="replies-empty">Chưa tải được hồi âm.</p>}
      {replies && replies.length === 0 && <p className="replies-empty">Chưa có hồi âm nào. Hãy là người đầu tiên.</p>}
      {replies && replies.length > 0 && <ol className="replies-list">
        {replies.map((reply) => (
          <li key={reply.id} className="reply-item">
            <div className="reply-meta">{ANONYMOUS_SIGNATURE}{reply.mine && <span className="reply-mine"> · của bạn</span>}{reply.pending && <span className="reply-pending"> · Chờ duyệt</span>}
              {reply.mine && <button className="reply-delete" onClick={() => remove(reply.id)} aria-label="Xoá hồi âm của bạn"><Trash2 size={14} /></button>}
              {!reply.mine && !reply.pending && <ReportButton targetType="reply" targetId={reply.id} compact />}
            </div>
            <p>{reply.body}</p>
          </li>
        ))}
      </ol>}
      <form className="reply-form" onSubmit={send}>
        <textarea value={body} onChange={(event) => { setBody(event.target.value); setMessage(""); }} maxLength={300} rows={2} placeholder="Viết một lời hồi âm ẩn danh…" aria-label="Lời hồi âm" aria-describedby="reply-status" />
        <div className="reply-form-row">
          <span id="reply-status" className="reply-status" role="status">{message || `${body.length}/300`}</span>
          <button className="button button-gold" type="submit" disabled={sending}>{sending ? "Đang gửi…" : "Gửi"}<Send size={14} /></button>
        </div>
      </form>
    </div>
  );
}
