# 🧠 AI Prompt Engineering — Xây dựng Website Hoa Nhà Mình & AI Agents

> **Dự án:** Hoa Nhà Mình ([https://tiemhoanhaminh.vercel.app](https://tiemhoanhaminh.vercel.app)) — tiệm hoa tươi handmade ở Hoàng Mai, Hà Nội; bán bó hoa, giỏ hoa, hoa lụa, chốt đơn qua Zalo
> **Công cụ AI:** Claude Code (viết code, chạy skill) · Gemini (AI Agent viết nội dung trong n8n và Vercel) · n8n (`localhost:5678`)
> **Mục tiêu tài liệu:** Hệ thống hoá cách nhóm viết prompt để xây website và các AI Agent trong Bài tập lớn (BTL).

Tài liệu liên quan:
- Bộ prompt tái tạo website theo từng giai đoạn: [prompts-xay-web/00_README.md](prompts-xay-web/00_README.md)
- Prompt của AI Agent n8n và danh sách workflow: [AI_PROMPT_WORKFLOW_N8N.md](AI_PROMPT_WORKFLOW_N8N.md)
- Bộ AI Skills: [AI_SKILLS_BTL.md](AI_SKILLS_BTL.md)

---

## 📑 Mục lục
1. [Phương pháp luận: 4 tầng prompt](#1-phương-pháp-luận-4-tầng-prompt)
2. [Phần 1: Prompt xây dựng website](#2-phần-1-prompt-xây-dựng-website)
3. [Phần 2: Prompt xây dựng AI Agents](#3-phần-2-prompt-xây-dựng-ai-agents)
4. [Khung viết prompt và bài học](#4-khung-viết-prompt-và-bài-học)

---

## 1. Phương pháp luận: 4 tầng prompt

| Tầng | Vai trò | Nằm ở đâu trong repo |
| :--- | :--- | :--- |
| **Tầng 1: Master Context** | Mô tả thương hiệu, nghiệp vụ (đặt hoa qua Zalo, không bịa số liệu), công nghệ, quy tắc không phá giao diện. AI đọc trước mỗi phiên | [CLAUDE.md](../CLAUDE.md), [PRD.md](../PRD.md) (design system), [.agents/product-marketing.md](../.agents/product-marketing.md) |
| **Tầng 2: Skill Prompts** | 16 bộ hướng dẫn chuyên môn, AI tự nạp khi yêu cầu khớp | [.claude/skills/](../.claude/skills/), [SKILL.md](../SKILL.md) |
| **Tầng 3: Task Prompts** | Prompt giao việc theo từng tính năng: bối cảnh, vấn đề, mục tiêu, ràng buộc, cách kiểm tra | [prompts-xay-web/](prompts-xay-web/) và mục 2 dưới đây |
| **Tầng 4: Runtime Agent Prompts** | Prompt chạy tự động trong n8n và Vercel: viết bài Facebook từ ảnh, chọn chủ đề và viết blog SEO | [n8n-workflows/](../n8n-workflows/), [api/fb-autopost.js](../api/fb-autopost.js) |

### Kỹ thuật prompt dùng trong dự án
1. **Đọc code trước khi sửa (Context-first):** prompt lớn luôn mở đầu bằng "Hãy đọc toàn bộ source code hiện tại trước khi sửa", kèm danh sách file cần đọc.
2. **Ràng buộc phủ định (Constraint-driven):** nêu rõ thứ KHÔNG được đổi (layout, màu, font, số lượng sản phẩm) để tránh AI redesign ngoài ý muốn.
3. **Ví dụ bằng số (Few-shot bằng dữ liệu):** ví dụ tiền cọc 800.000đ → cọc 400.000đ + ship 40.000đ giúp AI hiểu đúng công thức.
4. **Grounding chống bịa (Anti-hallucination):** AI viết nội dung chỉ được dùng dữ liệu thật trong prompt; được phép từ chối khi thiếu nguồn; link và giá do hệ thống chèn.
5. **Đầu ra có cấu trúc (Structured output):** agent chọn chủ đề blog trả về JSON schema để n8n đọc tiếp.
6. **Kiểm tra trên web live:** mỗi thay đổi đều kiểm tra lại trên bản deploy, cả mobile và desktop.

---

## 2. Phần 1: Prompt xây dựng website

Bộ prompt **viết lại đầy đủ** để một AI Coding Agent khác dựng lại website theo thứ tự nằm ở [prompts-xay-web/](prompts-xay-web/00_README.md). Phần này ghi lại **prompt thật** nhóm đã dùng trong quá trình làm, trích nguyên văn từ lịch sử làm việc với Claude Code.

### 2.1. Prompt đặc tả dài (thay đổi lớn)

#### Prompt A — Chuyển dữ liệu sản phẩm từ localStorage sang Supabase (18/09/2026)

```text
Hãy đọc và phân tích toàn bộ source code hiện tại trước khi sửa. Đặc biệt kiểm tra các file liên quan
đến dữ liệu sản phẩm như: admin.html, san-pham.html, js/data.js, js/store.js, js/app.js,
js/site-config.js, js/site-settings.js và các file khác liên quan đến product, admin, cart, search,
category và product detail.

VẤN ĐỀ HIỆN TẠI
Website hiện đang lưu dữ liệu sản phẩm bằng localStorage. Điều này khiến dữ liệu không đồng bộ giữa
các thiết bị. Ví dụ: tôi thêm sản phẩm mới trên máy tính qua trang Admin, máy tính thấy sản phẩm mới
nhưng điện thoại thì không. Nguyên nhân là localStorage của máy tính và điện thoại là hai storage khác nhau.

MỤC TIÊU
Chuyển hệ thống quản lý sản phẩm từ localStorage → Supabase PostgreSQL, để kiến trúc trở thành
Admin → Supabase Database → Website, và Desktop / Mobile / Tablet cùng đọc dữ liệu từ Supabase.

YÊU CẦU QUAN TRỌNG
1. KHÔNG ĐƯỢC PHÁ GIAO DIỆN HIỆN TẠI. Không redesign. Không thay đổi layout, responsive, màu sắc,
   font, header, footer, navigation, card sản phẩm, product detail, cart, animation.
   Chỉ thay đổi tầng DATA / STORAGE.
...
```
**Kỹ thuật:** chỉ rõ file cần đọc, nêu nguyên nhân gốc, vẽ kiến trúc bằng mũi tên, liệt kê điều không được làm.
**Kết quả:** commit *Migrate sản phẩm từ localStorage sang Supabase PostgreSQL* ([js/supabase.js](../js/supabase.js)).

#### Prompt B — Logic nghiệp vụ mua hàng (18/09/2026)

```text
Tôi đang phát triển website bán hoa "HOA NHÀ MÌNH".
Hãy đọc toàn bộ source code hiện tại trước khi chỉnh sửa và xây dựng lại logic nghiệp vụ theo đặc tả dưới đây.
Mục tiêu là xây dựng một website bán hoa có quy trình mua hàng đơn giản, giảm tối đa rào cản cho khách hàng.

I. NGUYÊN TẮC NGHIỆP VỤ CỐT LÕI
1. Xem sản phẩm → KHÔNG cần đăng nhập.
2. Đặt hàng trực tiếp → KHÔNG cần đăng nhập.
3. Thêm vào giỏ hàng hoặc thêm vào yêu thích → CẦN đăng nhập.

II. LUỒNG 1 — KHÁCH HÀNG XEM HOA
Trang chủ → Danh mục hoa → Danh sách sản phẩm → Chi tiết sản phẩm   (KHÔNG CẦN ĐĂNG NHẬP)

III. LUỒNG 2 — ĐẶT HÀNG TRỰC TIẾP KHÔNG CẦN ĐĂNG NHẬP
Chi tiết sản phẩm → Đặt hoa → Form thông tin → Khách điền → Xác nhận đơn → Tạo đơn
...
```
**Kỹ thuật:** chia đặc tả thành nguyên tắc và từng luồng người dùng, mỗi luồng là một sơ đồ bước.

#### Prompt C — Chính sách thanh toán đặt cọc (18/09/2026)

```text
Tôi muốn điều chỉnh lại toàn bộ BUSINESS LOGIC về chính sách mua hàng và thanh toán cho website
"HOA NHÀ MÌNH". Hãy đọc toàn bộ source code hiện tại trước khi sửa. Không tự ý redesign website.

1. CHÍNH SÁCH THANH TOÁN MỚI
Khách đặt hoa → cọc tối thiểu 50% giá trị hoa → thanh toán phí vận chuyển trước → tiệm chuẩn bị và
giao hoa → khách nhận hoa → thanh toán phần tiền hoa còn lại.

Ví dụ:
Tiền hoa: 800.000đ | Cọc 50%: 400.000đ | Phí ship: 40.000đ
Thanh toán trước: 400.000đ + 40.000đ = 440.000đ
Khi nhận hoa: 400.000đ tiền hoa còn lại

2. CÔNG THỨC TÍNH TIỀN
flowerSubtotal = tổng giá sản phẩm × số lượng
depositAmount  = flowerSubtotal × 50%
...
```
**Kỹ thuật:** ví dụ số cụ thể và công thức có tên biến, để AI không gộp nhầm phí ship vào tiền cọc. Kết quả: [supabase-setup.sql](../supabase-setup.sql) với các cột `flower_subtotal`, `deposit_amount`, `remaining_payment`.

> Về sau tiệm bỏ giỏ hàng, chuyển sang chốt đơn qua Zalo (28/09) để giảm bước cho khách.

### 2.2. Prompt ngắn theo từng tính năng

| Ngày | Prompt (nguyên văn) | Kết quả |
|---|---|---|
| 18/09 | Thêm nhanh phụ phần menu: Sản phẩm có nhánh phụ bó hoa, giỏ hoa. Lúc di chuột vào chữ "sản phẩm" trên thanh menu nó sẽ thả xuống 2 block "hoa bó" và "giỏ hoa" | Menu thả xuống |
| 18/09 | hình ảnh (hero banner, sản phẩm hoa) trên giao diện điện thoại và desktop không giống nhau, phiên bản điện thoại bị cũ không cập nhật cái mới nhất, hãy fix lại | Đồng bộ ảnh mobile/desktop |
| 18/09 | đã hiện đầy đủ, nhưng load vẫn hơi lâu, hãy sửa lại là hiện 10 sản phẩm 1 lượt và chia làm nhiều trang | Phân trang sản phẩm |
| 18/09 | dán cái này vào code web để GA4 thu thập thông tin `<!-- Google tag (gtag.js) --> …` | Gắn Google Analytics 4 |
| 19/09 | thiết kế thêm bộ lọc sản phẩm, và chọn từ A→Z cho các cột ở phần sản phẩm trong trang quản lí của admin | Bộ lọc, sắp xếp trong admin |
| 19/09 | … bó hoa có số thứ tự 1 thì xếp đầu tiên, số 2 xếp thứ 2, 2 bó hoa cùng số thì cái nào có tên theo ABC trước thì xếp trước | Sắp xếp theo `sortOrder` |
| 19/09 | thiết kế 1 banner đặt hoa theo yêu cầu có gắn contact zalo chuyển hướng, trên trang chủ dưới hero banner | Banner Zalo |
| 28/09 | xóa toàn bộ trang giỏ hàng, mỗi sản phẩm chỉ hiện đặt hàng ngay và điều hướng đến zalo, không có trang thanh toán, vẫn giữ trang chi tiết sản phẩm | Chốt đơn qua Zalo |
| 30/09 | hãy làm đi, đảm bảo không ảnh hưởng đến phần khác và số lượng sản phẩm không bị mất | Tối ưu tốc độ tải trang |
| 04/10 | sửa lại mô tả trang cho phù hợp vì đây là tiệm hoa online ở Hà Nội, bán những bó hoa không phải hoa cắm bình | SEO tiêu đề/mô tả |
| 04/10 | thiết kế thêm một nút điều hướng đến trang web mới theo chủ đề ngày 20/10, tone màu hồng, nữ tính, có các banner để tôi thêm thiết kế chỉnh sửa ở trang admin, trong trang đó hiển thị sản phẩm hoa theo dịp 20/10 | Trang Hoa 20/10 |
| 04/10 | thiết kế một pop-up thông báo về hoa chúc mừng ngày 20/10, thiết kế nữ tính và có điều hướng đến trang hoa 20/10 | Pop-up 20/10 |
| 12/10 | tôi muốn phần thẻ sản phẩm này, click vào full thẻ đó sẽ điều hướng, không chỉ điều hướng ở phần chữ | Thẻ sản phẩm bấm được toàn bộ |
| 30/10 | tôi muốn thêm 1 trang trên web để xem video tiktok của kênh, trang đó hiển thị video ngắn và gắn sản phẩm hoa tương ứng | Trang Góc video |
| 02/11 | tôi muốn kiểu transition tất cả video theo hàng ngang, lướt qua trái phải để xem, video được phát là video chính giữa kích thước to nhất, 4 video chờ nằm 2 bên nhỏ hơn, hiệu ứng blur làm mờ, vẫn giữ nút xem thêm hoa dưới mỗi video | Carousel video |
| 02/11 | có thể phát triển thêm tính năng camera AI khi ấn vào nút sẽ chụp ảnh sản phẩm hoa trên màn hình và ra những sản phẩm hoa tương tự có trong web → có cách nào để không mất phí không | Quét hoa AI chạy trong trình duyệt (DINOv2) |
| 02/11 | làm sao để mỗi video phát thì là địa chỉ trang của video đó, để xuất hiện trên phần video ngắn tìm kiếm của Google | `video.html?id=…`, schema VideoObject, sitemap video |

### 2.3. Prompt dùng AI Skills

```text
Dùng skill product-marketing để tạo product marketing context cho website Hoa Nhà Mình
(tiệm hoa tươi handmade ở Hoàng Mai, Hà Nội). Hãy hỏi tôi từng câu một.
```
Nhóm trả lời từng câu (khách hàng mục tiêu, phễu 4 giai đoạn, giọng thương hiệu, đối thủ, KPI 20/09–30/10/2026). Kết quả: [.agents/product-marketing.md](../.agents/product-marketing.md).

```text
chỉ ra 10 skill có thể ứng dụng cho web tiệm hoa nhà mình
Chạy skill cro
tiếp tục skill cho dự án, bây giờ không cần mỗi website nữa mà cho dự án hoa nhà mình
```

---

## 3. Phần 2: Prompt xây dựng AI Agents

Chi tiết từng workflow và prompt hệ thống ở [AI_PROMPT_WORKFLOW_N8N.md](AI_PROMPT_WORKFLOW_N8N.md). Dưới đây là prompt nhóm dùng để **giao việc cho Claude Code dựng các agent**:

```text
bây giờ tôi muốn làm workflow cho AI agent lên content lấy ảnh trong Supabase để đăng bài trên trang Facebook
```

```text
kết nối với n8n, tạo workflow tạo bài viết blog trên website chuẩn SEO, nội dung lấy từ các bài blog
website bán hoa khác, không tự bịa nội dung, lấy hình ảnh thật, không tạo ảnh AI, đề xuất thêm các tính năng để phát triển wf
→ đổi model viết bài thấp hơn để ít tốn token
→ mỗi ngày lúc 7h sáng tự đề xuất 2 chủ đề để viết bài, sau khi chạy wf thì đăng bài và gửi gmail để báo cáo
  đã đăng bài như nào, cuối ngày báo cáo đã bao nhiêu người truy cập
→ thay bằng gemini vì tôi không lấy được api claude
```

```text
bây giờ nghĩ cách làm sao để n8n có thể vào tiktok lấy video hằng ngày và up lên web
→ giờ làm tiếp ứng dụng n8n cho SEO đi → tôi muốn làm luôn vào wf đã có sẵn
```

---

## 4. Khung viết prompt và bài học

Prompt đầu dự án thường ngắn ("fix lỗi này", "push github") nên AI phải hỏi lại nhiều lần. Về sau nhóm dùng khung:

```text
[BỐI CẢNH]   Website/tính năng nào, đang dùng gì (Supabase, Vercel, n8n...).
[VẤN ĐỀ]     Hiện tượng thấy được + ví dụ cụ thể (thiết bị nào, trang nào, số liệu nào).
[MỤC TIÊU]   Kết quả mong muốn, nếu được thì vẽ luồng A → B → C.
[RÀNG BUỘC]  Những gì KHÔNG được đổi (giao diện, dữ liệu, số lượng sản phẩm...).
[DỮ LIỆU]    Chỉ dùng thông tin thật được cung cấp, không bịa số liệu/đánh giá.
[ĐẦU RA]     Định dạng, độ dài, file cần sửa, khi nào coi là xong (VD: hiện đủ 90 sản phẩm trên mobile).
```

Bài học:
1. **Bắt AI đọc code trước khi sửa** giảm lỗi phá giao diện.
2. **Nêu điều không được làm** quan trọng ngang điều cần làm.
3. **Ví dụ bằng số** giúp AI hiểu đúng nghiệp vụ.
4. **Với AI viết nội dung:** chỉ cho dùng dữ liệu thật, cho phép từ chối khi thiếu dữ liệu, để link và giá do hệ thống chèn.
5. **Kiểm tra trên web live** sau mỗi thay đổi, cả mobile lẫn desktop.
