"use client";

import { useState } from "react";
import { Flag } from "lucide-react";
import { reportContent } from "@/app/actions/social";

const MESSAGES = {
  ok: "Đã gửi báo cáo. Cảm ơn bạn đã giữ khu rừng an toàn.",
  not_readable: "Nội dung này không còn hiển thị.",
  daily_limit: "Hôm nay bạn đã báo cáo đủ 5 lần. Hẹn bạn ngày mai.",
  error: "Chưa gửi được báo cáo. Thử lại sau giây lát.",
};

/** A quiet "Báo cáo" control; asks once before sending. */
export function ReportButton({ targetType, targetId, compact = false }: { targetType: "letter" | "reply"; targetId: string; compact?: boolean }) {
  const [state, setState] = useState<keyof typeof MESSAGES | "sending" | null>(null);
  async function send() {
    if (state === "sending" || state === "ok") return;
    if (!window.confirm(targetType === "letter" ? "Báo cáo lá thư này cho người kiểm duyệt?" : "Báo cáo hồi âm này cho người kiểm duyệt?")) return;
    setState("sending");
    setState((await reportContent(targetType, targetId)).status);
  }
  return (
    <span className={`report-control${compact ? " is-compact" : ""}`}>
      <button type="button" className="report-button" onClick={send} disabled={state === "sending" || state === "ok"} aria-label={targetType === "letter" ? "Báo cáo lá thư" : "Báo cáo hồi âm"}>
        <Flag size={13} />{!compact && <span>{state === "ok" ? "Đã báo cáo" : "Báo cáo"}</span>}
      </button>
      {state && state !== "sending" && <span className="report-status" role="status">{MESSAGES[state]}</span>}
    </span>
  );
}
