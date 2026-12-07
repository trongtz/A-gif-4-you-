"use client";

import { useActionState, useState } from "react";
import { Check, EyeOff, Send } from "lucide-react";
import { submitLetter, type SubmitLetterCode, type SubmitLetterState } from "@/app/actions/letters";

const ERRORS: Record<SubmitLetterCode, string> = {
  too_short: "Lời nhắn cần có ít nhất 10 ký tự.",
  too_long: "Lời nhắn không thể dài quá 500 ký tự.",
  daily_limit: "Hôm nay bạn đã gửi đủ 5 lời nhắn. Hẹn bạn ngày mai nhé.",
  closed: "Mùa gửi thư đang tạm đóng. Hẹn bạn khi khu rừng mở cửa lại.",
  server: "Có chút trục trặc khi gửi. Bạn thử lại sau giây lát nhé.",
};

const IDLE: SubmitLetterState = { status: "idle" };

export function WriteWishForm() {
  const [state, formAction, pending] = useActionState(submitLetter, IDLE);
  const [content, setContent] = useState("");
  const [localError, setLocalError] = useState("");
  // The confirmation belongs to one result; "write another" dismisses it.
  const [dismissed, setDismissed] = useState<SubmitLetterState | null>(null);

  if (state.status === "sent" && state !== dismissed) {
    return <section className="submitted-card" aria-live="polite"><span className="submitted-icon"><Check size={25} /></span><div className="page-eyebrow">LỜI NHẮN ĐÃ ĐƯỢC GỬI</div><h2>Cảm ơn bạn đã thắp lên một ánh đèn.</h2><p>Lời nhắn đang chờ duyệt. Khi được duyệt, nó sẽ trở thành món quà cho tối đa 100 người lạ.</p>{/* The submit button is gone now: keep keyboard users on the confirmation. */}<button className="button button-gold" autoFocus onClick={() => { setContent(""); setDismissed(state); }}>Viết thêm một lời nhắn</button></section>;
  }

  const serverError = state.status === "error" && state !== dismissed ? ERRORS[state.code] : "";
  const error = localError || serverError;

  return <form
    className="wish-form"
    action={formAction}
    onSubmit={(event) => {
      const length = content.trim().length;
      if (length < 10 || length > 500) { event.preventDefault(); setLocalError(length < 10 ? ERRORS.too_short : ERRORS.too_long); return; }
      setLocalError("");
      setDismissed(null);
    }}
  >
    <textarea id="wish-content" name="body" aria-label="Lời nhắn của bạn" value={content} onChange={(event) => { setContent(event.target.value); setLocalError(""); if (state.status === "error") setDismissed(state); }} minLength={10} maxLength={500} placeholder="Viết ra một điều ước, một lời cảm ơn, hay vài dòng dịu dàng dành cho người lạ…" required rows={6} aria-describedby="wish-help wish-count wish-error" />
    <div className="textarea-meta"><span id="wish-help">Chỉ chia sẻ những điều bạn sẵn lòng gửi đến mọi người.</span><span id="wish-count">{content.length}/500</span></div>
    <div id="wish-error" className="form-error" role="alert">{error}</div>
    <p className="anonymous-check"><span className="fake-checkbox is-on" aria-hidden="true"><EyeOff size={15} /></span><span>Mọi lá thư đều ẩn danh <small>Tên của bạn không bao giờ hiển thị trên cây hay bên cạnh lá thư.</small></span></p>
    <button className="button button-gold form-submit" type="submit" disabled={pending}><span>{pending ? "Đang gửi…" : "Gửi lời nhắn"}</span><Send size={16} /></button>
    <p className="moderation-note"><span>✦</span> Lời nhắn sẽ được duyệt trước khi trở thành món quà cho người lạ.</p>
  </form>;
}
