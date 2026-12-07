# The Wish Tree — Product Requirements

> **Đã được thay thế một phần (08/12/2026):** nơi tài liệu này khác `docs/specs/261208-real-letters-launch.md`, spec đó là chuẩn. Cụ thể: không có category, không chọn màu quả châu, không nickname (mọi thư và hồi âm đều ẩn danh); không giới hạn 5 món quà mỗi ngày; Cộng đồng chỉ là top 50 nhiều tim nhất (không sắp xếp mới nhất/nổi bật/ngẫu nhiên, không lọc); quả châu chỉ để trang trí, thư chỉ đọc được khi mở quà; mỗi thư tới tối đa 100 người nhận.

> Trạng thái: bản đề xuất để review kiến trúc, chưa triển khai. Căn cứ: `idea.md`, `plan.md` và yêu cầu hiện tại. File `idea.md` được dùng dù yêu cầu gõ tên `idead.md`.

## 1. Tầm nhìn

The Wish Tree là một không gian cộng đồng theo mùa Giáng Sinh, nơi người dùng chia sẻ ẩn danh lời chúc, điều ước hoặc suy nghĩ; khám phá lời nhắn từ người lạ qua quà ngẫu nhiên và cây thông; rồi gửi lại sự tử tế bằng tim, bình luận hoặc lưu kỷ niệm. Thông điệp: “A little wish, a little warmth.”

Ứng dụng Thư Trong Chai được nêu trong `idea.md` làm tham khảo cho trao đổi thông điệp ẩn danh. URL tham khảo không truy cập được trong phiên lập tài liệu này; mô tả UX ở đây dựa trên `idea.md`, không phải kiểm tra trực tiếp trang đang chạy.

## 2. Người dùng và quyền

- **Khách:** tự tạo Supabase anonymous session; đọc nội dung đã duyệt, mở quà, xem cây.
- **Người đóng góp:** gửi lời nhắn, tương tác, báo cáo và xem Memories của session hiện tại.
- **Moderator/admin:** duyệt/từ chối/ẩn nội dung, xử lý reports, xem số liệu và nhật ký moderation. Role được cấp ngoài luồng tự phục vụ.
- Anonymous chỉ ẩn danh với cộng đồng; vẫn có UUID kỹ thuật. Mất cookie/session có thể làm mất quyền truy cập dữ liệu anonymous; MVP không cam kết khôi phục.

## 3. Phạm vi chức năng

### Home — Cây thông

- Cây thông là tâm điểm; mỗi thông điệp đã duyệt có một quả châu với màu/kiểu lưu cùng message.
- Chọn quả châu mở đúng nội dung. Hiển thị tổng số thư công khai và trạng thái event.
- Nội dung mới chỉ lên cây khi `published`; có cập nhật realtime và animation nhẹ.
- Responsive; hỗ trợ keyboard, reduced motion và phương án không dựa riêng vào màu để phân biệt.

### Gifts — Mở quà ngẫu nhiên

- Người dùng chọn hộp quà; server/database chọn message `published` phù hợp.
- Loại message của chính người mở; không lặp message đã nhận trong event hiện tại. Nếu không còn quà mới, trả trạng thái hết quà, không lặp âm thầm.
- Ghi nhận gift open để phục vụ Memories/chống lặp. Transaction/idempotency tránh ghi nhận trùng khi retry.
- Sau khi mở: đọc, like, comment, save hoặc report. Animation chỉ chạy sau khi backend xác nhận.
- Giới hạn đề xuất ban đầu: 5 lần/ngày/session; cấu hình tại server/database.

### Write — Treo điều ước

- Nội dung 10–500 ký tự; bắt buộc category và ornament style; không nhận HTML/script tùy ý.
- Category: `wish`, `love`, `gratitude`, `motivation`, `confession`, `random`.
- Mặc định ẩn danh; nickname chỉ hiện khi người gửi chủ động chọn. Nickname không đồng nghĩa danh tính thật.
- Bài mới ở `pending`; giao diện báo đang chờ duyệt, không hứa hiển thị ngay.
- Giới hạn đề xuất: 5 message/ngày/session, được kiểm tra server/database.

### Social — Likes, comments, reports

- Một like mỗi cặp user-message, có thể unlike; uniqueness được cưỡng chế trong DB.
- Comment tối đa 300 ký tự, được duyệt trước khi công khai trong giai đoạn đầu. Tác giả xóa comment của mình; moderator có thể ẩn.
- Có report nội dung vi phạm; chống gửi lặp và không lộ người báo cáo cho tác giả.
- Hiển thị số liệu công khai không làm lộ pending/hidden.
- Rate limit đề xuất: comment 10/giờ/session; like 30/giờ/session; report 5/ngày/session.

### Community

