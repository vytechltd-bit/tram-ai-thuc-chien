Trong môi trường doanh nghiệp, làm slide PowerPoint thường là một trong những công việc tiêu tốn nhiều thời gian nhất nhưng lại dễ gây thất vọng nhất khi ứng dụng AI. 

Nếu bạn yêu cầu ChatGPT hay Claude thông thường *"hãy làm cho tôi 10 slide về kế hoạch marketing"*, kết quả nhận được thường là một mớ văn bản nhồi nhét, màu sắc lệch chuẩn thương hiệu công ty, font chữ bị lỗi khi chuyển sang máy đồng nghiệp và bố cục hoàn toàn thiếu tính chuyên nghiệp.

Giải pháp mang tính đột phá trong năm 2026 chính là: **Đóng gói toàn bộ nhận diện thương hiệu công ty thành một tệp `SKILL.md` chuẩn hóa**. Dạy AI một lần duy nhất — và mọi bộ slide được tạo ra từ đó về sau đều chuẩn chỉ từ màu sắc, font chữ đến tỷ lệ bố cục.

---

## 1. Bản Chất Kỹ Thuật: Slide Skill Hoạt Động Như Thế Nào?

Một file `SKILL.md` đóng vai trò như một bản hợp đồng quy tắc hành vi gắn chặt vào tác tử AI. Thay vì mỗi lần làm việc phải nhắc lại: *"dùng màu xanh #0052CC, tiêu đề dùng font Georgia, mỗi slide không quá 5 gạch đầu dòng"*, tất cả được đóng gói sẵn trong bộ nhớ của Agent.

```
  [ Kịch bản thô / Dàn ý nội dung ]
                  │
                  ▼
   ┌──────────────────────────────┐
   │    Claude + Slide SKILL.md   │
   │  - Nhận diện Brand Colors    │
   │  - Quy chuẩn Typography Safe │
   │  - Ma trận 6 Layout Mẫu      │
   └──────────────┬───────────────┘
                  │
                  ▼
   ┌──────────────────────────────┐
   │    Python Script Execution   │
   │       (python-pptx engine)   │
   └──────────────┬───────────────┘
                  │
                  ▼
  [ File Thuyết Trình .PPTX Hoàn Chỉnh ]
  (Chuẩn Brand Kit, Vector Shapes, Sẵn Sàng Trình Chiếu)
```

AI sẽ tự động chuyển hóa dàn ý thành mã lệnh Python sử dụng thư viện `python-pptx`, tự vẽ các hình khối vector, đổ màu chuẩn mã HEX và căn chỉnh lề chính xác đến từng pixel trước khi xuất ra tệp `.pptx` tải về được.

---

## 2. Chuẩn Bị Nguyên Liệu Thương Hiệu (Brand Tokens)

Để huấn luyện AI làm slide chuẩn, bạn cần thu thập 4 nhóm dữ liệu cơ bản:

### A. Bảng Màu Thương Hiệu (Color Palette)
- **Primary Color (Màu chủ đạo)**: Dùng cho thanh tiêu đề, thẻ nhấn mạnh (Accent bar) và số liệu quan trọng.
- **Secondary Color (Màu phụ)**: Dùng cho biểu đồ phụ hoặc khung phân loại.
- **Background Color (Màu nền)**: Khuyến nghị dùng nền sáng tinh tế (`#FFFFFF` hoặc kem nhạt `#F8FAFC`) thay vì nền đen để dễ in ấn.
- **Text Color (Màu chữ)**: Tuyệt đối không dùng đen tuyền `#000000`, nên dùng xám đậm `#1E293B` để mắt người xem dễ chịu.

### B. Chiến Lược "Safe Font" Chống Lỗi Hiển Thị
Một trong những lỗi kinh điển khi xuất slide bằng AI là sử dụng font bản quyền lạ (như PP Editorial, Gilroy, Circular). Khi người nhận mở file trên máy tính khác chưa cài font, PowerPoint sẽ tự động tráo thành Times New Roman hoặc vỡ toàn bộ khung chữ.
- **Tiêu đề trang bìa**: Sử dụng font **Georgia** (Sang trọng, có chân, có sẵn trên 100% hệ máy Windows & macOS).
- **Thân bài & Bảng biểu**: Sử dụng font **Arial** hoặc **Calibri** (Đảm bảo tương thích tuyệt đối, không nhảy dòng).
- **Số liệu & Kỹ thuật**: Sử dụng font **Consolas** hoặc **Trebuchet MS**.

---

## 3. Cấu Trúc File SKILL.md Chuẩn Thiết Kế Slide

Dưới đây là khung mẫu tệp `SKILL.md` hoàn chỉnh bạn có thể áp dụng ngay cho tổ chức của mình:

