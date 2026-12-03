# PROMPT 02: HỆ THỐNG GIAO DIỆN, ĐIỀU HƯỚNG VÀ TRANG CHỦ

* **Giai đoạn:** 2. Design system và khung trang
* **Thứ tự chạy:** 02
* **Phụ thuộc:** Prompt 01

---

## 1. Mục đích
Áp dụng nhận diện thương hiệu (theo [PRD.md](../../PRD.md) và thiết kế trong `stitch_hoa_nha_minh_design_system/`) cho mọi trang: header có menu thả xuống, footer có mạng xã hội, trang chủ, và bản mobile giống bản desktop.

## 2. Input cần có
* Logo `assets/images/logo.png`, ảnh hero.
* Link mạng xã hội: TikTok `@hoanhaminh.htl`, Instagram `hoanhaminh.htl`, Threads `@hoanhaminh.htl`, Facebook Page.
* Hotline/Zalo `{{zalo_phone}}`.

## 3. Prompt hoàn chỉnh

```markdown
Bạn là UI Engineer. Hãy áp dụng design system "Hoa Nhà Mình" cho toàn bộ trang đã có, không đổi tầng dữ liệu.

NHẬN DIỆN
- Tinh thần: handmade, ấm áp, tự nhiên, trẻ trung, gần gũi; KHÔNG sang chảnh/luxury.
- Màu (khai báo trong tailwind.config): primary #006a38, leaf-green #3E9B61, deep-leaf #277A4D,
  secondary #D95A82, deep-pink #C83F70, soft-pink #F3A8C0, paper-cream #F3EED8, warm-cream #FAF7E9,
  nền trang #FFFDF9, chữ #211A18.
- Font: Be Vietnam Pro cho nội dung, Pacifico cho chữ thương hiệu. Icon Material Symbols Outlined.

KHUNG TRANG (giống nhau ở mọi trang)
1. Dải thông báo trên cùng: "Nhận đơn trước 1-2 ngày", "Giao hoa tận nơi", hotline.
2. Header: logo, menu Trang chủ · Sản phẩm · Bộ sưu tập · Góc video · Liên hệ.
   Di chuột vào "Sản phẩm" thả xuống: Bó hoa (san-pham.html?type=bo-hoa), Giỏ hoa (?type=gio-hoa),
   Hoa lụa (?type=hoa-lua). Trên mobile là menu trượt, mục Sản phẩm mở được nhánh con.
3. Footer: tên thương hiệu dạng chữ (không đặt lại logo), link TikTok, Instagram, Threads, Facebook,
   nút Zalo.

TRANG CHỦ (index.html)
- Hero 2 dòng tách riêng "Hoa đẹp hơn khi được" / "gửi gắm cảm xúc", nút "Xem sản phẩm" và
  "Đặt hoa theo yêu cầu" (mở Zalo).
- Mục sản phẩm nổi bật (is_featured), mới (is_new), bán chạy (is_best_seller), đọc từ ProductAPI.
- Banner đặt hoa theo yêu cầu gắn Zalo, ngay dưới hero.
- Ảnh hero/banner đọc từ bảng site_settings (admin đổi được), có ảnh mặc định.

NỘI DUNG KHÔNG ĐƯỢC CÓ
- Không có freeship, đánh giá 5 sao, "giờ mở cửa", số liệu không có thật, chữ "thủ công",
  "chụp ảnh duyệt trước khi giao", "thiệp viết tay tặng kèm".

MOBILE
- Bản mobile cùng nội dung và cùng ảnh với desktop (không có bản nội dung riêng cũ hơn).
- Không tràn ngang ở 375px; thẻ sản phẩm 2 cột trên mobile.
```

## 4. Output mong đợi
* Mọi trang cùng header/footer, menu thả xuống hoạt động trên cả chuột và cảm ứng.
* Trang chủ hiện sản phẩm từ Supabase, banner Zalo đúng vị trí.

## 5. Cách kiểm tra
1. Mở trang chủ ở 375px và 1280px: nội dung giống nhau, không có thanh cuộn ngang.
2. Di chuột vào "Sản phẩm" → 3 mục con, bấm từng mục lọc đúng loại.
3. Tìm trong mã nguồn các cụm bị cấm (`freeship`, `5 sao`, `thủ công`) → không còn.
