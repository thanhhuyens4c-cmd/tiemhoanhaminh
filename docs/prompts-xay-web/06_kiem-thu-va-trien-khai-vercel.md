# PROMPT 06: KIỂM THỬ, TRIỂN KHAI VERCEL VÀ AGENT TỰ ĐĂNG FACEBOOK

* **Giai đoạn:** 6. Kiểm thử và triển khai
* **Thứ tự chạy:** 06 (cuối)
* **Phụ thuộc:** Prompt 01–05

---

## 1. Mục đích
Đưa web lên Vercel, gắn Google Analytics 4, bật agent tự đăng bài Facebook bằng Vercel Cron, và kiểm tra web live giống code trên máy, cả mobile lẫn desktop.

## 2. Input cần có
* Tài khoản Vercel nối với repo GitHub (mỗi lần merge vào `main` là tự deploy).
* Mã GA4 `G-...`.
* Biến môi trường trên Vercel (không commit): `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `FB_PAGE_ID`, `FB_PAGE_TOKEN`, `FB_GRAPH_VERSION`, `CRON_SECRET`.

## 3. Prompt hoàn chỉnh

```markdown
PHẦN A — BẮT BUỘC (không cần key)
1. Gắn thẻ GA4 vào <head> của mọi trang.
2. Tối ưu tốc độ: nén logo, đổi PNG nặng sang JPG, tách ảnh base64 khỏi js/site-config.js,
   thêm loading="lazy" cho ảnh dưới màn hình đầu. KHÔNG làm mất sản phẩm, KHÔNG đổi giao diện.
3. Kiểm tra từng trang ở 375px và 1280px: không tràn ngang, nội dung mobile giống desktop,
   không lỗi đỏ trong Console.
4. Commit, tạo PR, merge vào main để Vercel tự deploy.

PHẦN B — TUỲ CHỌN (cần key, đặt trong Vercel Environment Variables)
5. api/fb-autopost.js: Serverless Function mỗi ngày 11h (vercel.json: cron "0 4 * * *" UTC)
   - Chọn 1 mẫu hoa đang bán có ảnh, ưu tiên mẫu chưa đăng, sau đó mẫu lâu nhất chưa đăng
     (đọc lịch sử bảng fb_posts).
   - Gửi ảnh + thông tin sản phẩm cho Gemini viết bài theo giọng thương hiệu
     (prompt ở docs/AI_PROMPT_WORKFLOW_N8N.md mục 4.1). Gemini quá tải (429/503) thì thử lại tối đa 5 lần.
   - Thêm link chi tiết sản phẩm vào cuối, đăng ảnh lên Page qua Graph API /{page-id}/photos.
   - Ghi bảng fb_posts (posted / failed / dry_run). Gọi với ?dry_run=1 để xem trước, ?product=<id> để chọn mẫu.
   - Chặn người ngoài gọi bằng CRON_SECRET.
   - Chỉ bật một trong hai: Vercel cron HOẶC workflow n8n số 1, để không đăng 2 bài/ngày.
```

## 4. Output mong đợi
* Web live tại `https://tiemhoanhaminh.vercel.app`, GA4 ghi nhận người dùng.
* Gọi `/api/fb-autopost?dry_run=1` (header `Authorization: Bearer <CRON_SECRET>`) trả bài viết thử mà không đăng.

## 5. Cách kiểm tra
1. Mở web live trên điện thoại và máy tính khác (không phải máy đã code): nội dung, ảnh giống nhau.
2. GA4 Realtime thấy lượt truy cập.
3. Bảng `fb_posts` có dòng `dry_run`, sau khi tắt DRY_RUN có dòng `posted` và bài hiện trên Page.
4. `node scripts/verify-btl.js` báo đủ file nộp và không lộ key.
