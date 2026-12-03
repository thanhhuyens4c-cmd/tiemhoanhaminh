# PROMPT 05: GÓC VIDEO TIKTOK, QUÉT HOA AI, BLOG, TRANG DỊP LỄ VÀ SEO

* **Giai đoạn:** 5. Nội dung, AI trên web và tìm kiếm
* **Thứ tự chạy:** 05
* **Phụ thuộc:** Prompt 01–04

---

## 1. Mục đích
Đưa video TikTok của tiệm về website gắn với mẫu hoa, thêm tính năng AI tìm mẫu tương tự từ khung hình video (miễn phí, chạy trong trình duyệt), và làm SEO để trang và video lên Google.

## 2. Input cần có
* Kênh TikTok `@hoanhaminh.htl`, bảng `tiktok_videos` (file `supabase-tiktok-videos.sql`, `supabase-tiktok-videos-seo.sql`).
* Workflow n8n số 6 để tự thêm video mới (xem [AI_PROMPT_WORKFLOW_N8N.md](../AI_PROMPT_WORKFLOW_N8N.md)).

## 3. Prompt hoàn chỉnh

```markdown
GÓC VIDEO (video-tiktok.html, menu "Góc video")
- Đọc video từ bảng tiktok_videos (video_id, url, caption, product_ids, posted_at, hidden), mới nhất trước,
  để n8n thêm video là trang tự cập nhật. Bỏ video không có hoa.
- Hiện ảnh bìa (thumbnail) thay màn đen; chỉ tải trình phát TikTok khi cuộn gần tới.
- Mobile: mỗi video vừa màn hình, tiêu đề 1 dòng.
- Desktop: carousel ngang; video giữa to nhất và đang phát, 2 bên nhỏ dần và mờ (blur); lướt trái/phải.
  Kiểu TikTok PC: ẩn dải thông báo trên cùng, menu gọn, video nằm trọn màn hình không cần cuộn,
  cột nút bên phải chỉ hiện ở video giữa.
- Chỉ phát 1 video một lúc; chuyển video thì video cũ dừng. Tự bật tiếng khi lướt tới.
- Dưới mỗi video có nút "Xem thêm hoa" sang trang sản phẩm.
- Địa chỉ trang đổi theo video đang xem: video.html?id=<video_id>.

QUÉT HOA AI (js/video-scan.js) — KHÔNG tốn phí, KHÔNG cần API key
- Nút "Quét hoa": tạm dừng video, chụp khung hình hiện tại.
- Dùng Transformers.js (@xenova/transformers 2.17.2) với model Xenova/dinov2-small chạy trong trình duyệt,
  tạo vector ảnh, so cosine với data/product-embeddings.json (vector có sẵn của ảnh sản phẩm),
  hiện 4–6 mẫu giống nhất. Đóng bảng kết quả thì video phát tiếp.

BLOG (blog.html, bai-viet.html?id=...)
- Đọc bài từ bảng blogs (cả máy khác cũng thấy cùng nội dung, cùng ảnh mới).
- Chỉ vẽ lại khi dữ liệu Supabase khác bản đang hiển thị.
- Cuối bài: "Bó hoa liên quan đến bài viết".

TRANG DỊP LỄ (hoa-20-10.html) và POP-UP
- Tông hồng nữ tính, banner do admin đổi, hiện các mẫu admin chọn.
- Pop-up một khung duy nhất vừa mobile và desktop, không thanh cuộn, điều hướng tới trang dịp lễ.
- js/hide-pages.js: bật/tắt ẩn trang (blog, giới thiệu, dịp lễ) mà không xoá code.

SEO
- Mỗi trang: title, meta description cho "tiệm hoa tươi Hà Nội", canonical, Open Graph.
- JSON-LD: Florist (trang chủ), Product (chi tiết), VideoObject (video.html).
- robots.txt, sitemap.xml; api/sitemap.js sinh sitemap động có trang sản phẩm;
  api/video-sitemap.js sinh sitemap video từ bảng tiktok_videos.
- Đoạn giới thiệu Góc video có từ khoá và danh sách link tới từng video.
```

## 4. Output mong đợi
* Góc video hiện video thật của kênh, mỗi video có URL riêng.
* Quét hoa trả kết quả sau vài giây, không gọi API trả phí.
* `/api/sitemap` và `/api/video-sitemap` trả XML hợp lệ.

## 5. Cách kiểm tra
1. Thêm 1 dòng vào `tiktok_videos` → tải lại Góc video thấy video mới.
2. Bấm Quét hoa trên video có bó hồng → kết quả có mẫu hồng; Network không có request tới API AI trả phí.
3. Dán URL `video.html?id=...` vào Rich Results Test → nhận VideoObject.