```markdown
---
name: enterprise-slide-designer
title: "Thiết Kế Slide PowerPoint Chuẩn Brand Kit"
version: "2.0.0"
author: "Trạm AI Thực Chiến"
description: "Tự động phân tích dàn ý và xuất file PowerPoint (.pptx) chuẩn 100% nhận diện thương hiệu."
tags: ["PowerPoint", "Brand Kit", "SKILL.md", "Văn phòng"]
---

# Quy Chuẩn Thiết Kế Slide Doanh Nghiệp

## 1. Thông Số Nhận Diện Cố Định
- Tỷ lệ khung hình: Widescreen 16:9 (13.333 x 7.5 inches)
- Màu chủ đạo (Primary): #0284C7 (Xanh Sky Deep)
- Màu bổ trợ (Accent): #F59E0B (Hổ phách)
- Màu nền (Background): #FAFAFA
- Màu chữ chính (Text Dark): #1E293B
- Màu chữ phụ (Muted): #64748B
- Font Tiêu đề: Georgia | Font Nội dung: Arial

## 2. Bộ Quy Tắc Chống "Bão Chữ"
- Nguyên tắc 6x6: Mỗi slide tối đa 6 gạch đầu dòng, mỗi dòng không quá 6 từ.
- Không bao giờ để khối văn bản dàn trải quá 65% chiều rộng slide nếu không có minh họa bên cạnh.
- Mọi con số thống kê phải được tách thành thẻ số liệu lớn (Metric Callout) với cỡ chữ tối thiểu 44pt.

## 3. Thư Viện 5 Bố Cục Chuẩn (Layout Templates)
1. Slide Bìa (Cover): Tiêu đề lớn 40pt, đường line màu Accent 4pt, tên người trình bày và logo góc trái.
2. Slide Chuyển Mục (Section Divider): Nền màu Primary, chữ trắng nổi bật, tạo nhịp nghỉ cho người xem.
3. Slide 2 Cột (Comparison / Split): Cột trái nêu vấn đề/lý thuyết, cột phải nêu giải pháp/số liệu.
4. Slide 3 Thẻ (3-Card Bento): Chia 3 hộp nội dung có viền mỏng 1px và bo góc mềm mại.
5. Slide Tổng Kết (Takeaways & Next Steps): Hộp số thứ tự 1-2-3 rõ ràng kèm nút hành động (Call To Action).
```

---

## 4. Cách Cài Đặt Vào Claude Desktop & Claude Code

### Cách 1: Tải Lên Ứng Dụng Claude Desktop / Web (Không Cần Biết Lập Trình)
1. Tạo một thư mục đặt tên `enterprise-slide-designer`.
2. Lưu nội dung quy chuẩn vào tệp `SKILL.md` bên trong thư mục đó.
3. Nén thư mục thành file `.zip` (tên file zip phải trùng tên thư mục: `enterprise-slide-designer.zip`).
4. Mở Claude -> Bấm vào ảnh đại diện góc dưới -> Chọn **Customize** -> **Skills**.
5. Bấm nút **+ Upload a skill** và chọn file zip vừa nén. Kích hoạt tính năng **Code Execution** trong phần Settings.

### Cách 2: Cài Vào Claude Code / Cursor Qua AgentSkills CLI
```bash
# Tải và cài đặt skill chuẩn vào thư mục dự án
npx agentskills add enterprise-slide-designer
```

---

## 5. Trải Nghiệm Thực Chiến: Từ Dàn Ý Thô Đến File .PPTX Hoàn Chỉnh

Khi đã cài skill, bạn chỉ cần nạp nội dung thô và ra lệnh:

```text
"Áp dụng skill enterprise-slide-designer, hãy soạn thảo bộ slide 8 trang báo cáo kết quả kinh doanh quý 3, 
trong đó nhấn mạnh mức tăng trưởng doanh thu 35% và kế hoạch mở rộng thị trường quý 4. Xuất file pptx hoàn chỉnh."
```

Claude sẽ tự động:
1. Phân chia cấu trúc logic 8 trang slide theo đúng 5 mẫu bố cục đã định nghĩa.
2. Tách số liệu 35% thành thẻ số liệu Metric lớn màu Accent.
3. Viết và chạy đoạn mã Python ngầm để tạo file `Bao_Cao_Kinh_Doanh_Q3.pptx`.
4. Cung cấp đường dẫn tải file trực tiếp ngay trong cửa sổ chat. Bạn chỉ cần tải về, mở lên là có thể thuyết trình ngay lập tức.

---

### Bài Viết Liên Quan Trên Trạm AI Thực Chiến:
- [Cách Cài Đặt Skill Chuẩn SKILL.md Vào Claude Code & Cursor](#/blog/cach-cai-skill-vao-claude)
- [Skill AI Là Gì? Xu Hướng Đóng Gói Kỹ Năng Cho Doanh Nghiệp 2026](#/blog/skill-ai-la-gi)
- [Bộ Sưu Tập Skill Tiếp Thị & Bán Hàng](#/skill-agent)

### Nguồn Tài Liệu Nghiên Cứu & Tham Khảo:
- Nguồn: Cường Mê AI
- Anthropic Claude Skills Documentation: *Agent Skills Overview (docs.claude.com)*
- Python-pptx Project: *Open Source Presentation Automation (python-pptx.readthedocs.io)*
