Chuẩn **SKILL.md** đang trở thành tiêu chuẩn vàng cho các AI Agent thế hệ mới. Không chỉ là một đoạn prompt dài dòng, một file `SKILL.md` hoàn chỉnh bao gồm siêu dữ liệu (frontmatter), quy tắc hành vi, kiểm tra ngữ cảnh và các ví dụ tương tác mẫu.

## Bước 1: Tải file Skill từ Trạm AI Thực Chiến
Mở khóa Combo Skill rồi tải skill bạn cần. Bạn sẽ nhận được file định dạng `.zip` hoặc `.md` nguyên bản.

## Bước 2: Đặt file vào đúng thư mục của công cụ
- **Đối với Claude Code**: Sao chép file giải nén vào thư mục `~/.claude/skills/` (trên Windows là `C:\Users\<TenBan>\.claude\skills\`).
- **Đối với Cursor IDE**: Đặt file vào thư mục `.cursor/skills/` ngay trong workspace dự án của bạn.
- **Đối với Antigravity / Agent CLI**: Sử dụng lệnh cài trực tiếp:

```bash
# Cài đặt trực tiếp qua AgentSkills CLI
npx agentskills add [slug-ten-skill]
```

## Bước 3: Khởi động lại và trải nghiệm
Sau khi đặt file, mở cửa sổ chat và gọi tên tác vụ tương ứng. Công cụ sẽ tự động nạp ngữ cảnh chuyên gia và phản hồi với độ chính xác cao gấp nhiều lần so với prompt thông thường.
