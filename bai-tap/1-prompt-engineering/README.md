# 1. AI Prompt Engineering – Hoa Nhà Mình

Phần này gồm hai nhóm prompt:

- **A. Prompt dùng để xây website** (giao việc cho Claude Code viết code): trích nguyên văn từ lịch sử làm việc, sắp theo từng giai đoạn của dự án.
- **B. Prompt dùng trong AI Agent n8n** (prompt hệ thống gửi cho Gemini trong workflow): trích từ các file workflow trong thư mục [`n8n-workflows/`](n8n-workflows/).

Cuối tài liệu là **C. Khung viết prompt** nhóm rút ra sau quá trình làm.

- Website: https://tiemhoanhaminh.vercel.app
- Công cụ AI: Claude Code (viết code, chạy skill), Gemini (viết nội dung trong n8n), n8n chạy trên máy (`localhost:5678`)

---

## A. Prompt xây website (Claude Code)

### A1. Prompt đặc tả dài (dùng cho thay đổi lớn)

Với thay đổi lớn, nhóm viết prompt theo cấu trúc: **bối cảnh → vấn đề → mục tiêu → ràng buộc → tiêu chí hoàn thành**. Dưới đây là 3 prompt tiêu biểu (rút gọn phần lặp lại).

#### Prompt 1 – Chuyển dữ liệu sản phẩm từ localStorage sang Supabase

```text
Hãy đọc và phân tích toàn bộ source code hiện tại trước khi sửa. Đặc biệt kiểm tra các file liên quan
đến dữ liệu sản phẩm như: admin.html, san-pham.html, js/data.js, js/store.js, js/app.js,
js/site-config.js, js/site-settings.js và các file khác liên quan đến product, admin, cart, search,
category và product detail.

VẤN ĐỀ HIỆN TẠI
Website hiện đang lưu dữ liệu sản phẩm bằng localStorage. Điều này khiến dữ liệu không đồng bộ giữa
các thiết bị. Ví dụ: tôi thêm sản phẩm mới trên máy tính qua trang Admin, máy tính thấy sản phẩm mới
nhưng điện thoại thì không. Nguyên nhân là localStorage của máy tính và điện thoại là hai storage khác nhau.

MỤC TIÊU
Chuyển hệ thống quản lý sản phẩm từ localStorage → Supabase PostgreSQL, để kiến trúc trở thành
Admin → Supabase Database → Website, và Desktop / Mobile / Tablet cùng đọc dữ liệu từ Supabase.

YÊU CẦU QUAN TRỌNG
1. KHÔNG ĐƯỢC PHÁ GIAO DIỆN HIỆN TẠI. Không redesign. Không thay đổi layout, responsive, màu sắc,
   font, header, footer, navigation, card sản phẩm, product detail, cart, animation.
   Chỉ thay đổi tầng DATA / STORAGE.
...
```

**Kỹ thuật dùng:** chỉ rõ file cần đọc trước, nêu nguyên nhân gốc, vẽ kiến trúc mong muốn bằng mũi tên, liệt kê những thứ *không được* đổi.
**Kết quả:** commit `Migrate sản phẩm từ localStorage sang Supabase PostgreSQL`, file [`supabase-setup.sql`](../../supabase-setup.sql).

#### Prompt 2 – Xây lại logic nghiệp vụ mua hàng

```text
Tôi đang phát triển website bán hoa "HOA NHÀ MÌNH".
Hãy đọc toàn bộ source code hiện tại trước khi chỉnh sửa và xây dựng lại logic nghiệp vụ theo đặc tả dưới đây.
Mục tiêu là xây dựng một website bán hoa có quy trình mua hàng đơn giản, giảm tối đa rào cản cho khách hàng.

I. NGUYÊN TẮC NGHIỆP VỤ CỐT LÕI
Website có 3 nhóm hành động:
1. Xem sản phẩm → KHÔNG cần đăng nhập.
2. Đặt hàng trực tiếp → KHÔNG cần đăng nhập.
3. Thêm vào giỏ hàng hoặc thêm vào yêu thích → CẦN đăng nhập.
Đây là quy tắc nghiệp vụ bắt buộc.

II. LUỒNG 1 — KHÁCH HÀNG XEM HOA
Trang chủ → Danh mục hoa → Danh sách sản phẩm → Chi tiết sản phẩm   (KHÔNG CẦN ĐĂNG NHẬP)

III. LUỒNG 2 — ĐẶT HÀNG TRỰC TIẾP KHÔNG CẦN ĐĂNG NHẬP
Chi tiết sản phẩm → Đặt hoa → Form thông tin đặt hàng → Khách điền thông tin → Xác nhận đơn → Tạo đơn
...
```

