---
name: hoanhaminh-ai-skills
description: >-
  Tài liệu tổng hợp 16 AI Skills của dự án Hoa Nhà Mình (tiemhoanhaminh.vercel.app), xếp theo 4 nhóm:
  Thu hút & tìm kiếm (SEO, nội dung), Chuyển đổi (CRO, câu chữ), Mạng xã hội & nội dung,
  và Vận hành tiệm hoa (tư vấn khách, mô tả mẫu, dịp lễ, thiệp, xử lý phản hồi).
metadata:
  total_skills: 16
  location: .claude/skills/
---

# HỆ SINH THÁI 16 AI SKILLS — HOA NHÀ MÌNH

> **Dự án:** Hoa Nhà Mình — tiệm hoa tươi handmade ở Hoàng Mai, Hà Nội · [tiemhoanhaminh.vercel.app](https://tiemhoanhaminh.vercel.app)
> **Thư mục skill:** [`.claude/skills/`](.claude/skills/) · Tài liệu chi tiết: [docs/AI_SKILLS_BTL.md](docs/AI_SKILLS_BTL.md)
> **Nguyên tắc chung:** chỉ dùng thông tin thật của tiệm trong [`.agents/product-marketing.md`](.agents/product-marketing.md); không bịa giá, khuyến mãi, đánh giá hay số liệu.

---

## 🗺️ Bản đồ 4 nhóm

```text
┌──────────────────────────────────────┬──────────────────────────────────────┐
│ 1. THU HÚT & TÌM KIẾM                │ 2. CHUYỂN ĐỔI                        │
│ • seo-audit                          │ • cro                                │
│ • schema                             │ • copywriting                        │
│ • content-strategy                   │ • copy-editing                       │
│ • product-marketing (bối cảnh chung) │ • image                              │
├──────────────────────────────────────┼──────────────────────────────────────┤
│ 3. MẠNG XÃ HỘI & NỘI DUNG            │ 4. VẬN HÀNH TIỆM HOA (nhóm tự viết)  │
│ • social                             │ • tu-van-khach                       │
│ • emails                             │ • mo-ta-mau-hoa                      │
│ • bai-dang-hoa                       │ • chien-dich-dip-le                  │
│                                      │ • loi-nhan-thiep                     │
│                                      │ • xu-ly-phan-hoi                     │
└──────────────────────────────────────┴──────────────────────────────────────┘
```

## Bảng tra cứu nhanh

| STT | Skill | Nhóm | Chức năng | Câu gọi ví dụ |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `product-marketing` | Thu hút | Tạo và cập nhật tài liệu bối cảnh: sản phẩm, khách hàng, giọng thương hiệu, đối thủ | "cập nhật thông tin tiệm", "khách hàng mục tiêu" |
| 2 | `seo-audit` | Thu hút | Kiểm tra SEO kỹ thuật, on-page, SEO địa phương Hà Nội | "kiểm tra SEO", "web không lên Google" |
| 3 | `schema` | Thu hút | Thêm/sửa JSON-LD: Florist, Product, VideoObject | "thêm schema", "rich snippets" |
| 4 | `content-strategy` | Thu hút | Lên chủ đề blog và nội dung theo mùa | "nên viết gì", "chủ đề blog" |
| 5 | `cro` | Chuyển đổi | Tối ưu trang và nút đặt hoa qua Zalo | "trang này không ra đơn", "tối ưu chuyển đổi" |
| 6 | `copywriting` | Chuyển đổi | Viết câu chữ cho trang | "viết lại hero", "mô tả trang" |
| 7 | `copy-editing` | Chuyển đổi | Sửa câu chữ có sẵn, bỏ giọng AI | "sửa đoạn này cho tự nhiên" |
| 8 | `image` | Chuyển đổi | Ảnh marketing, nén và tối ưu ảnh | "ảnh nặng quá", "làm banner" |
| 9 | `social` | Mạng xã hội | Bài đăng, carousel, video ngắn, theo dõi bình luận | "lịch đăng tuần này", "kịch bản reels" |
| 10 | `emails` | Mạng xã hội | Chuỗi email tự động | "email báo cáo", "email chăm sóc khách" |
| 11 | `bai-dang-hoa` | Mạng xã hội | Bài Facebook, caption, kịch bản TikTok; chỉnh giọng agent tự đăng | "viết bài Facebook", "đăng gì hôm nay" |
| 12 | `tu-van-khach` | Vận hành | Soạn tin trả lời khách hỏi đặt hoa | "khách hỏi giá", "trả lời khách thế nào" |
| 13 | `mo-ta-mau-hoa` | Vận hành | Đặt tên, viết mô tả mẫu hoa cho web và mạng xã hội | "đặt tên mẫu này", "viết mô tả" |
| 14 | `chien-dich-dip-le` | Vận hành | Kế hoạch bán hoa theo dịp lễ | "chuẩn bị 20/10", "kế hoạch 8/3" |
| 15 | `loi-nhan-thiep` | Vận hành | Lời nhắn trên thiệp kèm bó hoa | "viết thiệp sinh nhật" |
| 16 | `xu-ly-phan-hoi` | Vận hành | Trả lời phàn nàn, xin cảm nhận sau giao | "khách chê hoa héo", "xin review" |

Skill 1–10 lấy từ [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (mỗi skill có `references/` và `evals/`). Skill 11–16 do nhóm viết bằng tiếng Việt cho riêng tiệm.
