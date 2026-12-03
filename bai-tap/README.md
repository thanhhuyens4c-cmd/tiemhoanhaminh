# Bài tập lớn – Hệ sinh thái số Tiệm hoa "Hoa Nhà Mình"

- **Website:** https://tiemhoanhaminh.vercel.app
- **Mã nguồn website:** toàn bộ repo này (HTML/CSS/JS, Supabase, API Vercel trong `api/`, thiết kế trong `stitch_hoa_nha_minh_design_system/`, đặc tả trong [`PRD.md`](../PRD.md))

## Nội dung nộp

| Mục | Thư mục | Nội dung |
|---|---|---|
| Code website | [`/`](../) | Toàn bộ mã nguồn web tiệm hoa |
| 1. AI Prompt Engineering | [`1-prompt-engineering/`](1-prompt-engineering/README.md) | Prompt xây website bằng Claude Code, prompt của các AI Agent n8n, 7 file workflow n8n (đã xoá key) |
| 2. Bộ AI Skills | [`2-ai-skills/`](2-ai-skills/README.md) | 16 skill Claude Code (10 skill marketing + 6 skill riêng của tiệm) và tài liệu product marketing context |
| 3. Báo cáo hệ sinh thái | [`3-bao-cao-he-sinh-thai/`](3-bao-cao-he-sinh-thai/README.md) | Báo cáo Looker Studio dạng PDF, số liệu 7 trang báo cáo (Threads, Facebook, Instagram, TikTok, Website, so sánh, doanh thu) và 6 file CSV dữ liệu nguồn |

## Cấu trúc mã nguồn website

```
index.html, san-pham.html, chi-tiet-san-pham.html, bo-suu-tap.html,   ← trang khách
video-tiktok.html, video.html, blog.html, bai-viet.html, lien-he.html, gioi-thieu.html, hoa-20-10.html
admin.html, hoanhaminh-admin.html                                      ← trang quản trị
js/            ← logic: dữ liệu Supabase, giỏ/đặt hàng Zalo, admin, quét hoa AI (DINOv2)
css/           ← giao diện
api/           ← hàm Vercel: sitemap, sitemap video, AI đăng bài Facebook
supabase-*.sql ← cấu trúc database
n8n/           ← workflow n8n đăng bài Facebook
data/          ← dấu vân tay ảnh sản phẩm cho tính năng Quét hoa
```
