"use client";

import { useState, useTransition } from "react";
import { resolveReport, type ModerationCode } from "@/app/admin/actions";

export type OpenReport = { target_type: "letter" | "reply"; target_id: string; body: string | null; count: number; first_reported_at: string };

const WHEN = new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ho_Chi_Minh" });
const ERRORS: Record<ModerationCode, string> = {
  forbidden: "Phiên đăng nhập đã hết. Hãy tải lại trang và đăng nhập lại.",
  not_found: "Báo cáo này đã được xử lý rồi.",
  invalid_transition: "Nội dung này đã được xử lý rồi.",
  invalid_decision: "Thao tác không hợp lệ.",
  server: "Không kết nối được máy chủ. Thử lại sau giây lát.",
};

/** Reported content, grouped per letter or reply. Reporters are never shown. */
export function ReportsQueue({ reports }: { reports: OpenReport[] }) {
  const [busy, setBusy] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [, startTransition] = useTransition();

  const act = (report: OpenReport, action: "hide" | "dismiss") => {
    if (action === "hide" && !window.confirm("Ẩn nội dung này? Nó sẽ không hiển thị cho ai nữa.")) return;
    setBusy(report.target_id);
    startTransition(async () => {
      const result = await resolveReport(report.target_type, report.target_id, action);
      if (!result.ok) setErrors((current) => ({ ...current, [report.target_id]: ERRORS[result.code] }));
      setBusy(null);
    });
  };

  return (
    <section className="admin-card" aria-labelledby="reports-title">
      <h2 id="reports-title">Báo cáo <span className="admin-count">{reports.length}</span></h2>
      {reports.length === 0 && <p className="admin-empty">Không có báo cáo nào đang mở.</p>}
      <ol className="admin-list">
        {reports.map((report) => (
          <li key={`${report.target_type}:${report.target_id}`} className="admin-item">
            <p className="admin-context">{report.target_type === "letter" ? "Lá thư" : "Hồi âm"} · {report.count} lượt báo cáo · từ {WHEN.format(new Date(report.first_reported_at))}</p>
            <p className="admin-body">{report.body ?? "(Nội dung đã bị xoá)"}</p>
            <div className="admin-item-meta">
              <span />
              <div className="admin-item-actions">
                <button className="button button-gold" disabled={busy === report.target_id} onClick={() => act(report, "hide")}>Ẩn</button>
                <button className="button button-quiet" disabled={busy === report.target_id} onClick={() => act(report, "dismiss")}>Bỏ qua</button>
              </div>
            </div>
            {errors[report.target_id] && <p className="form-error" role="alert">{errors[report.target_id]}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
