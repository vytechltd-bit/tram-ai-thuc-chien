Trong khi hàng ngàn video trên mạng chia sẻ những "mẹo vặt" viết prompt chắp vá, các kỹ sư tạo ra Claude tại **Anthropic** đã chính thức phát hành bộ giáo trình nguồn mở **`prompt-eng-interactive-tutorial`** trên GitHub.

Đây được coi là cuốn cẩm nang quy chuẩn nhất về kỹ thuật Prompt Engineering hiện đại. Không sử dụng lý thuyết sáo rỗng, giáo trình dẫn dắt người học qua **9 chương bài học tương tác**, giải mã chính xác cơ chế hoạt động bên trong của các mô hình Claude 3 và Claude 3.5.

Dưới đây là bản tóm lược toàn diện 9 bước kỹ thuật chuẩn mực từ Anthropic mà bất kỳ ai muốn làm chủ AI cũng cần nắm vững.

---

## 1. Bản Đồ 9 Bước Prompt Engineering Của Anthropic

```
[Bước 1: Cấu Trúc Căn Bản] ──► [Bước 2: Rõ Ràng & Trực Diện] ──► [Bước 3: Gán Vai Trò (Persona)]
                                                                               │
[Bước 6: Điền Trước Đầu Ra] ◄── [Bước 5: Định Dạng Kết Quả] ◄── [Bước 4: Thẻ Phân Tách XML]
         │
         ▼
[Bước 7: Suy Luận Từng Bước] ──► [Bước 8: Chống Ảo Giác] ──► [Bước 9: Chuỗi Prompt Liên Hoàn]
```

---

## 2. Chi Tiết 9 Kỹ Thuật Cốt Lõi Từ Anthropic

### Bước 1: Cấu Trúc Prompt Cơ Bản (Basic Structure)
Một prompt chất lượng không phải là một đoạn văn dài dòng không phân đoạn. Hãy chia cấu trúc thành các khối thông tin rõ ràng:
1. Nhiệm vụ chính (Core Task).
2. Dữ liệu đầu vào cần xử lý (Input Data).
3. Hướng dẫn chi tiết và ràng buộc (Guidelines).

### Bước 2: Rõ Ràng, Trực Diện Và Cụ Thể (Be Clear & Direct)
Anthropic nhấn mạnh: **Claude rất thông minh nhưng không thể đọc được suy nghĩ của bạn**.
* *Tránh viết mơ hồ:* *"Hãy viết một bài văn hay về công nghệ."*
* *Viết chuẩn mực:* *"Hãy viết một bài phân tích dài 500 từ về ưu nhược điểm của điện toán đám mây đối với doanh nghiệp vừa và nhỏ tại Việt Nam. Sử dụng giọng văn chuyên nghiệp, chia làm 3 đề mục lớn."*

### Bước 3: Gán Vai Trò Chuyên Môn (Role Prompting)
Đặt vai trò ở ngay phần đầu của prompt (hoặc trong trường System Message):
```text
Bạn là một Luật sư Doanh nghiệp cấp cao với 15 năm kinh nghiệm trong lĩnh vực sáp nhập và mua lại (M&A). 
Hãy phân tích điều khoản bảo mật dưới đây theo góc nhìn bảo vệ tối đa lợi ích của bên bán.
```

### Bước 4: Phân Tách Dữ Liệu Bằng Thẻ XML (Separating Data with XML Tags)
Đây là kỹ thuật đặc trưng và mạnh mẽ nhất khi làm việc với Claude. Bằng việc bọc dữ liệu và chỉ thị vào các thẻ XML (như `<context>`, `<instructions>`, `<document>`), bạn giúp Claude phân biệt rõ đâu là mệnh lệnh của bạn và đâu là nội dung cần xử lý:
```xml
Dưới đây là bài phát biểu của khách hàng:
<customer_feedback>
Dịch vụ giao hàng rất nhanh nhưng đóng gói chưa cẩn thận, hộp bị móp.
</customer_feedback>

Hãy phân loại cảm xúc của đoạn phản hồi trên vào một trong ba nhóm: Tích cực, Tiêu cực, Trung tính.
```

### Bước 5: Định Dạng Kết Quả Đầu Ra (Formatting Output)
Yêu cầu rõ ràng cấu trúc dữ liệu bạn muốn nhận về (JSON, bảng Markdown, danh sách bullet).
*Nếu muốn nhận định dạng JSON sạch, hãy nêu rõ các khóa (keys) cần có:*
```xml
Hãy trích xuất thông tin khách hàng và trả về duy nhất một đối tượng JSON theo định dạng sau:
{
  "ho_ten": "string",
  "so_dien_thoai": "string",
  "dia_chi": "string"
}
```