**Kỹ thuật dùng:** chia đặc tả thành nguyên tắc + từng luồng người dùng, mỗi luồng vẽ thành sơ đồ bước.

#### Prompt 3 – Chính sách thanh toán đặt cọc

```text
Tôi muốn điều chỉnh lại toàn bộ BUSINESS LOGIC về chính sách mua hàng và thanh toán cho website
"HOA NHÀ MÌNH". Hãy đọc toàn bộ source code hiện tại trước khi sửa. Không tự ý redesign website.

1. CHÍNH SÁCH THANH TOÁN MỚI
Khách đặt hoa → cọc tối thiểu 50% giá trị hoa → thanh toán phí vận chuyển trước → tiệm chuẩn bị và
giao hoa → khách nhận hoa → thanh toán phần tiền hoa còn lại.

Ví dụ:
Tiền hoa: 800.000đ | Cọc 50%: 400.000đ | Phí ship: 40.000đ
Thanh toán trước: 400.000đ + 40.000đ = 440.000đ
Khi nhận hoa: 400.000đ tiền hoa còn lại

2. CÔNG THỨC TÍNH TIỀN
flowerSubtotal = tổng giá sản phẩm × số lượng
depositAmount  = flowerSubtotal × 50%
...
```

**Kỹ thuật dùng:** cho ví dụ số cụ thể (few-shot) và công thức đặt tên biến, để AI không hiểu sai phí ship có nằm trong tiền cọc hay không.

### A2. Prompt ngắn theo từng tính năng

Phần lớn công việc hằng ngày dùng prompt ngắn, mỗi prompt một việc. Một số prompt tiêu biểu theo thứ tự thời gian:

| Ngày | Prompt (nguyên văn) | Kết quả trên web |
|---|---|---|
| 18/09 | Thêm nhanh phụ phần menu: Sản phẩm có nhánh phụ bó hoa, giỏ hoa. Lúc di chuột vào chữ "sản phẩm" trên thanh menu nó sẽ thả xuống 2 block "hoa bó" và "giỏ hoa" | Menu thả xuống |
| 18/09 | hình ảnh (hero banner, sản phẩm hoa) trên giao diện điện thoại và desktop không giống nhau, phiên bản điện thoại bị cũ không cập nhật cái mới nhất, hãy fix lại | Đồng bộ ảnh mobile/desktop |
| 18/09 | đã hiện đầy đủ, nhưng load vẫn hơi lâu, hãy sửa lại là hiện 10 sản phẩm 1 lượt và chia làm nhiều trang | Phân trang sản phẩm |
| 18/09 | dán cái này vào code web để GA4 thu thập thông tin `<!-- Google tag (gtag.js) --> …` | Gắn Google Analytics 4 |
| 19/09 | thiết kế thêm bộ lọc sản phẩm, và chọn từ A→Z cho các cột ở phần sản phẩm trong trang quản lí của admin | Bộ lọc, sắp xếp trong admin |
| 19/09 | phần thứ tự … bó hoa có số thứ tự 1 thì xếp đầu tiên, số 2 xếp thứ 2, 2 bó hoa cùng số thì cái nào có tên theo ABC trước thì xếp trước | Sắp xếp theo `sortOrder` |
| 19/09 | thiết kế 1 banner đặt hoa theo yêu cầu có gắn contact zalo chuyển hướng, trên trang chủ dưới hero banner | Banner Zalo |
| 28/09 | xóa toàn bộ trang giỏ hàng, mỗi sản phẩm chỉ hiện đặt hàng ngay và điều hướng đến zalo, không có trang thanh toán, vẫn giữ trang chi tiết sản phẩm | Chuyển sang chốt đơn qua Zalo |
| 30/09 | hãy làm đi, đảm bảo không ảnh hưởng đến phần khác và số lượng sản phẩm không bị mất | Tối ưu tốc độ tải trang |
| 04/10 | sửa lại mô tả trang cho phù hợp vì đây là tiệm hoa online ở Hà Nội, bán những bó hoa không phải hoa cắm bình | SEO tiêu đề/mô tả |
| 04/10 | thiết kế thêm một nút điều hướng đến trang web mới theo chủ đề ngày 20/10, tone màu hồng, nữ tính, có các banner để tôi thêm thiết kế chỉnh sửa ở trang admin, trong trang đó hiển thị sản phẩm hoa theo dịp 20/10 | Trang Hoa 20/10 |
| 04/10 | thiết kế một pop-up thông báo về hoa chúc mừng ngày 20/10, thiết kế nữ tính và có điều hướng đến trang hoa 20/10 | Pop-up 20/10 |
| 12/10 | tôi muốn phần thẻ sản phẩm này, click vào full thẻ đó sẽ điều hướng, không chỉ điều hướng ở phần chữ | Thẻ sản phẩm bấm được toàn bộ |
| 30/10 | tôi muốn thêm 1 trang trên web để xem video tiktok của kênh, trang đó hiển thị video ngắn và gắn sản phẩm hoa tương ứng | Trang Góc video |
| 02/11 | tôi muốn kiểu transition tất cả video theo hàng ngang, lướt qua trái phải để xem, video được phát là video chính giữa kích thước to nhất, 4 video chờ nằm 2 bên nhỏ hơn, hiệu ứng blur làm mờ, vẫn giữ nút xem thêm hoa dưới mỗi video | Carousel video |
| 02/11 | có thể phát triển thêm tính năng camera AI khi ấn vào nút sẽ chụp ảnh sản phẩm hoa trên màn hình và ra những sản phẩm hoa tương tự có trong web → có cách nào để không mất phí không | Quét hoa bằng AI chạy trong trình duyệt (DINOv2) |
| 02/11 | làm sao để mỗi video phát thì là địa chỉ trang của video đó, để xuất hiện trên phần video ngắn tìm kiếm của Google | `video.html?id=…`, VideoObject schema, sitemap video |

