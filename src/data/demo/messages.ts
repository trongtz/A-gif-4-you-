/**
 * UI-only fixtures for the design phase. Kept outside feature/server modules so
 * they can be replaced by Supabase-backed query services without leaking into
 * production business logic. Never import this module from server actions.
 */
export type WishCategory = "wish" | "love" | "gratitude" | "motivation" | "confession" | "random";

export type WishMessage = {
  id: string;
  content: string;
  category: WishCategory;
  label: string;
  ornament: "gold" | "rose" | "ice" | "berry";
  likes: number;
  comments: number;
  time: string;
  author: string;
};

export const demoMessages: WishMessage[] = [
  { id: "wish-01", content: "Mong cho những người mình thương luôn có một nơi bình yên để trở về, dù ngoài kia có nhiều bão giông đến đâu.", category: "wish", label: "Điều ước", ornament: "gold", likes: 128, comments: 12, time: "12 phút trước", author: "Một người bạn" },
  { id: "wish-02", content: "Nếu hôm nay bạn chưa nghe điều này: bạn đã cố gắng rất nhiều rồi. Nghỉ ngơi một chút cũng không sao đâu.", category: "motivation", label: "Động viên", ornament: "ice", likes: 96, comments: 8, time: "38 phút trước", author: "Người lạ dịu dàng" },
  { id: "wish-03", content: "Cảm ơn những người đã ở lại, kể cả trong những ngày mình chẳng biết phải nói gì.", category: "gratitude", label: "Biết ơn", ornament: "rose", likes: 84, comments: 6, time: "1 giờ trước", author: "Ẩn danh" },
  { id: "wish-04", content: "Hy vọng mùa đông này sẽ mang đến cho bạn một tin vui mà bạn đã chờ đợi thật lâu.", category: "love", label: "Yêu thương", ornament: "berry", likes: 72, comments: 5, time: "2 giờ trước", author: "Một trái tim ấm" },
  { id: "wish-05", content: "Năm nay mình học được rằng đi chậm vẫn là đang tiến về phía trước. Gửi bạn một cái ôm thật khẽ.", category: "random", label: "Ngẫu nhiên", ornament: "gold", likes: 61, comments: 3, time: "3 giờ trước", author: "Ẩn danh" },
  { id: "wish-06", content: "Mình nhớ bà mỗi mùa Giáng Sinh. Ước gì có thể kể bà nghe năm nay con đã trưởng thành hơn một chút.", category: "confession", label: "Tâm sự", ornament: "rose", likes: 143, comments: 18, time: "5 giờ trước", author: "Một người nhớ nhà" },
];

export const categories: { value: WishCategory | "all"; label: string }[] = [
  { value: "all", label: "Tất cả" },
  { value: "wish", label: "Điều ước" },
  { value: "love", label: "Yêu thương" },
  { value: "gratitude", label: "Biết ơn" },
  { value: "motivation", label: "Động viên" },
  { value: "confession", label: "Tâm sự" },
  { value: "random", label: "Ngẫu nhiên" },
];
