# 🧩 Bộ 16 AI Skills dùng trong BTL — Dự án Hoa Nhà Mình

> **Vị trí trong repo:** [`.claude/skills/`](../.claude/skills/) và file tổng hợp [`SKILL.md`](../SKILL.md)
> **Số lượng:** 16 skill = 10 skill marketing cho website + 6 skill vận hành tiệm hoa; kèm 32 tài liệu tham chiếu (`references/`) và 10 bộ kiểm thử (`evals/`), tổng 58 file
> **Mục đích:** chuẩn hoá cách Claude Code làm việc cho tiệm: viết nội dung đúng giọng thương hiệu, đúng thông tin thật, tối ưu SEO và chuyển đổi, trả lời khách nhất quán.

---

## 1. Cấu trúc một skill

```text
.claude/skills/<ten-skill>/
├── SKILL.md        # YAML frontmatter (name, description = khi nào dùng), quy trình từng bước, quy tắc cấm
├── references/     # tài liệu chuyên sâu: checklist, khung nội dung, ví dụ
└── evals/          # bộ câu hỏi thử để kiểm tra skill chạy đúng
```

**Cơ chế:** khi yêu cầu của người dùng khớp `description` (ví dụ *"viết bài facebook"*, *"khách chê hoa héo"*, *"kế hoạch 20/11"*), Claude Code tự đọc `SKILL.md` và các file `references/` liên quan trước khi làm.

### Tài liệu nền dùng chung
[`.agents/product-marketing.md`](../.agents/product-marketing.md) do skill `product-marketing` tạo qua phỏng vấn chủ tiệm từng câu một: sản phẩm, khách hàng mục tiêu (người trẻ, dân văn phòng nội thành Hà Nội, chi 300–800 nghìn), giọng thương hiệu, đối thủ (HOA10GIỜ, VP Flower, Milky Nhung), chính sách giao hàng, KPI 20/09–30/10/2026. Mọi skill khác đọc file này trước, nên nội dung luôn khớp thông tin thật của tiệm.

---

## 2. Danh mục 16 skill

### Nhóm A — 10 skill marketing cho website
Lấy từ bộ mã nguồn mở [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills), nhóm chọn 10 skill hợp với web bán hoa.

| STT | Skill | Vai trò | Tài liệu tham chiếu | Ứng dụng trong dự án |
| :---: | :--- | :--- | :--- | :--- |
| 1 | [`product-marketing`](../.claude/skills/product-marketing/SKILL.md) | Tạo tài liệu bối cảnh sản phẩm, khách hàng, giọng văn | brand-voice | Tạo `.agents/product-marketing.md`; gỡ số liệu không có thật trên trang Giới thiệu |
| 2 | [`seo-audit`](../.claude/skills/seo-audit/SKILL.md) | Kiểm tra SEO kỹ thuật, on-page, SEO địa phương | 7 file (title-tags, local-seo...) | Sửa tiêu đề/mô tả trang, sitemap, robots, canonical |
| 3 | [`schema`](../.claude/skills/schema/SKILL.md) | Dữ liệu có cấu trúc JSON-LD | schema-examples | Schema `Florist`, `Product`, `VideoObject` |
| 4 | [`cro`](../.claude/skills/cro/SKILL.md) | Tối ưu chuyển đổi trang và form | experiments, form | Rà trang chủ, trang sản phẩm, nút đặt qua Zalo |
| 5 | [`copywriting`](../.claude/skills/copywriting/SKILL.md) | Viết nội dung trang | ai-tells, copy-frameworks, natural-transitions | Câu chữ hero, mô tả trang |
| 6 | [`copy-editing`](../.claude/skills/copy-editing/SKILL.md) | Sửa nội dung có sẵn | checklist, content-refresh, plain-english-alternatives | Bỏ chữ "thủ công", câu sáo |
| 7 | [`content-strategy`](../.claude/skills/content-strategy/SKILL.md) | Lên chủ đề nội dung | content-distribution, headless-cms | Định hướng chủ đề cho workflow blog n8n |
| 8 | [`social`](../.claude/skills/social/SKILL.md) | Nội dung Facebook, TikTok, Instagram, Threads | 9 file (short-form-video, carousel...) | Bài đăng, Góc video |
| 9 | [`emails`](../.claude/skills/emails/SKILL.md) | Chuỗi email tự động | copy-guidelines, email-types, sequence-templates | Email báo cáo của workflow blog |
| 10 | [`image`](../.claude/skills/image/SKILL.md) | Ảnh marketing, tối ưu ảnh | ai-image-prompting | Nén logo, đổi PNG sang JPG, lazy-load |

