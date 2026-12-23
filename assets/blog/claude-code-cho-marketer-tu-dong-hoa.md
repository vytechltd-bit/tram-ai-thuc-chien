> **Tóm tắt nhanh (TL;DR):** Đừng để cái tên "Code" hay màn hình dòng lệnh màu đen đánh lừa bạn. Claude Code về bản chất là một **trợ lý AI có tay chân và máy tính riêng** – có khả năng tự mở tệp, duyệt thư mục, chạy ứng dụng và cắm vào Gmail/Google Drive để làm việc từ đầu đến cuối mà bạn không cần chạm vào chuột. Bài viết này hướng dẫn người làm marketing và kinh doanh làm chủ công cụ này thông qua thang 4 cấp tự động hóa.

---

## Claude Chat Thông Thường Khác Gì Claude Code?

Hãy tưởng tượng sự khác biệt nhân sự trực quan:
- **Claude Chat trên trình duyệt:** Là một chuyên viên tư vấn ngồi sau quầy kính. Bạn hỏi chiến lược marketing, họ đưa ra bản kế hoạch bằng chữ. Nhưng bạn vẫn phải tự tay mở máy tính, tạo thư mục, thiết kế ảnh và gửi email.
- **Claude Code:** Vẫn là bộ não thông minh đó, nhưng được cấp một bàn làm việc, chuột, bàn phím và quyền truy cập vào các công cụ văn phòng. Bạn nói: *"Hãy phân tích 50 đối thủ trong file này, tạo 10 mẫu nội dung và lưu vào thư mục dự án"*, nó sẽ tự tay tạo tệp, lưu trữ và hoàn thành báo cáo.

---

## 3 Thiết Lập Bắt Buộc Trước Khi Thao Tác

Giao diện các ứng dụng AI có thể thay đổi liên tục, nhưng 3 nguyên tắc nền tảng này không bao giờ thay đổi:

1. **Luôn chọn Tab Code (không gõ ở Tab Chat):**  
   Lỗi phổ biến nhất của người mới là đặt câu hỏi ở tab Chat rồi thắc mắc vì sao AI không tạo được tệp tin trên máy tính. Chỉ ở tab Code, quyền tương tác với hệ thống tệp mới được kích hoạt.
2. **Khởi tạo thư mục làm việc chuyên biệt (Workspace):**  
   Tạo một thư mục riêng biệt (ví dụ: `D:/marketing-tu-dong-hoa`). Mọi dữ liệu, tệp xuất bản và script mà tác nhân tạo ra sẽ được cô lập an toàn trong phạm vi thư mục này.
3. **Cấu hình quyền ở chế độ Auto Mode:**  
   Giao diện cung cấp 5 chế độ phân quyền: *Manual* (hỏi liên tục sau mỗi thao tác), *Accept Edits* (chỉ cho sửa, không cho tạo mới), *Plan* (chỉ lập kế hoạch), *Bypass* (bỏ qua mọi kiểm soát - cực kỳ rủi ro) và **Auto Mode**.  
   *Hãy chọn Auto Mode*: Tác nhân sẽ tự động xử lý các thao tác an toàn và chỉ dừng lại xin phép khi có thao tác ảnh hưởng lớn đến hệ thống.

---

## 3 Lệnh CLI "Sinh Tử" Cần Nằm Lòng

Khi gõ dấu gạch chéo `/`, bạn sẽ thấy hàng chục câu lệnh. Với người làm kinh doanh và tiếp thị, chỉ cần ghi nhớ đúng 3 lệnh sau:

```text
1. /usage       -> Hiển thị dung lượng token đã sử dụng trong cửa sổ 5 giờ.
2. Phím Escape  -> Ngắt khẩn cấp ngay lập tức khi thấy tác nhân đi chệch hướng.
3. /loop        -> Thiết lập chu kỳ lặp lại tự động một công việc trên máy trạm.
```

> [!TIP]
> **Bí quyết tiết kiệm hạn mức:** Cuộc trò chuyện càng dài, bạn đốt token càng nhanh vì mỗi lần bạn nhập prompt mới, mô hình phải đọc lại toàn bộ lịch sử từ đầu. Sau khi hoàn thành xong một đầu việc, hãy mở một phiên trò chuyện mới để vừa tiết kiệm chi phí, vừa giữ cho AI sự tỉnh táo cao nhất.

