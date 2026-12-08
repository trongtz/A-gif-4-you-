import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Wish Tree — Một điều ước nhỏ, một chút ấm áp",
  description: "Một khu rừng Giáng Sinh nhỏ để những điều ước và lời tử tế tìm thấy nhau.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>{children}<Analytics /></body></html>;
}
