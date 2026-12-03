# 🤖 AI Prompt Workflow n8n — Tự động hoá & AI Agents Hoa Nhà Mình

> **Hạng mục (3) trong Bài tập lớn**
> **Nền tảng:** n8n chạy trên máy (`localhost:5678`) · Vercel Cron (`/api/fb-autopost`) · Supabase (database + Storage ảnh) · Google Gemini · Facebook Graph API · Apify · Google Analytics 4 · Gmail
> **File workflow:** [`n8n-workflows/`](../n8n-workflows/) — 7 file JSON, import thẳng vào n8n. Mọi key đã thay bằng chỗ trống `DÁN_..._VÀO_ĐÂY`.

---

## 1. Kiến trúc tổng thể

```mermaid
flowchart TB
    SB[("Supabase<br/>products · blogs · tiktok_videos · fb_posts · Storage ảnh")]
    Web["🌐 Website tiemhoanhaminh.vercel.app<br/>Sản phẩm · Blog · Góc video"]
    FB["📘 Facebook Page"]
    TT["🎬 TikTok @hoanhaminh.htl"]
    SRC["📰 Sitemap các web bán hoa khác<br/>+ Wikimedia Commons"]
    GA["📈 Google Analytics 4"]
    GM["✉️ Gmail chủ tiệm"]

    SB -->|"mẫu hoa + ảnh"| W1["1. AI đăng bài Facebook<br/>(Gemini Vision, 11h)"] --> FB
    W1 -->|"nhật ký"| SB
    SRC --> W2["2. Blog tự động<br/>(7h viết 2 bài, 22h báo cáo)"]
    W2 -->|"gọi"| W3["3. Lõi viết bài<br/>(Gemini, chỉ dùng nguồn)"]
    W4["4. Form duyệt tay"] -->|"gọi"| W3
    W3 --> SB
    GA --> W2
    W2 --> GM
    TT -->|"Apify"| W6["6. Lấy video TikTok<br/>(21h hằng ngày)"] --> SB
    W7["7. Form thêm video"] --> SB
    SB --> Web
```

---

## 2. Danh mục 7 workflow

| STT | File | Vai trò | Trigger | Công nghệ |
| :---: | :--- | :--- | :--- | :--- |
| **1** | [`1_hoanhaminh_ai_dang_bai_facebook.json`](../n8n-workflows/1_hoanhaminh_ai_dang_bai_facebook.json) | **AI Agent đăng bài Facebook** (link `localhost:5678/workflow/HPoMvrdMqICwjDiH`): chọn mẫu hoa chưa đăng, Gemini nhìn ảnh viết bài, đăng lên Page, ghi nhật ký | Lịch 11h mỗi ngày + chạy tay | Supabase REST → Gemini Vision → Facebook Graph API `/photos` → bảng `fb_posts` |
| **2** | [`2_hoanhaminh_blog_tu_dong_hang_ngay.json`](../n8n-workflows/2_hoanhaminh_blog_tu_dong_hang_ngay.json) | Mỗi sáng đề xuất 2 chủ đề blog từ sitemap web hoa khác, gọi workflow 3 viết bài, đăng lên Supabase, gửi Gmail báo cáo; 22h gửi báo cáo truy cập GA4 | Lịch 7h và 22h + chạy tay | Gemini (structured output) → Execute Workflow → Supabase → GA4 Data API → Gmail |
| **3** | [`3_hoanhaminh_blog_loi_viet_bai.json`](../n8n-workflows/3_hoanhaminh_blog_loi_viet_bai.json) | Workflow con: tải bài nguồn, lọc nội dung, lấy ảnh thật (ảnh sản phẩm + Wikimedia có giấy phép), Gemini viết bài chuẩn SEO, kiểm tra trích nguồn | Được gọi từ workflow 2 và 4 | HTTP → Code → Wikimedia API → Gemini |
| **4** | [`4_hoanhaminh_blog_seo_duyet_tay.json`](../n8n-workflows/4_hoanhaminh_blog_seo_duyet_tay.json) | Bản chạy tay: chủ tiệm dán link nguồn vào form, xem trước bài rồi mới đăng | Form n8n | Form → workflow 3 → Supabase |
| **5** | [`5_hoanhaminh_kiem_tra_gemini.json`](../n8n-workflows/5_hoanhaminh_kiem_tra_gemini.json) | Thử key Gemini với nhiều model, xem model nào đang dùng được | Chạy tay | Gemini |
| **6** | [`6_hoanhaminh_tiktok_video_tu_dong_seo.json`](../n8n-workflows/6_hoanhaminh_tiktok_video_tu_dong_seo.json) | Lấy video mới của kênh TikTok, lưu ảnh bìa vào Supabase Storage, ghi bảng `tiktok_videos` để trang Góc video và sitemap video tự cập nhật | Lịch 21h mỗi ngày | Apify `clockworks~tiktok-scraper` → Supabase |
| **7** | [`7_hoanhaminh_tiktok_them_video_tay.json`](../n8n-workflows/7_hoanhaminh_tiktok_them_video_tay.json) | Thêm một video bằng tay (dán link + mã sản phẩm) | Form n8n | Supabase |

