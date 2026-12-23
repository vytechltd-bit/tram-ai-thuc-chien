> **Tóm tắt nhanh (TL;DR):** Dòng mô hình Claude của Anthropic có cơ chế xử lý ngôn ngữ và suy luận khác biệt đáng kể so với dòng GPT của OpenAI. Việc áp dụng máy móc các mẹo prompt của ChatGPT sang Claude thường dẫn đến câu trả lời dài dòng hoặc lạc đề. Bài viết tổng hợp các hướng dẫn kỹ thuật chính thức từ phòng nghiên cứu Anthropic: sử dụng thẻ XML để phân tách ngữ cảnh, kỹ thuật Prefilling phản hồi, và kiểm soát mức độ sáng tạo của mô hình.

---

## 1. Sức mạnh của thẻ XML trong cấu trúc Prompt của Claude

Claude được huấn luyện đặc biệt để nhận diện và phân tách dữ liệu thông qua các thẻ đóng mở dạng XML (`<context>`, `<instructions>`, `<examples>`):

```markdown
<system>
Bạn là chuyên gia phân tích dữ liệu kinh doanh cấp cao.
</system>

<context>
Dưới đây là bảng số liệu bán hàng tháng 8:
[Dán dữ liệu thô tại đây]
</context>

<instructions>
1. Tìm ra 3 nhóm sản phẩm có biên lợi nhuận thấp nhất.
2. Đề xuất phương án tối ưu hóa chi phí vận chuyển.
3. Trả lời trực diện, không cần lời chào khách sáo.
</instructions>
```

Thẻ XML giúp triệt tiêu hoàn toàn hiện tượng lẫn lộn giữa dữ liệu đầu vào và mệnh lệnh cần thực thi, đặc biệt hiệu quả trong việc ngăn chặn tấn công Prompt Injection từ các tài liệu bên ngoài.

---

## 2. Kỹ thuật "Prefilling Assistant Response" độc quyền

Một trong những tính năng mạnh nhất của Claude API là cho phép lập trình viên "mớm trước" phần đầu của câu trả lời (`{"role": "assistant", "content": "{"}`):
- Ép mô hình trả về định dạng JSON thuần mà không có bất kỳ câu chào hỏi thừa nào.
- Định hướng phong cách phản hồi ngay từ từ ngữ đầu tiên (ví dụ: mớm `Dưới đây là kế hoạch hành động 3 bước:`).

---

## 3. Phân biệt chiến lược Prompting: Claude vs ChatGPT

| Tiêu chí | Claude (Anthropic) | ChatGPT (OpenAI) |
| :--- | :--- | :--- |
| **Phân tách ngữ cảnh** |  Khuyên dùng thẻ XML (`<tag>`) | Khuyên dùng Markdown (`### Header`) |
| **Kiểm soát định dạng** |  Prefilling Assistant message | Structured Outputs / JSON Schema |
| **Khả năng bám sát chỉ dẫn âm (Negative Prompts)** | Cực kỳ tuân thủ ("Không được làm X") | Đôi khi vẫn vi phạm nếu prompt dài |
| **Độ dài ngữ cảnh tối ưu** | 200.000 đến 1.000.000 tokens | 128.000 đến 1.050.000 tokens |

---

## Nguồn tham khảo kỹ thuật
- Nguồn: SkillsBridge
- Tài liệu chính thức: Anthropic Prompt Engineering Interactive Tutorial (2026).
