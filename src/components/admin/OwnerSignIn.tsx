"use client";

import { useActionState, useState } from "react";
import { signInOwner, type OwnerSignInState } from "@/app/admin/actions";

const ERRORS = {
  invalid: "Email hoặc mật khẩu không đúng.",
  server: "Không kết nối được máy chủ. Thử lại sau giây lát.",
};

export function OwnerSignIn() {
  const [state, formAction, pending] = useActionState<OwnerSignInState, FormData>(signInOwner, { status: "idle" });
  // Controlled so a failed attempt keeps the email (React resets uncontrolled fields after an action).
  const [email, setEmail] = useState("");
  return (
    <form className="admin-card admin-signin" action={formAction}>
      <span className="page-eyebrow">KHU VỰC QUẢN TRỊ</span>
      <h1>Đăng nhập chủ trang</h1>
      <label>Email<input name="email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
      <label>Mật khẩu<input name="password" type="password" autoComplete="current-password" required /></label>
      <div className="form-error" role="alert">{state.status === "error" ? ERRORS[state.code] : ""}</div>
      <button className="button button-gold" type="submit" disabled={pending}>{pending ? "Đang đăng nhập…" : "Đăng nhập"}</button>
    </form>
  );
}
