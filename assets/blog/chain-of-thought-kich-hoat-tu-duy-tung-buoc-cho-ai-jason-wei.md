Khi làm việc với các mô hình ngôn ngữ lớn (LLMs), nhiều người thường gặp phải tình trạng AI đưa ra đáp án sai một cách ngớ ngẩn trong các bài toán đố, tính toán số liệu kinh doanh hoặc phân tích suy luận nhiều tầng. Bản năng đầu tiên của người dùng thường là đổ lỗi cho mô hình "kém thông minh" hoặc vội vã chuyển sang một công cụ khác.

Tuy nhiên, vào năm 2022, nhà nghiên cứu Jason Wei cùng các cộng sự tại Google Brain (hiện là nhà nghiên cứu tại OpenAI) đã công bố công trình nghiên cứu mang tính bước ngoặt tại hội nghị NeurIPS: **Chain-of-Thought Prompting Elicits Reasoning in Large Language Models**.

Phát hiện của Jason Wei đã làm thay đổi hoàn toàn cách thế giới tương tác với AI: **Để AI trả lời đúng một bài toán phức tạp, bạn không được bắt nó đưa ra đáp án ngay lập tức. Bạn phải yêu cầu nó 'suy nghĩ từng bước một' (Chain of Thought).**

---

## 1. Vì Sao AI Hay Trả Lời Sai Khi Bị Ép Đưa Ra Đáp Án Ngay?

Mô hình ngôn ngữ lớn là một kiến trúc Transformer dự đoán token tiếp theo. Khi bạn hỏi một câu hỏi phức tạp và mô hình bị buộc phải đưa ra kết luận ngay từ token đầu tiên:
* **Thiếu không gian tính toán (Compute Space):** Mỗi token được sinh ra tương ứng với một lượt tính toán nơ-ron. Nếu bạn chỉ cho AI 1 token để trả lời (ví dụ: in ra một con số), toàn bộ bài toán phức tạp phải được giải quyết chỉ trong một lần lan truyền tiến (forward pass).
* **Hiệu ứng dây chuyền sai lệch:** Nếu bước suy luận đầu tiên bị chệch hướng, toàn bộ kết luận phía sau sẽ hoàn toàn sụp đổ.

Ngược lại, khi áp dụng **Chain-of-Thought (CoT)**, bạn cho phép AI sinh ra một chuỗi các bước suy luận trung gian trước khi chốt đáp án cuối cùng. Mỗi bước suy luận trung gian trở thành một phần của ngữ cảnh (context), cung cấp thêm "thời gian tính toán" để mô hình kiểm chứng và hoàn thiện logic.

---

## 2. Hai Dạng Chain-of-Thought Phổ Biến

