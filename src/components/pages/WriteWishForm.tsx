"use client";

import { FormEvent, useState } from "react";
import { Check, EyeOff, Send } from "lucide-react";

export function WriteWishForm() {
  const [content, setContent] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (content.trim().length < 10) { setError("Lời nhắn cần có ít nhất 10 ký tự."); return; }
    if (content.trim().length > 500) { setError("Lời nhắn không thể dài quá 500 ký tự."); return; }
    setError("");
    setSubmitted(true);
  }

  if (submitted) return <section className="submitted-card" aria-live="polite"><span className="submitted-icon"><Check size={25} /></span><div className="page-eyebrow">LỜI ƯỚC ĐÃ ĐƯỢC GỬI</div><h2>Cảm ơn bạn đã thắp lên một ánh đèn.</h2><p>Trong bản xem trước này, lời nhắn chưa được lưu lên hệ thống. Khi backend được kết nối, lời ước sẽ vào hàng chờ kiểm duyệt trước khi xuất hiện trên cây.</p><button className="button button-gold" onClick={() => { setContent(""); setSubmitted(false); }}>Viết thêm một lời ước</button></section>;

  return <form className="wish-form" onSubmit={submit}>
    <div className="form-heading"><div className="form-orb" aria-hidden="true" /><div><span className="form-step">MỘT LỜI NHẮN NHỎ</span><h2>Điều bạn muốn gửi đi?</h2></div></div>
    <label className="field-label" htmlFor="wish-content">Lời nhắn của bạn</label>
    <textarea id="wish-content" value={content} onChange={(event) => { setContent(event.target.value); setError(""); }} minLength={10} maxLength={500} placeholder="Viết ra một điều ước, một lời cảm ơn, hay vài dòng dịu dàng dành cho người lạ…" required rows={6} aria-describedby="wish-help wish-count wish-error" />
    <div className="textarea-meta"><span id="wish-help">Chỉ chia sẻ những điều bạn sẵn lòng gửi đến mọi người.</span><span id="wish-count">{content.length}/500</span></div>
    <div id="wish-error" className="form-error" role="alert">{error}</div>
    <p className="anonymous-check"><span className="fake-checkbox is-on" aria-hidden="true"><EyeOff size={11} /></span><span>Mọi lá thư đều ẩn danh <small>Tên của bạn không bao giờ hiển thị trên cây hay bên cạnh lá thư.</small></span></p>
    <button className="button button-gold form-submit" type="submit"><span>Gửi lời ước</span><Send size={16} /></button>
    <p className="moderation-note"><span>✦</span> Lời nhắn sẽ được kiểm duyệt trước khi treo lên cây.</p>
    <p className="demo-notice form-demo-notice">Bản xem trước giao diện — biểu mẫu chưa gửi dữ liệu lên máy chủ.</p>
  </form>;
}
