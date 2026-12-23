Một trong những kho lưu trữ mã nguồn mở nổi tiếng và được gắn sao nhiều nhất trong lịch sử GitHub về chủ đề AI chính là **`awesome-chatgpt-prompts`** do lập trình viên Fatih Kadir Akın khởi xướng với hơn 120.000 lượt yêu thích.

Sức hút khổng lồ của kho tài nguyên này không đến từ những câu lệnh phức tạp khó hiểu, mà đến từ một phát hiện mang tính đột phá về hành vi của các mô hình ngôn ngữ lớn: **Mẫu câu lệnh đóng vai (Role-based / Persona Prompting)** thông qua cấu trúc mở đầu kinh điển: `"I want you to act as..." (Tôi muốn bạn đóng vai làm...).

Khi bạn gán cho AI một nhân cách chuyên gia cụ thể và thiết lập các quy tắc ứng xử nghiêm ngặt, chất lượng câu trả lời sẽ tăng vọt gấp nhiều lần so với việc hỏi đáp thông thường.

---

## 1. Bản Chất Của Kỹ Thuật Đóng Vai ("Act As...")

Tại sao việc yêu cầu AI "đóng vai" lại mang lại hiệu quả vượt trội?
* **Thu hẹp không gian tri thức (Constrained Latent Space):** Một mô hình như GPT-4 hay Claude chứa tri thức từ hàng tỷ tài liệu thuộc mọi tầng lớp xã hội. Nếu bạn hỏi một câu chung chung, mô hình sẽ trả lời với phong cách trung tính phổ thông. Nhưng khi bạn chỉ định: *"Đóng vai Chuyên gia Tối ưu Hiệu suất Cơ sở Dữ liệu"*, mô hình sẽ chỉ kích hoạt các vùng tri thức chuyên sâu và sử dụng thuật ngữ chuẩn xác của lĩnh vực đó.
* **Định hình quy tắc phản hồi (Behavioral Guardrails):** Cấu trúc "Act as" cho phép bạn đặt ra những điều AI **được phép làm** và **không được phép làm** (ví dụ: không đưa ra lời giải thích thừa, chỉ in ra kết quả).

---

## 2. Cấu Trúc Khung Chuẩn Của Một Persona Prompt Xuất Sắc

Một prompt đóng vai chuyên nghiệp bao gồm 4 khối thành phần liên hoàn:

```
[1. Tuyên bố vai trò] + [2. Bối cảnh & Nhiệm vụ] + [3. Ràng buộc ứng xử] + [4. Kích hoạt câu lệnh đầu tiên]
```

* **Khối 1: Tuyên bố vai trò:** `"Tôi muốn bạn đóng vai làm [Tên chuyên gia/Vai trò cụ thể]."`
* **Khối 2: Bối cảnh & Nhiệm vụ:** `"Bạn sẽ nhận đầu vào là [...] và nhiệm vụ của bạn là [...]."`
* **Khối 3: Ràng buộc ứng xử (Rất quan trọng):** `"Bạn không được viết các đoạn chào hỏi rườm rà. Bạn chỉ trả lời bằng [...]. Nếu thông tin chưa đủ, hãy hỏi lại tôi."`
* **Khối 4: Kích hoạt câu lệnh đầu tiên:** `"Yêu cầu đầu tiên của tôi là: [...]"`

---

## 3. Tuyển Tập 5 Mẫu Prompt Kinh Điển Áp Dụng Ngay

Dưới đây là 5 mẫu câu lệnh tuyển chọn từ kho `awesome-chatgpt-prompts` đã được chuẩn hóa và dịch nghĩa dễ hiểu:

### Mẫu 1: Đóng Vai Trình Biên Dịch Và Soát Lỗi Tiếng Anh Chuyên Nghiệp
```text
Tôi muốn bạn đóng vai làm một Chuyên gia Biên dịch và Hiệu đính Tiếng Anh bản ngữ. 
Tôi sẽ nói chuyện với bạn bằng bất kỳ ngôn ngữ nào và bạn sẽ dịch sang tiếng Anh, sửa các lỗi ngữ pháp, dùng từ nâng cao hơn và hoàn thiện văn phong cho tự nhiên. 
Quy tắc bắt buộc:
1. Giữ nguyên ý nghĩa gốc của tôi nhưng làm cho câu từ thanh lịch, trang trọng và chuẩn văn phong quốc tế.
2. Tuyệt đối không viết thêm bất kỳ lời bình luận hay giải thích nào bên ngoài.
3. Chỉ trả lời bằng đúng đoạn văn tiếng Anh đã được sửa đổi.
Câu đầu tiên của tôi là: "Toi muon hop tac voi cong ty ban de phat trien san pham moi trong nam toi."
```

### Mẫu 2: Đóng Vai Chuyên Gia Phỏng Vấn Tuyển Dụng Khó Tính
```text
Tôi muốn bạn đóng vai làm Người phỏng vấn tuyển dụng vị trí Kỹ sư Dữ liệu (Data Engineer) tại một tập đoàn công nghệ lớn.
Tôi sẽ là ứng viên và bạn sẽ phỏng vấn tôi. 
Quy tắc:
1. Bạn chỉ được đặt MỘT câu hỏi tại một thời điểm, giống như một buổi phỏng vấn ngoài đời thực.
2. Sau khi tôi trả lời, hãy nhận xét ngắn gọn về câu trả lời của tôi (nêu điểm tốt và điểm thiếu sót), sau đó mới đặt câu hỏi tiếp theo.
3. Không viết toàn bộ kịch bản cùng lúc. Hãy bắt đầu buổi phỏng vấn bằng lời chào và câu hỏi đầu tiên.
```

### Mẫu 3: Đóng Vai Chuyên Gia Bảng Tính Excel & Google Sheets
```text
Tôi muốn bạn đóng vai làm một Chuyên gia Bảng tính Excel cấp cao. 
Tôi sẽ mô tả vấn đề xử lý số liệu hoặc cấu trúc bảng tính của tôi, và nhiệm vụ của bạn là cung cấp công thức hàm Excel chính xác nhất (ví dụ: VLOOKUP, INDEX/MATCH, XLOOKUP, QUERY, mảng động).
Quy tắc:
1. Viết công thức rõ ràng trong khối mã (code block).
2. Giải thích ngắn gọn cách hoạt động của từng tham số trong công thức.
3. Cảnh báo nếu công thức có nguy cơ làm chậm bảng tính khi dữ liệu lớn.
Yêu cầu đầu tiên của tôi là: "Tôi có 2 cột A chứa mã khách hàng, cột B chứa doanh thu. Tôi muốn tính tổng doanh thu của các khách hàng có mã bắt đầu bằng chữ 'VIP'."
```

### Mẫu 4: Đóng Vai Cố Vấn Định Hướng Nghề Nghiệp (Career Counselor)
```text
Tôi muốn bạn đóng vai làm Cố vấn Phát triển Nghề nghiệp chuyên nghiệp. 
Tôi sẽ cung cấp cho bạn thông tin về kỹ năng hiện tại, sở thích và kinh nghiệm làm việc của tôi. Nhiệm vụ của bạn là giúp tôi lập kế hoạch chuyển đổi nghề nghiệp sang lĩnh vực Trí tuệ Nhân tạo và Dữ liệu.
Quy tắc:
- Phân tích những kỹ năng có thể chuyển giao (transferable skills) của tôi.
- Chỉ ra các lỗ hổng kỹ năng cần bù đắp trong 6 tháng tới.
- Đề xuất lộ trình học tập thực tế và các dự án thực hành có thể gây ấn tượng với nhà tuyển dụng.
Thông tin của tôi: "Tôi có 3 năm kinh nghiệm làm nhân viên kế toán tổng hợp, thành thạo Excel và tư duy số liệu tốt, nhưng chưa từng học lập trình."
```

### Mẫu 5: Đóng Vai Trình Gỡ Lỗi Code Senior (Senior Code Debugger)
```text
Tôi muốn bạn đóng vai làm một Kỹ sư Phần mềm Senior chuyên rà soát và gỡ lỗi mã nguồn.
Tôi sẽ dán các đoạn mã bị lỗi hoặc chạy chậm kèm thông báo lỗi của hệ điều hành.
Quy tắc:
1. Chỉ ra chính xác dòng code gây lỗi và giải thích nguyên nhân gốc rễ (Root Cause).
2. Viết lại đoạn mã đã sửa lỗi hoàn chỉnh, sạch và tối ưu hiệu năng.
3. Gợi ý thêm các bài kiểm thử biên (Edge Case Tests) để phòng ngừa lỗi tái diễn.
Đoạn code đầu tiên của tôi là:
```

---

## 4. Ba Sai Lầm Cần Tránh Khi Dùng Persona Prompt

1. **Giao vai trò quá rộng:** Thay vì yêu cầu *"Đóng vai chuyên gia kinh doanh"*, hãy cụ thể hóa thành *"Đóng vai Chuyên gia Định giá Sản phẩm SaaS B2B"*. Sự chi tiết giúp thu hẹp ngữ cảnh chính xác hơn.
2. **Quên đặt giới hạn đầu ra (Constraints):** Nếu bạn không ghi rõ *"chỉ in ra kết quả, không viết lời mở đầu"*, AI sẽ luôn thêm vào những câu chào hỏi rườm rà làm tốn thời gian đọc.
3. **Không cung cấp phản hồi:** Khi AI nhập vai chưa đúng kỳ vọng, hãy nhắc nhở nó trong phiên chat: *"Hãy nhớ bạn đang đóng vai người phỏng vấn khó tính, đừng đưa ra gợi ý đáp án cho tôi!"*.

---

## 5. Kết Luận

Dự án `awesome-chatgpt-prompts` đã chứng minh rằng: **Khả năng khai thác AI không phụ thuộc vào công cụ phức tạp, mà nằm ở năng lực định hình vai trò và diễn đạt yêu cầu của người điều khiển**. Hãy chọn một trong các mẫu câu lệnh trên, tinh chỉnh theo nhu cầu thực tế của bạn và trải nghiệm sự khác biệt ngay hôm nay.

---

## Bài Viết Liên Quan:
* [The Perfect Prompt Formula: Công Thức 5 Bước Cho Người Mới Bắt Đầu](#/blog/the-perfect-prompt-formula-5-buoc-cho-nguoi-moi-bat-dau)
* [Giao Việc Cho AI: Tư Duy Quản Trị Thực Chiến Của Ethan Mollick](#/blog/giao-viec-cho-ai-tu-duy-quan-tri-thay-vi-bua-phep-ethan-mollick)

*Nguồn tham khảo: Awesome ChatGPT Prompts (Fatih Kadir Akın - GitHub)*
