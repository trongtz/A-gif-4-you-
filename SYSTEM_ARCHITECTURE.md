# The Wish Tree — System Architecture

> **Đã được thay thế một phần (08/12/2026):** nơi tài liệu này khác `docs/specs/261208-real-letters-launch.md` và mã đã triển khai, spec và mã là chuẩn. Bản triển khai: Next.js App Router + server actions, Supabase (bảng trong schema `private`, RLS bật, không cấp quyền bảng; mọi truy cập qua hàm `security definer` trong `public`), định danh ẩn danh của Supabase Auth, một chủ trang duy nhất trong `private.owners`.

> Bản thiết kế để review. Chưa tạo ứng dụng, migration hay dữ liệu mẫu production.

## 1. Quyết định kiến trúc

- **Kiểu:** modular monolith trong Next.js App Router. Domain module tách ranh giới rõ; chưa cần microservices.
- **Frontend:** Next.js pages/layouts, React Server Components cho đọc dữ liệu; Client Components chỉ cho tương tác, state tạm và animation; Tailwind CSS + Motion.
- **Backend:** Next.js Server Actions cho mutation từ UI; Route Handlers cho endpoint cần HTTP công khai/Realtime webhook/tích hợp sau này. Use case và policy trong application/domain services, không nhúng vào component.
- **Data:** Supabase PostgreSQL là nguồn dữ liệu chuẩn; Supabase Auth anonymous session; Supabase Realtime chỉ phát sự kiện public đã được phép.
- **Hosting:** Vercel; Supabase project riêng cho development/staging/production, secrets tách biệt.

```mermaid
flowchart LR
  B[Browser: App Router UI] -->|Server Actions / Route Handlers| N[Next.js application]
  B -->|Supabase Auth session| A[Supabase Auth]
  N -->|user-scoped client + JWT| P[(PostgreSQL + RLS)]
  N -->|RPC transaction| P
  B -->|Realtime: public approved events| R[Supabase Realtime]
  R --> P
  N --> O[Logs / monitoring]
  M[Admin UI] --> N
```

## 2. Ranh giới trách nhiệm

### Frontend

- Trình bày cây, ornament, gift animation, form, Community, Memories và admin UI.
- Không quyết định quyền, trạng thái moderation, rate limit hay chọn gift authoritative.
- Không chứa service-role secret, private report fields hoặc dữ liệu chưa được phép công khai.
- Client Supabase chỉ dùng cho Auth/Realtime và các truy vấn đọc được RLS cho phép. Mutations nghiệp vụ đi qua server actions/RPC.

### Next.js backend

- Xác thực cookie/session Supabase trong mỗi request; kiểm tra quyền và xác thực payload bằng schema.
- Thực thi use cases: gửi bài, like/save/comment/report, gift selection, moderation.
- Gọi PostgreSQL qua Supabase client gắn JWT user để RLS hoạt động; transaction đặc thù qua RPC.
- Không dùng service-role key cho luồng user thường. Chỉ dùng cho tác vụ quản trị cần thiết, sau khi kiểm tra role từ nguồn tin cậy, với phạm vi hẹp và log.
- Trả DTO đã lọc; không serialize cột nội bộ như user id của người gửi/report.

### Database / Supabase

- PostgreSQL lưu dữ liệu chuẩn, constraints, unique keys, indexes, transaction, RLS.
- RPC bảo đảm thao tác nguyên tử (mở quà, rate limit/mutation nhạy cảm nếu cần).
- Auth lưu định danh; profile là dữ liệu hiển thị, không phải nguồn cấp quyền.
- Realtime publication giới hạn bảng/cột và chỉ phát nội dung được phép công khai.

## 3. Cấu trúc thư mục đề xuất

```text
the-wish-tree/
├── public/{images,ornaments,gifts,backgrounds,fonts,sounds}/
├── src/
│   ├── app/
│   │   ├── (public)/{page.tsx,gifts/,write/,community/,}
│   │   ├── (member)/{memories/,profile/}
│   │   ├── admin/{layout.tsx,page.tsx,messages/,comments/,reports/}
│   │   ├── api/                         # chỉ Route Handler cần endpoint HTTP
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── loading.tsx
│   │   ├── error.tsx
│   │   └── not-found.tsx
│   ├── components/{ui,layout,providers}/ # thành phần dùng chung, không chứa domain policy
│   ├── features/
│   │   ├── auth/{server,client,actions,types.ts}
│   │   ├── events/{queries,service,types.ts}
│   │   ├── tree/{components,queries,types.ts}
│   │   ├── messages/{components,actions,service,schemas,types.ts}
│   │   ├── gifts/{components,actions,service,schemas,types.ts}
│   │   ├── social/{components,actions,service,schemas,types.ts}
│   │   ├── community/{components,queries,types.ts}
│   │   ├── memories/{components,queries,types.ts}
│   │   └── moderation/{components,actions,service,schemas,types.ts}
│   ├── lib/{supabase/{browser,server,admin}.ts,env.ts,errors.ts,validation.ts}
│   ├── config/
│   └── types/database.types.ts
├── supabase/{migrations/,functions/,seed.sql}
├── tests/{unit,integration,e2e}/
├── docs/
├── .env.example
└── package.json
```

