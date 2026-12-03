# CLAUDE.md — Ngữ cảnh gốc cho AI làm việc trên repo Hoa Nhà Mình

## Dự án
- **Hoa Nhà Mình** — tiệm hoa tươi handmade ở Hoàng Mai, Hà Nội. Khẩu hiệu: *Let flowers speak your heart!*
- Web: https://tiemhoanhaminh.vercel.app (Vercel, tự deploy khi merge vào `main`).
- Bán bó hoa, giỏ hoa (giao nội thành Hà Nội) và hoa lụa (giao toàn quốc). Nhận đơn trước 1–2 ngày, 08:00–21:30.
- Thông tin marketing đầy đủ (khách hàng, giọng văn, đối thủ, KPI): [.agents/product-marketing.md](.agents/product-marketing.md). Design system: [PRD.md](PRD.md).

## Nghiệp vụ bắt buộc
- Khách xem và đặt hoa **không cần đăng nhập**. Không có giỏ hàng, yêu thích, tài khoản khách, trang thanh toán.
- Đặt hàng = nút "Đặt hàng ngay" sao chép mẫu đơn rồi mở Zalo tiệm. Khách tự trả phí ship (tiệm đặt xe công nghệ).
- Chỉ admin đăng nhập, qua `hoanhaminh-admin.html`; giao diện khách không có link tới admin.
- **Không bịa**: không freeship, không đánh giá/sao giả, không số liệu (năm hoạt động, số đơn, % hài lòng) nếu chủ tiệm chưa xác nhận. Không dùng chữ "thủ công", không giọng sang chảnh.

## Công nghệ
- HTML tĩnh nhiều trang + JavaScript thuần, Tailwind CDN, không bước build.
- Supabase: bảng `products`, `site_settings`, `blogs`, `tiktok_videos`, `fb_posts`, `orders`; ảnh trong Storage `product-images`. Không lưu ảnh base64 trong database; không `select("*")` danh sách sản phẩm.
- `api/` là Vercel Serverless Functions (sitemap, sitemap video, tự đăng Facebook bằng Gemini).
- n8n workflow trong [n8n-workflows/](n8n-workflows/).

## Quy tắc khi sửa code
1. Đọc code liên quan trước khi sửa. Không redesign, không đổi layout/màu/font nếu không được yêu cầu.
2. Không làm mất sản phẩm hay dữ liệu trên Supabase.
3. Bản mobile phải cùng nội dung với desktop; kiểm tra ở 375px và 1280px.
4. Không commit key bí mật (Supabase `service_role`, Gemini, token Facebook, Apify). Key publishable của Supabase được phép ở frontend.
5. Kiểm tra trên web live sau khi deploy.

## Tài liệu Bài tập lớn
Xem [README.md](README.md): Prompt Engineering, AI Skills, n8n Workflows, Báo cáo hệ sinh thái trong `docs/`.