- Khám phá message đã duyệt theo mới nhất/nổi bật/ngẫu nhiên; lọc category; cursor pagination.
- Mở trang chi tiết, tương tác và report.
- Realtime chỉ phát thay đổi đã duyệt; client có thể tải lại khi mất kết nối.

### Memories

- Các nhóm: đã nhận (gift opens), đã lưu, đã gửi, đã thích, comment của tôi và phản hồi liên quan nếu được duyệt phạm vi.
- Truy vấn giới hạn theo auth user hiện tại; nội dung đã ẩn/gỡ không thể truy cập như nội dung công khai.
- Lịch sử gắn với anonymous account; mất session có thể mất dữ liệu.

### Profile / cài đặt

- Nickname tùy chọn. Avatar/cài đặt cá nhân hóa trong `plan.md` cần xác nhận phạm vi; mặc định không thu thập email, điện thoại hay danh tính thật.
- Quyền hiển thị nickname/ẩn danh chọn theo từng message, không tự thay đổi hồi tố.

### Admin / moderation

- Hàng đợi message/comment pending; duyệt, từ chối, ẩn và ghi lý do.
- Hàng đợi report, giải quyết report, quản lý comment; số liệu tổng hợp.
- Ghi `moderation_actions` bất biến theo nguyên tắc audit; ẩn UUID và dữ liệu không cần thiết.
- Kiểm tra quyền ở server và DB; client không tự cấp role.

### Event lifecycle / archive

- Event có cấu hình, không hardcode thời gian vào component. `plan.md` đề xuất The Wish Tree 2026, múi giờ `Asia/Ho_Chi_Minh`, cửa sổ 10–26/12/2026; giờ bắt đầu/kết thúc cần xác nhận trước production.
- Trạng thái chuẩn bị/active/archived. Archive ngừng nhận bài/mở quà theo cấu hình, giữ nội dung được phép công khai để đọc lại.
- Wish of the Day và số liệu mùa lễ là yêu cầu sự kiện; thuật toán/lịch chọn cần cấu hình.

## 4. Sitemap

| Route | Mục đích |
|---|---|
| `/` | Cây, số liệu, điều hướng |
| `/gifts` | Mở quà và đọc thư |
| `/write` | Soạn/gửi message |
| `/community` | Khám phá, lọc, phân trang |
| `/community/[id]` | Chi tiết, tương tác, report |
| `/memories` | Lịch sử session |
| `/profile` | Nickname/cài đặt tùy chọn |
| `/admin` | Dashboard theo role |

## 5. Yêu cầu phi chức năng

- **Security:** RLS trên mọi bảng client truy cập; server-side validation/authorization; service-role key chỉ ở môi trường server tin cậy.
- **Privacy:** không công khai UUID, thông tin session, reports hoặc dữ liệu quản trị; thu thập tối thiểu.
- **Accessibility:** responsive, keyboard navigation, contrast, reduced motion, trạng thái loading/empty/error rõ ràng.
- **Performance:** pagination, index theo truy vấn, tải asset theo nhu cầu; không render toàn bộ ornament khi số lượng lớn.
- **Reliability:** mutation nhạy cảm có transaction/idempotency; fallback khi Realtime lỗi.
- **Operations:** migration có phiên bản, audit moderation, log tối thiểu, event cấu hình được.

## 6. Ngoài MVP theo `plan.md`

Chat riêng, follow, nhóm, media đính kèm, điểm thưởng phức tạp, marketplace, AI trả lời, Google login và sự kiện ngoài Giáng Sinh. Có thể mở lại khi review; danh sách này không thay thế yêu cầu mới của chủ sản phẩm.

## 7. Tiêu chí nghiệm thu

- Session anonymous được tạo; lịch sử chỉ thuộc session hiện tại.
- Cây/Community chỉ đọc published; quả châu mở đúng message.
- Gift selection loại bài của chính mình và đã nhận; ghi open nguyên tử, trả empty khi hết nguồn.
- Gửi bài/comment được validate, rate limit, đưa qua moderation; pending không công khai.
- Like/save không trùng và có thể đảo trạng thái.
- Memories phản ánh đúng tương tác của session.
- Admin không thể giả mạo bằng cập nhật profile; thao tác moderation có audit.
- Trải nghiệm mobile, keyboard và reduced motion; lỗi và trạng thái rỗng được xử lý.

## 8. Rủi ro sản phẩm

- Anonymous account không có phục hồi: phải thông báo rõ; quyết định sau này có nâng cấp account không.
- Spam/nội dung gây hại: moderation phải sẵn sàng trước public launch.
- Confession có thể chứa dữ liệu cá nhân: nhắc người dùng, giới hạn nội dung, báo cáo và hàng đợi xử lý.
- Nguồn quà mới có thể cạn: hiển thị empty state rõ ràng.
- Lịch ra mắt ngắn nhưng scope rộng: chia phase, không bỏ qua security/moderation gate.
