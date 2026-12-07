"use client";

import { useActionState, useState } from "react";
import { setEventWindow, type EventWindowState } from "@/app/admin/actions";
import { isoToHcmLocal, type EventWindow } from "@/lib/eventWindow";

const ERRORS = {
  invalid_range: "Giờ đóng phải sau giờ mở, và cả hai đều cần điền.",
  forbidden: "Phiên đăng nhập đã hết. Hãy tải lại trang và đăng nhập lại.",
  server: "Không kết nối được máy chủ. Thử lại sau giây lát.",
};

/** The season's open and close times, entered and shown in Vietnam time. */
export function EventWindowForm({ current }: { current: EventWindow | null }) {
  const [state, formAction, pending] = useActionState<EventWindowState, FormData>(setEventWindow, { status: "idle" });
  // Controlled so the values survive the action (React resets uncontrolled fields after one).
  const [opensAt, setOpensAt] = useState(current ? isoToHcmLocal(current.opensAt) : "");
  const [closesAt, setClosesAt] = useState(current ? isoToHcmLocal(current.closesAt) : "");
  return (
    <form className="admin-card admin-window" action={formAction} aria-labelledby="window-title">
      <h2 id="window-title">Mùa Giáng Sinh</h2>
      <p className="admin-empty">Ngoài khoảng này, khách không gửi được lời nhắn và không mở được quà. Giờ Việt Nam (UTC+7).</p>
      <div className="admin-window-fields">
        <label>Mở cửa<input name="opens_at" type="datetime-local" required value={opensAt} onChange={(event) => setOpensAt(event.target.value)} /></label>
        <label>Đóng cửa<input name="closes_at" type="datetime-local" required value={closesAt} onChange={(event) => setClosesAt(event.target.value)} /></label>
        <button className="button button-gold" type="submit" disabled={pending}>{pending ? "Đang lưu…" : "Lưu thời gian"}</button>
      </div>
      <p className={state.status === "error" ? "form-error" : "admin-saved"} role={state.status === "error" ? "alert" : "status"}>
        {state.status === "error" ? ERRORS[state.code] : state.status === "saved" ? "Đã lưu. Trang chủ cập nhật trong giây lát." : ""}
      </p>
    </form>
  );
}
