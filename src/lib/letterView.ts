import type { WishMessage } from "@/data/demo/messages";

const ORNAMENTS: WishMessage["ornament"][] = ["gold", "rose", "ice", "berry"];
const DAY = new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "numeric", timeZone: "Asia/Ho_Chi_Minh" });

/** Shapes a real letter for the card and modal. The ornament colour is decoration picked from the id. */
export function asMessage(letter: { id: string; body: string; at: string; hearts?: number }): WishMessage {
  const seed = [...letter.id].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return {
    id: letter.id,
    content: letter.body,
    category: "random",
    label: "Lời nhắn từ một người lạ",
    ornament: ORNAMENTS[seed % ORNAMENTS.length],
    likes: letter.hearts ?? 0,
    comments: 0,
    time: DAY.format(new Date(letter.at)),
  };
}
