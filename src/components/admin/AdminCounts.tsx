export type Counts = { pending_letters: number; pending_replies: number; open_reports: number; approved_letters: number; deliveries: number };

const LABELS: [keyof Counts, string][] = [
  ["pending_letters", "Thư chờ duyệt"],
  ["pending_replies", "Hồi âm chờ duyệt"],
  ["open_reports", "Báo cáo đang mở"],
  ["approved_letters", "Thư đang là quà"],
  ["deliveries", "Lượt quà đã trao"],
];

const NUMBER = new Intl.NumberFormat("vi-VN");

/** The owner's numbers at a glance. */
export function AdminCounts({ counts }: { counts: Counts | null }) {
  if (!counts) return null;
  return (
    <dl className="admin-counts">
      {LABELS.map(([key, label]) => <div key={key} className="admin-count-tile"><dt>{label}</dt><dd>{NUMBER.format(counts[key])}</dd></div>)}
    </dl>
  );
}
