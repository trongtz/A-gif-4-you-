"use client";

import { useEffect } from "react";
import { StatePanel } from "@/components/ui/StatePanel";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <main className="content-page loading-page"><StatePanel kind="error" title="Khu rừng đang khẽ khựng lại" description="Đã có lỗi khi mở trang này. Bạn có thể thử lại." action={<button className="button button-quiet" onClick={() => reset()}>Thử tải lại</button>} /></main>;
}