`(public)` là route group, không có nghĩa mọi query đều anonymous; trang dùng dữ liệu session phải resolve auth. `seed.sql` chỉ chứa dữ liệu cấu hình/dev rõ ràng, tuyệt đối không làm nguồn dữ liệu production giả.

## 4. Module và phụ thuộc

| Module | Trách nhiệm | Được dùng bởi |
|---|---|---|
| Auth & Profile | khởi tạo session, đọc user, profile hiển thị | mọi use case |
| Events | thời gian mở/đóng, archive, event settings | tree, messages, gifts, admin |
| Tree | danh sách ornament public, counters | Home |
| Messages | tạo, đọc chi tiết, trạng thái/moderation | tree, gifts, community, memories |
| Gifts | chọn ngẫu nhiên và ghi lịch sử nhận | Gifts, Memories |
| Social | like, comment, save, report | Community, Gifts, Memories |
| Community | feed/filter/pagination | route Community |
| Memories | tổng hợp lịch sử theo session | route Memories |
| Moderation | queues, decisions, audit | Admin |

Quy tắc: UI → action/query → application service → repository/Supabase. Feature không truy cập bảng của feature khác tùy tiện; chia sẻ qua use case/interface hoặc read model. Database constraints/RLS là lớp bảo vệ cuối, không thay thế validation dễ hiểu ở server.

## 5. Server Actions / Route Handlers

### Queries (Server Components hoặc query service)

- `getEventState()` — trạng thái event, cửa sổ thời gian, chế độ archive.
- `getTreeSnapshot({cursor,limit})` — ornament public và counter.
- `getCommunityFeed({category,sort,cursor,limit})` — feed published.
- `getMessageDetail({messageId})` — nội dung public, counts, viewer interaction flags.
- `getMemories({section,cursor,limit})` — dữ liệu user hiện tại.
- `getAdminQueue({kind,status,cursor})` — admin/moderator only.

### Mutations (Server Actions; xác thực lại từng action)

- `ensureAnonymousSession()` — bootstrap auth an toàn, không chấp nhận user id từ form.
- `updateProfile({nickname})` — chỉ profile của caller.
- `submitMessage({content,category,ornamentStyle,displayNameMode})` — validate, event open, rate-limit, pending.
- `openRandomGift({eventId,idempotencyKey})` — RPC nguyên tử trả message DTO hoặc `NO_NEW_GIFTS`.
- `setMessageLike({messageId,liked})` — idempotent upsert/delete.
- `createComment({messageId,content})` — pending, rate-limit.
- `deleteOwnComment({commentId})` — chủ sở hữu; xóa mềm nếu cần audit.
- `setSavedMessage({messageId,saved})` — idempotent upsert/delete.
- `reportContent({targetType,targetId,reason,details?})` — rate-limit, tránh lộ report.
- `moderateMessage({messageId,decision,reason})`, `moderateComment(...)`, `resolveReport(...)` — role gate + audit.
- `setFeaturedMessage({eventId,messageId,startsAt,endsAt})` — admin action cho Wish of the Day.

### Route Handlers

- `GET /api/health` — health không lộ config/secrets.
- `POST /api/revalidate` — chỉ nếu cần webhook có chữ ký.
- Không tạo REST wrapper cho mọi action nếu Server Actions đáp ứng. Nếu cần mobile/external API, thêm versioning và auth contract riêng.

Response lỗi chuẩn: `{ code, message, fieldErrors? }`, mã ổn định như `UNAUTHENTICATED`, `FORBIDDEN`, `VALIDATION_ERROR`, `RATE_LIMITED`, `EVENT_CLOSED`, `NO_NEW_GIFTS`, `NOT_FOUND`, `CONFLICT`, `INTERNAL_ERROR`. Không trả SQL error hoặc thông tin moderation nội bộ.

## 6. Authentication & authorization

