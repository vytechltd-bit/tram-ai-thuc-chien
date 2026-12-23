Hãy thử tưởng tượng kịch bản sau: **Tất cả khách hàng tiềm năng gửi yêu cầu báo giá đến công ty bạn đều nhận được email tư vấn cá nhân hóa kèm tệp Proposal PDF chỉ sau đúng 30 giây — ngay cả khi bạn đang ngủ hoặc chưa hề mở hộp thư!**

Nghe có vẻ khó tin hoặc chỉ dành cho những tập đoàn lớn sở hữu đội ngũ lập trình viên hùng hậu? Hoàn toàn không. Với sự trợ giúp của nền tảng tự động hóa no-code **Make.com (trước đây là Integromat)** kết hợp cùng các mô hình trí tuệ nhân tạo (Make AI Toolkit / OpenAI / Claude), bạn có thể tự tay xây dựng cỗ máy này chỉ trong vòng 15 phút.

---

## 1. Nỗi Đau Lớn Trong Khâu Bán Hàng: Tốc Độ & Chất Lượng Phản Hồi

Trong hành trình mua sắm hiện đại, thời điểm khách hàng bấm gửi email yêu cầu tư vấn hay báo giá chính là thời điểm **nhu cầu mua hàng đang đạt đỉnh cao nhất (Peak of Intent)**.

* **Thực trạng đáng báo động:** Theo khảo sát của *Superhuman*, có tới **89% khách hàng kỳ vọng nhận được phản hồi trong vòng 1 giờ**. Thế nhưng, thời gian phản hồi trung bình của các doanh nghiệp vừa và nhỏ tại Việt Nam lại lên tới **12 - 24 giờ**.
* **Cái giá phải trả:** Khi bạn mở hòm thư để gõ câu trả lời, khách hàng đã đọc báo giá của đối thủ, liên hệ tư vấn và thậm chí đã chuyển khoản đặt cọc xong xuôi. Bạn không chỉ mất một đơn hàng, bạn mất toàn bộ giá trị vòng đời của khách hàng đó.
* **Bài toán chất lượng:** Không phải email nào cũng có giá trị như nhau. Có người hỏi giá vu vơ, có người cần đào tạo doanh nghiệp lớn, có người cần khóa lẻ. Việc nhân viên sales phải ngồi đọc và gõ tay từng thư khiến họ kiệt sức và không còn thời gian chăm sóc những khách hàng VIP thực sự.

---

## 2. Kiến Trúc Luồng Tự Động Hóa 4 Bước Trên Make.com

Quy trình tự động hóa của chúng ta gồm 4 module liên hoàn, hoạt động 24/7 không cần can thiệp thủ công:

```mermaid
flowchart LR
    A["Gmail (Watch Emails)"] --> B["Make AI (Phân loại & Trích xuất)"]
    B --> C["Google Sheets (Log thông tin CRM)"]
    C --> D["Router (Rẽ nhánh nhu cầu)"]
    D --> E["Google Drive (Tải Proposal PDF)"]
    E --> F["Gmail (Gửi phản hồi cá nhân hóa)"]
```

---

## 3. Hướng Dẫn Thiết Lập Từng Bước Chi Tiết

### Bước 1: Thiết Lập Module Gmail (Watch Emails) Lắng Nghe Hộp Thư
1. Tạo một Scenario mới trên Make.com, thêm module **Gmail -> Watch Emails**.
2. Thư mục chọn: `/INBOX`.
3. **Cú pháp bộ lọc nâng cao (Query):** Để tránh quét nhầm các email quảng cáo, hãy dán công thức sau vào trường Query:
   ```text
   in:inbox newer_than:7d (tư vấn OR "báo giá" OR "proposal" OR hợp đồng OR "chi phí") -from:me -from:noreply
   ```
4. Chọn mốc bắt đầu quét: *From now on* (chỉ áp dụng cho email mới đến từ thời điểm kích hoạt).

