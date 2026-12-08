import type { Metadata } from "next";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { OwnerSignIn } from "@/components/admin/OwnerSignIn";
import { EventWindowForm } from "@/components/admin/EventWindowForm";
import { ChangePasswordForm } from "@/components/admin/ChangePasswordForm";
import { AdminCounts, type Counts } from "@/components/admin/AdminCounts";
import { ReportsQueue, type OpenReport } from "@/components/admin/ReportsQueue";
import { getEventWindow } from "@/lib/publicStats";
import { ModerationQueue, type ApprovedLetter, type PendingLetter, type PendingReply } from "@/components/admin/ModerationQueue";
import { signOutOwner } from "./actions";
import "./admin.css";

export const metadata: Metadata = { title: "Quản trị — The Wish Tree", robots: { index: false, follow: false } };

/** The owner's page. Everyone else only ever sees the sign-in form; the database enforces the rest. */
export default async function AdminPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.rpc("is_owner");
  if (data !== true) return <main className="admin-page"><OwnerSignIn /></main>;

  const [pending, approved, replies, reports, counts, eventWindow] = await Promise.all([
    supabase.rpc("list_pending_letters"), supabase.rpc("list_approved_letters"), supabase.rpc("list_pending_replies"),
    supabase.rpc("list_open_reports"), supabase.rpc("admin_counts"), getEventWindow(),
  ]);
  const letters = <T,>(result: { data: unknown }, key = "letters") => (((result.data as Record<string, unknown> | null)?.[key] as T[] | undefined) ?? []);
  const failed = !(pending.data as { ok?: boolean } | null)?.ok || !(approved.data as { ok?: boolean } | null)?.ok || !(replies.data as { ok?: boolean } | null)?.ok || !(reports.data as { ok?: boolean } | null)?.ok;
  const countData = counts.data as (Counts & { ok?: boolean }) | null;

  return (
    <main className="admin-page">
      <header className="admin-header">
        <div><span className="page-eyebrow">KHU VỰC QUẢN TRỊ</span><h1>The Wish Tree</h1></div>
        <form action={signOutOwner}><button className="button button-quiet" type="submit">Đăng xuất</button></form>
      </header>
      {failed && <p className="admin-card form-error" role="alert">Không tải được danh sách. Tải lại trang để thử lại.</p>}
      <AdminCounts counts={countData?.ok ? countData : null} />
      <ReportsQueue reports={letters<OpenReport>(reports, "reports")} />
      <ModerationQueue pending={letters<PendingLetter>(pending)} approved={letters<ApprovedLetter>(approved)} replies={letters<PendingReply>(replies, "replies")} />
      <EventWindowForm current={eventWindow} />
      <ChangePasswordForm />
    </main>
  );
}