---

## Thang 4 Cấp Tự Động Hóa: Prompt -> Skill -> Loop -> Routine

```mermaid
graph TD
    A["Cấp 1: Prompt (Lệnh thủ công từng lần)"] --> B["Cấp 2: Skill (Gói quy trình thành lệnh /)"]
    B --> C["Cấp 3: Loop (Lặp lại tự động khi máy bật)"]
    C --> D["Cấp 4: Routine (Chạy ngầm 24/7 trên Cloud Anthropic)"]
```

### Cấp 1: Câu lệnh thủ công (Prompt)
Bạn gõ từng chỉ thị, ngồi giám sát và điều hướng mô hình từng bước. Đây là giai đoạn bắt buộc để bạn kiểm tra tính khả thi của quy trình mới.

### Cấp 2: Kỹ năng đóng gói (Skill)
Khi bạn nhận thấy mình đang lặp lại một yêu cầu lần thứ hai, hãy ra lệnh cho Claude:  
*"Hãy đóng gói toàn bộ quy trình vừa làm thành một kỹ năng tên là `/viet-bai-seo`, nhận đầu vào là từ khóa chính và đối tượng mục tiêu"*.  
Lần sau, bạn chỉ cần gõ đúng tên skill là toàn bộ quy trình phức tạp sẽ tự động vận hành.

### Cấp 3: Vòng lặp cục bộ (Loop)
Sử dụng lệnh `/loop` để bắt Claude Code tự động chạy lại một Skill theo chu kỳ (ví dụ: cứ 30 phút một lần kiểm tra bảng dữ liệu đơn hàng mới). Điều kiện: Máy tính của bạn phải luôn bật.

### Cấp 4: Tác vụ tự vận hành trên đám mây (Cloud Routine)
Chuyển giao Skill lên hạ tầng máy chủ của Anthropic. Máy tính của bạn tắt, bạn đi ngủ, nhưng hệ thống vẫn tự động thức dậy lúc 6:00 sáng, tổng hợp dữ liệu từ Google Drive, gửi email báo cáo cho ban giám đốc và kích hoạt các kênh truyền thông.

---

## 4 Sai Lầm Kinh Điển Khiến Người Mới Bỏ Cuộc

1. **Để mô hình tự sáng tạo quy trình:** Nếu AI vừa chọn cách làm, vừa thực thi, vừa tự chấm điểm – xác suất sai lệch tích lũy sẽ rất cao. Bạn phải là người cung cấp khung quy trình chuẩn, AI chỉ phụ trách khâu gia công ở giữa.
2. **Không phân biệt được nút thắt cổ chai:** Quán phở nấu được 100 tô/giờ nhưng nhân viên bưng bê chỉ phục vụ được 10 tô/giờ, thì năng lực của cả quán chỉ là 10 tô. Đừng đổ tiền tự động hóa khâu viết content nếu khâu chốt lịch và phản hồi khách hàng đang bị nghẽn (xem thêm giải pháp [Speed-to-lead 60 giây](#/blog/speed-to-lead-phan-hoi-khach-60-giay-ai)).
3. **Kéo dài phiên chat cả ngày:** Khiến context window bị tràn, AI bắt đầu trả lời lẫn lộn và tiêu tốn hạn mức chóng mặt.
4. **Không kiểm tra lại thông tin về chính mình:** AI có thể nhầm lẫn số liệu nội bộ nếu không được cung cấp tài liệu ngữ cảnh chính xác. Hãy duy trì thói quen đọc duyệt bản thảo trước khi gửi đi.

Tham khảo thêm: Nâng cao chất lượng video và nội dung với [Bộ Skill Video Nói Chuyện Hiệu Ứng Cao Cấp](#/skill-agent/dang-2-hieu-ung-cao-cap) và [Codex Cho Người Mới Bắt Đầu](#/blog/codex-cho-nguoi-moi).

---

### Nguồn tham khảo & Đối chiếu kỹ thuật:
- Nguồn: AI 5 Phút
- *Anthropic Documentation on Skills, Connectors and Workspaces.*
- *Tổng hợp thực nghiệm triển khai tại Trạm AI Thực Chiến.*