### A3. Prompt dùng AI Skills

```text
Dùng skill product-marketing để tạo product marketing context cho website Hoa Nhà Mình
(tiệm hoa tươi handmade ở Hoàng Mai, Hà Nội). Hãy hỏi tôi từng câu một.
```

Sau đó nhóm trả lời từng câu (khách hàng mục tiêu, mô hình phễu, giọng thương hiệu, đối thủ, mục tiêu KPI 20/09–30/10/2026). Kết quả là file [`product-marketing-context.md`](../2-ai-skills/product-marketing-context.md), các skill khác đọc file này trước khi làm việc.

```text
chỉ ra 10 skill có thể ứng dụng cho web tiệm hoa nhà mình
Chạy skill cro
tiếp tục skill cho dự án, bây giờ không cần mỗi website nữa mà cho dự án hoa nhà mình
```

Chi tiết bộ skill ở [phần 2](../2-ai-skills/README.md).

### A4. Prompt xây AI Agent n8n

```text
bây giờ tôi muốn làm workflow cho AI agent lên content lấy ảnh trong Supabase để đăng bài trên trang Facebook
```

```text
kết nối với n8n, tạo workflow tạo bài viết blog trên website chuẩn SEO, nội dung lấy từ các bài blog
website bán hoa khác, không tự bịa nội dung, lấy hình ảnh thật, không tạo ảnh AI, đề xuất thêm các tính năng để phát triển wf
→ đổi model viết bài thấp hơn để ít tốn token
→ mỗi ngày lúc 7h sáng tự đề xuất 2 chủ đề để viết bài, sau khi chạy wf thì đăng bài và gửi gmail để báo cáo
  đã đăng bài như nào, cuối ngày báo cáo đã bao nhiêu người truy cập
→ thay bằng gemini vì tôi không lấy được api claude
```

```text
bây giờ nghĩ cách làm sao để n8n có thể vào tiktok lấy video hằng ngày và up lên web
→ giờ làm tiếp ứng dụng n8n cho SEO đi → tôi muốn làm luôn vào wf đã có sẵn
```

---

## B. Prompt trong AI Agent n8n

