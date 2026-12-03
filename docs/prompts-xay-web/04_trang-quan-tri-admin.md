# PROMPT 04: TRANG QUẢN TRỊ ADMIN

* **Giai đoạn:** 4. Quản trị nội dung
* **Thứ tự chạy:** 04
* **Phụ thuộc:** Prompt 01, 02, 03

---

## 1. Mục đích
Cho chủ tiệm tự quản lý sản phẩm, ảnh banner và bài blog trên điện thoại hoặc máy tính; mọi thay đổi lưu lên Supabase để khách thấy ngay trên mọi thiết bị.

## 2. Input cần có
* Trang đăng nhập riêng `hoanhaminh-admin.html` (không có link từ giao diện khách).
* Tài khoản admin (không đưa mật khẩu thật vào prompt hay mã nguồn công khai).

## 3. Prompt hoàn chỉnh

```markdown
Hãy đọc admin.html, js/admin.js, js/supabase.js, js/site-settings.js trước khi sửa. Không đổi giao diện khách.

ĐĂNG NHẬP
- Chỉ admin đăng nhập, qua trang riêng hoanhaminh-admin.html. Giao diện khách không có link tới admin
  và không có đăng ký/đăng nhập.

TAB SẢN PHẨM
- Bảng sản phẩm phân trang 20 dòng, bộ lọc theo loại/màu/trạng thái, sắp xếp A→Z ở từng cột.
- Tải đủ sản phẩm: không select gallery trong danh sách, thử lại khi lỗi mạng.
- Form thêm/sửa: tên, loại, màu, giá, dịp, người nhận, mô tả ngắn, mô tả (giữ xuống dòng),
  "Thứ tự xuất hiện" (sort_order), nhãn Nổi bật / Mới / Bán chạy, Đang bán.
- Ảnh: chọn ảnh → khung cắt ảnh (tỉ lệ vuông) → nén → tải lên Storage "product-images" → lưu URL.
- Nút chuyển các ảnh base64 cũ (nếu có) sang Storage.

TAB GIAO DIỆN
- Đổi ảnh hero, banner trang chủ, banner liên hệ, banner dịp lễ; có cắt ảnh.
- Lưu vào bảng site_settings (key, src) để khách thấy ngay, không cần sửa code hay tải file.

TAB BLOG
- Thêm/sửa/xoá bài (tiêu đề, ảnh bìa, chuyên mục, nội dung), lưu bảng blogs qua BlogAPI.savePosts.

TAB DỊP LỄ (ví dụ 20/10)
- Chọn các mẫu hiển thị trên trang dịp lễ và sửa giá nhanh.

ĐÃ BỎ (không làm lại): quản lý kho, quản lý đơn hàng, mã khuyến mãi.
```

## 4. Output mong đợi
* Admin thêm 1 sản phẩm có ảnh trên điện thoại → khách mở web trên máy khác thấy ngay.
* Đổi ảnh hero trong admin → trang chủ đổi theo trên mọi thiết bị.

## 5. Cách kiểm tra
1. Thêm sản phẩm thứ tự 1 → đứng đầu trang sản phẩm; hai sản phẩm cùng thứ tự xếp theo tên A→Z.
2. Mô tả nhập 3 dòng → trang chi tiết hiện 3 dòng.
3. Bảng `products` không có ảnh base64; ảnh nằm trong Storage.