### Dạng 1: Zero-Shot CoT (Câu lệnh thần kỳ của Kojima & Jason Wei)
Bạn không cần phải viết ví dụ dài dòng. Chỉ cần thêm một câu chỉ thị đơn giản vào cuối prompt:
> **"Hãy suy nghĩ từng bước một." (Let's think step by step.)**

Nghiên cứu thực nghiệm cho thấy: Chỉ với 6 từ tiếng Anh này, tỷ lệ giải đúng các bài toán số học (Multi-step Math Reasoning) trên tập dữ liệu GSM8K của mô hình đã nhảy vọt từ **17.7% lên tới 78.7%**.

### Dạng 2: Few-Shot CoT (Mô phạm hóa quy trình giải bài mẫu)
Bạn cung cấp từ 1 đến 3 ví dụ mẫu gồm cả đề bài, các bước bóc tách logic trung gian và kết luận cuối cùng. Đây là cách làm chuẩn mực nhất khi xử lý các bài toán nghiệp vụ doanh nghiệp.

*Ví dụ so sánh trực quan:*

**Cách hỏi thông thường (Standard Prompt):**
```text
Câu hỏi: Một cửa hàng có 20 quả táo. Họ bán đi một nửa số táo vào buổi sáng, sau đó nhập thêm 15 quả vào buổi chiều. Cuối ngày, họ tặng 3 quả cho khách quen. Hỏi cửa hàng còn lại bao nhiêu quả?
Đáp án: 25 quả. (Sai, vì AI đoán mò số liệu nhanh)
```

**Áp dụng Few-Shot CoT:**
```text
Câu hỏi mẫu: Nhà hàng có 10 chiếc bàn. Buổi trưa có 4 bàn kín khách. Sau đó 2 bàn thanh toán rời đi, nhưng có thêm 3 nhóm khách mới vào ngồi. Hỏi hiện có bao nhiêu bàn đang có khách?
Lời giải mẫu: 
- Ban đầu có 4 bàn kín khách.
- Khi 2 bàn rời đi, số bàn còn khách là: 4 - 2 = 2 bàn.
- Khi có thêm 3 nhóm mới vào, số bàn có khách là: 2 + 3 = 5 bàn.
Đáp án: 5 bàn.

Câu hỏi thực tế: Một cửa hàng có 20 quả táo. Họ bán đi một nửa số táo vào buổi sáng, sau đó nhập thêm 15 quả vào buổi chiều. Cuối ngày, họ tặng 3 quả cho khách quen. Hỏi cửa hàng còn lại bao nhiêu quả?
Lời giải:
- Bán đi một nửa số táo: 20 / 2 = 10 quả đã bán. Số táo còn lại là 10 quả.
- Nhập thêm 15 quả: 10 + 15 = 25 quả.
- Tặng 3 quả: 25 - 3 = 22 quả.
Đáp án: 22 quả. (Chính xác tuyệt đối)
```

---

## 3. Ba Tình Huống Ứng Dụng Thực Tế Trong Công Việc Hàng Ngày

### Tình huống 1: Phân Tích Báo Cáo Tài Chính & Dòng Tiền
Khi cần đánh giá sức khỏe tài chính của một doanh nghiệp dựa trên bảng cân đối kế toán, đừng yêu cầu AI: *"Hãy cho tôi biết công ty này có nên đầu tư không"*. Thay vào đó, hãy chỉ thị:
```text
Hãy phân tích báo cáo tài chính đính kèm theo từng bước:
Bước 1: Tính toán tỷ số thanh toán hiện hành (Current Ratio) và tỷ số nợ trên vốn chủ sở hữu (D/E).
Bước 2: So sánh tốc độ tăng trưởng doanh thu so với tốc độ tăng trưởng chi phí vận hành.
Bước 3: Chỉ ra các điểm bất thường trong dòng tiền thuần từ hoạt động kinh doanh.
Bước 4: Từ các phân tích trên, đưa ra kết luận đánh giá rủi ro tài chính.
```

### Tình huống 2: Rà Soát Lỗi Logic Trong Hợp Đồng Pháp Lý
```text
Hãy đọc kỹ điều khoản giải quyết tranh chấp dưới đây và suy luận từng bước:
1. Xác định cơ quan tài phán có thẩm quyền thụ lý vụ việc.
2. Kiểm tra xem quy định về thời hiệu khởi kiện có mâu thuẫn với Bộ luật Dân sự hiện hành hay không.
3. Dự báo các trường hợp bên đối tác có thể lợi dụng kẽ hở câu chữ để kéo dài thời gian thanh toán.
4. Đề xuất phương án sửa đổi câu chữ chặt chẽ hơn.
```

### Tình huống 3: Lập Kế Hoạch Dự Án Phức Tạp (Project Planning)
Khi lập kế hoạch ra mắt một tính năng phần mềm mới, yêu cầu AI chia nhỏ bài toán thành các mốc phụ thuộc:
```text
Hãy lập kế hoạch triển khai tính năng thanh toán QR Code từng bước:
- Liệt kê các điều kiện tiên quyết về hạ tầng mạng và tài khoản ngân hàng trước khi code.
- Phân tích rủi ro timeout khi ngân hàng bảo trì và đề xuất phương án fallback.
- Xác định thứ tự các bài kiểm thử nghiệm thu (UAT) trước khi mở cho toàn bộ người dùng.
```

---

## 4. Những Giới Hạn Cần Lưu Ý Của Chain-of-Thought

Theo công bố của Jason Wei, CoT là một **năng lực mới nổi (Emergent Ability)**. Điều đó có nghĩa là:
1. **Chỉ hiệu quả trên các mô hình đủ lớn:** Các mô hình nhỏ dưới 10 tỷ tham số (10B) khi dùng CoT có thể sinh ra các bước suy luận sai lệch và làm kết quả tệ hơn. Tuy nhiên, trên các mô hình hiện đại như GPT-4o, Claude 3.5 Sonnet, Gemini 1.5 Pro hay Qwen 2.5 14B+, CoT luôn mang lại hiệu quả vượt trội.
2. **Tốn thêm chi phí token:** Do mô hình phải sinh thêm hàng trăm token suy luận trung gian, chi phí API và thời gian phản hồi sẽ tăng lên tương ứng. Hãy áp dụng CoT cho các bài toán logic quan trọng, thay vì các câu hỏi tra cứu thông thường.

---

## 5. Kết Luận

Kỹ thuật Chain-of-Thought của Jason Wei đã chứng minh một nguyên lý bất biến: **Chất lượng câu trả lời của AI phản ánh chính xác chất lượng quá trình tư duy mà bạn yêu cầu nó thực hiện**. Hãy từ bỏ thói quen ép AI đoán mò kết quả nhanh, và bắt đầu rèn luyện cho AI thói quen suy nghĩ từng bước một để đạt độ tin cậy cao nhất trong công việc.

---

## Bài Viết Liên Quan:
* [The Perfect Prompt Formula: Công Thức 5 Bước Cho Người Mới Bắt Đầu](#/blog/the-perfect-prompt-formula-5-buoc-cho-nguoi-moi-bat-dau)
* [Prompt Engineering Guide: Cẩm Nang Toàn Diện Từ DAIR.AI](#/blog/prompt-engineering-guide-cam-nang-toan-dien-tu-dair-ai)

*Nguồn tham khảo: Jason Wei (@_jasonwei - Google Brain / OpenAI)*
