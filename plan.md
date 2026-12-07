Mình sẽ xây dựng kế hoạch này theo hướng một **sản phẩm web thực tế có nhiều người dùng cùng tham gia**, chứ không đơn thuần là một website Noel có vài animation.

Mục tiêu là bạn có thể dùng kế hoạch này để triển khai bằng VS Code + Codex/Claude Code, từ lúc khởi tạo project đến khi deploy cho mọi người truy cập.

# **PROJECT PLAN — THE WISH TREE**

[Forest Animation Motion Trees 4K Stock Videos & GIFs | Download Free on rawpixel](https://images.openai.com/static-rsc-4/KSTQglsSMwUcHJmLo7_0JAJt-yqHLA6ckVpe-9qNGN5LNf-PeCJ8EGQgEmA2AGBQ4i6yugyQrGOzWhTFc_6oMxi-XTrwLP3jOdID3jzBgIXzScWFAuB_-pdPuFQUk9Kcrzh7HZA6E0fC2FmtNKZYyyQ1JnpV1JjuwxL70ocV5_k?purpose=inline)

[rawpixel.com](https://www.rawpixel.com/videos/forest%20animation%20motion%20trees?utm_source=chatgpt.com)

# **The Wish Tree**

## A little wish, a little warmth.

Một không gian cộng đồng ẩn danh, nơi mọi người gửi thông điệp, nhận những lời nhắn ngẫu nhiên và kết nối thông qua những điều tử tế.

Web application

Multi-user

Interactive community

## **1. Xác định sản phẩm trước khi code**

### **1.1. Sản phẩm giải quyết điều gì?**

Người dùng có thể muốn:

- Chia sẻ suy nghĩ mà không cần tiết lộ danh tính.
- Gửi lời chúc đến một người xa lạ.
- Nhận một thông điệp bất ngờ.
- Đọc những câu chuyện, lời động viên từ cộng đồng.
- Tìm kiếm sự kết nối thông qua những tương tác nhỏ.

### **1.2. Vòng lặp hoạt động chính (Core Loop)**

Đây là phần quan trọng nhất của toàn bộ sản phẩm.

**Người dùng truy cập website**

**Mở một món quà ngẫu nhiên**

Nhận thông điệp từ người khác

**Thả tim / Bình luận**

**Viết thông điệp của riêng mình**

**Treo lên cây thông**

Một món quà mới dành cho cộng đồng

Quay lại để khám phá những thông điệp mới

### **1.3. Đối tượng sử dụng**

- Khách truy cập: đọc thông điệp, mở quà.
- Người đóng góp: viết thông điệp, gửi lời chúc.
- Thành viên: lưu thư, quản lý lịch sử tương tác.
- Quản trị viên: kiểm duyệt thư, bình luận và báo cáo vi phạm.

# **2. Chốt công nghệ và kiến trúc tổng thể**

Mình đề xuất dùng một stack tương đối đơn giản, không cần tự xây dựng backend phức tạp.

## **Technology Stack**

[Next.js Logo Vector Free Download | Logowik](https://images.openai.com/static-rsc-4/mUgR9EQlKOc0ZIpOnhYZhazJ_YVofBYxjwNAr2HRG48-5wFR7xu-bUB-hKVXhSf_lZgjCMNUuw8TQiIDYJEFKZScc0e7fU_GLJLrhPVR5FPYMjNMTFDySkF2UEyM8_bIHu6rKHeNhicN21gYi0dN-xuySfa7tZTocg14sJoQVMo?purpose=inline)

**Next.js + TypeScript**

Frontend, routing và server-side logic

Frontend

[Tailwind CSS Logo PNG Vector (SVG) Free Download](https://images.openai.com/static-rsc-4/hCunqWZtSTQOp6kyRy6etYyXPd4hgXgCzyX8xJ4lU5Afpi5X5R1-IRiOZnp4l7GyJ7cfpvqnsgI1Enss4MD3W12uAfvVfaNzZix938uaP-BA39hy-D_Y-glDNRx_NI09r3_Uhr1FI5ooexE7ImJgRF7zHMNC14HvZapPIE6qTkI?purpose=inline)

**Tailwind CSS**

Responsive UI và design system

Styling

[Vercel: Qué es, cómo funciona y para qué sirve en Vibe Coding](https://images.openai.com/static-rsc-4/aK3jlgb5koW8jvp9csdHApJIyRVc7aIX0rGbUfl1r9wb0KL55TAHB71QfhKpLr9GNeYQdC_B-MBye4IOKTJhH_gCEoYBCeA29ZRUVe_V3yW0wmgIhOtq2Pcjnytlmxl7ngmFU8NKi2N7g4kqGGHoVlZkXMiwo3gqsWgztUr7TYw?purpose=inline)

**Supabase + PostgreSQL**

Database, Authentication, Realtime

Backend

[attact — Design and branding partners.](https://images.openai.com/static-rsc-4/qX7GcftcM7BlGMsayjUoavyR4oTemk5FbFPUyTUZnLFg8oBOtjksXRcI0KvQQrAfO8OY0OtL56jzI_YyuWUeZNt-_UDI0UBLpeTIOTgeHLj_ZHBHiMgWuZRNF6Q4wldGz851B1ErLa-C7e0DopSzxpWEdOWjCW6wK190Kek-uVo?purpose=inline)

**Motion (Framer Motion)**

Animation mở quà, tuyết rơi, quả châu

Animation

[Experiences That Transform](https://images.openai.com/static-rsc-4/myo2axiZe0g04rcSMf3GdG1Z8uL6aw_7N_kzREIK6tShr9VVn0f2JiKA_patBt37bl8TYHcU70aoLTbWJ2MRUv2c8H82sWCVSZC2P3_pwUQUg_W5n3wZsWWC1awdU9IaSy3vF2rE9-PJj4_SBExITJEmUzGEh955lDyOGEomdE8?purpose=inline)

**Vercel**

Hosting và deployment

Deploy

Tại sao chọn stack này?

- Next.js hỗ trợ xây dựng ứng dụng full-stack và chia trang theo cấu trúc App Router.&#x20;

  [image](https://www.google.com/s2/favicons?domain=https://nextjs.org\&sz=32)

  Next.js+1

- Supabase cung cấp PostgreSQL, Auth, Storage và Realtime, phù hợp với ứng dụng có nhiều người dùng tương tác.&#x20;

  [image](https://www.google.com/s2/favicons?domain=https://supabase.com\&sz=32)

  Supabase Docs+1

- Không cần tự viết một backend server chỉ để thực hiện CRUD cơ bản.

- Có thể mở rộng khi lượng người dùng tăng.

Tài liệu kỹ thuật chính thức:

- [Next.js App Router](https://nextjs.org/docs/app?utm_source=chatgpt.com)
- [Supabase + Next.js Quickstart](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs?utm_source=chatgpt.com)
- [Supabase Architecture](https://supabase.com/docs/guides/getting-started/architecture?utm_source=chatgpt.com)

## **2.1. Kiến trúc hệ thống**

Đây là kiến trúc mình đề xuất:

**Users / Web Browser**

Desktop · Tablet · Mobile

**Next.js Application**

Pages · Components · Client State · Server Actions / API

**Supabase Auth**

Anonymous / Google login

**PostgreSQL**

Messages / Likes / Comments

**Realtime**

Live comments / updates

**Moderation**

Reports / Spam / Filtering

Các thành phần cùng kết nối thông qua Supabase services và các chính sách bảo mật dữ liệu.

Lưu ý: Không nên để trình duyệt có quyền tùy ý ghi hoặc sửa dữ liệu. Các thao tác nhạy cảm cần được kiểm tra quyền ở database hoặc server.

# **3. Phân chia chức năng website**

Trước khi code, hãy xác định rõ website có những trang nào, mỗi trang chịu trách nhiệm gì.

Mình đề xuất cấu trúc sau:

## **Website Sitemap**

**THE WISH TREE**

Main application

**Home**

Cây thông Noel

/

**Open Gift**

Nhận thông điệp

/gifts

**Write Wish**

Viết thông điệp

/write

**Community**

Khám phá thư

/community

**My Memories**

Thư đã lưu

/memories

**Profile**

Thông tin cá nhân

/profile

**Admin Dashboard**

/admin – Chỉ dành cho quản trị viên

## **3.1. Chi tiết từng trang**

| Trang     | Chức năng chính                 | Mức độ     |
| --------- | ------------------------------- | ---------- |
| Home      | Cây thông, thống kê, điều hướng | Cao        |
| Gifts     | Mở quà ngẫu nhiên, đọc thư      | Cao        |
| Write     | Soạn và gửi thông điệp          | Cao        |
| Community | Danh sách thông điệp, bình luận | Cao        |
| Memories  | Lưu thư, lịch sử                | Trung bình |
| Profile   | Nickname, avatar, cài đặt       | Trung bình |
| Admin     | Kiểm duyệt nội dung             | Cao        |

**Không cần làm tất cả cùng lúc.** Bốn trang đầu tiên là phần cốt lõi.

# **4. Thiết kế Database chi tiết**

Đây là phần cần làm trước khi tích hợp frontend với backend.

Mình đề xuất database PostgreSQL gồm 8 bảng chính.

## **4.1. Database Schema**

**1. profiles**

Thông tin người dùng

`id` · `nickname` · `avatar_url` · `created_at` · `role`

**2. messages**

Core table

Thông điệp được gửi lên cây

`id` · `user_id` · `content` · `category` · `ornament_style` · `status` · `created_at`

**3. likes**

Lượt thả tim

`id` · `message_id` · `user_id` · `created_at`

**4. comments**

Bình luận

`id` · `message_id` · `user_id` · `content` · `status` · `created_at`

**5. saved_messages**

Thông điệp yêu thích

`id` · `message_id` · `user_id`

**6. gift_opens**

Lịch sử nhận quà

`id` · `message_id` · `receiver_id` · `opened_at`

**7. reports**

Báo cáo nội dung

`id` · `reporter_id` · `target_type` · `target_id` · `reason` · `status`

**8. daily_stats**

Thống kê cây thông

`date` · `total_messages` · `total_opens` · `total_likes`

## **4.2. Quan hệ giữa các bảng**

\#chatgpt-mermaid-\_r_1ln\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_1ln\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1ln\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1ln\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_1ln\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ln\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_1ln\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_1ln\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_1ln\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_1ln\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_1ln\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_1ln\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1ln\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1ln\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_1ln\_ p{margin:0;}#chatgpt-mermaid-\_r_1ln\_ .entityBox{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_1ln\_ .relationshipLabelBox{fill:rgb(243, 243, 243);opacity:0.7;background-color:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_1ln\_ .relationshipLabelBox rect{opacity:0.5;}#chatgpt-mermaid-\_r_1ln\_ .labelBkg{background-color:rgba(243, 243, 243, 0.5);}#chatgpt-mermaid-\_r_1ln\_ .edgeLabel{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1ln\_ .edgeLabel .label rect{fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1ln\_ .edgeLabel .label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ln\_ .edgeLabel .label{fill:rgb(83, 154, 248);font-size:14px;}#chatgpt-mermaid-\_r_1ln\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ln\_ .edge-pattern-dashed{stroke-dasharray:8,8;}#chatgpt-mermaid-\_r_1ln\_ .node rect,#chatgpt-mermaid-\_r_1ln\_ .node circle,#chatgpt-mermaid-\_r_1ln\_ .node ellipse,#chatgpt-mermaid-\_r_1ln\_ .node polygon{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_1ln\_ .relationshipLine{stroke:rgb(143, 143, 143);stroke-width:1px;fill:none;}#chatgpt-mermaid-\_r_1ln\_ .marker{fill:none!important;stroke:rgb(143, 143, 143)!important;stroke-width:1;}#chatgpt-mermaid-\_r_1ln\_ [data-look=neo].labelBkg{background-color:rgba(243, 243, 243, 0.5);}#chatgpt-mermaid-\_r_1ln\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_1ln\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_1ln\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_1ln\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_1ln\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1ln\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_1ln\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_1ln\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_1ln\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1ln\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_1ln\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_1ln\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1ln\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_1ln\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_1ln\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1ln\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_1ln\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1ln\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}PROFILESMESSAGESCOMMENTSLIKESSAVED_MESSAGESGIFT_OPENSREPORTScreateswritesgivessavesreceiveshasreceivessaveddiscoveredsubmits

### **4.3. Quy tắc dữ liệu cần thống nhất**

Một số quy tắc rất quan trọng:

- Mỗi người chỉ được thả tim một lần cho mỗi thông điệp.
- Một thông điệp có thể nhận nhiều bình luận.
- Người dùng chỉ được sửa hoặc xóa thông điệp của mình.
- Thông điệp đang chờ kiểm duyệt không được xuất hiện công khai.
- Không hiển thị danh tính thật của người viết.
- Không cho phép người dùng nhận lại liên tục cùng một món quà trong một phiên trải nghiệm.
- Mỗi lượt mở quà phải được ghi lại trong `gift_opens`.

Nên tạo unique constraint cho cặp `(user_id, message_id)` ở bảng likes và saved_messages.

Riêng `gift_opens` cần kiểm tra cả quyền đọc, giới hạn lượt nhận và cách tránh trả về một thông điệp chưa được duyệt.

# **5. Thiết kế các luồng xử lý Backend**

Phần này giúp bạn biết chính xác khi người dùng nhấn một nút thì hệ thống phải làm gì.

## **5.1. Luồng viết thông điệp**

\#chatgpt-mermaid-\_r_1lo\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_1lo\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1lo\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1lo\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_1lo\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1lo\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_1lo\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_1lo\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_1lo\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_1lo\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_1lo\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_1lo\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1lo\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1lo\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_1lo\_ p{margin:0;}#chatgpt-mermaid-\_r_1lo\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1lo\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1lo\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1lo\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_1lo\_ .label text,#chatgpt-mermaid-\_r_1lo\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1lo\_ .node rect,#chatgpt-mermaid-\_r_1lo\_ .node circle,#chatgpt-mermaid-\_r_1lo\_ .node ellipse,#chatgpt-mermaid-\_r_1lo\_ .node polygon,#chatgpt-mermaid-\_r_1lo\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_1lo\_ .rough-node .label text,#chatgpt-mermaid-\_r_1lo\_ .node .label text,#chatgpt-mermaid-\_r_1lo\_ .image-shape .label,#chatgpt-mermaid-\_r_1lo\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_1lo\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_1lo\_ .rough-node .label,#chatgpt-mermaid-\_r_1lo\_ .node .label,#chatgpt-mermaid-\_r_1lo\_ .image-shape .label,#chatgpt-mermaid-\_r_1lo\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_1lo\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_1lo\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1lo\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1lo\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_1lo\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_1lo\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_1lo\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1lo\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1lo\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_1lo\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_1lo\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1lo\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1lo\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_1lo\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1lo\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_1lo\_ .icon-shape,#chatgpt-mermaid-\_r_1lo\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_1lo\_ .icon-shape p,#chatgpt-mermaid-\_r_1lo\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_1lo\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_1lo\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1lo\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_1lo\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_1lo\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_1lo\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_1lo\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_1lo\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_1lo\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1lo\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_1lo\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_1lo\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_1lo\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1lo\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_1lo\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_1lo\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1lo\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_1lo\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_1lo\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1lo\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_1lo\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1lo\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_1lo\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_1lo\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_1lo\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_1lo\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_1lo\_ .node rect,#chatgpt-mermaid-\_r_1lo\_ .node circle,#chatgpt-mermaid-\_r_1lo\_ .node ellipse,#chatgpt-mermaid-\_r_1lo\_ .node polygon,#chatgpt-mermaid-\_r_1lo\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_1lo\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_1lo\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_1lo\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_1lo\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1lo\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}User mở Write WishNhập nội dungChọn category và màu quảchâuNhấn SendValidate dữ liệuHợp lệ?Hiển thị lỗiLưu vào PostgreSQLstatus = pendingKiểm duyệtĐược duyệt?status = publishedstatus = rejectedHiển thị trên cây thôngKhôngCóCóKhông

Khi gửi thành công, frontend hiển thị animation quả châu xuất hiện trên cây. Nhưng chỉ khi backend xác nhận lưu thành công mới thông báo đã gửi.

## **5.2. Luồng nhận quà**

\#chatgpt-mermaid-\_r_1ll\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_1ll\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1ll\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1ll\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_1ll\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ll\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_1ll\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_1ll\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_1ll\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_1ll\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_1ll\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_1ll\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1ll\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1ll\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_1ll\_ p{margin:0;}#chatgpt-mermaid-\_r_1ll\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ll\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ll\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ll\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_1ll\_ .label text,#chatgpt-mermaid-\_r_1ll\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ll\_ .node rect,#chatgpt-mermaid-\_r_1ll\_ .node circle,#chatgpt-mermaid-\_r_1ll\_ .node ellipse,#chatgpt-mermaid-\_r_1ll\_ .node polygon,#chatgpt-mermaid-\_r_1ll\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_1ll\_ .rough-node .label text,#chatgpt-mermaid-\_r_1ll\_ .node .label text,#chatgpt-mermaid-\_r_1ll\_ .image-shape .label,#chatgpt-mermaid-\_r_1ll\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_1ll\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_1ll\_ .rough-node .label,#chatgpt-mermaid-\_r_1ll\_ .node .label,#chatgpt-mermaid-\_r_1ll\_ .image-shape .label,#chatgpt-mermaid-\_r_1ll\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_1ll\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_1ll\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1ll\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1ll\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_1ll\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_1ll\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_1ll\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1ll\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1ll\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_1ll\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_1ll\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ll\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ll\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_1ll\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ll\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_1ll\_ .icon-shape,#chatgpt-mermaid-\_r_1ll\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_1ll\_ .icon-shape p,#chatgpt-mermaid-\_r_1ll\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_1ll\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_1ll\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1ll\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_1ll\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_1ll\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_1ll\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_1ll\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_1ll\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_1ll\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1ll\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_1ll\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_1ll\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_1ll\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1ll\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_1ll\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_1ll\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1ll\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_1ll\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_1ll\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1ll\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_1ll\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1ll\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_1ll\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_1ll\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_1ll\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_1ll\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_1ll\_ .node rect,#chatgpt-mermaid-\_r_1ll\_ .node circle,#chatgpt-mermaid-\_r_1ll\_ .node ellipse,#chatgpt-mermaid-\_r_1ll\_ .node polygon,#chatgpt-mermaid-\_r_1ll\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_1ll\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_1ll\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_1ll\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_1ll\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1ll\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}User nhấn Open a GiftGửi request lên serverKiểm tra session và giới hạnLấy message publishedLoại trừ thư của chính mìnhƯu tiên thư chưa từng nhậnGhi gift_opensTrả nội dung thưAnimation mở hộp quàHiển thị thông điệpLike / Comment / Save

Một quyết định sản phẩm cần chốt:

**Người dùng có được đọc lại một lá thư đã nhận không?**

Mình đề xuất:

- Có thể đọc lại trong My Memories.
- Không nên nhận lại cùng lá thư khi bấm mở quà mới.
- Người dùng không được tự nhận thư của chính mình.

## **5.3. Luồng thả tim**

1. Người dùng nhấn trái tim.
2. Frontend gửi yêu cầu tạo like.
3. Database kiểm tra unique constraint.
4. Nếu đã tồn tại thì không tạo thêm.
5. Nếu thành công, cập nhật số lượt tim.
6. UI cập nhật ngay lập tức.

Có thể dùng optimistic UI để trải nghiệm mượt hơn, nhưng phải rollback nếu database từ chối.

## **5.4. Luồng bình luận**

1. Người dùng mở thông điệp.
2. Nhập nội dung bình luận.
3. Backend kiểm tra giới hạn độ dài, spam và trạng thái tài khoản.
4. Lưu bình luận.
5. Realtime thông báo cho những người đang xem thông điệp.
6. Người viết có thể xem phản hồi trong khu vực thông báo.

Đối với phiên bản đầu tiên, chỉ cần bình luận công khai. Chưa cần tin nhắn riêng giữa người lạ.

# **6. Cấu trúc thư mục dự án**

Mình muốn bạn tổ chức code ngay từ đầu để sau này không bị tình trạng tất cả component, API và logic dồn vào một file.

Đề xuất:

```

the-wish-tree/
│
├── public/
│   ├── images/
│   │   ├── christmas-tree.png
│   │   ├── gift-boxes/
│   │   └── ornaments/
│   ├── fonts/
│   └── sounds/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   │
│   │   ├── gifts/
│   │   │   └── page.tsx
│   │   ├── write/
│   │   │   └── page.tsx
│   │   ├── community/
│   │   │   └── page.tsx
│   │   ├── memories/
│   │   │   └── page.tsx
│   │   ├── profile/
│   │   │   └── page.tsx
│   │   └── admin/
│   │       └── page.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── tree/
│   │   │   ├── ChristmasTree.tsx
│   │   │   ├── Ornament.tsx
│   │   │   └── TreeStats.tsx
│   │   ├── gift/
│   │   │   ├── GiftBox.tsx
│   │   │   └── GiftModal.tsx
│   │   ├── message/
│   │   │   ├── MessageCard.tsx
│   │   │   ├── MessageForm.tsx
│   │   │   ├── LikeButton.tsx
│   │   │   └── CommentSection.tsx
│   │   └── common/
│   │       ├── Button.tsx
│   │       └── Loading.tsx
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   └── server.ts
│   │   ├── actions/
│   │   │   ├── messages.ts
│   │   │   ├── gifts.ts
│   │   │   ├── likes.ts
│   │   │   └── comments.ts
│   │   └── validations/
│   │       └── message.ts
│   │
│   ├── hooks/
│   │   ├── useMessages.ts
│   │   └── useAuth.ts
│   │
│   ├── types/
│   │   └── database.ts
│   │
│   └── config/
│       └── constants.ts
│
├── supabase/
│   ├── migrations/
│   └── seed.sql
│
├── .env.local
├── .gitignore
├── package.json
└── README.md

```

Đây là cấu trúc định hướng, không cần tạo hết file ngay ngày đầu tiên.

# **7. Kế hoạch triển khai từng giai đoạn**

Mình đề xuất kế hoạch 14 ngày nếu làm một mình, có sử dụng AI coding assistant như Codex hoặc Claude Code. Thời gian thực tế có thể thay đổi tùy kinh nghiệm và độ phức tạp animation.

## **Development Roadmap – 14 Days**

1. **Day 1 – Project Setup**
   - Tạo repository GitHub.
   - Khởi tạo Next.js + TypeScript.
   - Cài Tailwind CSS, Motion, Supabase SDK.
   - Thiết lập cấu trúc thư mục.
   - Chạy được project trên localhost.

   Deliverable: Project chạy ổn định
2. **Day 2 – Design System**
   - Chốt màu sắc, typography, spacing.
   - Thiết kế Navbar, Button, Card, Modal.
   - Tạo responsive layout.
   - Chuẩn bị asset cây thông, hộp quà, quả châu.

   Deliverable: UI components
3. **Day 3 – Homepage**
   - Xây dựng cây thông Noel.
   - Hiển thị quả châu.
   - Làm hiệu ứng tuyết rơi.
   - Tạo thống kê số thông điệp.
   - Điều hướng đến các trang chức năng.

   Deliverable: Home hoàn chỉnh về giao diện
4. **Day 4 – Gift Experience**
   - Thiết kế hộp quà.
   - Animation mở quà.
   - Modal hiển thị thông điệp.
   - Nút nhận quà tiếp theo.
   - Xử lý trạng thái loading và empty.

   Deliverable: Gift UI hoạt động với mock data
5. **Day 5 – Write Wish**
   - Form viết thông điệp.
   - Chọn chủ đề.
   - Chọn kiểu quả châu.
   - Validate dữ liệu.
   - Hiển thị preview trước khi gửi.

   Deliverable: Write UI hoàn chỉnh
6. **Day 6 – Supabase Setup**
   - Tạo Supabase project.
   - Tạo PostgreSQL schema.
   - Thiết lập foreign keys.
   - Tạo indexes và constraints.
   - Thiết lập Row Level Security (RLS).

   Deliverable: Database hoạt động
7. **Day 7 – Authentication**
   - Anonymous sign-in.
   - Tạo profile.
   - Quản lý session.
   - Khôi phục session khi reload.
   - Kiểm tra quyền người dùng.

   Deliverable: User identity hoạt động
8. **Day 8 – Message Integration**
   - Kết nối Write Wish với database.
   - Lưu thông điệp.
   - Kiểm tra nội dung.
   - Hiển thị thông điệp đã duyệt.
   - Kiểm thử lỗi kết nối.

   Deliverable: Gửi và lưu thư thật
9. **Day 9 – Gift Backend**
   - Xây dựng chức năng lấy thư ngẫu nhiên.
   - Loại bỏ thư của chính người dùng.
   - Ghi nhận lịch sử mở quà.
   - Giới hạn lượt nhận.
   - Tích hợp vào animation ngày 4.

   Deliverable: Nhận quà từ người dùng thật
10. **Day 10 – Likes & Comments**
    - Xây dựng chức năng thả tim.
    - Chống thả tim trùng lặp.
    - Tạo bình luận.
    - Hiển thị số lượng tương tác.
    - Kiểm thử nhiều tài khoản.

    Deliverable: Social interaction
11. **Day 11 – Community & Memories**
    - Trang Community.
    - Lọc theo chủ đề.
    - Phân trang.
    - Lưu thư yêu thích.
    - Lịch sử nhận và gửi thư.

    Deliverable: Community hoàn chỉnh
12. **Day 12 – Moderation & Admin**
    - Quản lý thông điệp chờ duyệt.
    - Ẩn nội dung vi phạm.
    - Xử lý báo cáo.
    - Quản lý bình luận.
    - Phân quyền admin.

    Deliverable: Công cụ kiểm duyệt
13. **Day 13 – Testing & Optimization**
    - Kiểm tra responsive.
    - Kiểm thử nhiều tài khoản.
    - Kiểm tra database permissions.
    - Kiểm tra spam và lỗi dữ liệu.
    - Tối ưu tốc độ tải trang.

    Deliverable: Release candidate
14. **Day 14 – Deployment**
    - Đưa source code lên GitHub.
    - Kết nối Vercel.
    - Thiết lập environment variables.
    - Kiểm tra production.
    - Test domain và chia sẻ website.

    Deliverable: Website public

## **7.1. Thứ tự ưu tiên nếu bị thiếu thời gian**

Không nên hy sinh tính ổn định để chạy theo animation.

| Ưu tiên | Hạng mục                  |
| ------- | ------------------------- |
| P0      | Viết thư, lưu thư, mở thư |
| P0      | Database và bảo mật       |
| P1      | Thả tim, bình luận        |
| P1      | Cây thông tương tác       |
| P1      | Responsive mobile         |
| P2      | Memories                  |
| P2      | Admin dashboard           |
| P3      | Advent Calendar           |
| P3      | Hiệu ứng nâng cao         |

# **8. Kế hoạch kiểm thử**

Đây là website cộng đồng, nên không thể chỉ kiểm tra giao diện đẹp là đủ.

Mình muốn bạn thử các tình huống thực tế sau:

| Test case                     | Kết quả mong đợi                    |
| ----------------------------- | ----------------------------------- |
| Hai người gửi thư cùng lúc    | Cả hai đều lưu được                 |
| Hai người cùng mở quà         | Không nhận nhầm thư                 |
| Một người thả tim liên tục    | Chỉ tính một lượt                   |
| Người dùng reload trang       | Không mất session                   |
| Người dùng gửi thư rỗng       | Không cho gửi                       |
| Người dùng mở thư của mình    | Không được phép                     |
| Thư chưa duyệt                | Không xuất hiện công khai           |
| Người dùng gửi bình luận spam | Bị giới hạn                         |
| Người dùng báo cáo thư        | Admin nhận được báo cáo             |
| Người dùng không có quyền     | Không truy cập được chức năng admin |

## **8.1. Những vấn đề bảo mật cần giải quyết**

Đừng bỏ qua những điểm sau:

- Bật RLS cho các bảng được truy cập từ trình duyệt.
- Không để Supabase service role key trong frontend.
- Kiểm tra quyền ở database, không chỉ ẩn nút bằng CSS.
- Giới hạn độ dài thông điệp và bình luận.
- Rate limit các thao tác gửi thư, bình luận và mở quà.
- Không cho phép HTML tùy ý trong thông điệp.
- Không công khai email hoặc thông tin cá nhân.
- Có nút report và quy trình xử lý nội dung vi phạm.

Với sản phẩm có người dùng trẻ, cần kiểm duyệt kỹ nội dung quấy rối, bắt nạt, thông tin cá nhân và lời mời liên hệ riêng từ người lạ.

# **9. Kế hoạch triển khai và vận hành**

Sau khi code xong, bạn cần chuẩn bị môi trường production.

\#chatgpt-mermaid-\_r_1me\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_1me\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1me\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1me\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_1me\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1me\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_1me\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_1me\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_1me\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_1me\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_1me\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_1me\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1me\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1me\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_1me\_ p{margin:0;}#chatgpt-mermaid-\_r_1me\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1me\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1me\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1me\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_1me\_ .label text,#chatgpt-mermaid-\_r_1me\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1me\_ .node rect,#chatgpt-mermaid-\_r_1me\_ .node circle,#chatgpt-mermaid-\_r_1me\_ .node ellipse,#chatgpt-mermaid-\_r_1me\_ .node polygon,#chatgpt-mermaid-\_r_1me\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_1me\_ .rough-node .label text,#chatgpt-mermaid-\_r_1me\_ .node .label text,#chatgpt-mermaid-\_r_1me\_ .image-shape .label,#chatgpt-mermaid-\_r_1me\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_1me\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_1me\_ .rough-node .label,#chatgpt-mermaid-\_r_1me\_ .node .label,#chatgpt-mermaid-\_r_1me\_ .image-shape .label,#chatgpt-mermaid-\_r_1me\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_1me\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_1me\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1me\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1me\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_1me\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_1me\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_1me\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1me\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1me\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_1me\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_1me\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1me\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1me\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_1me\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1me\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_1me\_ .icon-shape,#chatgpt-mermaid-\_r_1me\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_1me\_ .icon-shape p,#chatgpt-mermaid-\_r_1me\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_1me\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_1me\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1me\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_1me\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_1me\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_1me\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_1me\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_1me\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_1me\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1me\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_1me\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_1me\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_1me\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1me\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_1me\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_1me\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1me\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_1me\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_1me\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1me\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_1me\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1me\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_1me\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_1me\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_1me\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_1me\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_1me\_ .node rect,#chatgpt-mermaid-\_r_1me\_ .node circle,#chatgpt-mermaid-\_r_1me\_ .node ellipse,#chatgpt-mermaid-\_r_1me\_ .node polygon,#chatgpt-mermaid-\_r_1me\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_1me\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_1me\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_1me\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_1me\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1me\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}DeveloperGitHub RepositoryVercel BuildProduction WebsiteSupabasePostgreSQLAuthenticationRealtime

Quy trình mỗi lần cập nhật:

1. Code trên local.
2. Test chức năng.
3. Commit và push GitHub.
4. Vercel tự build.
5. Kiểm tra deployment.
6. Test website production.

Bạn nên tạo hai môi trường:

- Development: thử nghiệm và sửa lỗi.
- Production: phiên bản người dùng thật đang sử dụng.

Không nên thử nghiệm các thay đổi database nguy hiểm trực tiếp trên production.

# **10. Cách làm việc với Codex/Claude Code**

Đây là phần rất quan trọng nếu bạn sử dụng AI để code.

**Đừng đưa một prompt duy nhất kiểu: "Build me a complete Christmas website".**

AI có thể tạo ra một đống component nhìn đẹp nhưng thiếu kiến trúc, dữ liệu giả, logic không đồng nhất và khó sửa.

Hãy làm theo quy trình:

**Quy trình AI-assisted development**

1. Cho AI đọc và phân tích project requirements.
2. Yêu cầu AI đề xuất architecture và folder structure.
3. Kiểm tra kiến trúc trước khi cho phép code.
4. Chia từng module thành task nhỏ.
5. Yêu cầu AI code một module mỗi lần.
6. Chạy thử và kiểm tra kết quả.
7. Yêu cầu AI viết test và sửa lỗi.
8. Commit từng phần ổn định.

# **11. Bộ prompt triển khai cho Codex**

Mình đề xuất bạn lưu các prompt này thành từng giai đoạn. Có thể copy trực tiếp vào Codex trong VS Code.

## **Prompt 01 – Phân tích và lập kiến trúc**

Tôi đang xây dựng một web application tên là The Wish Tree – một nền tảng cộng đồng tương tác theo chủ đề Giáng Sinh.

Ý tưởng:

- Người dùng có thể gửi thông điệp ẩn danh.
- Thông điệp được biểu diễn bằng những quả châu treo trên cây thông Noel.
- Người khác có thể mở hộp quà ngẫu nhiên để nhận và đọc thông điệp.
- Người dùng có thể thả tim, bình luận và lưu thông điệp.
- Có trang Community và Memories.
- Có hệ thống quản trị để kiểm duyệt nội dung.

Technology stack:

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Supabase PostgreSQL
- Supabase Auth
- Supabase Realtime
- Motion

NHIỆM VỤ:

1. Phân tích toàn bộ yêu cầu sản phẩm.
2. Đề xuất system architecture.
3. Thiết kế folder structure.
4. Thiết kế database schema và ERD.
5. Xác định các module frontend và backend.
6. Xác định API/server actions cần thiết.
7. Thiết kế authentication và authorization.
8. Đề xuất RLS policies.
9. Xác định các luồng dữ liệu chính.
10. Lập danh sách task theo thứ tự triển khai.

YÊU CẦU:

- Không code ngay.
- Không tự ý đơn giản hóa chức năng.
- Không sử dụng mock data làm dữ liệu production.
- Phân biệt rõ frontend, backend và database.
- Ưu tiên modular architecture, maintainability và security.
- Chỉ ra các rủi ro kỹ thuật và giải pháp.

Trước tiên hãy tạo tài liệu:

- PROJECT_REQUIREMENTS.md
- SYSTEM_ARCHITECTURE.md
- DATABASE_DESIGN.md
- DEVELOPMENT_ROADMAP.md

Chờ tôi review kiến trúc trước khi triển khai.

## **Prompt 02 – Xây dựng giao diện**

Dựa trên kiến trúc đã thống nhất, hãy triển khai frontend cho The Wish Tree.

Giai đoạn này chỉ tập trung xây dựng UI và UX.

Yêu cầu:

1. Xây dựng Design System thống nhất.
2. Xây dựng responsive layout.
3. Tạo Navbar và Footer.
4. Xây dựng Homepage với cây thông Noel làm trung tâm.
5. Tạo Gift Experience với animation mở hộp quà.
6. Tạo trang Write Wish.
7. Tạo trang Community.
8. Tạo trang Memories.
9. Tạo các component tái sử dụng.
10. Có đầy đủ loading, empty state và error state.

Phong cách:

- Magical Winter / Cozy Christmas.
- Forest Green, Midnight Navy, Champagne Gold, Warm Cream.
- Typography hiện đại, kết hợp Serif và Sans-serif.
- Không sử dụng emoji làm icon giao diện.
- Không lạm dụng animation.
- Ưu tiên giao diện tinh tế, có chiều sâu và dễ sử dụng.
- Responsive tốt trên mobile.

Có thể sử dụng mock data trong giai đoạn này, nhưng phải tách biệt mock data khỏi logic production.

Sau khi hoàn thành, hãy chạy kiểm tra TypeScript, lint và build.

## **Prompt 03 – Tích hợp Supabase**

Tiếp tục phát triển The Wish Tree.

Hãy tích hợp Supabase vào frontend đã xây dựng.

Yêu cầu:

1. Thiết lập Supabase client và server client.
2. Tạo database migrations.
3. Tạo đầy đủ các bảng đã thống nhất trong DATABASE_DESIGN.md.
4. Thiết lập foreign keys, indexes và constraints.
5. Thiết lập RLS policies.
6. Tích hợp anonymous authentication.
7. Tạo và quản lý user profiles.
8. Tích hợp chức năng gửi thông điệp.
9. Tích hợp chức năng lấy thông điệp đã được duyệt.
10. Tích hợp chức năng mở quà ngẫu nhiên.
11. Tích hợp likes và comments.
12. Tích hợp saved messages.
13. Tích hợp lịch sử mở quà.

Yêu cầu kỹ thuật:

- Không để service role key xuất hiện trong client.
- Không tin tưởng dữ liệu từ frontend.
- Validate dữ liệu ở server/database.
- Xử lý lỗi rõ ràng.
- Không tạo like trùng lặp.
- Không cho người dùng đọc thư chưa được duyệt.
- Không cho người dùng nhận thư của chính mình.
- Thay thế hoàn toàn mock data bằng dữ liệu thật khi từng module hoàn thành.

Không thay đổi kiến trúc đã thống nhất nếu chưa giải thích lý do.

## **Prompt 04 – Kiểm thử và triển khai**

Hãy thực hiện giai đoạn testing và production readiness cho The Wish Tree.

Kiểm tra:

1. Authentication và session persistence.
2. Gửi, đọc và quản lý thông điệp.
3. Gift randomization.
4. Likes và duplicate prevention.
5. Comments và spam protection.
6. Database permissions và RLS.
7. Admin authorization.
8. Responsive trên mobile/tablet/desktop.
9. Loading, error và empty states.
10. Performance và accessibility.

Thực hiện:

- Viết test cho các chức năng quan trọng.
- Sửa lỗi phát hiện được.
- Kiểm tra npm run build.
- Kiểm tra TypeScript và ESLint.
- Kiểm tra environment variables.
- Chuẩn bị cấu hình production cho Vercel.

Không được tự nhận là đã kiểm thử thành công nếu chưa thực sự chạy test.

Cuối cùng, tạo RELEASE_CHECKLIST.md liệt kê các bước cần hoàn thành trước khi public website.

# **12. Quản lý tiến độ dự án**

Mình khuyên bạn quản lý task bằng GitHub Projects hoặc một bảng Kanban đơn giản.

**Project task tracker**

0/13 hoàn thành

**SETUP**

Khởi tạo Next.js và GitHub

**ARCHITECTURE**

Hoàn thành kiến trúc và database design

**FRONTEND**

Hoàn thành Design System

Homepage và Christmas Tree

Gift Experience

Write Wish

Community và Memories

**BACKEND**

Supabase và Authentication

Gửi và nhận thông điệp thật

Likes và Comments

Admin và Moderation

**TESTING**

Testing và Security

**RELEASE**

Deploy Vercel

Reset tiến độ

# **13. Việc cần làm ngay bây giờ**

Đừng bắt đầu bằng việc code animation cây thông. Hãy làm theo đúng thứ tự sau:

Bước 1

**Khởi tạo project**

Mở terminal VS Code và chạy:

```
npx create-next-app@latest the-wish-tree
```

Chọn TypeScript, ESLint, Tailwind CSS, App Router và `src/` directory.

Bước 2

**Tạo repository**

Tạo GitHub repository tên `the-wish-tree`, commit source code ban đầu.

Bước 3

**Tạo tài liệu kiến trúc**

Sử dụng Prompt 01 để Codex phân tích và tạo tài liệu. Đọc kỹ database và luồng xử lý trước khi code.

Bước 4

**Tạo Supabase project**

Tạo project trên [Supabase Dashboard](https://supabase.com/dashboard?utm_source=chatgpt.com). Chưa cần tạo bảng thủ công trước khi thống nhất schema.

Bước 5

**Bắt đầu frontend**

Sau khi review architecture, dùng Prompt 02 để triển khai UI.

## **14. Ba quyết định cần chốt trước khi bắt đầu**

Có ba điểm ảnh hưởng khá nhiều đến kiến trúc và trải nghiệm sản phẩm. Mình muốn chốt với bạn để tránh làm xong lại phải sửa database.

**1. Người dùng sẽ tham gia như thế nào?**

Hoàn toàn ẩn danh, vào web là sử dụng.

**2. Cây thông sẽ hoạt động thế nào?**

Kết hợp: cây thông chung + mở hộp quà ngẫu nhiên.


**3. Phạm vi sản phẩm ban đầu?**

Chỉ tập trung Giáng Sinh 2026.
# **THE WISH TREE — Product Requirements & Technical Architecture**



Đã chốt định hướng sản phẩm

Pre-development specification



Dựa trên ba lựa chọn của bạn, mình sẽ chốt The Wish Tree thành một sản phẩm có phạm vi rõ ràng, kiến trúc có thể triển khai và database đủ chi tiết để bắt đầu code mà không phải thiết kế lại giữa chừng.

Có một quyết định quan trọng: **The Wish Tree là một sự kiện cộng đồng Giáng Sinh năm 2026, không phải mạng xã hội thông thường.**

Người dùng không cần đăng ký tài khoản, không cần cung cấp tên thật. Họ chỉ cần truy cập website và bắt đầu trải nghiệm.

# **PHẦN I. PRODUCT REQUIREMENTS DOCUMENT (PRD)**

## **1. Product Overview**

[Forest Animation Motion Trees 4K Stock Videos & GIFs | Download Free on rawpixel](https://images.openai.com/static-rsc-4/KSTQglsSMwUcHJmLo7_0JAJt-yqHLA6ckVpe-9qNGN5LNf-PeCJ8EGQgEmA2AGBQ4i6yugyQrGOzWhTFc_6oMxi-XTrwLP3jOdID3jzBgIXzScWFAuB_-pdPuFQUk9Kcrzh7HZA6E0fC2FmtNKZYyyQ1JnpV1JjuwxL70ocV5_k?purpose=inline)

[rawpixel.com](https://www.rawpixel.com/videos/forest%20animation%20motion%20trees?utm_source=chatgpt.com)

# **The Wish Tree**

## A little wish, a little warmth.

Christmas Community Experience · December 2026

### **1.1. Product Vision**

The Wish Tree là một nền tảng web tương tác cộng đồng, nơi mọi người có thể gửi những thông điệp ẩn danh, treo chúng lên cây thông Noel chung và nhận những thông điệp bất ngờ từ những người xa lạ.

Sản phẩm tập trung vào ba trải nghiệm:

1. **Express:** Tự do gửi lời chúc, điều ước, lời động viên hoặc những suy nghĩ muốn chia sẻ.
2. **Discover:** Khám phá thông điệp ngẫu nhiên thông qua cây thông và những hộp quà.
3. **Connect:** Tương tác với cộng đồng thông qua thả tim và bình luận.

### **1.2. Product Goals**

| Mục tiêu      | Kết quả mong muốn                                 |
| ------------- | ------------------------------------------------- |
| Accessibility | Truy cập và sử dụng không cần đăng ký             |
| Engagement    | Người dùng có động lực khám phá nhiều thông điệp  |
| Contribution  | Khuyến khích mọi người gửi thông điệp             |
| Interaction   | Thả tim, bình luận, lưu thư                       |
| Retention     | Người dùng quay lại trong mùa Giáng Sinh          |
| Safety        | Nội dung được kiểm duyệt và bảo vệ quyền riêng tư |

### **1.3. Target Users**

- Người muốn gửi lời chúc Noel đến người xa lạ.
- Người muốn đọc những thông điệp tích cực.
- Người muốn chia sẻ tâm trạng mà không cần tiết lộ danh tính.
- Người thích những trải nghiệm web mang tính tương tác và khám phá.

### **1.4. Nguyên tắc sản phẩm**

Mình muốn giữ 5 nguyên tắc xuyên suốt quá trình phát triển:

- No mandatory registration: Không bắt buộc đăng ký.
- Anonymous by default: Mặc định ẩn danh.
- Simple interaction: Ít bước thao tác.
- Emotional experience: Tập trung vào trải nghiệm cảm xúc.
- Safe community: Không đánh đổi an toàn để lấy tương tác.

## **2. Functional Requirements**

Đây là danh sách chức năng chính thức sẽ dùng làm căn cứ triển khai.

### **2.1. FR-01: Anonymous Access**

Must have

Người dùng truy cập website mà không cần đăng ký.

Yêu cầu:

- Tự động tạo anonymous session.
- Mỗi session được liên kết với một user ID.
- Lưu trạng thái đăng nhập trong trình duyệt.
- Người dùng có thể gửi thư, thả tim, bình luận và lưu thư.
- Không hiển thị email hoặc danh tính thật.
- Có thể truy cập lại lịch sử trong cùng session.

**Quyết định kỹ thuật:** Sử dụng Supabase Anonymous Auth.

Lưu ý: Anonymous không có nghĩa là không có định danh kỹ thuật. Supabase vẫn cấp một UUID để hệ thống quản lý quyền sở hữu và chống spam. Nếu người dùng xóa dữ liệu trình duyệt hoặc mất session, họ có thể mất quyền truy cập lịch sử cũ. MVP không cam kết khôi phục anonymous account.

### **2.2. FR-02: Christmas Tree**

Must have

Cây thông là trung tâm của website.

[Christmas Tree Decorated with Ornaments Free AI Image from Japan - PAKUTASO](https://images.openai.com/static-rsc-4/y0boYBkxYcPEvZ43XD-r8_W5hCvpzj1NNVzwtZdAbiwY2U2gaAZTjek-RxmizcndvzHYMMEdvJo9L20aQ5fMWwDjLmd24bwrPusvy5hHMiSe1zUcRTCsqnaU15SNq2vCnsDTd13iD30HIkyfW4Di8fHOBxY2nek00wlD-eYXUhA?purpose=inline)

[pakutaso.com](https://www.pakutaso.com/en/20231221340post-49405.html?utm_source=chatgpt.com)

Yêu cầu:

- Hiển thị cây thông Noel lớn ở Homepage.
- Mỗi thông điệp được duyệt tương ứng với một quả châu.
- Quả châu có nhiều màu sắc hoặc kiểu dáng.
- Nhấn vào quả châu để mở thông điệp tương ứng.
- Hiển thị tổng số thông điệp được treo.
- Cập nhật khi có thông điệp mới được duyệt.
- Có animation nhẹ khi quả châu xuất hiện.

**Quy tắc:** Chỉ những thông điệp có trạng thái `published` mới được xuất hiện trên cây.

### **2.3. FR-03: Gift Experience**

Must have

[Make your Christmas Decor Golden \[2024\] – Universal Statues LLC](https://images.openai.com/static-rsc-4/vSMR1KZqHrNtXDDum9kGcmyPO0WElH0uvCXzvo0xWihTCADTL8GeEJw9NUpfmLwoJIzRnm6aNe0soYmGJm5lkj8-v7VTtasWbOJc6MVF9TfOIEMR9bqwxH5Yb4gVsJUgG0eC9axUUvC5CIR8xmEcCvvccUgblnEaAQhUlZeD2EI?purpose=inline)

[universalstatues-us.com](https://universalstatues-us.com/blogs/christmas/create-a-luxurious-holiday-feel-with-gold-christmas-decorations?srsltid=AfmBOor4l09m18TLw6bSLChcRF0F-kqCA2I4nlAoWg2EZO22d2Mj4tTW\&utm_source=chatgpt.com)

Người dùng có thể chọn một hộp quà để nhận thông điệp ngẫu nhiên.

Luồng:

1. Người dùng nhấn Open a Gift.
2. Frontend gửi yêu cầu đến backend.
3. Backend chọn một thông điệp phù hợp.
4. Hệ thống ghi nhận lượt mở.
5. Animation hộp quà được kích hoạt.
6. Nội dung thông điệp xuất hiện.
7. Người dùng có thể thả tim, bình luận hoặc lưu.

Quy tắc lựa chọn:

- Chỉ lấy thư đã được duyệt.
- Không lấy thư của chính người dùng.
- Ưu tiên thư người dùng chưa từng nhận.
- Không trả về thư đã nhận trong các lượt trước.
- Nếu đã đọc hết thư phù hợp, hiển thị thông báo hết quà mới thay vì lặp lại âm thầm.

Mình đề xuất giới hạn ban đầu là 5 lượt mở quà/ngày/session, có thể điều chỉnh sau khi thử nghiệm.

### **2.4. FR-04: Write a Wish**

Must have

Người dùng có thể viết thông điệp và treo lên cây thông.

Các trường:

| Field          | Bắt buộc | Mô tả                    |
| -------------- | -------- | ------------------------ |
| Content        | Có       | Nội dung thông điệp      |
| Category       | Có       | Chủ đề                   |
| Ornament Style | Có       | Kiểu quả châu            |
| Anonymous      | Mặc định | Không hiển thị danh tính |

Các category:

- `wish`: Điều ước.
- `love`: Yêu thương.
- `gratitude`: Lời cảm ơn.
- `motivation`: Động viên.
- `confession`: Điều muốn nói.
- `random`: Suy nghĩ bất chợt.

Quy tắc:

- Giới hạn nội dung từ 10–500 ký tự.
- Không cho phép gửi nội dung rỗng.
- Không cho phép HTML hoặc script tùy ý.
- Một người tối đa 5 thông điệp/ngày trong MVP.
- Thông điệp mới được đưa vào trạng thái chờ kiểm duyệt.
- Chỉ thông điệp được duyệt mới xuất hiện công khai.

### **2.5. FR-05: Likes**

Must have

- Mỗi người chỉ được thả tim một lần cho mỗi thông điệp.
- Có thể bỏ tim.
- Số lượt tim được cập nhật.
- Không thể thả tim thông điệp đã bị ẩn hoặc xóa.

### **2.6. FR-06: Comments**

Must have

- Người dùng được bình luận trên thông điệp.
- Mỗi bình luận tối đa 300 ký tự.
- Bình luận cũng được kiểm tra nội dung.
- Người viết bình luận được quyền xóa bình luận của mình.
- Admin có quyền ẩn bình luận vi phạm.
- Hiển thị thời gian bình luận.

MVP chưa triển khai nhắn tin riêng giữa hai người lạ.

### **2.7. FR-07: Memories**

Should have

Lưu lại những thông điệp người dùng yêu thích hoặc đã nhận.

- Saved Messages.
- Received Gifts.
- My Wishes.
- Lịch sử tương tác.

Dữ liệu chỉ gắn với anonymous session hiện tại.

### **2.8. FR-08: Admin Moderation**

Must have

Admin dashboard phải có:

- Danh sách thông điệp chờ duyệt.
- Duyệt hoặc từ chối thông điệp.
- Danh sách báo cáo.
- Ẩn nội dung vi phạm.
- Quản lý bình luận.
- Thống kê hoạt động.

Quyền admin phải được cấp từ server hoặc công cụ quản trị đáng tin cậy, không được cho phép người dùng tự sửa role trong database.

## **3. Non-functional Requirements**

| ID     | Yêu cầu         | Tiêu chí                                               |
| ------ | --------------- | ------------------------------------------------------ |
| NFR-01 | Performance     | Trang chính tải nhanh, tránh tải asset không cần thiết |
| NFR-02 | Responsive      | Hoạt động tốt trên mobile, tablet, desktop             |
| NFR-03 | Security        | RLS, validate server-side                              |
| NFR-04 | Privacy         | Không công khai UUID hoặc thông tin cá nhân            |
| NFR-05 | Availability    | Xử lý lỗi khi backend không hoạt động                  |
| NFR-06 | Scalability     | Có pagination và indexes                               |
| NFR-07 | Accessibility   | Có keyboard navigation, contrast phù hợp               |
| NFR-08 | Maintainability | Component và service được tách riêng                   |

## **4. User Journey – Hành trình người dùng**

Mình chốt trải nghiệm theo hướng người dùng không cần suy nghĩ nhiều trước khi sử dụng.

\#chatgpt-mermaid-\_r_1rk\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_1rk\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1rk\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1rk\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_1rk\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1rk\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_1rk\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_1rk\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_1rk\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_1rk\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_1rk\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_1rk\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1rk\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1rk\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_1rk\_ p{margin:0;}#chatgpt-mermaid-\_r_1rk\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1rk\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1rk\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1rk\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_1rk\_ .label text,#chatgpt-mermaid-\_r_1rk\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1rk\_ .node rect,#chatgpt-mermaid-\_r_1rk\_ .node circle,#chatgpt-mermaid-\_r_1rk\_ .node ellipse,#chatgpt-mermaid-\_r_1rk\_ .node polygon,#chatgpt-mermaid-\_r_1rk\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_1rk\_ .rough-node .label text,#chatgpt-mermaid-\_r_1rk\_ .node .label text,#chatgpt-mermaid-\_r_1rk\_ .image-shape .label,#chatgpt-mermaid-\_r_1rk\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_1rk\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_1rk\_ .rough-node .label,#chatgpt-mermaid-\_r_1rk\_ .node .label,#chatgpt-mermaid-\_r_1rk\_ .image-shape .label,#chatgpt-mermaid-\_r_1rk\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_1rk\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_1rk\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1rk\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1rk\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_1rk\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_1rk\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_1rk\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1rk\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1rk\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_1rk\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_1rk\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1rk\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1rk\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_1rk\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1rk\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_1rk\_ .icon-shape,#chatgpt-mermaid-\_r_1rk\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_1rk\_ .icon-shape p,#chatgpt-mermaid-\_r_1rk\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_1rk\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_1rk\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1rk\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_1rk\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_1rk\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_1rk\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_1rk\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_1rk\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_1rk\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rk\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_1rk\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_1rk\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_1rk\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rk\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_1rk\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_1rk\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rk\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_1rk\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_1rk\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rk\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_1rk\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rk\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_1rk\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_1rk\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_1rk\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_1rk\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_1rk\_ .node rect,#chatgpt-mermaid-\_r_1rk\_ .node circle,#chatgpt-mermaid-\_r_1rk\_ .node ellipse,#chatgpt-mermaid-\_r_1rk\_ .node polygon,#chatgpt-mermaid-\_r_1rk\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_1rk\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_1rk\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_1rk\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_1rk\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1rk\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Truy cập The Wish TreeTự động tạo AnonymousSessionHomepage - Cây thông NoelNgười dùng muốn làm gì?Mở hộp quàChọn quả châuViết điều ướcĐọc thông điệpLike / Comment / SaveGửi thông điệpChờ kiểm duyệtThông điệp được duyệtXuất hiện trên cây thôngMy Memories

### **Các màn hình chính thức**

| Route             | Page           | Nội dung              |
| ----------------- | -------------- | --------------------- |
| `/`               | Home           | Cây thông và thống kê |
| `/gifts`          | Gifts          | Trải nghiệm nhận quà  |
| `/write`          | Write          | Soạn thông điệp       |
| `/community`      | Community      | Khám phá thông điệp   |
| `/community/[id]` | Message Detail | Nội dung và bình luận |
| `/memories`       | Memories       | Thư đã nhận và lưu    |
| `/admin`          | Admin          | Kiểm duyệt            |

Lưu ý: `/admin` là khu vực riêng, không xuất hiện trong navigation công khai.

# **PHẦN II. SYSTEM ARCHITECTURE**

## **5. Architecture Decision Records (ADR)**

Trước khi thiết kế hệ thống, mình sẽ chốt những quyết định kỹ thuật quan trọng.

| Quyết định          | Lựa chọn                                |
| ------------------- | --------------------------------------- |
| Architecture        | Modular Monolith                        |
| Frontend            | Next.js App Router                      |
| Language            | TypeScript                              |
| Styling             | Tailwind CSS                            |
| Animation           | Motion                                  |
| Backend             | Next.js Server Actions / Route Handlers |
| Database            | Supabase PostgreSQL                     |
| Authentication      | Supabase Anonymous Auth                 |
| Realtime            | Supabase Realtime                       |
| Deployment          | Vercel                                  |
| Database migrations | Supabase CLI                            |
| Validation          | Zod                                     |

### **Tại sao chọn Modular Monolith?**

Không cần chia hệ thống thành microservices.

Dự án này có quy mô ban đầu vừa phải. Một ứng dụng Next.js với các module riêng biệt sẽ dễ phát triển, debug và deploy hơn.

Ví dụ:

- Message module xử lý thông điệp.
- Gift module xử lý nhận quà.
- Social module xử lý likes/comments.
- Tree module xử lý cây thông.
- Moderation module xử lý kiểm duyệt.

Các module nằm trong cùng một ứng dụng nhưng không nên phụ thuộc lẫn lộn vào nhau.

## **6. System Architecture Diagram**

\#chatgpt-mermaid-\_r_1rl\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_1rl\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1rl\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1rl\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_1rl\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1rl\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_1rl\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_1rl\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_1rl\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_1rl\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_1rl\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_1rl\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1rl\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1rl\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_1rl\_ p{margin:0;}#chatgpt-mermaid-\_r_1rl\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1rl\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1rl\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1rl\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_1rl\_ .label text,#chatgpt-mermaid-\_r_1rl\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1rl\_ .node rect,#chatgpt-mermaid-\_r_1rl\_ .node circle,#chatgpt-mermaid-\_r_1rl\_ .node ellipse,#chatgpt-mermaid-\_r_1rl\_ .node polygon,#chatgpt-mermaid-\_r_1rl\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_1rl\_ .rough-node .label text,#chatgpt-mermaid-\_r_1rl\_ .node .label text,#chatgpt-mermaid-\_r_1rl\_ .image-shape .label,#chatgpt-mermaid-\_r_1rl\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_1rl\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_1rl\_ .rough-node .label,#chatgpt-mermaid-\_r_1rl\_ .node .label,#chatgpt-mermaid-\_r_1rl\_ .image-shape .label,#chatgpt-mermaid-\_r_1rl\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_1rl\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_1rl\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1rl\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1rl\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_1rl\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_1rl\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_1rl\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1rl\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1rl\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_1rl\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_1rl\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1rl\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1rl\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_1rl\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1rl\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_1rl\_ .icon-shape,#chatgpt-mermaid-\_r_1rl\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_1rl\_ .icon-shape p,#chatgpt-mermaid-\_r_1rl\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_1rl\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_1rl\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1rl\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_1rl\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_1rl\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_1rl\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_1rl\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_1rl\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_1rl\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rl\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_1rl\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_1rl\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_1rl\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rl\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_1rl\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_1rl\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rl\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_1rl\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_1rl\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rl\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_1rl\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rl\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_1rl\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_1rl\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_1rl\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_1rl\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_1rl\_ .node rect,#chatgpt-mermaid-\_r_1rl\_ .node circle,#chatgpt-mermaid-\_r_1rl\_ .node ellipse,#chatgpt-mermaid-\_r_1rl\_ .node polygon,#chatgpt-mermaid-\_r_1rl\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_1rl\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_1rl\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_1rl\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_1rl\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1rl\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Supabase PlatformApplication ModulesNext.js ApplicationAnonymous AuthPostgreSQL DatabaseRealtimeRow Level SecurityAuth ModuleMessage ModuleGift ModuleSocial ModuleTree ModuleModeration ModulePresentation LayerReusable ComponentsClient Hooks / StateServer Actions / RouteHandlersUsers - Browser

### **6.1. Trách nhiệm từng layer**

| Layer            | Trách nhiệm                       |
| ---------------- | --------------------------------- |
| Presentation     | Hiển thị UI                       |
| Components       | Các thành phần tái sử dụng        |
| Client State     | Quản lý trạng thái tương tác      |
| Server Layer     | Xử lý request và kiểm tra dữ liệu |
| Business Modules | Xử lý nghiệp vụ                   |
| Supabase Auth    | Xác thực anonymous                |
| PostgreSQL       | Lưu dữ liệu                       |
| RLS              | Kiểm soát quyền truy cập          |
| Realtime         | Đồng bộ thay đổi                  |

**Nguyên tắc quan trọng:** Frontend không được tự quyết định ai có quyền đọc, sửa hoặc xóa dữ liệu. Backend và RLS mới là nơi thực thi quyền hạn.

## **7. Architecture theo từng module**

### **7.1. Authentication Module**

Chức năng:

- Tạo anonymous user.
- Lưu và khôi phục session.
- Lấy `user_id`.
- Đăng xuất.
- Xử lý session hết hạn.

Luồng:

DatabaseSupabase AuthNext.jsUserDatabaseSupabase AuthNext.jsUser#chatgpt-mermaid-\_r_1rs\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_1rs\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1rs\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1rs\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_1rs\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1rs\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_1rs\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_1rs\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_1rs\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_1rs\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_1rs\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_1rs\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1rs\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1rs\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_1rs\_ p{margin:0;}#chatgpt-mermaid-\_r_1rs\_ .actor{stroke:rgb(83, 154, 248);fill:rgb(222, 234, 251);stroke-width:1;}#chatgpt-mermaid-\_r_1rs\_ rect.actor.outer-path[data-look="neo"]{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rs\_ rect.note[data-look="neo"]{stroke:rgb(107, 198, 127);fill:rgb(243, 243, 243);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rs\_ text.actor>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_1rs\_ .actor-line{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1rs\_ .innerArc{stroke-width:1.5;stroke-dasharray:none;}#chatgpt-mermaid-\_r_1rs\_ .messageLine0{stroke-width:1.5;stroke-dasharray:none;stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_1rs\_ .messageLine1{stroke-width:1.5;stroke-dasharray:2,2;stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_1rs\_ [id$="-arrowhead"] path{fill:rgb(97, 97, 97);stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_1rs\_ .sequenceNumber{fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1rs\_ [id$="-sequencenumber"]{fill:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_1rs\_ [id$="-crosshead"] path{fill:rgb(97, 97, 97);stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_1rs\_ .messageText{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_1rs\_ .labelBox{stroke:rgba(0, 0, 0, 0.1);fill:rgb(252, 252, 252);filter:none;}#chatgpt-mermaid-\_r_1rs\_ .labelText,#chatgpt-mermaid-\_r_1rs\_ .labelText>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_1rs\_ .loopText,#chatgpt-mermaid-\_r_1rs\_ .loopText>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_1rs\_ .sectionTitle,#chatgpt-mermaid-\_r_1rs\_ .sectionTitle>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_1rs\_ .loopLine{stroke-width:2px;stroke-dasharray:2,2;stroke:rgba(0, 0, 0, 0.1);fill:rgba(0, 0, 0, 0.1);}#chatgpt-mermaid-\_r_1rs\_ .note{stroke:rgb(107, 198, 127);fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_1rs\_ .noteText,#chatgpt-mermaid-\_r_1rs\_ .noteText>tspan{fill:rgb(13, 13, 13);stroke:none;font-weight:normal;}#chatgpt-mermaid-\_r_1rs\_ .activation0{fill:rgb(243, 243, 243);stroke:hsl(0, 0%, 85.2941176471%);}#chatgpt-mermaid-\_r_1rs\_ .activation1{fill:rgb(243, 243, 243);stroke:hsl(0, 0%, 85.2941176471%);}#chatgpt-mermaid-\_r_1rs\_ .activation2{fill:rgb(243, 243, 243);stroke:hsl(0, 0%, 85.2941176471%);}#chatgpt-mermaid-\_r_1rs\_ .actorPopupMenu{position:absolute;}#chatgpt-mermaid-\_r_1rs\_ .actorPopupMenuPanel{position:absolute;fill:rgb(222, 234, 251);box-shadow:0px 8px 16px 0px rgba(0,0,0,0.2);filter:drop-shadow(3px 5px 2px rgb(0 0 0 / 0.4));}#chatgpt-mermaid-\_r_1rs\_ .actor-man circle,#chatgpt-mermaid-\_r_1rs\_ line{fill:rgb(222, 234, 251);stroke-width:2px;}#chatgpt-mermaid-\_r_1rs\_ g rect.rect{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_1rs\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_1rs\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_1rs\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_1rs\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_1rs\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rs\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_1rs\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_1rs\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_1rs\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rs\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_1rs\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_1rs\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rs\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_1rs\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_1rs\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rs\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_1rs\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rs\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Truy cập websiteAnonymous Sign InAccess Token + User UUIDCreate / Initialize ProfileProfileHomepage

Lưu ý về Next.js SSR: Cần đồng bộ session giữa browser và server bằng cookie-based Supabase client. Không nên chỉ tạo anonymous session ở client rồi giả định server luôn nhận diện được người dùng.

### **7.2. Message Module**

Chịu trách nhiệm:

- Create message.
- Validate content.
- Get published messages.
- Get message detail.
- Delete own message.
- Admin approve/reject.

### **7.3. Gift Module**

Đây là module quan trọng nhất về mặt nghiệp vụ.

Nên xây dựng một PostgreSQL RPC function để thực hiện việc chọn quà và ghi lịch sử trong cùng một transaction.

Tại sao?

Giả sử hai request được gửi gần như đồng thời. Nếu frontend tự lấy danh sách thư rồi chọn ngẫu nhiên, có thể xảy ra trường hợp cùng một lượt nhận bị ghi nhận sai hoặc hai request cùng chọn một thư.

Backend phải đảm bảo:

1. Xác định user hiện tại.
2. Kiểm tra giới hạn.
3. Chọn thư phù hợp.
4. Loại trừ thư của chính user.
5. Loại trừ thư đã nhận.
6. Ghi lịch sử mở quà.
7. Trả kết quả.

Toàn bộ logic phải được xử lý an toàn và nguyên tử.

### **7.4. Social Module**

Gồm:

- Like service.
- Unlike service.
- Comment service.
- Save service.
- Unsave service.

### **7.5. Tree Module**

Chịu trách nhiệm:

- Lấy danh sách thông điệp đã duyệt.
- Đếm tổng số quả châu.
- Hiển thị màu và kiểu quả châu.
- Phân bố quả châu trên cây.
- Cập nhật khi có thông điệp mới.

Mình đề xuất không lưu tọa độ X/Y của từng quả châu vào database trong MVP. Frontend có thể tạo vị trí ổn định dựa trên ID của thông điệp, giúp tránh phải cập nhật dữ liệu chỉ vì thay đổi layout.

### **7.6. Moderation Module**

Chịu trách nhiệm:

- Quản lý trạng thái nội dung.
- Nhận báo cáo.
- Duyệt hoặc từ chối.
- Ghi lại lịch sử quản trị.
- Chặn người dùng vi phạm khi cần.

# **PHẦN III. DATABASE DESIGN**

## **8. Database Overview**

Mình chốt thiết kế gồm 8 bảng nghiệp vụ chính và sử dụng `auth.users` của Supabase làm nguồn định danh.

## **Database Tables**

8 business tables

**1**

**profiles**

Thông tin anonymous user

**2**

**messages**

Thông điệp trên cây thông

**3**

**likes**

Lượt thả tim

**4**

**comments**

Bình luận

**5**

**saved_messages**

Thông điệp đã lưu

**6**

**gift_opens**

Lịch sử mở quà

**7**

**reports**

Báo cáo vi phạm

**8**

**moderation_actions**

Lịch sử kiểm duyệt

Ngoài ra sử dụng auth.users, một số database views và RPC functions.

Mình bỏ `daily_stats` khỏi database MVP vì có thể lấy số liệu cơ bản từ SQL aggregation hoặc view. Khi lượng dữ liệu lớn hơn mới cần bảng thống kê được cập nhật định kỳ.

## **9. Chi tiết các bảng**

### **9.1. profiles**

Lưu thông tin người dùng anonymous.

| Column       | Type        | Constraint        |
| ------------ | ----------- | ----------------- |
| id           | UUID        | PK, FK auth.users |
| nickname     | TEXT        | Nullable          |
| avatar_style | TEXT        | Nullable          |
| created_at   | TIMESTAMPTZ | Default now()     |

Không cần email, số điện thoại hoặc tên thật.

### **9.2. messages**

Core table

| Column         | Type        | Constraint    |
| -------------- | ----------- | ------------- |
| id             | UUID        | PK            |
| user_id        | UUID        | FK profiles   |
| content        | TEXT        | NOT NULL      |
| category       | TEXT        | NOT NULL      |
| ornament_style | TEXT        | NOT NULL      |
| status         | TEXT        | NOT NULL      |
| created_at     | TIMESTAMPTZ | Default now() |
| updated_at     | TIMESTAMPTZ | Default now() |
| moderated_at   | TIMESTAMPTZ | Nullable      |

Các giá trị hợp lệ:

- Category: `wish`, `love`, `gratitude`, `motivation`, `confession`, `random`.
- Status: `pending`, `published`, `rejected`, `hidden`.

Không nên cho frontend tùy ý đặt `status = published`.

### **9.3. likes**

| Column     | Type        | Constraint    |
| ---------- | ----------- | ------------- |
| id         | UUID        | PK            |
| message_id | UUID        | FK messages   |
| user_id    | UUID        | FK profiles   |
| created_at | TIMESTAMPTZ | Default now() |

Unique constraint:

`UNIQUE(user_id, message_id)`

### **9.4. comments**

| Column     | Type        | Constraint    |
| ---------- | ----------- | ------------- |
| id         | UUID        | PK            |
| message_id | UUID        | FK messages   |
| user_id    | UUID        | FK profiles   |
| content    | TEXT        | NOT NULL      |
| status     | TEXT        | NOT NULL      |
| created_at | TIMESTAMPTZ | Default now() |

Comment status:

- `published`
- `hidden`

### **9.5. saved_messages**

| Column     | Type        | Constraint    |
| ---------- | ----------- | ------------- |
| id         | UUID        | PK            |
| message_id | UUID        | FK messages   |
| user_id    | UUID        | FK profiles   |
| created_at | TIMESTAMPTZ | Default now() |

Unique constraint:

`UNIQUE(user_id, message_id)`

### **9.6. gift_opens**

Đây là bảng quản lý việc nhận quà.

| Column      | Type        | Constraint    |
| ----------- | ----------- | ------------- |
| id          | UUID        | PK            |
| receiver_id | UUID        | FK profiles   |
| message_id  | UUID        | FK messages   |
| opened_at   | TIMESTAMPTZ | Default now() |

Unique constraint:

`UNIQUE(receiver_id, message_id)`

Mỗi người không nhận lại cùng một thông điệp.

### **9.7. reports**

| Column      | Type        | Constraint                 |
| ----------- | ----------- | -------------------------- |
| id          | UUID        | PK                         |
| reporter_id | UUID        | FK profiles                |
| target_type | TEXT        | message/comment            |
| target_id   | UUID        | NOT NULL                   |
| reason      | TEXT        | NOT NULL                   |
| status      | TEXT        | pending/resolved/dismissed |
| created_at  | TIMESTAMPTZ | Default now()              |

Cần kiểm tra target có thực sự tồn tại và thuộc đúng loại nội dung.

### **9.8. moderation_actions**

| Column      | Type        | Constraint          |
| ----------- | ----------- | ------------------- |
| id          | UUID        | PK                  |
| admin_id    | UUID        | FK auth.users       |
| target_type | TEXT        | message/comment     |
| target_id   | UUID        | NOT NULL            |
| action      | TEXT        | approve/reject/hide |
| reason      | TEXT        | Nullable            |
| created_at  | TIMESTAMPTZ | Default now()       |

Bảng này giúp truy vết hoạt động của admin.

## **10. Entity Relationship Diagram**

\#chatgpt-mermaid-\_r_1tq\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_1tq\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1tq\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1tq\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_1tq\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1tq\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_1tq\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_1tq\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_1tq\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_1tq\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_1tq\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_1tq\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1tq\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1tq\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_1tq\_ p{margin:0;}#chatgpt-mermaid-\_r_1tq\_ .entityBox{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_1tq\_ .relationshipLabelBox{fill:rgb(243, 243, 243);opacity:0.7;background-color:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_1tq\_ .relationshipLabelBox rect{opacity:0.5;}#chatgpt-mermaid-\_r_1tq\_ .labelBkg{background-color:rgba(243, 243, 243, 0.5);}#chatgpt-mermaid-\_r_1tq\_ .edgeLabel{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1tq\_ .edgeLabel .label rect{fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1tq\_ .edgeLabel .label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1tq\_ .edgeLabel .label{fill:rgb(83, 154, 248);font-size:14px;}#chatgpt-mermaid-\_r_1tq\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1tq\_ .edge-pattern-dashed{stroke-dasharray:8,8;}#chatgpt-mermaid-\_r_1tq\_ .node rect,#chatgpt-mermaid-\_r_1tq\_ .node circle,#chatgpt-mermaid-\_r_1tq\_ .node ellipse,#chatgpt-mermaid-\_r_1tq\_ .node polygon{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_1tq\_ .relationshipLine{stroke:rgb(143, 143, 143);stroke-width:1px;fill:none;}#chatgpt-mermaid-\_r_1tq\_ .marker{fill:none!important;stroke:rgb(143, 143, 143)!important;stroke-width:1;}#chatgpt-mermaid-\_r_1tq\_ [data-look=neo].labelBkg{background-color:rgba(243, 243, 243, 0.5);}#chatgpt-mermaid-\_r_1tq\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_1tq\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_1tq\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_1tq\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_1tq\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1tq\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_1tq\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_1tq\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_1tq\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1tq\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_1tq\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_1tq\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1tq\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_1tq\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_1tq\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1tq\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_1tq\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1tq\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}AUTH_USERSPROFILESuuididPKtextnicknametextavatar_styletimestampcreated_atMESSAGESuuididPKuuiduser_idFKtextcontenttextcategorytextornament_styletextstatustimestampcreated_atLIKESuuididPKuuiduser_idFKuuidmessage_idFKCOMMENTSuuididPKuuiduser_idFKuuidmessage_idFKtextcontenttextstatusSAVED_MESSAGESGIFT_OPENSuuididPKuuidreceiver_idFKuuidmessage_idFKtimestampopened_atREPORTSMODERATION_ACTIONShascreatesgiveswritessavesreceivessubmitsperformsreceivescontainssaved_indiscovered

## **11. Database indexes**

Cần tạo indexes cho những truy vấn thường xuyên.

| Table          | Index                           | Mục đích            |
| -------------- | ------------------------------- | ------------------- |
| messages       | `(status, created_at DESC)`     | Lấy thư công khai   |
| messages       | `(user_id, created_at DESC)`    | Thư của người dùng  |
| likes          | `(message_id)`                  | Đếm tim             |
| comments       | `(message_id, created_at DESC)` | Lấy bình luận       |
| gift_opens     | `(receiver_id, opened_at DESC)` | Lịch sử nhận        |
| saved_messages | `(user_id, created_at DESC)`    | Lấy thư đã lưu      |
| reports        | `(status, created_at DESC)`     | Admin xử lý báo cáo |

Ngoài ra cần unique indexes tương ứng với các unique constraints đã nêu.

## **12. Database Migration – SQL khởi tạo**

Đây là bản migration nền tảng để Codex có thể sử dụng làm cơ sở triển khai.

```

-- 001_initial_schema.sql

create extension if not exists pgcrypto;

-- 1. Profiles
create table public.profiles (
    id uuid primary key references auth.users(id)
        on delete cascade,
    nickname text,
    avatar_style text,
    created_at timestamptz not null default now()
);

-- 2. Messages
create table public.messages (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.profiles(id),
    content text not null
        check (char_length(content) between 10 and 500),
    category text not null
        check (category in (
            'wish', 'love', 'gratitude',
            'motivation', 'confession', 'random'
        )),
    ornament_style text not null,
    status text not null default 'pending'
        check (status in (
            'pending', 'published', 'rejected', 'hidden'
        )),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    moderated_at timestamptz
);

-- 3. Likes
create table public.likes (
    id uuid primary key default gen_random_uuid(),
    message_id uuid not null references public.messages(id)
        on delete cascade,
    user_id uuid not null references public.profiles(id)
        on delete cascade,
    created_at timestamptz not null default now(),
    unique(user_id, message_id)
);

-- 4. Comments
create table public.comments (
    id uuid primary key default gen_random_uuid(),
    message_id uuid not null references public.messages(id)
        on delete cascade,
    user_id uuid not null references public.profiles(id)
        on delete cascade,
    content text not null
        check (char_length(content) between 1 and 300),
    status text not null default 'pending'
        check (status in ('pending', 'published', 'hidden')),
    created_at timestamptz not null default now()
);

-- 5. Saved Messages
create table public.saved_messages (
    id uuid primary key default gen_random_uuid(),
    message_id uuid not null references public.messages(id)
        on delete cascade,
    user_id uuid not null references public.profiles(id)
        on delete cascade,
    created_at timestamptz not null default now(),
    unique(user_id, message_id)
);

-- 6. Gift Opens
create table public.gift_opens (
    id uuid primary key default gen_random_uuid(),
    receiver_id uuid not null references public.profiles(id)
        on delete cascade,
    message_id uuid not null references public.messages(id)
        on delete cascade,
    opened_at timestamptz not null default now(),
    unique(receiver_id, message_id)
);

-- 7. Reports
create table public.reports (
    id uuid primary key default gen_random_uuid(),
    reporter_id uuid not null references public.profiles(id),
    target_type text not null
        check (target_type in ('message', 'comment')),
    target_id uuid not null,
    reason text not null,
    status text not null default 'pending'
        check (status in ('pending', 'resolved', 'dismissed')),
    created_at timestamptz not null default now()
);

-- 8. Moderation Actions
create table public.moderation_actions (
    id uuid primary key default gen_random_uuid(),
    admin_id uuid not null references auth.users(id),
    target_type text not null,
    target_id uuid not null,
    action text not null,
    reason text,
    created_at timestamptz not null default now()
);

-- Indexes
create index idx_messages_public
on public.messages(status, created_at desc);

create index idx_messages_user
on public.messages(user_id, created_at desc);

create index idx_likes_message
on public.likes(message_id);

create index idx_comments_message
on public.comments(message_id, created_at desc);

create index idx_gift_receiver
on public.gift_opens(receiver_id, opened_at desc);

create index idx_saved_user
on public.saved_messages(user_id, created_at desc);

create index idx_reports_status
on public.reports(status, created_at desc);

```

**Lưu ý:** Đây là migration khởi tạo schema, chưa phải toàn bộ database production. Trước khi chạy cần bổ sung các phần trigger tạo profile, RLS policies, quyền admin, RPC nhận quà, rate limiting và kiểm tra ownership. Không bật quyền truy cập công khai cho các bảng chỉ vì đã tạo xong schema.

## **13. Row Level Security (RLS) Design**

Đây là phần tuyệt đối không được bỏ qua.

| Table              | Public read        | User write  | Admin           |
| ------------------ | ------------------ | ----------- | --------------- |
| profiles           | Không              | Own profile | Quản lý         |
| messages           | Published only     | Create own  | Full moderation |
| likes              | Published messages | Own like    | Quản lý         |
| comments           | Published only     | Create own  | Full moderation |
| saved_messages     | Không              | Own records | Không cần       |
| gift_opens         | Không              | Tạo qua RPC | Xem thống kê    |
| reports            | Không              | Create own  | Manage          |
| moderation_actions | Không              | Không       | Insert/read     |

Các quy tắc bổ sung:

- Anonymous user chỉ được xem profile của chính mình.
- Không được tự sửa `role`.
- Không được tự thay đổi trạng thái thông điệp.
- Không được đọc thông điệp pending/rejected/hidden.
- Không được tự tạo moderation action.
- Không được tự giả mạo `user_id` trong request.

Với admin, nên dùng role trong JWT `app_metadata` hoặc một cơ chế server-side được bảo vệ. Không dựa vào metadata do client tự chỉnh sửa.

# **PHẦN IV. API & BUSINESS LOGIC DESIGN**

## **14. API / Server Actions Specification**

Mình đề xuất dùng Server Actions cho các form mutation và Route Handlers cho các endpoint cần HTTP interface rõ ràng, đặc biệt là gift RPC và các tích hợp khác.

Không cần tạo REST API cho tất cả component.

### **14.1. Authentication**

| Action                | Mô tả                      |
| --------------------- | -------------------------- |
| `initializeSession()` | Khởi tạo anonymous session |
| `getCurrentUser()`    | Lấy thông tin session      |
| `signOut()`           | Đăng xuất                  |

### **14.2. Messages**

| Action                 | Input                    | Output             |
| ---------------------- | ------------------------ | ------------------ |
| `createMessage`        | content, category, style | Message ID, status |
| `getPublishedMessages` | page, category           | Message list       |
| `getMessageById`       | message ID               | Message detail     |
| `deleteOwnMessage`     | message ID               | Success/error      |

### **14.3. Gifts**

| Action           | Input                | Output         |
| ---------------- | -------------------- | -------------- |
| `openRandomGift` | Không cần message ID | Message detail |
| `getGiftHistory` | page                 | Gift history   |

Không nên để client truyền `receiver_id` vào hàm mở quà. Backend phải lấy user ID từ authenticated session.

### **14.4. Social**

| Action             | Input               |
| ------------------ | ------------------- |
| `toggleLike`       | message ID          |
| `createComment`    | message ID, content |
| `deleteOwnComment` | comment ID          |
| `saveMessage`      | message ID          |
| `unsaveMessage`    | message ID          |
| `getComments`      | message ID, page    |

### **14.5. Moderation**

| Action              | Input              |
| ------------------- | ------------------ |
| `approveMessage`    | message ID         |
| `rejectMessage`     | message ID, reason |
| `hideMessage`       | message ID, reason |
| `approveComment`    | comment ID         |
| `hideComment`       | comment ID, reason |
| `getPendingReports` | page               |
| `resolveReport`     | report ID, action  |

Tất cả admin actions phải kiểm tra quyền ở server trước khi thực hiện.

## **15. API Response Convention**

Nên thống nhất format response để frontend không phải xử lý mỗi module một kiểu.

Ví dụ:

```

type ApiResponse<T> =
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      error: {
        code: string;
        message: string;
      };
    };

```

Một số error code:

| Code                 | Ý nghĩa               |
| -------------------- | --------------------- |
| `UNAUTHORIZED`       | Session không hợp lệ  |
| `FORBIDDEN`          | Không đủ quyền        |
| `VALIDATION_ERROR`   | Dữ liệu không hợp lệ  |
| `MESSAGE_NOT_FOUND`  | Không tìm thấy thư    |
| `GIFT_LIMIT_REACHED` | Hết lượt mở quà       |
| `NO_GIFT_AVAILABLE`  | Không còn thư phù hợp |
| `DUPLICATE_LIKE`     | Đã thả tim            |
| `RATE_LIMITED`       | Thao tác quá nhanh    |
| `INTERNAL_ERROR`     | Lỗi hệ thống          |

# **PHẦN V. REALTIME & DATA FLOW**

## **16. Realtime Strategy**

Không phải mọi thứ đều cần Realtime. Mình muốn tránh sử dụng quá mức vì sẽ tăng độ phức tạp.

| Chức năng            | Realtime       |
| -------------------- | -------------- |
| Cây thông có thư mới | Có             |
| Số lượng tim         | Có thể có      |
| Bình luận mới        | Có             |
| Số liệu tổng quan    | Không bắt buộc |
| Gift selection       | Không          |
| Memories             | Không          |
| Admin moderation     | Không bắt buộc |

Ví dụ:

Một người vừa gửi thông điệp và được duyệt.

User BRealtimeSupabase DBNext.jsUser AUser BRealtimeSupabase DBNext.jsUser A#chatgpt-mermaid-\_r_1uf\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_1uf\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1uf\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1uf\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_1uf\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1uf\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_1uf\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_1uf\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_1uf\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_1uf\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_1uf\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_1uf\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1uf\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1uf\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_1uf\_ p{margin:0;}#chatgpt-mermaid-\_r_1uf\_ .actor{stroke:rgb(83, 154, 248);fill:rgb(222, 234, 251);stroke-width:1;}#chatgpt-mermaid-\_r_1uf\_ rect.actor.outer-path[data-look="neo"]{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1uf\_ rect.note[data-look="neo"]{stroke:rgb(107, 198, 127);fill:rgb(243, 243, 243);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1uf\_ text.actor>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_1uf\_ .actor-line{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1uf\_ .innerArc{stroke-width:1.5;stroke-dasharray:none;}#chatgpt-mermaid-\_r_1uf\_ .messageLine0{stroke-width:1.5;stroke-dasharray:none;stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_1uf\_ .messageLine1{stroke-width:1.5;stroke-dasharray:2,2;stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_1uf\_ [id$="-arrowhead"] path{fill:rgb(97, 97, 97);stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_1uf\_ .sequenceNumber{fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1uf\_ [id$="-sequencenumber"]{fill:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_1uf\_ [id$="-crosshead"] path{fill:rgb(97, 97, 97);stroke:rgb(97, 97, 97);}#chatgpt-mermaid-\_r_1uf\_ .messageText{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_1uf\_ .labelBox{stroke:rgba(0, 0, 0, 0.1);fill:rgb(252, 252, 252);filter:none;}#chatgpt-mermaid-\_r_1uf\_ .labelText,#chatgpt-mermaid-\_r_1uf\_ .labelText>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_1uf\_ .loopText,#chatgpt-mermaid-\_r_1uf\_ .loopText>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_1uf\_ .sectionTitle,#chatgpt-mermaid-\_r_1uf\_ .sectionTitle>tspan{fill:rgb(13, 13, 13);stroke:none;}#chatgpt-mermaid-\_r_1uf\_ .loopLine{stroke-width:2px;stroke-dasharray:2,2;stroke:rgba(0, 0, 0, 0.1);fill:rgba(0, 0, 0, 0.1);}#chatgpt-mermaid-\_r_1uf\_ .note{stroke:rgb(107, 198, 127);fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_1uf\_ .noteText,#chatgpt-mermaid-\_r_1uf\_ .noteText>tspan{fill:rgb(13, 13, 13);stroke:none;font-weight:normal;}#chatgpt-mermaid-\_r_1uf\_ .activation0{fill:rgb(243, 243, 243);stroke:hsl(0, 0%, 85.2941176471%);}#chatgpt-mermaid-\_r_1uf\_ .activation1{fill:rgb(243, 243, 243);stroke:hsl(0, 0%, 85.2941176471%);}#chatgpt-mermaid-\_r_1uf\_ .activation2{fill:rgb(243, 243, 243);stroke:hsl(0, 0%, 85.2941176471%);}#chatgpt-mermaid-\_r_1uf\_ .actorPopupMenu{position:absolute;}#chatgpt-mermaid-\_r_1uf\_ .actorPopupMenuPanel{position:absolute;fill:rgb(222, 234, 251);box-shadow:0px 8px 16px 0px rgba(0,0,0,0.2);filter:drop-shadow(3px 5px 2px rgb(0 0 0 / 0.4));}#chatgpt-mermaid-\_r_1uf\_ .actor-man circle,#chatgpt-mermaid-\_r_1uf\_ line{fill:rgb(222, 234, 251);stroke-width:2px;}#chatgpt-mermaid-\_r_1uf\_ g rect.rect{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_1uf\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_1uf\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_1uf\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_1uf\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_1uf\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1uf\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_1uf\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_1uf\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_1uf\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1uf\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_1uf\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_1uf\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1uf\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_1uf\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_1uf\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1uf\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_1uf\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1uf\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Admin approves messageSubmit WishInsert pending messageSavedWaiting for approvalPublished eventNew message eventRefresh tree dataUpdated Christmas Tree

Realtime chỉ thông báo có dữ liệu mới. Việc truy vấn dữ liệu vẫn phải tuân thủ RLS.

# **PHẦN VI. SECURITY & MODERATION**

## **17. Anonymous Security**

Vì sản phẩm cho phép mọi người tương tác mà không cần đăng ký, đây là một trong những rủi ro lớn nhất.

### **17.1. Các rủi ro cần dự phòng**

| Rủi ro                   | Giải pháp                     |
| ------------------------ | ----------------------------- |
| Spam thông điệp          | Rate limit                    |
| Spam bình luận           | Rate limit                    |
| Thả tim hàng loạt        | Unique constraint + limit     |
| Giả mạo user ID          | Auth JWT + RLS                |
| XSS                      | Render text an toàn           |
| SQL injection            | Parameterized queries         |
| Nội dung không phù hợp   | Moderation queue              |
| Lạm dụng report          | Giới hạn report               |
| Truy cập admin trái phép | Server-side role verification |

### **17.2. Moderation Workflow**

Mình đề xuất MVP sử dụng kiểm duyệt thủ công.

\#chatgpt-mermaid-\_r_1ug\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_1ug\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1ug\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1ug\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_1ug\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ug\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_1ug\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_1ug\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_1ug\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_1ug\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_1ug\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_1ug\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1ug\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1ug\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_1ug\_ p{margin:0;}#chatgpt-mermaid-\_r_1ug\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ug\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ug\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ug\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_1ug\_ .label text,#chatgpt-mermaid-\_r_1ug\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ug\_ .node rect,#chatgpt-mermaid-\_r_1ug\_ .node circle,#chatgpt-mermaid-\_r_1ug\_ .node ellipse,#chatgpt-mermaid-\_r_1ug\_ .node polygon,#chatgpt-mermaid-\_r_1ug\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_1ug\_ .rough-node .label text,#chatgpt-mermaid-\_r_1ug\_ .node .label text,#chatgpt-mermaid-\_r_1ug\_ .image-shape .label,#chatgpt-mermaid-\_r_1ug\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_1ug\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_1ug\_ .rough-node .label,#chatgpt-mermaid-\_r_1ug\_ .node .label,#chatgpt-mermaid-\_r_1ug\_ .image-shape .label,#chatgpt-mermaid-\_r_1ug\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_1ug\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_1ug\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1ug\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1ug\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_1ug\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_1ug\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_1ug\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1ug\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1ug\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_1ug\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_1ug\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ug\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ug\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_1ug\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_1ug\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_1ug\_ .icon-shape,#chatgpt-mermaid-\_r_1ug\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_1ug\_ .icon-shape p,#chatgpt-mermaid-\_r_1ug\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_1ug\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_1ug\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_1ug\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_1ug\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_1ug\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_1ug\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_1ug\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_1ug\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_1ug\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1ug\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_1ug\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_1ug\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_1ug\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1ug\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_1ug\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_1ug\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1ug\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_1ug\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_1ug\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1ug\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_1ug\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1ug\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_1ug\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_1ug\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_1ug\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_1ug\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_1ug\_ .node rect,#chatgpt-mermaid-\_r_1ug\_ .node circle,#chatgpt-mermaid-\_r_1ug\_ .node ellipse,#chatgpt-mermaid-\_r_1ug\_ .node polygon,#chatgpt-mermaid-\_r_1ug\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_1ug\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_1ug\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_1ug\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_1ug\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_1ug\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}User submits contentValidationValid?Reject requestSave pendingAdmin moderationDecisionPublishedRejectedVisible to communityNot publicly visibleNoYesApproveReject

Không nên tự động công khai mọi thông điệp ngay khi gửi. Với một website ẩn danh, kiểm duyệt là điều kiện cần để bảo vệ cộng đồng.

Đối với comments, có thể kiểm duyệt trước khi công khai trong giai đoạn đầu. Khi lượng người dùng tăng, có thể cân nhắc quy trình tự động phát hiện spam và nội dung rủi ro, kết hợp kiểm duyệt của admin.

### **17.3. Rate Limiting đề xuất**

Các giới hạn ban đầu để thử nghiệm:

| Hành động      | Giới hạn       |
| -------------- | -------------- |
| Gửi thông điệp | 5/ngày/session |
| Bình luận      | 10/giờ/session |
| Mở quà         | 5/ngày/session |
| Báo cáo        | 5/ngày/session |
| Thả tim        | 30/giờ/session |

Đây là giới hạn sản phẩm đề xuất, không phải giới hạn cố định của Supabase.

Rate limiting phải được thực hiện ở server hoặc database, không chỉ dùng JavaScript ở frontend.

# **PHẦN VII. CHRISTMAS EVENT LIFECYCLE**

## **18. Vòng đời sự kiện Giáng Sinh 2026**

Vì bạn chọn phạm vi Christmas-only, mình đề xuất có một vòng đời rõ ràng.

## **Christmas 2026 Timeline**

1. **Preparation**

   Trước sự kiện
   - Hoàn thiện giao diện.
   - Kiểm thử database.
   - Chuẩn bị nội dung giới thiệu.
   - Kiểm thử tải và moderation.
2. **Launch**

   Mở cây thông
   - Người dùng bắt đầu gửi điều ước.
   - Cây thông bắt đầu xuất hiện các quả châu.
   - Gift Experience được kích hoạt.
3. **Christmas Eve – 24/12/2026**

   Main event
   - Tăng cường trải nghiệm khám phá.
   - Wish of the Day.
   - Thống kê thông điệp cộng đồng.
4. **Christmas Day – 25/12/2026**
   - Tiếp tục mở quà.
   - Khám phá những thông điệp nổi bật.
   - Tổng kết hoạt động.
5. **Archive Mode**
   - Chuyển cây thông sang chế độ lưu trữ.
   - Không nhận thông điệp mới.
   - Giữ những thông điệp được phép công khai.
   - Cho phép đọc lại nội dung và kỷ niệm.

### **Event Configuration**

Không nên hardcode ngày Noel vào từng component.

Nên có một cấu hình sự kiện:

```

export const CHRISTMAS_EVENT = {
  id: "christmas-2026",
  name: "The Wish Tree 2026",
  startsAt: "2026-12-10T00:00:00+07:00",
  endsAt: "2026-12-26T00:00:00+07:00",
  timezone: "Asia/Ho_Chi_Minh",
  status: "active",
  archiveMode: false,
};

```

Đây là cấu hình đề xuất để bắt đầu; ngày mở và đóng sự kiện cần được bạn xác nhận trước production.

Database vẫn nên lưu thời gian bằng `TIMESTAMPTZ`, còn frontend hiển thị theo múi giờ Việt Nam.

# **PHẦN VIII. FRONTEND ARCHITECTURE**

## **19. Cấu trúc thư mục chính thức**

Mình cập nhật cấu trúc để phù hợp với kiến trúc Modular Monolith và các module nghiệp vụ vừa thống nhất.

```

the-wish-tree/
│
├── public/
│   ├── images/
│   ├── ornaments/
│   ├── gifts/
│   ├── backgrounds/
│   ├── fonts/
│   └── sounds/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── loading.tsx
│   │   ├── error.tsx
│   │   │
│   │   ├── gifts/
│   │   ├── write/
│   │   ├── community/
│   │   │   └── [id]/
│   │   ├── memories/
│   │   └── admin/
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── providers/
│   │
│   ├── features/
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   ├── actions/
│   │   │   └── hooks/
│   │   │
│   │   ├── tree/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   └── types.ts
│   │   │
│   │   ├── messages/
│   │   │   ├── components/
│   │   │   ├── actions/
│   │   │   ├── services/
│   │   │   ├── schemas/
│   │   │   └── types.ts
│   │   │
│   │   ├── gifts/
│   │   │   ├── components/
│   │   │   ├── actions/
│   │   │   └── services/
│   │   │
│   │   ├── social/
│   │   │   ├── components/
│   │   │   ├── actions/
│   │   │   └── services/
│   │   │
│   │   ├── memories/
│   │   └── moderation/
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   ├── server.ts
│   │   │   └── middleware.ts
│   │   ├── utils/
│   │   └── constants/
│   │
│   ├── types/
│   │   └── database.types.ts
│   │
│   └── config/
│
├── supabase/
│   ├── migrations/
│   ├── functions/
│   └── seed.sql
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── docs/
│   ├── PRD.md
│   ├── SYSTEM_ARCHITECTURE.md
│   ├── DATABASE_DESIGN.md
│   ├── API_SPECIFICATION.md
│   └── SECURITY.md
│
├── .env.example
├── .gitignore
├── package.json
└── README.md

```

### **Tại sao dùng&#x20;**`features/`**?**

Ví dụ khi cần sửa Gift Experience, bạn chỉ cần tìm module `features/gifts/`.

Không phải tìm logic ở hàng chục thư mục không liên quan.

Đây là cách tổ chức phù hợp khi project bắt đầu có nhiều chức năng và nhiều component.

# **PHẦN IX. ACCEPTANCE CRITERIA**

## **20. Khi nào được xem là hoàn thành?**

Mình đưa ra điều kiện nghiệm thu cho MVP để tránh tình trạng làm xong giao diện nhưng tính năng thực tế chưa hoạt động.

| Module         | Acceptance criteria                      |
| -------------- | ---------------------------------------- |
| Anonymous Auth | Truy cập tự động tạo session             |
| Homepage       | Hiển thị cây thông và số thư đã duyệt    |
| Ornament       | Click quả châu mở đúng thư               |
| Gift           | Nhận được thư ngẫu nhiên hợp lệ          |
| Write          | Gửi và lưu thư thành công                |
| Moderation     | Pending không xuất hiện công khai        |
| Like           | Một user không thể thả tim trùng         |
| Comment        | Bình luận được lưu và kiểm duyệt         |
| Memories       | Hiển thị đúng lịch sử của session        |
| Admin          | Người không có quyền không truy cập được |
| Responsive     | Sử dụng tốt trên mobile                  |
| Production     | Build, deployment và database hoạt động  |

## **21. Những chức năng chưa triển khai trong MVP**

Để kiểm soát phạm vi, mình chủ động loại bỏ:

- Chat riêng giữa người dùng.
- Follow người dùng.
- Tạo nhóm cộng đồng.
- Đăng ảnh/video lên thư.
- Hệ thống điểm thưởng phức tạp.
- Marketplace hoặc mua quà.
- AI tự động trả lời thông điệp.
- Đăng nhập Google.
- Nhiều sự kiện ngoài Giáng Sinh.

Những chức năng này không cần thiết để kiểm chứng giá trị cốt lõi của The Wish Tree.

# **PHẦN X. IMPLEMENTATION PLAN – THỨ TỰ BẮT ĐẦU CODE**

## **22. Chia development thành 4 milestones**

Sau khi hoàn thiện PRD, architecture và database, mình chốt thứ tự triển khai như sau:

**Milestone 1 – Foundation**

Ưu tiên 1

- Khởi tạo Next.js.
- Cài dependencies.
- Thiết lập cấu trúc thư mục.
- Tạo Design System.
- Thiết lập Supabase.
- Database migrations và RLS.

  Kết quả: Nền tảng kỹ thuật sẵn sàng.

**Milestone 2 – Core Experience**

Ưu tiên 2

- Homepage và Christmas Tree.
- Anonymous Authentication.
- Write a Wish.
- Moderation.
- Gift Experience.

  Kết quả: Người dùng có thể gửi và nhận thông điệp thật.

**Milestone 3 – Social Experience**

Ưu tiên 3

- Likes.
- Comments.
- Community.
- Memories.
- Realtime.

  Kết quả: Người dùng có thể tương tác với nhau.

**Milestone 4 – Production**

Ưu tiên 4

- Admin dashboard.
- Security testing.
- Performance optimization.
- Mobile optimization.
- Vercel deployment.

  Kết quả: Website sẵn sàng public.

**Lưu ý về thời gian:** Hiện tại đã là ngày 04/12/2026. Nếu mục tiêu là ra mắt trước Giáng Sinh 2026, bạn chỉ có khoảng 20 ngày đến 24/12. Vì vậy nên triển khai theo thứ tự ưu tiên, không cố hoàn thành mọi tính năng nâng cao trước ngày ra mắt.

## **23. Các quyết định kỹ thuật cần giữ cố định**

Mình tổng hợp lại để tránh Codex tự ý thay đổi trong quá trình code:

| Hạng mục        | Quyết định cuối cùng                    |
| --------------- | --------------------------------------- |
| Product         | The Wish Tree                           |
| Event           | Christmas 2026                          |
| User access     | Anonymous                               |
| Authentication  | Supabase Anonymous Auth                 |
| Main experience | Christmas Tree + Random Gift            |
| Frontend        | Next.js + TypeScript                    |
| Styling         | Tailwind CSS                            |
| Animation       | Motion                                  |
| Backend         | Next.js Server Actions / Route Handlers |
| Database        | Supabase PostgreSQL                     |
| Realtime        | Supabase Realtime                       |
| Security        | RLS + server validation                 |
| Hosting         | Vercel                                  |
| Architecture    | Modular Monolith                        |

## **24. Việc cần làm trước khi viết component đầu tiên**

Mình đề xuất tạo 5 tài liệu chính thức trong thư mục `docs/`:

| File                     | Nội dung                                               |
| ------------------------ | ------------------------------------------------------ |
| `PRD.md`                 | Product vision, scope, requirements                    |
| `SYSTEM_ARCHITECTURE.md` | Kiến trúc hệ thống và module                           |
| `DATABASE_DESIGN.md`     | ERD, schema, constraints, indexes, RLS                 |
| `API_SPECIFICATION.md`   | Server Actions, RPC, request/response                  |
| `SECURITY.md`            | Authentication, authorization, moderation, rate limits |

Sau đó mới tạo migration và triển khai frontend.

**Một lưu ý quan trọng:** SQL ở trên là schema nền tảng. Trước khi mở website công khai, phải hoàn thiện trigger tạo profile, RLS policies, RPC nhận quà, rate limiting và quyền admin. Đây là các phần không được phép bỏ qua.

## **Trạng thái thiết kế sản phẩm**

Product Requirements

Specified

System Architecture

Specified

Database Design

Designed

API Specification

Specified

Production Security

Implementation pending

Actual Development

Not started
