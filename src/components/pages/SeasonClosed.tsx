import { Moon } from "lucide-react";
import type { EventPhase, EventWindow } from "@/lib/eventWindow";
import { StatePanel } from "@/components/ui/StatePanel";

const WHEN = new Intl.DateTimeFormat("vi-VN", { hour: "2-digit", minute: "2-digit", day: "numeric", month: "numeric", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });

/** One sentence for the closed season, in Vietnam time. */
export function seasonMessage(phase: Exclude<EventPhase, "open">, window: EventWindow | null): string {
  if (phase === "before") return window ? `Khu rừng mở cửa lúc ${WHEN.format(new Date(window.opensAt))}.` : "Khu rừng sắp mở cửa.";
  return "Mùa thư năm nay đã khép lại. Cảm ơn bạn đã ghé thăm.";
}

/** The small banner under the title while sending and opening are paused. */
export function SeasonBanner({ phase, window }: { phase: Exclude<EventPhase, "open">; window: EventWindow | null }) {
  return <p className="season-banner" role="status"><Moon size={14} aria-hidden="true" /> {seasonMessage(phase, window)}</p>;
}

/** Shown in the write and gift panels instead of the form or the box. */
export function SeasonClosedPanel({ phase, window, what }: { phase: Exclude<EventPhase, "open">; window: EventWindow | null; what: "write" | "gift" }) {
  const title = what === "write" ? "Tạm dừng nhận lời nhắn" : "Tạm dừng mở quà";
  const lead = what === "write" ? "Việc gửi lời nhắn đang tạm dừng ngoài mùa Giáng Sinh." : "Việc mở quà đang tạm dừng ngoài mùa Giáng Sinh.";
  return <StatePanel kind="empty" title={title} description={`${lead} ${seasonMessage(phase, window)}`} />;
}