Ngoài n8n, agent đăng bài Facebook còn có bản chạy trên Vercel: [`api/fb-autopost.js`](../api/fb-autopost.js) (cron `0 4 * * *` UTC = 11h Việt Nam, xem [vercel.json](../vercel.json)). Chỉ bật một trong hai để tránh đăng 2 bài/ngày. Hướng dẫn import và điền key: [n8n-workflows/README.md](../n8n-workflows/README.md), [FACEBOOK-AUTOPOST.md](../FACEBOOK-AUTOPOST.md).

---

## 3. Prompt giao việc để dựng workflow (gửi Claude Code)

### Prompt 1 — Agent đăng bài Facebook
```text
bây giờ tôi muốn làm workflow cho AI agent lên content lấy ảnh trong Supabase để đăng bài trên trang Facebook
→ chỉ rõ dán key nào ở node nào
→ cho chạy thử đăng bài lên fb
```

### Prompt 2 — Blog tự động chuẩn SEO
```text
kết nối với n8n, tạo workflow tạo bài viết blog trên website chuẩn SEO, nội dung lấy từ các bài blog
website bán hoa khác, không tự bịa nội dung, lấy hình ảnh thật, không tạo ảnh AI, đề xuất thêm các tính năng để phát triển wf
→ đổi model viết bài thấp hơn để ít tốn token
→ mỗi ngày lúc 7h sáng tự đề xuất 2 chủ đề để viết bài, sau khi chạy wf thì đăng bài và gửi gmail để báo cáo
  đã đăng bài như nào, cuối ngày báo cáo đã bao nhiêu người truy cập
→ thay bằng gemini vì tôi không lấy được api claude
```

### Prompt 3 — Lấy video TikTok về website
```text
tôi muốn video nào mới nhất sẽ được cập nhật lên đây được không, tôi sẽ áp dụng n8n vào
→ bây giờ nghĩ cách làm sao để n8n có thể vào tiktok lấy video hằng ngày và up lên web
→ giờ làm tiếp ứng dụng n8n cho SEO đi → tôi muốn làm luôn vào wf đã có sẵn
```

---

## 4. Prompt hệ thống của các AI Agent (chạy tự động)

### 4.1. Agent đăng bài Facebook (workflow 1, node *Chọn mẫu hoa* → *Gemini viết bài*)

Prompt ghép tự động từ dữ liệu sản phẩm trên Supabase, gửi kèm ảnh bó hoa:

```text
Bạn là người viết nội dung Facebook cho "Hoa Nhà Mình", tiệm hoa tươi handmade ở Hoàng Mai, Hà Nội.
Hãy nhìn ảnh bó hoa đính kèm và viết MỘT bài đăng Facebook giới thiệu mẫu hoa này.

THÔNG TIN SẢN PHẨM (chỉ dùng đúng các thông tin này, không tự thêm):
{Tên mẫu, Loại, Tông màu, Giá, Dịp tặng, Người nhận, Mô tả... lấy từ bảng products}

THÔNG TIN TIỆM:
- Nhận đơn 08:00–21:30 mỗi ngày, nên đặt trước 1–2 ngày. Giao nội thành Hà Nội.
- Nhận làm hoa theo yêu cầu riêng (màu, ngân sách, kiểu gói) qua Zalo hoặc inbox Page.
- Khẩu hiệu: "Let flowers speak your heart!"

GIỌNG VĂN:
- Xưng "chúng mình", ấm áp, gần gũi, kể chuyện nhẹ nhàng; gắn bó hoa với cảm xúc người tặng.
- Mô tả đúng những gì thấy trong ảnh (loài hoa, màu, kiểu gói) – không đoán bừa loài hoa nếu không chắc.
- Nên dùng các từ: gửi gắm, trân quý, tươi mỗi sáng, chỉn chu, nhành hoa.

QUY TẮC BẮT BUỘC:
- Độ dài 60–130 chữ, chia 2–4 đoạn ngắn, có thể dùng 2–4 emoji hợp cảnh (🌷💐✨🤍).
- Câu đầu phải gây chú ý trong 1 dòng.
- Nếu có giá thì ghi đúng giá ở trên; KHÔNG bịa khuyến mãi, freeship, số liệu, đánh giá hay lời khen của khách.
- KHÔNG dùng cụm "giờ mở cửa", không dùng giọng sang chảnh/luxury, không thúc ép mua.
- KHÔNG chèn đường link (hệ thống sẽ tự thêm link đặt hoa ở cuối).
- Kết bằng một lời mời nhẹ nhàng, rồi xuống dòng 3–5 hashtag, trong đó có #HoaNhaMinh.
- Chỉ trả về nội dung bài đăng dạng văn bản thường, không markdown, không giải thích gì thêm.
```
**Kỹ thuật:** gán vai trò; dữ liệu thật là nguồn duy nhất; giọng văn bằng từ khoá thương hiệu; giới hạn độ dài và định dạng; link do hệ thống chèn. Chọn mẫu hoa bằng code (ưu tiên mẫu chưa đăng), không giao cho AI.

