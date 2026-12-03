# 🌷 Hoa Nhà Mình — Website tiệm hoa tươi Hà Nội & hệ sinh thái số

> **Website:** [https://tiemhoanhaminh.vercel.app](https://tiemhoanhaminh.vercel.app)
> **Repository:** [thanhhuyens4c-cmd/tiemhoanhaminh](https://github.com/thanhhuyens4c-cmd/tiemhoanhaminh)
> **Công nghệ:** HTML/JS thuần • Tailwind CSS • Supabase (PostgreSQL + Storage) • Vercel (Serverless + Cron) • n8n • Google Gemini • Transformers.js (DINOv2) • Google Analytics 4 • Looker Studio

Hoa Nhà Mình là tiệm hoa tươi handmade ở Hoàng Mai, Hà Nội, bán bó hoa, giỏ hoa và hoa lụa. Khách tìm thấy tiệm qua TikTok, Instagram, Threads, Facebook, xem mẫu trên website rồi đặt hoa qua Zalo.

---

## 📌 Bài tập lớn — 4 hạng mục nộp

| STT | Hạng mục | Tài liệu chính | Thư mục / mã nguồn liên quan |
| :---: | :--- | :--- | :--- |
| **1** | **AI Prompt Engineering** *(xây website & xây AI Agents)* | 👉 [docs/AI_PROMPT_ENGINEERING.md](docs/AI_PROMPT_ENGINEERING.md)<br>👉 [docs/prompts-xay-web/00_README.md](docs/prompts-xay-web/00_README.md) | [CLAUDE.md](CLAUDE.md), [docs/prompts-xay-web/](docs/prompts-xay-web/) *(6 prompt tái tạo web)*, [PRD.md](PRD.md) |
| **2** | **Bộ 16 AI Skills** *(10 skill marketing + 6 skill vận hành tiệm)* | 👉 [SKILL.md](SKILL.md)<br>👉 [docs/AI_SKILLS_BTL.md](docs/AI_SKILLS_BTL.md) | [.claude/skills/](.claude/skills/), [.agents/product-marketing.md](.agents/product-marketing.md) |
| **3** | **AI Prompt Workflow n8n** *(7 workflow + agent Vercel)* | 👉 [docs/AI_PROMPT_WORKFLOW_N8N.md](docs/AI_PROMPT_WORKFLOW_N8N.md) | [n8n-workflows/](n8n-workflows/), [api/fb-autopost.js](api/fb-autopost.js) |
| **4** | **Báo cáo hệ sinh thái** *(TikTok, Instagram, Threads, Facebook, Website GA4, doanh thu)* | 👉 [docs/bao-cao-he-sinh-thai/BAO_CAO_HE_SINH_THAI_HOANHAMINH.md](docs/bao-cao-he-sinh-thai/BAO_CAO_HE_SINH_THAI_HOANHAMINH.md) | [PDF Looker Studio](docs/bao-cao-he-sinh-thai/bao-cao-looker-studio-hoanhaminh.pdf), [data/](docs/bao-cao-he-sinh-thai/data/) *(6 CSV + 1 JSON)* |

---

## 📊 Tóm tắt kết quả hệ sinh thái (20/09 – 20/11/2026, cập nhật 03/12/2026)

- **TikTok (`@hoanhaminh.htl`):** **1.072.858 lượt xem** (55,63% tổng lượt xem mạng xã hội), 712.867 người xem, 115.022 lượt thích, 17.200 lượt chia sẻ, follower 5.023 → 5.915 (+17,76%).
- **Instagram (`@hoanhaminh.htl`):** **518.536 lượt xem**, 107.518 tiếp cận, 6.234 tương tác, +669 follower. Bài carousel 20/10 đạt 43.406 lượt xem.
- **Threads (`@hoanhaminh.htl`):** **326.179 lượt xem**, 124.736 người xem, follower 3.682 → 4.396 (+19,39%). **Nguồn đưa khách về website nhiều nhất** (158 phiên).
- **Facebook:** 40.097 lượt xem, 14.548 lượt truy cập, 146 click liên kết, follower 238 → 423 (+71,03%).
- **Website (GA4):** 245 người dùng, 282 phiên, tỷ lệ tương tác 57,80%, 9 lượt bấm Zalo.
- **Doanh thu 01/09 – 20/11 (ước tính):** **377,89 triệu đồng**, 813 đơn, giá trị đơn trung bình 464.809 ₫; tháng 10 cao điểm với 211,22 triệu đồng.

---

## 🧩 7 n8n Workflows (`n8n-workflows/`)

| STT | File | Chức năng |
| :---: | :--- | :--- |
| 1 | [1_hoanhaminh_ai_dang_bai_facebook.json](n8n-workflows/1_hoanhaminh_ai_dang_bai_facebook.json) | AI Agent 11h mỗi ngày chọn mẫu hoa, Gemini nhìn ảnh viết bài, đăng Facebook Page |
| 2 | [2_hoanhaminh_blog_tu_dong_hang_ngay.json](n8n-workflows/2_hoanhaminh_blog_tu_dong_hang_ngay.json) | 7h đề xuất và viết 2 bài blog chuẩn SEO, 22h gửi Gmail báo cáo truy cập GA4 |
| 3 | [3_hoanhaminh_blog_loi_viet_bai.json](n8n-workflows/3_hoanhaminh_blog_loi_viet_bai.json) | Workflow con viết bài chỉ dựa trên nguồn, dùng ảnh thật |
| 4 | [4_hoanhaminh_blog_seo_duyet_tay.json](n8n-workflows/4_hoanhaminh_blog_seo_duyet_tay.json) | Form dán link nguồn, xem trước rồi mới đăng |
| 5 | [5_hoanhaminh_kiem_tra_gemini.json](n8n-workflows/5_hoanhaminh_kiem_tra_gemini.json) | Kiểm tra key và model Gemini |
| 6 | [6_hoanhaminh_tiktok_video_tu_dong_seo.json](n8n-workflows/6_hoanhaminh_tiktok_video_tu_dong_seo.json) | 21h lấy video TikTok mới về trang Góc video |
| 7 | [7_hoanhaminh_tiktok_them_video_tay.json](n8n-workflows/7_hoanhaminh_tiktok_them_video_tay.json) | Form thêm video bằng tay |

---

## 🗂️ Cấu trúc mã nguồn

```
index.html, san-pham.html, chi-tiet-san-pham.html, bo-suu-tap.html, lien-he.html,   ← trang khách
video-tiktok.html, video.html, blog.html, bai-viet.html, gioi-thieu.html, hoa-20-10.html
admin.html, hoanhaminh-admin.html     ← quản trị
js/            ← dữ liệu Supabase, giao diện, admin, Góc video, Quét hoa AI (DINOv2)
css/           ← giao diện bổ sung
api/           ← Vercel Functions: sitemap, sitemap video, AI tự đăng Facebook
supabase-*.sql ← cấu trúc database
data/          ← vector ảnh sản phẩm cho Quét hoa
n8n-workflows/ ← 7 workflow n8n
docs/          ← tài liệu Bài tập lớn
.claude/skills/← 16 AI Skills
stitch_hoa_nha_minh_design_system/ ← thiết kế giao diện ban đầu
```

## 🛠️ Chạy và kiểm tra

```bash
# Chạy website local (http://localhost:3000)
npx serve .

# Kiểm tra đủ hạng mục Bài tập lớn và không lộ key
node scripts/verify-btl.js
```

Deploy: merge vào nhánh `main`, Vercel tự triển khai.

## 🔐 Bảo mật
- Không lưu key bí mật (Supabase `service_role`, Gemini, token Facebook, Apify) trong Git. Key chỉ điền trong n8n trên máy hoặc biến môi trường Vercel.
- File workflow trong repo để chỗ trống `DÁN_..._VÀO_ĐÂY` và `DRY_RUN: true`.
