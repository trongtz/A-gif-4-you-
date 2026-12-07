# The Wish Tree — Development Roadmap

> Trạng thái: kế hoạch triển khai sau khi kiến trúc được review. Không có code hoặc migration được tạo trong bước này.

## Nguyên tắc triển khai

- Làm vertical slice dựa trên database thật từ đầu; không dùng mock data cho production.
- Database constraints/RLS và server validation đi trước UI có thể ghi dữ liệu.
- Không mở public launch nếu moderation, admin bootstrap, quota và gift selection chưa an toàn.
- Mỗi phase có tiêu chí hoàn thành; chức năng nâng cao vẫn được giữ trong roadmap, không xóa khỏi yêu cầu.

## Phase 0 — Review và chốt quyết định

1. Review `PROJECT_REQUIREMENTS.md`, `SYSTEM_ARCHITECTURE.md`, `DATABASE_DESIGN.md`.
2. Chốt: ngày/giờ event và archive; rate-limit theo ngày lịch hay rolling window; comment moderation; nickname; featured wish; account recovery/retention; admin bootstrap.
3. Xác nhận sitemap, accessibility/reduced motion, MVP release gates.
4. Tạo ADR ngắn cho các quyết định có ảnh hưởng schema hoặc quyền.

**Exit:** phạm vi, event policy và data ownership được duyệt trước migration.

## Phase 1 — Foundation và môi trường

1. Khởi tạo Next.js App Router + TypeScript + Tailwind + Motion; thiết lập lint/typecheck/build scripts.
2. Tạo modular folder structure, design tokens, layout responsive, shared UI/error/loading patterns.
3. Tạo Supabase development/staging/production projects và secrets riêng; cấu hình `.env.example` không có secrets.
4. Tạo Supabase SSR browser/server clients; middleware refresh session theo cơ chế hiện hành.
5. Tạo migrations có thứ tự, generated database types, seed chỉ cho local/dev.
6. Thiết lập log/error reporting tối thiểu và quy tắc không ghi raw message/report nhạy cảm.

**Exit:** app khởi chạy với cấu hình thật; không có production mock-data path; environment separation rõ.

## Phase 2 — Database, Auth và security baseline

1. Tạo schema: events, profiles, messages, social, gift history, reports, moderation, roles, featured (nếu được duyệt).
2. Thêm FK, check/unique constraints, enum/status transitions và indexes.
3. Bật RLS và cấp quyền tối thiểu; xây public-safe views/RPC.
4. Anonymous Auth/session bootstrap; trigger tạo profile an toàn hoặc upsert khi cần.
5. Thiết lập admin role provisioning ngoài app; không cho user thay role.
6. Implement server validation, auth helpers, structured errors và rate-limit primitive.
7. Kiểm tra ma trận quyền: chưa login, owner, user khác, moderator, admin, service.

**Exit:** mọi đường đọc/ghi đã định nghĩa; dữ liệu private không lộ qua client query; admin role không tự cấp.

## Phase 3 — Core loop: Tree, Write, Moderation, Gifts

1. Home đọc event snapshot và message count từ DB thật.
2. Tree query lấy trang ornament published; click mở đúng message; layout/lazy rendering responsive.
3. Write form (category, style, nickname visibility), validation UX và pending receipt.
4. Server Action gửi message: session, event eligibility, validation, quota, insert pending.
5. Admin queue và audited approve/reject/hide cho messages.
6. Gift RPC có exclusion, no-repeat, quota, transaction, idempotency và exhausted result.
7. Gift UI: loading/error/empty/success, animation sau kết quả, accessible modal.

**Exit:** người dùng gửi thật, moderator duyệt, message published xuất hiện trên cây và có thể nhận quà không lặp.

## Phase 4 — Community và tương tác

1. Community feed, filter category, sort, cursor pagination và detail route.
2. Like/unlike idempotent, trạng thái người xem và count.
3. Comment create pending, public approved comments, delete-own và admin moderation.
4. Save/unsave, report content, rate limit và private report queue.
5. Thiết kế empty/loading/error/optimistic rollback trên mọi mutation.

**Exit:** interactions dùng PostgreSQL constraints, không trùng khi retry, pending không bị lộ.

## Phase 5 — Memories, Profile và Event features

1. Memories tabs: received gifts, saved, my messages, liked; comments/other activity nếu được duyệt.
2. Cursor pagination, ownership filters, trạng thái removed/hidden có giải thích phù hợp.
3. Nickname profile và setting tùy chọn; không tạo recovery promise cho anonymous account.
4. Event state, scheduled open/close, archive behavior và timezone display.
5. Featured Wish of the Day/số liệu event nếu quyết định nằm trong launch scope.

**Exit:** lịch sử đúng session; event chuyển trạng thái theo server config; archive không nhận mutation ngoài policy.

## Phase 6 — Realtime và trải nghiệm hoàn chỉnh

1. Subscribe các thay đổi public đã duyệt và counters cần thiết.
2. Reconnect/refetch, unsubscribe lifecycle, debounce/batch update.
3. Polish Motion, reduced motion, keyboard/ARIA, focus management, mobile layout.
4. Tối ưu ảnh/font/animation và tải ornament theo viewport.

**Exit:** Realtime là lớp tăng trải nghiệm; dữ liệu vẫn nhất quán khi subscription mất.

## Phase 7 — Readiness, operations, launch

1. Rà soát toàn bộ RLS/API/server actions và cấu hình Supabase Realtime exposure.
2. Security review: IDOR, XSS, mass assignment, spam/rate-limit bypass, service key exposure, admin escalation.
3. Kiểm tra các luồng E2E và integration với Supabase staging; kiểm tra mobile/accessibility.
4. Đánh giá truy vấn/index, tải cây, pagination, log/monitoring, backup và khôi phục.
5. Chuẩn bị moderation runbook, quy trình xử lý report/escalation và nội dung empty/archive.
6. Deploy preview → staging → production, chạy migrations theo quy trình; xác minh health, Auth redirect URLs, domain/env.
7. Public launch chỉ sau khi xác nhận event schedule, moderation staffing và rollback plan.

**Exit:** production dùng dữ liệu Supabase thật; launch gates đạt; có người chịu trách nhiệm vận hành moderation.

## Thứ tự phụ thuộc rút gọn

```mermaid
flowchart TD
  A[Review decisions] --> B[Foundation and environments]
  B --> C[Schema, Auth, RLS]
  C --> D[Tree + Write + moderation]
  D --> E[Gift RPC + UI]
  D --> F[Community]
  F --> G[Likes, comments, saves, reports]
  E --> H[Memories]
  G --> H
  H --> I[Event archive + Realtime polish]
  I --> J[Security and production readiness]
```

## Ưu tiên nếu thời gian trước Giáng Sinh 2026 bị giới hạn

`plan.md` ghi ngày 04/12/2026, nên thời gian phát hành trước 24/12 ngắn. Ưu tiên theo thứ tự: foundation + Auth/RLS → moderation + write → gift RPC → tree/feed → report + social → Memories → Realtime polish. Đây là cách xếp lịch, không loại bỏ chức năng khỏi yêu cầu; một tính năng chưa an toàn thì không đưa public chỉ để kịp ngày.

## Checklist bàn giao giữa các phase

- Migration và type được cập nhật, không sửa schema thủ công ngoài quy trình.
- Mỗi action/query có owner, authorization, validation và error contract.
- Không có dữ liệu production giả hoặc fixture được trộn vào production.
- Quyết định mới cập nhật tài liệu/ADR trước khi đổi schema/quyền.
- Tiêu chí nghiệm thu và cách vận hành moderation được xác nhận ở staging trước launch.