### Nhóm B — 6 skill vận hành tiệm hoa (nhóm tự viết)

| STT | Skill | Dùng khi |
| :---: | :--- | :--- |
| 11 | [`tu-van-khach`](../.claude/skills/tu-van-khach/SKILL.md) | Soạn tin trả lời khách hỏi đặt hoa qua Zalo, Messenger, bình luận |
| 12 | [`mo-ta-mau-hoa`](../.claude/skills/mo-ta-mau-hoa/SKILL.md) | Đặt tên và viết mô tả mẫu hoa mới cho web (bảng `products`), Facebook, Zalo |
| 13 | [`chien-dich-dip-le`](../.claude/skills/chien-dich-dip-le/SKILL.md) | Lên kế hoạch bán hoa cho dịp lễ: 14/2, 8/3, 20/10, 20/11, Tết, mùa tốt nghiệp |
| 14 | [`bai-dang-hoa`](../.claude/skills/bai-dang-hoa/SKILL.md) | Viết bài Facebook, caption, kịch bản TikTok/Reels; chỉnh giọng của agent tự đăng bài |
| 15 | [`loi-nhan-thiep`](../.claude/skills/loi-nhan-thiep/SKILL.md) | Viết lời nhắn trên thiệp kèm bó hoa |
| 16 | [`xu-ly-phan-hoi`](../.claude/skills/xu-ly-phan-hoi/SKILL.md) | Trả lời khi khách phàn nàn (hoa héo, giao trễ, không giống ảnh) và xin đánh giá |

---

## 3. Phối hợp nhiều skill

```mermaid
flowchart LR
    A["product-marketing<br/>(bối cảnh chung)"] --> B["chien-dich-dip-le<br/>(kế hoạch dịp lễ)"]
    B --> C["mo-ta-mau-hoa<br/>(mẫu hoa mới)"]
    C --> D["bai-dang-hoa + social<br/>(bài đăng, video)"]
    D --> E["seo-audit + schema<br/>(trang web)"]
    B --> F["tu-van-khach + loi-nhan-thiep<br/>(chốt đơn)"]
    F --> G["xu-ly-phan-hoi<br/>(sau bán)"]
```

Ví dụ chuỗi cho dịp 20/11:
1. `chien-dich-dip-le`: lên mốc thời gian, mẫu chủ lực, khung giá, lịch đăng bài.
2. `mo-ta-mau-hoa`: đặt tên và viết mô tả các mẫu 20/11 để nhập vào admin.
3. `bai-dang-hoa`: viết bài Facebook và kịch bản TikTok cho từng mẫu.
4. `tu-van-khach` và `loi-nhan-thiep`: mẫu tin trả lời khách đặt hoa, lời chúc trên thiệp tặng thầy cô.
5. `xu-ly-phan-hoi`: tin xin đánh giá sau khi giao.

---

## 4. Cách dùng lại

1. Clone repo, mở bằng Claude Code. Skill trong `.claude/skills/` được nạp tự động.
2. Giao việc bằng lời, ví dụ: *"viết bài đăng facebook cho bó hồng pastel 450k"*, hoặc gọi thẳng: `/chien-dich-dip-le 20/11`.
3. Cập nhật thông tin tiệm (giá, khu vực giao, đối thủ) trong `.agents/product-marketing.md`; mọi skill đọc lại file này.
