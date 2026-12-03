# 2. Bộ AI Skills dùng trong BTL – Hoa Nhà Mình

Skill là gói hướng dẫn cho Claude Code: mỗi skill là một thư mục có file `SKILL.md` (mô tả khi nào dùng, quy trình làm, quy tắc), kèm tài liệu tham khảo (`references/`) và bộ kiểm thử (`evals/`). Khi người dùng giao việc khớp với mô tả, Claude tự nạp skill và làm theo.

Bộ skill gồm **16 skill**, bản đang chạy nằm ở [`.claude/skills/`](../../.claude/skills/) trong repo. Thư mục này là bản sao để nộp bài.

## Tài liệu nền: product marketing context

[`product-marketing-context.md`](product-marketing-context.md) (bản gốc: [`.agents/product-marketing.md`](../../.agents/product-marketing.md)) do skill `product-marketing` tạo qua phỏng vấn chủ tiệm từng câu một. File ghi: sản phẩm, khách hàng mục tiêu (người trẻ, dân văn phòng nội thành Hà Nội, chi 300–800 nghìn), giọng thương hiệu, đối thủ (HOA10GIỜ, VP Flower, Milky Nhung), chính sách giao hàng, KPI kỳ 20/09–30/10/2026. Mọi skill khác đọc file này trước khi viết, nên nội dung luôn đúng thông tin thật của tiệm.

## Nhóm A – 10 skill marketing cho website

Lấy từ bộ [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills), chọn 10 skill hợp với web bán hoa.

| Skill | Dùng để | Ứng dụng trong dự án |
|---|---|---|
| [product-marketing](product-marketing/) | Tạo tài liệu bối cảnh sản phẩm, khách hàng, giọng văn | Tạo `product-marketing-context.md`; gỡ số liệu không có thật trên trang Giới thiệu |
| [seo-audit](seo-audit/) | Kiểm tra SEO kỹ thuật và on-page | Sửa tiêu đề/mô tả trang, sitemap, robots, canonical |
| [schema](schema/) | Dữ liệu có cấu trúc JSON-LD | Schema `Florist`, `Product`, `VideoObject` |
| [cro](cro/) | Tối ưu tỉ lệ chuyển đổi | Rà trang chủ, trang sản phẩm, nút đặt qua Zalo |
| [copywriting](copywriting/) | Viết nội dung trang | Câu chữ hero, mô tả trang |
| [copy-editing](copy-editing/) | Sửa nội dung có sẵn | Bỏ chữ "thủ công", câu chữ sáo |
| [content-strategy](content-strategy/) | Lên chủ đề nội dung | Chủ đề blog cho workflow n8n |
| [social](social/) | Nội dung Facebook, TikTok, Instagram | Góc video, bài đăng |
| [emails](emails/) | Chuỗi email tự động | Email báo cáo của workflow blog |
| [image](image/) | Ảnh marketing, tối ưu ảnh | Nén logo, đổi PNG sang JPG, lazy-load |

## Nhóm B – 6 skill riêng cho việc kinh doanh của tiệm

Nhóm tự viết, bằng tiếng Việt, dùng cho cả dự án chứ không chỉ website.

| Skill | Dùng khi |
|---|---|
| [tu-van-khach](tu-van-khach/SKILL.md) | Soạn tin trả lời khách hỏi đặt hoa qua Zalo, Messenger, bình luận |
| [mo-ta-mau-hoa](mo-ta-mau-hoa/SKILL.md) | Đặt tên và viết mô tả mẫu hoa mới để đăng lên web (bảng `products`), Facebook, Zalo |
| [chien-dich-dip-le](chien-dich-dip-le/SKILL.md) | Lên kế hoạch bán hoa cho dịp lễ: 14/2, 8/3, 20/10, 20/11, Tết, mùa tốt nghiệp... |
| [bai-dang-hoa](bai-dang-hoa/SKILL.md) | Viết bài Facebook, caption, kịch bản video TikTok/Reels |
| [loi-nhan-thiep](loi-nhan-thiep/SKILL.md) | Viết lời nhắn trên thiệp kèm bó hoa |
| [xu-ly-phan-hoi](xu-ly-phan-hoi/SKILL.md) | Trả lời khi khách phàn nàn (hoa héo, giao trễ, không giống ảnh) và xin đánh giá |

## Cách dùng

1. Clone repo, mở bằng Claude Code. Skill trong `.claude/skills/` được nạp tự động.
2. Giao việc bằng lời, ví dụ: `viết bài đăng facebook cho bó hồng pastel 450k`, hoặc gọi thẳng: `/chien-dich-dip-le 20/11`.
3. Muốn cập nhật thông tin tiệm (giá, khu vực giao, đối thủ) thì sửa `.agents/product-marketing.md`; mọi skill đọc lại file này.
