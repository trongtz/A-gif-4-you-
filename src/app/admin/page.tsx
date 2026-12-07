import type { Metadata } from "next";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { OwnerSignIn } from "@/components/admin/OwnerSignIn";
import { signOutOwner } from "./actions";
import "./admin.css";

export const metadata: Metadata = { title: "Quản trị — The Wish Tree", robots: { index: false, follow: false } };

/** The owner's page. Everyone else only ever sees the sign-in form; the database enforces the rest. */
export default async function AdminPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.rpc("is_owner");
  if (data !== true) return <main className="admin-page"><OwnerSignIn /></main>;

  return (
    <main className="admin-page">
      <header className="admin-header">
        <div><span className="page-eyebrow">KHU VỰC QUẢN TRỊ</span><h1>The Wish Tree</h1></div>
        <form action={signOutOwner}><button className="button button-quiet" type="submit">Đăng xuất</button></form>
      </header>
      <section className="admin-card"><p>Bạn đã đăng nhập với quyền chủ trang.</p></section>
    </main>
  );
}
