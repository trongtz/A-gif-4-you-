/** A letter as the card and modal show it. Built from real data by asMessage(). */
export type WishMessage = {
  id: string;
  content: string;
  label: string;
  ornament: "gold" | "rose" | "ice" | "berry";
  /** The real heart count. */
  likes: number;
  time: string;
};

/** Every letter and reply is anonymous: no name is ever stored with or shown beside one. */
export const ANONYMOUS_SIGNATURE = "Ẩn danh";
