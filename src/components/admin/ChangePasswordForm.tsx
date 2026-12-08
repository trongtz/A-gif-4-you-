"use client";

import { useActionState } from "react";
import { changePassword, type ChangePasswordState } from "@/app/admin/actions";
import { MIN_OWNER_PASSWORD } from "@/lib/ownerPassword";

const ERRORS = {
  wrong_current: "Mật khẩu hiện tại không đúng.",
  too_short: `Mật khẩu mới cần ít nhất ${MIN_OWNER_PASSWORD} ký tự.`,
  unchanged: "Mật khẩu mới phải khác mật khẩu hiện tại.",
  mismatch: "Hai lần nhập mật khẩu mới không khớp.",
  forbidden: "Phiên đăng nhập đã hết. Hãy tải lại trang và đăng nhập lại.",
  server: "Không kết nối được máy chủ. Thử lại sau giây lát.",
};

/** The owner's own password. Fields reset after each attempt: nothing secret stays on screen. */
export function ChangePasswordForm() {
  const [state, formAction, pending] = useActionState<ChangePasswordState, FormData>(changePassword, { status: "idle" });
  return (
    <form className="admin-card admin-password" action={formAction} aria-labelledby="password-title">
      <h2 id="password-title">Đổi mật khẩu</h2>
      <div className="admin-password-fields">
        <label>Mật khẩu hiện tại<input name="current_password" type="password" autoComplete="current-password" required /></label>
        <label>Mật khẩu mới<input name="new_password" type="password" autoComplete="new-password" minLength={MIN_OWNER_PASSWORD} required /></label>
        <label>Nhập lại mật khẩu mới<input name="confirm_password" type="password" autoComplete="new-password" minLength={MIN_OWNER_PASSWORD} required /></label>
        <button className="button button-gold" type="submit" disabled={pending}>{pending ? "Đang đổi…" : "Đổi mật khẩu"}</button>
      </div>
      <p className={state.status === "error" ? "form-error" : "admin-saved"} role={state.status === "error" ? "alert" : "status"}>
        {state.status === "error" ? ERRORS[state.code] : state.status === "saved" ? "Đã đổi mật khẩu. Lần sau hãy đăng nhập bằng mật khẩu mới." : ""}
      </p>
    </form>
  );
}
