Bạn mở cửa sổ chat mới với Claude. Bạn mất 10 phút gõ giải thích về dự án của mình, phong cách hành văn mong muốn, đối tượng khách hàng mục tiêu và danh sách các việc đã làm xong ngày hôm qua. Cuộc trò chuyện diễn ra trơn tru cho đến ngày hôm sau, khi phiên chat quá dài và bắt đầu xuất hiện tình trạng chậm trễ hoặc quên ngữ cảnh (Context Rot). Bạn lại phải mở một cửa sổ mới, và điệp khúc "giải thích lại từ đầu" lại tiếp diễn.

Đó là lý do các chuyên gia làm việc chuyên sâu với AI không bao giờ dùng khung chat trần trụi. Sau hơn 800 giờ làm việc thực chiến cùng hệ sinh thái Claude (Claude Code, Claude Desktop, Claude Cowork), chúng tôi đúc kết một giải pháp dứt điểm: **Kiến trúc Claude Workspace Cục Bộ**.

Chỉ với một lần cấu trúc thư mục chuẩn ngay trên ổ cứng máy tính, Claude sẽ luôn biết bạn là ai, dự án đang ở giai đoạn nào, tài liệu quy chuẩn nằm ở đâu và tiếp tục công việc ngay tại điểm dừng hôm qua mà không cần bạn phải nhắc lại một câu nào.

---

## 1. Sơ Đồ Cây Thư Mục Chuẩn Cho Một Claude Workspace

Hãy tạo một thư mục mẹ (ví dụ: `D:\My-Workspace\Claude-Second-Brain`) với cấu trúc phân tầng như sau:

```
Claude-Second-Brain/
├── .claude/
│   ├── settings.json              <-- Cấu hình model tier, tools & MCP
│   └── skills/                    <-- Chứa các tệp SKILL.md chuyên dụng
├── 00_SYSTEM/
│   ├── CONTEXT.md                 <-- Bối cảnh công ty, sản phẩm, khách hàng mục tiêu
│   ├── RULES.md                   <-- 10 rào chắn tiêu cực & quy tắc xưng hô
│   └── BRAND_VOICE.md             <-- Bộ từ vựng, tông giọng & cấu trúc câu
├── 01_PROJECTS/
│   ├── project-alpha/
│   │   ├── CURRENT_STATUS.md      <-- Trạng thái hiện tại: Đang làm gì, ai phụ trách
│   │   ├── ROADMAP.md             <-- Lộ trình các giai đoạn
│   │   └── notes/                 <-- Tài liệu nháp của dự án
├── 02_MEMORIES/
│   ├── decisions-log.md           <-- Nhật ký các quyết định quan trọng (ADR)
│   └── lessons-learned.md         <-- Những lỗi sai đã khắc phục để không lặp lại
└── 03_TEMPLATES/
    ├── meeting-brief.md           <-- Biểu mẫu cuộc họp chuẩn
    └── prd-template.md            <-- Mẫu tài liệu yêu cầu sản phẩm
```

---

## 2. Chi Tiết Từng Tệp Tin Trọng Yếu

### 1. `CONTEXT.md`: Bản Đồ Định Vị Dự Án
Tệp này đóng vai trò như bản tóm tắt hồ sơ doanh nghiệp. Bất cứ khi nào Claude cần viết bài, lập kế hoạch hay phản biện chiến lược, nó sẽ tự nạp tài liệu này đầu tiên:
```markdown
# CONTEXT ĐIỀU HÀNH DỰ ÁN
- Tên thương hiệu: AgentSkills Việt Nam
- Lĩnh vực: Đào tạo & cung cấp kỹ năng tác tử AI chuẩn hóa (SKILL.md)
- Khách hàng mục tiêu: Lập trình viên, chuyên viên tự động hóa, solopreneur và lãnh đạo doanh nghiệp
- Giá trị cốt lõi: Thực chiến, có thể chạy thử nghiệm ngay, nói không với tin tức câu view
```

### 2. `RULES.md`: Rào Chắn Tiêu Cực (Negative Guardrails)
Như đã nhấn mạnh trong bài viết [Tư Duy Điều Hành AI Cấp Quản Lý](#/blog/tu-duy-dieu-hanh-ai-khung-nang-luc-6-yeu-to-10-nguyen-tac-vang), việc nói cho AI biết **điều gì KHÔNG được làm** quyết định 80% chất lượng đầu ra:
```markdown
# QUY TẮC BẮT BUỘC (RULES)
1. Cấm dùng các từ ngữ sáo rỗng: "trong kỷ nguyên số", "bước tiến vượt bậc", "không thể phủ nhận".
2. Luôn áp dụng bộ quy tắc Humanizer loại bỏ văn phong robot.
3. Mã nguồn xuất ra phải có hướng dẫn cài đặt và kiểm thử.
4. Nếu số liệu chưa chắc chắn, phải ghi rõ "[Cần kiểm chứng]" thay vì tự bịa đặt.
```

### 3. `CURRENT_STATUS.md`: Chiếc Cầu Nối Giữa Các Phiên Làm Việc
Mỗi khi kết thúc ngày làm việc, chỉ cần gõ một câu lệnh đơn giản vào Claude Code hoặc Claude Desktop:
```bash
/handoff: Hãy cập nhật CURRENT_STATUS.md với 3 việc đã hoàn thành hôm nay và 2 đầu việc ưu tiên cho sáng mai.
```
Sáng hôm sau khi mở máy, bạn chỉ cần gõ:
```bash
"Đọc CURRENT_STATUS.md và bắt đầu thực hiện đầu việc số 1."
```
Toàn bộ mạch tư duy sẽ được tiếp nối tức thì, không hao hụt một miligiây năng suất nào.

---

## 3. Cách Kết Nối Workspace Vào Claude Desktop & Claude Code

- **Với Claude Code (CLI)**: Chỉ cần mở terminal tại thư mục gốc của Workspace và gõ lệnh `claude`. Claude Code sẽ tự động lập chỉ mục toàn bộ các tệp Markdown trên.
- **Với Claude Desktop**: Thêm thư mục `Claude-Second-Brain` vào mục **Projects** trên giao diện desktop. Toàn bộ các file trong thư mục sẽ trở thành Project Knowledge vĩnh viễn.

---

## 4. Kết Luận

Kiến trúc Claude Workspace biến Claude từ một món đồ chơi chat ngẫu hứng thành **một nhân viên số trung thành có trí nhớ hoàn hảo**. Khi toàn bộ tri thức làm việc của bạn được lưu dưới dạng các tệp văn bản mở (.md), bạn sở hữu 100% dữ liệu của mình, không bị khóa vào bất kỳ nền tảng độc quyền nào và sẵn sàng mở rộng quy mô cùng lực lượng lao động trí tuệ nhân tạo.

---

### Nguồn tham khảo & Tài liệu kỹ thuật
- Nguồn: SkillsBridge
- Bài viết liên quan: [Xây Dựng Second Brain Với Obsidian & Claude](#/blog/xay-dung-second-brain-obsidian-claude-code-agent)
- Tài liệu quy chuẩn: [Cẩm Nang 100+ Mã Lệnh Tắt Điều Khiển Claude](#/blog/cam-nang-100-ma-lenh-tat-dieu-khien-claude-tra-cuu-toan-dien)
