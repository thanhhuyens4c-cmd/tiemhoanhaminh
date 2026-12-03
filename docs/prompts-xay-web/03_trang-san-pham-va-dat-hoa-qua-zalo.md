# PROMPT 03: TRANG SẢN PHẨM, CHI TIẾT VÀ ĐẶT HOA QUA ZALO

* **Giai đoạn:** 3. Hành trình mua hàng của khách
* **Thứ tự chạy:** 03
* **Phụ thuộc:** Prompt 01, 02

---

## 1. Mục đích
Làm các trang khách dùng để chọn hoa và đặt hàng. Luồng mua tối giản: **xem mẫu → bấm "Đặt hàng ngay" → mở Zalo tiệm**, không giỏ hàng, không đăng nhập, không trang thanh toán.

## 2. Input cần có
* `{{zalo_phone}}`, danh mục loại hoa (bó hoa, giỏ hoa, hoa lụa), danh sách màu.

## 3. Prompt hoàn chỉnh

```markdown
Hãy đọc js/supabase.js, js/app.js, js/data.js trước khi viết. Không đổi giao diện chung đã có.

NGHIỆP VỤ (bắt buộc)
- Xem sản phẩm và đặt hoa KHÔNG cần đăng nhập. Không có giỏ hàng, yêu thích, tài khoản khách.
- Mỗi sản phẩm có nút "Đặt hàng ngay" mở https://zalo.me/{{zalo_phone}}. Trước khi mở, sao chép vào
  clipboard đoạn mẫu đơn: tên mẫu, mã sản phẩm, giá, và các dòng trống để khách điền
  (người nhận, SĐT, địa chỉ, thời gian giao, lời nhắn thiệp). Hiện thông báo "Đã sao chép mẫu đơn".
- Gửi sự kiện GA4 gtag('event','zalo_click',{product_id}) khi bấm.
- Khách tự trả phí ship (tiệm đặt xe công nghệ) — không hiện "miễn phí giao".
- Không hiện giá gạch ngang.

san-pham.html
- Bộ lọc: loại hoa (đọc ?type= trên URL), màu sắc, khoảng giá (<300k, 300–500k, 500k–1tr, >1tr).
- Sắp xếp theo sort_order rồi tên A→Z; tuỳ chọn giá tăng/giảm.
- Phân trang 10 sản phẩm/trang.
- Thẻ sản phẩm: BẤM VÀO BẤT KỲ ĐÂU trên thẻ đều sang trang chi tiết (trừ nút Đặt hàng ngay).

Ô tìm kiếm (header, mọi trang)
- Tải danh sách sản phẩm một lần, tìm không dấu ("hoa hong" ra "Hoa hồng"), gợi ý tức thì.
- Supabase chậm hoặc lỗi thì tìm trên dữ liệu mẫu.

chi-tiet-san-pham.html?id=...
- Chỉ tải đúng 1 sản phẩm theo id (getProductById, timeout 8 giây), không chờ cả danh sách.
- Không hiện placeholder cứng hoặc ảnh của sản phẩm cũ; id không tồn tại thì báo
  "Không tìm thấy mẫu hoa" kèm link về trang sản phẩm.
- Mô tả giữ nguyên xuống dòng như admin nhập (white-space: pre-line).
- Mục "Có thể bạn cũng thích": 4 mẫu cùng loại.

bo-suu-tap.html: nhóm sản phẩm theo dịp (sinh nhật, kỷ niệm, tốt nghiệp...) và người nhận.
lien-he.html: banner ảnh + nút "Gửi qua Zalo", không có form điền thông tin, không có email.
```

## 4. Output mong đợi
* Lọc, tìm, phân trang chạy trên dữ liệu thật (khoảng 90 sản phẩm).
* Bấm "Đặt hàng ngay" → clipboard có mẫu đơn → mở Zalo.

## 5. Cách kiểm tra
1. Gõ "hoa hong" → ra các mẫu "Hoa hồng".
2. `san-pham.html?type=gio-hoa` chỉ hiện giỏ hoa; trang 2 hiện sản phẩm 11–20.
3. Mở `chi-tiet-san-pham.html?id=KHONG-CO` → thông báo không tìm thấy, không có ảnh cũ.
4. GA4 DebugView thấy sự kiện `zalo_click`.
