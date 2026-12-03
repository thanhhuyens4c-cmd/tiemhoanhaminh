# 00_README — Bộ AI Prompt tái tạo website Hoa Nhà Mình

> 📌 Phần prompt xây AI Agent xem tại [`../AI_PROMPT_WORKFLOW_N8N.md`](../AI_PROMPT_WORKFLOW_N8N.md); phương pháp luận và prompt thật đã dùng xem tại [`../AI_PROMPT_ENGINEERING.md`](../AI_PROMPT_ENGINEERING.md); AI Skills xem tại [`../AI_SKILLS_BTL.md`](../AI_SKILLS_BTL.md).

---

## 1. Giới thiệu dự án
* **Tên:** Hoa Nhà Mình — *Let flowers speak your heart!*
* **Website:** https://tiemhoanhaminh.vercel.app
* **Mô hình:** tiệm hoa tươi handmade ở Hoàng Mai, Hà Nội. Bán bó hoa, giỏ hoa (giao nội thành Hà Nội) và hoa lụa (giao toàn quốc). Khách xem mẫu trên web rồi **đặt qua Zalo**; không có giỏ hàng, không cần tài khoản. Khách tự trả phí ship (tiệm đặt xe công nghệ).
* **Mục tiêu bộ tài liệu:** gồm 6 prompt đủ ngữ cảnh để một AI Coding Agent mới (Claude Code, Cursor...) chạy lần lượt và dựng lại website giống bản hiện tại. Các prompt này được nhóm viết lại từ hơn 300 prompt thật trong quá trình làm (xem [AI_PROMPT_ENGINEERING.md](../AI_PROMPT_ENGINEERING.md)).

## 2. Công nghệ
* **Frontend:** HTML tĩnh nhiều trang + JavaScript thuần (không framework, không bước build), Tailwind CSS qua CDN, font Be Vietnam Pro + Pacifico, icon Material Symbols.
* **Dữ liệu:** Supabase (PostgreSQL + Storage `product-images`) qua `@supabase/supabase-js@2` CDN; key `publishable` đặt trong thẻ `<meta>`.
* **Hosting:** Vercel (trang tĩnh + Serverless Functions trong `api/` + Cron).
* **AI:** Gemini (viết bài Facebook trong `api/fb-autopost.js`), DINOv2-small chạy trong trình duyệt bằng Transformers.js (tính năng Quét hoa).
* **Đo lường:** Google Analytics 4 (sự kiện `zalo_click`).

## 3. Chạy khi chưa có key
Khi chưa cấu hình Supabase, web vẫn mở được, không lỗi: `ProductAPI._fallbackGetProducts()` đọc `PRODUCTS` trong `js/data.js` và `localStorage`. Bản hiện tại để `PRODUCTS` rỗng vì tiệm đã reset để nhập hàng thật lên Supabase, nên muốn thấy sản phẩm thì thêm vài mẫu vào `PRODUCTS` hoặc nối Supabase. Chạy local bằng bất kỳ static server nào:

```bash
npx serve .        # hoặc: python -m http.server 8000
```

## 4. Thứ tự chạy prompt

| Thứ tự | File | Nội dung | Phụ thuộc |
| :---: | :--- | :--- | :--- |
| **1** | [01_kien-truc-du-an-va-supabase.md](01_kien-truc-du-an-va-supabase.md) | Cấu trúc thư mục, dữ liệu mẫu, kết nối Supabase, SQL các bảng | Không |
| **2** | [02_he-thong-giao-dien-va-dieu-huong.md](02_he-thong-giao-dien-va-dieu-huong.md) | Design system, header/menu thả xuống, footer, trang chủ, mobile | 01 |
| **3** | [03_trang-san-pham-va-dat-hoa-qua-zalo.md](03_trang-san-pham-va-dat-hoa-qua-zalo.md) | Danh sách sản phẩm, bộ lọc, tìm kiếm không dấu, phân trang, chi tiết, bộ sưu tập, đặt qua Zalo | 01, 02 |
| **4** | [04_trang-quan-tri-admin.md](04_trang-quan-tri-admin.md) | Đăng nhập admin, CRUD sản phẩm, ảnh lên Storage, cắt ảnh, sửa banner, blog | 01–03 |
| **5** | [05_goc-video-quet-hoa-ai-blog-va-seo.md](05_goc-video-quet-hoa-ai-blog-va-seo.md) | Góc video TikTok, Quét hoa AI, blog, trang dịp lễ, SEO (sitemap, schema) | 01–04 |
| **6** | [06_kiem-thu-va-trien-khai-vercel.md](06_kiem-thu-va-trien-khai-vercel.md) | Kiểm thử mobile/desktop, deploy Vercel, API tự đăng Facebook, GA4 | 01–05 |