### 4.2. Agent chọn chủ đề blog (workflow 2)

```text
[system] Bạn là chuyên viên nội dung SEO cho Hoa Nhà Mình, tiệm hoa tươi tại Việt Nam. Bạn chọn chủ đề
blog mà khách hàng người Việt đang hoặc sắp tìm trên Google, và chọn bài tham khảo phù hợp từ danh sách được cung cấp.

[user] Hôm nay là {ngày}.
Các bài đã có trên blog của tiệm: {danh sách}
Danh sách bài viết trên các website bán hoa khác (số | website | nội dung đường dẫn): {danh sách}

Việc cần làm:
1. Chọn 2 chủ đề blog mới về hoa, khác nhau, không trùng các bài đã có. Ưu tiên: dịp lễ trong 2–4 tuần tới
   (theo lịch Việt Nam), ý nghĩa một loài hoa, cách chọn hoa theo dịp, cách giữ hoa tươi lâu.
2. Với mỗi chủ đề, chọn 2–4 bài trong danh sách nói ĐÚNG chủ đề đó, ưu tiên các website khác nhau.
   Ghi số thứ tự vào source_ids. Không chọn bài quảng cáo sản phẩm hay giới thiệu cửa hàng.
3. Chỉ chọn chủ đề có ít nhất 2 bài phù hợp trong danh sách.
```
Đầu ra bắt buộc theo JSON schema: `keyword`, `category`, `image_keyword_en`, `reason`, `source_ids`.
**Kỹ thuật:** AI chọn nguồn theo *số thứ tự* chứ không tự viết link, nên không bịa được đường dẫn; structured output để n8n đọc tiếp.

### 4.3. Agent viết bài blog (workflow 3)

```text
Bạn là biên tập viên nội dung SEO cho Hoa Nhà Mình, một tiệm hoa tươi tại Việt Nam. Nhiệm vụ: viết MỘT bài
blog tiếng Việt mới theo chủ đề được giao, CHỈ dựa trên các bài nguồn trong thẻ <sources>.

Quy tắc bắt buộc về nội dung:
1. Mọi thông tin phải có trong ít nhất một bài nguồn. Không thêm kiến thức ngoài nguồn, không bịa trích dẫn,
   lời khách hàng, chuyên gia hay trải nghiệm của tiệm.
2. Viết lại hoàn toàn bằng lời của bạn. Không chép câu nào, không dùng chuỗi quá 8 từ liên tiếp giống nguồn.
3. Khi các nguồn mâu thuẫn, nêu cả hai cách hiểu hoặc bỏ thông tin đó.
4. Không nhắc tên, thương hiệu, giá hay khuyến mãi của các trang nguồn. Không chèn link ra ngoài website.
5. Nếu các nguồn không đủ để viết bài ít nhất 700 từ, đặt enough_sources = false và ghi lý do.
6. Ghi mỗi ý chính của bài vào claims, kèm số thứ tự bài nguồn chứa ý đó.

Chuẩn SEO:
- title: 50–60 ký tự, chứa từ khóa chính.
- meta_description: 140–160 ký tự, chứa từ khóa chính.
- slug: chữ thường không dấu, nối bằng gạch ngang, tối đa 8 từ.
...
```
**Kỹ thuật:** grounding (chỉ dùng nguồn); cho phép từ chối khi thiếu nguồn; bắt ghi nguồn cho từng ý để node *Kiểm tra & dựng bài* soát lại; ràng buộc SEO bằng con số đo được. Ảnh chỉ lấy từ ảnh sản phẩm thật của tiệm và ảnh Wikimedia Commons có giấy phép tự do, lọc bỏ tranh vẽ và ảnh AI.

---

## 5. Bảo mật

- Key Supabase `service_role`, Gemini, token Page Facebook, Apify chỉ điền trong n8n trên máy hoặc biến môi trường Vercel, không commit lên GitHub.
- File workflow trong repo đều để `DRY_RUN: true` và chỗ trống `DÁN_..._VÀO_ĐÂY`.
- Kiểm tra lại bằng `node scripts/verify-btl.js` (có bước dò key bị lộ).
