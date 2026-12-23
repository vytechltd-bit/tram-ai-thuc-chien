> **Tóm tắt nhanh (TL;DR):** Hầu hết người dùng AI đang lãng phí 80% tiềm năng của các công cụ hàng đầu bằng cách mở các cuộc trò chuyện rời rạc (One-off Chats). Tính năng **Projects** trên Claude và Codex cho phép gom nhóm toàn bộ mã nguồn, tài liệu thiết kế (PRD), hướng dẫn quy chuẩn và lịch sử trao đổi vào một không gian độc lập. Bài viết hướng dẫn cấu trúc thư mục chuẩn để biến một Project thành "Bộ não số tập trung" của dự án.

---

## 1. Sự thất bại của các cuộc trò chuyện rời rạc

Khi bạn làm việc trong một dự án kéo dài 3 tháng:
- Trong chat số 1, bạn dạy AI hiểu cấu trúc cơ sở dữ liệu Supabase.
- Sang chat số 2, AI đã quên sạch và đề xuất dùng MongoDB.
- Sang chat số 3, AI lại viết mã bằng JavaScript thay vì TypeScript.

```
Mô hình Chat rời rạc (Mất trí nhớ ngữ cảnh):
Chat 1 ──► Nhớ
Chat 2 ──► Quên
Chat 3 ──► Bắt đầu giải thích lại từ đầu! (Lãng phí thời gian)

Mô hình Projects (Bộ nhớ liên tục):
[KHO TRI THỨC DỰ ÁN (PROJECT KNOWLEDGE)]
  ├── PRD_Requirement.md
  ├── Database_Schema.sql
  └── Architecture_ADR.md
       │
       ▼
Mọi cuộc trò chuyện bên trong Project đều kế thừa 100% ngữ cảnh chuẩn xác!
```

---

## 2. Cấu trúc 4 tệp tài liệu tối thiểu cho một Project AI hoàn hảo

1. `CONTEXT.md`: Tóm tắt 1 trang về mục tiêu kinh doanh, đối tượng người dùng và các cột mốc quan trọng.
2. `ARCHITECTURE.md`: Sơ đồ các dịch vụ, danh sách API endpoints và luồng dữ liệu chính.
3. `CONVENTIONS.md`: Quy chuẩn đặt tên biến, cấu trúc thư mục, quy định về xử lý lỗi và bảo mật.
4. `GLOSSARY.md`: Từ điển giải nghĩa các thuật ngữ viết tắt nội bộ để AI không bao giờ hiểu nhầm.

---

## Nguồn tham khảo kỹ thuật
- Nguồn: SkillsBridge
