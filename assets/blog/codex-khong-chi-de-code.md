> **Tóm tắt nhanh (TL;DR):** Nếu bạn chỉ xem OpenAI Codex như một công cụ hỗ trợ lập trình viên thì bạn đang bỏ lỡ 80% sức mạnh của nó. Nhờ khả năng truy cập trực tiếp hệ thống tệp và thực thi lệnh máy tính, Codex hoàn toàn có thể trở thành một "Thư ký AI cá nhân" (AI Executive Assistant) túc trực 24/7: tự động dọn dẹp thư mục, trích xuất dữ liệu từ hàng loạt hóa đơn PDF, tóm tắt nội dung cuộc họp và soạn thảo email chuyên nghiệp. Bài viết hướng dẫn từng bước cấu hình file chỉ dẫn và kịch bản thực tế.

---

## 1. Tại sao Codex lại là thư ký AI lý tưởng nhất?

Các trợ lý ảo trên nền web gặp phải một hạn chế chí mạng: **không có tay chân trong máy tính của bạn**. Bạn phải tự tay tải file xuống, bấm mở file, copy nội dung rồi dán ngược lại lên web. 

Codex xóa bỏ hoàn toàn rào cản này:
```
Vòng lặp công việc của Thư ký AI bằng Codex:
┌─────────────────────────────────────────────────────────────┐
│                 Thư mục làm việc máy tính                   │
│   (Downloads / Tài liệu dự án / Hóa đơn / Ghi chú họp)      │
└──────────────────────────────┬──────────────────────────────┘
                               │ Đọc trực tiếp không cần upload
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                      Thư ký AI (Codex)                      │
│   • Phân loại tài liệu theo logic nghiệp vụ                 │
│   • Trích xuất thông tin bảng biểu sang Excel               │
│   • Tự động viết báo cáo tóm tắt ra file Markdown/PDF       │
└──────────────────────────────┬──────────────────────────────┘
                               │ Lưu kết quả trực tiếp
                               ▼
                 Thành phẩm sẵn sàng trên máy tính
```

---

## 2. Các bước thiết lập "Thư Ký AI" trong 5 phút

### Bước 1: Tạo tệp quy chuẩn làm việc `ASSISTANT_RULES.md`
Đặt tệp này ngay tại thư mục làm việc chính của bạn. Đây là "sổ tay hướng dẫn việc" giúp Codex luôn hiểu phong cách và quy tắc của bạn:

```markdown
# NGUYÊN TẮC HOẠT ĐỘNG CỦA THƯ KÝ AI

1. Ngôn ngữ giao tiếp: Tiếng Việt trang trọng, lịch sự, ngắn gọn và đi thẳng vào trọng tâm.
2. Xử lý tài liệu:
   - Mọi tệp báo cáo xuất ra phải có định dạng bảng Markdown rõ ràng.
   - Khi dọn dẹp thư mục Downloads, không được xóa file mà chỉ di chuyển vào thư mục lưu trữ /Archive.
3. Nguyên tắc an toàn:
   - Không can thiệp hoặc sửa đổi các tệp cấu hình hệ thống (.env, .git).
```

### Bước 2: Kịch bản 1 – Tự động quét và phân loại thư mục Downloads
Sau một tuần làm việc, thư mục `Downloads` của bạn thường trở thành "bãi rác" tệp tin. Hãy mở Codex và gõ lệnh sau:

```text
"Hãy kiểm tra toàn bộ tệp trong thư mục Downloads:
- Gom các file PDF hóa đơn vào thư mục /TaiChinh/HoaDon/
- Gom ảnh chụp màn hình (.png, .jpg) vào thư mục /Media/Screenshots/
- Liệt kê danh sách các file nặng hơn 100MB để tôi xem xét xóa thủ công."
```

### Bước 3: Kịch bản 2 – Trích xuất dữ liệu báo cáo từ nhiều hóa đơn PDF
Codex có thể đọc trực tiếp các tệp PDF bằng các thư viện Python ngầm mà không làm rò rỉ dữ liệu lên các server bên thứ ba:

```text
"Đọc tất cả file PDF trong thư mục /HoaDonThang8. 
Trích xuất các cột: Số hóa đơn, Ngày xuất, Tên nhà cung cấp, Mã số thuế, Tổng tiền trước thuế, Tiền thuế VAT và Tổng tiền thanh toán.
Lưu tất cả vào bảng tính Excel hoa_don_thang_8.xlsx."
```

---

## 3. Mẹo tối ưu hóa hiệu suất làm việc với Codex

1. **Giao việc theo ngữ cảnh cụ thể:** Thay vì nói chung chung *"Hãy làm báo cáo giúp tôi"*, hãy cung cấp file đầu vào và tiêu chuẩn đầu ra rõ ràng.
2. **Tận dụng khả năng tự sửa lỗi:** Nếu script trích xuất gặp một file PDF lỗi font, Codex sẽ tự động thử các bộ giải mã khác nhau (PyPDF, pdfplumber, Tesseract OCR) cho đến khi thành công.
3. **Bảo mật tuyệt đối:** Vì toàn bộ quá trình đọc và ghi diễn ra cục bộ trên máy trạm của bạn, bí mật kinh doanh và số liệu tài chính không bao giờ bị lưu lại trên các dịch vụ đám mây công cộng.