| # | Workflow | File | AI | Việc làm |
|---|---|---|---|---|
| 1 | **Hoa Nhà Mình – AI đăng bài Facebook** (link thầy yêu cầu: `localhost:5678/workflow/HPoMvrdMqICwjDiH`) | [01-ai-dang-bai-facebook.json](n8n-workflows/01-ai-dang-bai-facebook.json) | Gemini Vision | 11h mỗi ngày chọn 1 mẫu hoa chưa đăng trên Supabase, nhìn ảnh, viết bài, đăng lên Page, ghi nhật ký `fb_posts` |
| 2 | Blog tự động – 7h viết & đăng 2 bài, 22h báo cáo truy cập | [02-blog-tu-dong-hang-ngay.json](n8n-workflows/02-blog-tu-dong-hang-ngay.json) | Gemini | Đề xuất 2 chủ đề từ sitemap web hoa khác, gọi workflow con viết bài, gửi Gmail báo cáo |
| 3 | Blog – lõi viết bài từ nguồn (workflow con) | [03-blog-loi-viet-bai.json](n8n-workflows/03-blog-loi-viet-bai.json) | Gemini | Đọc bài nguồn, lấy ảnh thật (ảnh sản phẩm + Wikimedia có giấy phép), viết bài chuẩn SEO, kiểm tra trích nguồn |
| 4 | Blog SEO – form nhập link và duyệt tay | [04-blog-seo-duyet-tay.json](n8n-workflows/04-blog-seo-duyet-tay.json) | Gemini (gọi workflow 03) | Bản chạy tay: dán link nguồn, xem trước rồi mới đăng |
| 5 | Blog – kiểm tra kết nối Gemini | [05-blog-kiem-tra-gemini.json](n8n-workflows/05-blog-kiem-tra-gemini.json) | Gemini | Kiểm tra key và model |
| 6 | Tự động lấy video TikTok + SEO | [06-tiktok-video-tu-dong-seo.json](n8n-workflows/06-tiktok-video-tu-dong-seo.json) | – | Lấy video mới của kênh qua Apify, lưu Supabase, trang Góc video tự cập nhật |
| 7 | Thêm video TikTok bằng tay | [07-tiktok-them-video-tay.json](n8n-workflows/07-tiktok-them-video-tay.json) | – | Nhập link video và mã sản phẩm |

> Tất cả key (Supabase service_role, Gemini, Facebook Page token, Apify) đã được thay bằng chỗ trống `DÁN_..._VÀO_ĐÂY` trước khi đưa lên GitHub. Cách import và điền key: [HUONG-DAN-FB-AUTOPOST.md](n8n-workflows/HUONG-DAN-FB-AUTOPOST.md).

### B1. Prompt agent đăng bài Facebook (node *Chọn mẫu hoa* → *Gemini viết bài*)

Prompt được ghép tự động từ dữ liệu sản phẩm trên Supabase, gửi kèm ảnh bó hoa cho Gemini:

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

**Kỹ thuật:** gán vai trò, cung cấp dữ liệu thật làm nguồn duy nhất (chống bịa), quy định giọng văn bằng từ khoá thương hiệu, giới hạn độ dài và định dạng đầu ra, để hệ thống (không phải AI) chèn link.

### B2. Prompt agent chọn chủ đề blog (workflow 02)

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

Đầu ra bắt buộc theo JSON schema (`keyword`, `category`, `image_keyword_en`, `reason`, `source_ids`).
**Kỹ thuật:** AI chọn nguồn *theo số thứ tự* chứ không tự viết link, nên không thể bịa đường dẫn; dùng structured output để n8n đọc được kết quả.

### B3. Prompt agent viết bài blog (workflow 03)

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

**Kỹ thuật:** grounding (chỉ dùng nguồn), cho phép AI từ chối khi thiếu nguồn, bắt AI ghi nguồn cho từng ý (claims) để kiểm tra được, ràng buộc SEO bằng con số đo được. Ảnh chỉ lấy từ ảnh sản phẩm thật của tiệm và ảnh Wikimedia Commons có giấy phép tự do, lọc bỏ tranh vẽ và ảnh AI.

---

## C. Khung viết prompt nhóm rút ra

Prompt đầu dự án thường ngắn ("fix lỗi này", "push github"), AI phải hỏi lại nhiều lần. Về sau nhóm dùng khung sau:

```text
[BỐI CẢNH]   Website/tính năng nào, đang dùng gì (Supabase, Vercel, n8n...).
[VẤN ĐỀ]     Hiện tượng thấy được + ví dụ cụ thể (thiết bị nào, trang nào, số liệu nào).
[MỤC TIÊU]   Kết quả mong muốn, nếu được thì vẽ luồng A → B → C.
[RÀNG BUỘC]  Những gì KHÔNG được đổi (giao diện, dữ liệu, số lượng sản phẩm...).
[DỮ LIỆU]    Chỉ dùng thông tin thật được cung cấp, không bịa số liệu/đánh giá.
[ĐẦU RA]     Định dạng, độ dài, file nào cần sửa, khi nào coi là xong (VD: hiện đủ 90 sản phẩm trên mobile).
```

Bài học:

1. **Bắt AI đọc code trước khi sửa** giảm lỗi phá giao diện.
2. **Nêu điều không được làm** quan trọng ngang điều cần làm.
3. **Ví dụ bằng số** (tiền cọc, số sản phẩm) giúp AI hiểu đúng nghiệp vụ.
4. **Với AI viết nội dung:** chỉ cho dùng dữ liệu thật, cho phép từ chối khi thiếu dữ liệu, để link và giá do hệ thống chèn.
5. **Kiểm tra trên web live** sau mỗi thay đổi, cả mobile lẫn desktop.