- Supabase Anonymous Auth tạo user UUID; Next middleware cập nhật session cookies theo hướng dẫn Supabase/Next hiện hành. Mọi action vẫn gọi `auth.getUser()`/xác minh JWT server-side.
- Đọc công khai có thể không yêu cầu đăng nhập; mutations cần session. Tự tạo session không tương đương quyền admin.
- Role lưu trong bảng riêng `private.user_roles` hoặc claim app metadata do service tin cậy cấp; không lấy từ `profiles.role` do user có thể sửa.
- Admin route guard chỉ cải thiện UX; mỗi action/RPC admin phải tự kiểm tra role.
- Anonymous session mất có thể không khôi phục. Không hỗ trợ Google/password trong MVP theo `plan.md`.

## 7. RLS và nguyên tắc dữ liệu

- Bật RLS cho mọi bảng trong schema public; revoke quyền mặc định và cấp tối thiểu.
- Public SELECT chỉ published, đúng event và cột public; dùng view/RPC DTO khi cần ẩn cột.
- User chỉ SELECT/UPDATE dữ liệu sở hữu; INSERT có `user_id = auth.uid()` và trạng thái đầu vào cố định bởi backend/DB.
- Không cho client trực tiếp đổi status, `moderated_by`, role, report resolution hoặc event configuration.
- Likes/saves/gift opens: owner-only read; mutations qua server/RPC với FK/unique constraints.
- Reports/moderation audit/admin roles: không public; user chỉ tạo report/read trạng thái tối thiểu nếu sản phẩm yêu cầu.
- RLS policies và RPC `SECURITY DEFINER` cần kiểm tra `search_path`, quyền execute, caller role và tránh SQL injection.
- Service role bypasses RLS; key chỉ tồn tại trong server runtime, không log/serialize.

Chi tiết policy theo bảng nằm ở [DATABASE_DESIGN.md](DATABASE_DESIGN.md).

## 8. Luồng dữ liệu chính

### Gửi lời nhắn

Form → schema validation client → Server Action → resolve user + event → validate server → rate limit → insert `pending` với user JWT/RLS → trả receipt → admin queue → quyết định trong transaction + audit → nếu published, xuất hiện trong feed/tree và Realtime.

### Mở quà

Click → Server Action → auth + event eligibility → RPC transaction khóa/ghi nhận idempotency → chọn candidate published không phải của caller và chưa có gift_open tương ứng → insert gift_open → trả DTO đã lọc → UI mở hộp. Candidate không tồn tại thì không ghi open giả và trả empty.

### Like / save / comment

Action → auth + validation + ownership/visibility + rate limit → upsert/delete hoặc insert pending → response DTO → optimistic UI có rollback khi lỗi. Unique constraint ngăn double-submit.

### Moderation / Realtime

Moderator action → kiểm tra role → cập nhật trạng thái và audit trong transaction → chỉ thay đổi public đã duyệt được phát Realtime → client revalidate snapshot. Realtime không làm lộ queue.

## 9. Realtime strategy

- Subscription chỉ cho thay đổi public đã duyệt/counter cần thiết; tránh broadcast toàn row nhạy cảm.
- Không subscribe admin queue bằng channel public.
- Debounce/batch updates cây; phân trang snapshot ban đầu; unsubscribe khi rời route.
- Nếu Realtime mất: UI báo reconnect hoặc refetch; ghi dữ liệu dựa trên PostgreSQL, không dựa trên event delivery.

## 10. Rủi ro kỹ thuật và xử lý

| Rủi ro | Giải pháp |
|---|---|
| Anonymous identity bị mất / spam nhiều account | cảnh báo mất session, server rate limit, CAPTCHA/risk control chỉ bổ sung sau khi đo abuse; không tin IP đơn lẻ |
| Chọn gift trùng khi concurrent | RPC transaction, unique constraint cho `(user_id,event_id,message_id)`, idempotency key |
| RLS lộ dữ liệu qua join/count | policy theo bảng, view DTO, integration verification; không expose raw tables dư thừa |
| Realtime vượt tải hoặc lộ pending | publication tối thiểu, filter, debounce, snapshot/pagination |
| Cây có quá nhiều ornament | giới hạn viewport/cursor, layout xác định ổn định, clustering/lazy rendering |
| Spam/nội dung nguy hại | moderation trước công khai, report, rate limit DB/server, audit và quy trình xử lý |
| Event time sai timezone/archive | lưu `TIMESTAMPTZ`, cấu hình IANA timezone, kiểm tra server-side và admin override audit |
| Service key lộ | env server-only, tách client/server modules, secret scanning, rotate khi sự cố |

## 11. Ranh giới phát hành

Không bật public production trước khi có migrations/RLS đã review, anonymous session, moderation queue/action, gift RPC chống lặp, rate limiting server-side, admin bootstrap an toàn, backup/logging phù hợp và xác nhận cửa sổ event.
