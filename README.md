# Trạm AI Thực Chiến, Git Library

Kho repo, skill và giáo trình AI thực chiến của SPART AI (Smart Partner AI).
Website tĩnh, không backend, không cần build. Trang chủ là `index.html` (trưng bày video), thư viện nằm ở `thu-vien.html`.

Trang live: https://tramaithucchien.vercel.app

## Nội dung

- **Thư Viện Git**: hơn 1.100 repo GitHub chọn lọc, kèm bài review chấm điểm theo 8 tiêu chí.
- **Thư Viện Claude**: thư viện Claude cơ bản theo ngành nghề, prompt và skill.
- **Skill Edit Video**: thư viện 101+ phong cách video và repo edit video mã nguồn mở.
- **Thư Viện YouTube**: giáo trình làm YouTube (Skool OBF) và giáo trình viết kịch bản chuyên gia.
- **Skill & Agent**: danh mục skill và agent trong Combo Skill, chỉ có phần giới thiệu.
- **Blog**: bài hướng dẫn, đánh giá công cụ và quy trình dùng AI.
- **Giới Thiệu**: giới thiệu SPART AI, Văn phòng AI và đội ngũ sáng lập.

## Chạy local

Không cần cài dependency. Chỉ cần một static server trỏ vào thư mục này.

```bash
# Cách 1: Python
python3 -m http.server 8000

# Cách 2: Node
npx serve .

# Cách 3: VS Code, extension Live Server, chuột phải index.html, Open with Live Server
```

Mở trình duyệt tại `http://localhost:8000`.

## Deploy

Đây là website tĩnh. Deploy bằng cách đưa toàn bộ thư mục này lên bất kỳ static host nào:

- **Vercel**: `vercel deploy --prod` trong thư mục này, hoặc import repo trên vercel.com.
- **Netlify**: kéo thả thư mục vào Netlify Drop, hoặc nối repo rồi deploy.
- **GitHub Pages**: bật Pages cho repo, chọn branch chính, thư mục gốc `/`.

## Cấu trúc

```
index.html                  Trang chủ, trưng bày video. Thêm video: xem mảng VIDEO cuối file
assets/video-style/         Video và ảnh bìa của trang chủ
thu-vien.html               Thư viện (SPA, toàn bộ giao diện và dữ liệu repo)
assets/
  reviews-data.js           File nguồn của bài review (1.115 repo, chấm điểm 8 tiêu chí), trang không tải file này
  reviews-index.js          Danh sách repo có bài review, sinh từ reviews-data.js
  reviews/                  Từng bài review, sinh từ reviews-data.js, chỉ tải khi mở trang chi tiết
  claude-data.js            Dữ liệu Thư Viện Claude (ngành nghề, prompt, skill)
  experts-data.js           Dữ liệu giáo trình viết kịch bản chuyên gia
  obf-data.js               Dữ liệu giáo trình YouTube Skool OBF
  i18n.js / i18n-en.js      Engine và từ điển dịch VI/EN
  i18n-data-en.js           Từ điển dịch cho dữ liệu (repo, bài học, skill)
  kho.js / kho.css          Giao diện tab Skill & Agent và tab Blog
  skills-data.js, skills/   Danh mục và ảnh bìa skill, agent
  blog-data.js, blog/       Danh sách bài viết và nội dung từng bài (.md), chỉ tải khi mở
  orbital-sphere.js         Quả cầu hạt hero (WebGL / canvas 2D dự phòng)
  three.min.js              Thư viện three.js (vendor local, không dùng CDN)
  covers/                   Ảnh bìa repo (1200x600)
  covers-fixed/             Ảnh bìa repo vẽ lại cho các repo tên dài bị cắt chữ
  repos/                    Ảnh bìa OG gốc của repo
  experts/                  Ảnh minh họa giáo trình viết kịch bản
  obf/                      Ảnh minh họa giáo trình OBF
  posters/                  Poster video
  spart-ai-mark.jpg         Logo SPART AI (biểu tượng)
  spart-ai-logo.jpg         Logo SPART AI (đầy đủ)
  tra-da.jpg                Ảnh trà đá (mục Mời trà đá)
  vietqr-tra-da.png         Mã VietQR ủng hộ (không nằm trong repo)
  van-phong-ai-poster.jpg   Poster video Văn phòng AI
  favicon-32.png, favicon-192.png, apple-touch-icon.png   Icon của trang
  og-cover.jpg              Ảnh xem trước khi chia sẻ link (1200x630)
```

Sau khi sửa `assets/reviews-data.js`, chạy `node tools/split-reviews.js` để sinh lại
`reviews-index.js` và thư mục `reviews/`, rồi commit cả các file được sinh ra.

Dữ liệu repo và review lấy từ GitHub API và README thật, chấm điểm theo khung mẫu 8 tiêu chí.
Số liệu tổng (tổng repo, tổng sao, số chủ đề) được tính trực tiếp từ dữ liệu lúc hiển thị,
không ghi cứng.

## Cập nhật skill và bài blog

Trang sản phẩm của từng skill, agent nằm ở `tools/skills/<slug>.json`. Nhóm việc và thứ tự hiển thị
nằm ở `tools/skills/_danh-muc.json`, ảnh bìa ở `assets/skills/<slug>.webp`. Sửa xong thì chạy:

```bash
python3 tools/build_skills.py
```

Lệnh này báo lỗi nếu thiếu mục, rồi ghi đè `skills-data.js`. Các bước cài chung cho từng công cụ AI
nằm trong `kho.js`. Repo này công khai nên không đưa nội dung skill hay link tải vào đây.

Bài blog lấy từ repo `agentskills-vn-baseline`. Khi bên đó có bài mới, chạy:

```bash
pip install pillow
python3 tools/import_agentskills.py ../agentskills-vn-baseline
```

Lệnh này ghi đè `blog-data.js` và các file `blog/*.md`.

## Lưu ý về dữ liệu nhạy cảm

Repo này là bản công khai phục vụ truy cập, nghiên cứu và kiểm định mã nguồn.
Số tài khoản ngân hàng và ảnh mã VietQR (`assets/vietqr-tra-da.png`) trong mục Mời trà đá
không nằm trong repo. Khi thiếu ảnh này, trang tự ẩn khung mã và thông tin chuyển khoản.
Bản deploy riêng có thể thêm ảnh vào đúng đường dẫn trên để hiện lại mã.

## Giấy phép

Nội dung giáo trình và bài review thuộc SPART AI. Các repo được liệt kê giữ nguyên
giấy phép mã nguồn mở của từng repo gốc trên GitHub.