### Bước 6: Kỹ Thuật Điền Trước Câu Trả Lời (Prefilling Claude's Response)
Trong API hoặc prompt nâng cao, bạn có thể điền sẵn phần mở đầu câu trả lời của Claude. Kỹ thuật này giúp ép mô hình đi thẳng vào kết quả mà không nói lời chào mừng rườm rà:
* *Người dùng:* `Hãy chuyển đoạn văn sau thành JSON...`
* *Claude (Prefill):* `{`
-> Claude sẽ tự động viết tiếp phần nội dung JSON bên trong dấu ngoặc nhọn mà không in ra các câu như *"Dưới đây là kết quả của bạn..."*.

### Bước 7: Kích Hoạt Suy Luận Từng Bước (Chain of Thought & Thinking Scratchpad)
Yêu cầu Claude suy nghĩ và tự ghi chú vào một thẻ nháp trước khi đưa ra câu trả lời chính thức:
```xml
Trước khi đưa ra kết luận, hãy viết toàn bộ quá trình suy luận và kiểm tra các giả định của bạn vào bên trong thẻ <thinking>. Sau đó, in kết quả cuối cùng vào thẻ <answer>.
```

### Bước 8: Phòng Ngừa Hiện Tượng Ảo Giác (Avoiding Hallucinations)
Cách tốt nhất để ngăn AI bịa đặt thông tin là cho phép nó thừa nhận khi không biết:
1. Đưa dữ liệu nguồn vào thẻ `<source_documents>`.
2. Thêm chỉ thị bắt buộc: *"Chỉ trả lời dựa trên thông tin có trong thẻ <source_documents>. Nếu thông tin không được đề cập, hãy nói rõ: 'Tài liệu không cung cấp thông tin này', tuyệt đối không tự suy diễn."*
3. Yêu cầu trích dẫn nguyên văn câu gốc chứng minh cho câu trả lời.

### Bước 9: Chuỗi Prompt Liên Hoàn (Prompt Chaining)
Đối với các bài toán lớn phức tạp, đừng cố nhồi nhét tất cả vào một prompt duy nhất. Hãy chia thành chuỗi các bước:
* **Prompt 1:** Đọc tài liệu và trích xuất danh sách 10 sự kiện quan trọng nhất.
* **Prompt 2:** Lấy kết quả từ Prompt 1, phân tích mối quan hệ nhân quả giữa các sự kiện.
* **Prompt 3:** Lấy kết quả từ Prompt 2 để viết bản báo cáo điều hành hoàn chỉnh.

---

## 3. Bảng Mẫu Prompt Tổng Hợp Chuẩn Quy Cách Anthropic

```xml
<system>
Bạn là Chuyên gia Đánh giá An toàn Thông tin Doanh nghiệp.
</system>

<instructions>
1. Đọc kỹ chính sách bảo mật nội bộ trong thẻ <policy>.
2. Phân tích xem chính sách đã đáp ứng đầy đủ tiêu chuẩn ISO 27001 về quản lý mật khẩu hay chưa.
3. Suy nghĩ từng bước trong thẻ <thinking>.
4. Trình bày báo cáo đánh giá trong thẻ <audit_report> dưới dạng bảng Markdown.
5. Nếu chính sách thiếu thông tin về thời gian hết hạn mật khẩu, hãy nêu rõ cảnh báo rủi ro cao.
</instructions>

<policy>
Mật khẩu người dùng phải có độ dài tối thiểu 8 ký tự, bao gồm chữ hoa, chữ thường và chữ số. Tài khoản sẽ bị khóa sau 5 lần nhập sai liên tiếp.
</policy>
```

---

## 4. Kết Luận

Giáo trình của Anthropic đã chuẩn hóa việc giao tiếp với AI thành một quy trình kỹ thuật mạch lạc và có thể đo lường được. Bằng cách áp dụng đúng 9 bước trên, bạn sẽ kiểm soát hoàn toàn hành vi của Claude, loại bỏ tình trạng kết quả ngẫu nhiên và nâng tầm các ứng dụng AI của mình lên cấp độ sản phẩm chuyên nghiệp.

---

## Bài Viết Liên Quan:
* [Prompt Engineering Guide: Cẩm Nang Toàn Diện Từ DAIR.AI](#/blog/prompt-engineering-guide-cam-nang-toan-dien-tu-dair-ai)
* [The Perfect Prompt Formula: Công Thức 5 Bước Cho Người Mới](#/blog/the-perfect-prompt-formula-5-buoc-cho-nguoi-moi-bat-dau)

*Nguồn tham khảo: Anthropic (prompt-eng-interactive-tutorial GitHub Repository)*
