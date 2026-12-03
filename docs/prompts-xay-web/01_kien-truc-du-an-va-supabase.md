# PROMPT 01: KIẾN TRÚC DỰ ÁN, DỮ LIỆU MẪU VÀ SUPABASE

* **Giai đoạn:** 1. Cấu trúc và cơ sở dữ liệu
* **Thứ tự chạy:** 01 (đầu tiên)
* **Phụ thuộc:** không

---

## 1. Mục đích
Dựng khung website tĩnh nhiều trang cho tiệm hoa, tầng dữ liệu dùng chung giữa mọi thiết bị (Supabase), và dữ liệu mẫu để web vẫn chạy khi chưa có key.

> Bối cảnh thật: bản đầu lưu sản phẩm bằng `localStorage`, nên admin thêm sản phẩm trên máy tính mà điện thoại không thấy. Prompt này làm đúng từ đầu: **Admin → Supabase → Website**.

## 2. Input cần có
* Thư mục trống, một project Supabase (free tier).
* `{{supabase_url}}`, `{{supabase_publishable_key}}` (key public, được phép để ở frontend).
* `{{zalo_phone}}` = số Zalo của tiệm.

## 3. Prompt hoàn chỉnh

```markdown
Bạn là Senior Frontend Engineer. Hãy dựng khung website bán hoa "Hoa Nhà Mình" (tiệm hoa tươi handmade
ở Hoàng Mai, Hà Nội, khẩu hiệu "Let flowers speak your heart!").

RÀNG BUỘC CÔNG NGHỆ
- HTML tĩnh nhiều trang + JavaScript thuần, KHÔNG dùng framework và KHÔNG có bước build (deploy thẳng lên Vercel).
- Tailwind CSS qua CDN, cấu hình màu trong thẻ <script> tailwind.config của từng trang.
- Supabase JS v2 qua CDN. URL và publishable key đặt trong 2 thẻ:
  <meta name="supabase-url" content="{{supabase_url}}">
  <meta name="supabase-anon-key" content="{{supabase_publishable_key}}">

CẤU TRÚC THƯ MỤC
/index.html, /san-pham.html, /chi-tiet-san-pham.html, /bo-suu-tap.html, /lien-he.html,
/gioi-thieu.html, /blog.html, /bai-viet.html, /admin.html, /hoanhaminh-admin.html
/css/custom.css
/js/data.js        — danh mục (loại hoa, màu, dịp, người nhận) + mảng PRODUCTS dữ liệu mẫu
                     (có thể để rỗng khi đã dùng Supabase)
/js/supabase.js    — SupabaseClient + ProductAPI + BlogAPI
/js/store.js       — tiện ích chung (định dạng tiền, đọc tham số URL, bỏ dấu tiếng Việt)
/js/app.js         — render giao diện phía khách
/js/site-settings.js — ảnh banner/hero do admin đổi, đọc từ bảng site_settings
/assets/images/    — logo, ảnh hero

TẦNG DỮ LIỆU (js/supabase.js)
1. SupabaseClient.getClient(): đọc 2 thẻ meta; nếu thiếu thì trả null và console.warn, KHÔNG ném lỗi.
2. ProductAPI:
   - getProducts(forceRefresh): chỉ select các cột cần cho danh sách (KHÔNG select("*"), KHÔNG lấy gallery)
     để tránh tải ảnh nặng; cache 30 giây; nếu chưa cấu hình Supabase thì trả PRODUCTS trong js/data.js
     gộp với bản lưu localStorage.
   - getProductById(id), createProduct, updateProduct, deleteProduct.
   - uploadImage(file): đưa ảnh lên Storage bucket "product-images", lưu URL công khai vào image_url
     (KHÔNG lưu ảnh base64 trong database).
   - _mapFromDB / _mapToDB: chuyển snake_case (DB) <-> camelCase (JS).
3. BlogAPI: getPosts(), savePosts(posts) — bảng blogs.
4. Sắp xếp sản phẩm: sort_order tăng dần; cùng sort_order thì theo tên A→Z.

SQL (tạo file supabase-setup.sql và các file supabase-*.sql)
- products(id text pk, name, slug, type, type_name, color, color_name, price bigint, original_price bigint,
  occasion text[], recipient text[], short_desc, description, care_instructions, image_url, gallery jsonb,
  tags text[], sort_order int, is_new, is_featured, is_best_seller, is_active bool default true,
  rating numeric, reviews_count int, created_at, updated_at)
- site_settings(key text pk, src text, updated_at)        — ảnh banner/hero
- blogs(id text pk, data jsonb, sort_order int, updated_at)
- orders(...) theo chính sách cọc: flower_subtotal, shipping_fee, deposit_percentage (>=50),
  deposit_amount, initial_payment = deposit + ship, remaining_payment = flower_subtotal - deposit
- Bật RLS. Khách chỉ được SELECT products/blogs/site_settings. Ghi dùng quyền admin.

YÊU CẦU
- Không bịa số liệu (số năm hoạt động, số đơn, % hài lòng) và không tạo đánh giá giả.
- Mọi lời gọi Supabase bọc try/catch, lỗi thì dùng dữ liệu mẫu và vẫn hiện trang.
- Viết code tiếng Anh, giao diện và comment tiếng Việt.
```

## 4. Output mong đợi
* Khung 10 trang HTML mở được, cùng dùng `js/supabase.js`, `js/store.js`, `js/app.js`.
* File SQL chạy được trong Supabase → SQL Editor.
* Mở web khi chưa có key vẫn chạy, hiện các mẫu trong `PRODUCTS` (nếu có).

## 5. Cách kiểm tra
1. `npx serve .` → mở `/san-pham.html` khi chưa điền meta: trang hiện bình thường, Console chỉ có cảnh báo "Supabase chưa được cấu hình".
2. Điền 2 thẻ meta, chạy SQL, thêm 1 dòng vào `products` → tải lại trên **máy tính và điện thoại**, cả hai cùng thấy.
3. Network tab: request `products` không có cột `gallery` và không trả base64.