### Bước 2: Dùng Make AI Toolkit Để Phân Loại Khách Hàng Thông Minh
1. Thêm module **Make AI Toolkit -> Categorize text**.
2. **Model:** Chọn `Medium (GPT OSS 120B)` hoặc kết nối API OpenAI GPT-4o-mini / Claude 3.5 Haiku để tối ưu chi phí.
3. **Nội dung cần phân tích (Text to categorize):** Chọn trường `Text content` từ module Gmail ở Bước 1.
4. **Định nghĩa các nhóm nhu cầu (Categories):**
   * *Nhom_1_AI_Productivity:* Khách hàng hỏi về đào tạo AI, tối ưu hiệu suất làm việc.
   * *Nhom_2_Automation_Agent:* Doanh nghiệp muốn xây dựng AI Agent, tự động hóa quy trình.
   * *Nhom_3_Tong_Hop:* Khách hàng cần gói giải pháp toàn diện.
5. Bật tùy chọn `Return an explanation for the categorization = Yes` để AI giải thích lý do xếp nhóm.

### Bước 3: Ghi Nhận Dữ Liệu Tự Động Vào Google Sheets
1. Thêm module **Google Sheets -> Add a Row**.
2. Gán các trường tự động:
   * Cột A (Họ tên): Lấy từ `Sender name`.
   * Cột B (Email): Lấy từ `Sender email address`.
   * Cột C (Phân loại): Lấy kết quả từ `Categories[]`.
   * Cột D (Thời gian nhận): Lấy từ `Date`.
   * Cột E (Trạng thái): Mặc định ghi `Chờ gửi phản hồi`.

### Bước 4: Thiết Lập Router Rẽ Nhánh & Gửi Kèm Proposal Tương Ứng
1. Thêm module **Router** để tách thành 3 nhánh tương ứng với 3 nhóm khách hàng.
2. Tại mỗi nhánh, thiết lập Filter: Điều kiện là `Categories[]` bằng với tên nhóm.
3. Trước khi gửi email, chèn module **Google Drive -> Download a file**: Nhập `File ID` của bản Proposal PDF tương ứng lưu trên Drive (ví dụ: Proposal khóa AI, Brochure dịch vụ Agent).
4. Thêm module **Gmail -> Send an email**:
   * **To:** `Sender email address`.
   * **Subject:** `[Trạm AI Thực Chiến] Báo giá & Giải pháp theo yêu cầu của anh/chị {{Sender name}}`.
   * **Content:** Chèn lời chào cá nhân hóa, tóm tắt nhu cầu của khách hàng và mời đọc tài liệu đính kèm.
   * **Attachments:** Gán tệp tải về từ module Google Drive.
5. Thêm module **Google Sheets -> Update a Row** để chuyển trạng thái thành `Đã gửi báo giá thành công (30s)`.

---

## 🎁 Quà Tặng: Tải File Blueprint Kịch Bản (.json) & 5 Prompt Phân Loại

Bạn không cần phải tự kéo thả từng module từ đầu! Đội ngũ Trạm AI Thực Chiến đã xuất sẵn file cấu hình hoàn chỉnh:

> ### 📂 TRỌN BỘ TÀI NGUYÊN TRIỂN KHAI MAKE AI EMAIL:
> 1. **File Blueprint Make.com (.json):** Chỉ cần tải về và chọn *"Import Blueprint"*, toàn bộ sơ đồ 4 bước sẽ hiện ra ngay lập tức.
> 2. **5 Prompt Phân Loại & Soạn Thảo Email Bán Hàng:** Giúp AI nhận diện chính xác 99% ý định của khách hàng dù họ hành văn lủng củng.
> 3. **Template Google Sheets Quản Lý Lead:** Được định dạng sẵn cột và công thức tính tỷ lệ chuyển đổi.
> 
> 👉 **Nhận tài nguyên miễn phí:** Nhắn [Zalo Trạm AI Thực Chiến](https://zalo.me/0968126922) để nhận.

---

## Đề Xuất Đọc Thêm:
* [Phân Biệt AI Workflow Và AI Agents Thực Chiến 2026](#/blog/phan-biet-ai-workflow-va-ai-agents-thuc-chien)
* [Đột Phá Hiệu Suất Sales Với Julius AI](#/blog/hieu-suat-sales-voi-julius-ai)
