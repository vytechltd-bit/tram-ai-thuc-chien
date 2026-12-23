> **Tóm tắt nhanh (TL;DR):** Hầu hết mọi người khi làm dashboard với AI đều mắc sai lầm là gom hết số liệu ném vào khung chat và gõ *"vẽ biểu đồ giúp tôi"*, tạo ra những bảng biểu màu xanh buồn tẻ không ai muốn mở lại lần hai. Bản chất của một Dashboard hiện đại là **một ứng dụng web tương tác hoàn chỉnh**. Bài viết này hướng dẫn phương pháp kiến trúc 2 tầng model (Opus dựng khung, Sonnet sinh biến thể) và điều phối 5 tác nhân con (Subagents) chạy song song để tạo ra 5 bản thiết kế độc đáo từ 50.000 dòng dữ liệu CSV.

---

## Vì Sao Phải Tự Dựng Dashboard Riêng?

Trong thực tế, doanh nghiệp nào cũng sử dụng nhiều nền tảng:
- Chi phí quảng cáo nằm ở Facebook Ads Manager và Google Ads.
- Dữ liệu truy cập nằm ở Google Analytics 4.
- Lượng khách tiềm năng nằm trong CRM hoặc Google Sheet.
- Dữ liệu cuộc gọi tư vấn nằm ở hệ thống tổng đài.

Hàng tháng, các đội ngũ marketing phải dành trọn 1 - 2 ngày làm báo cáo: Xuất số liệu từ 5 nơi, ghép vào slide, định dạng màu mè rồi gửi khách.  
Mục tiêu của quy trình tự động hóa này là **xóa bỏ hoàn toàn "ngày làm báo cáo"** – biến số liệu thành một trang web tự cập nhật, tự phát hiện bất thường và thông báo cho bạn ngay khi có sự cố.

---

## Kiến Trúc Phân Tầng Mô Hình (Dual-Model Strategy)

```text
┌──────────────────────────────────────────────────────────────┐
│ TẦNG 1: QUY HOẠCH & DỰNG KHUNG (Mô hình Opus / Suy nghĩ sâu) │
│ - Đọc hiểu tệp mo-ta.md và liên kết quan hệ 11 file CSV      │
│ - Xác định trục phân tích chính (Khách hàng thay vì Phễu)   │
│ - Dựng khung web nguyên bản chứa dữ liệu thật (Chưa làm đẹp) │
└──────────────────────────────┬───────────────────────────────┘
                               │ (Chuyển giao Wireframe)
┌──────────────────────────────▼───────────────────────────────┐
│ TẦNG 2: SINH BIẾN THỂ SONG SONG (Mô hình Sonnet - Tốc độ cao)│
│ - Kích hoạt 5 Subagents chạy song song cùng lúc:            │
│   ├─ Subagent 1: Phong cách Tạp chí (Editorial Magazine)     │
│   ├─ Subagent 2: Phong cách Dòng lệnh (Terminal Hacker CLI)  │
│   ├─ Subagent 3: Phong cách Thụy Sĩ tối giản (Swiss Grid)    │
│   ├─ Subagent 4: Phong cách Bảng điều hành dày đặc (Executive)│
│   └─ Subagent 5: Phong cách In ấn cổ điển (Warm Print)       │
└──────────────────────────────────────────────────────────────┘
```

> [!TIP]
> **Nguyên tắc vàng tối ưu chi phí:** "Đắt dựng khung, rẻ sinh biến thể". Sử dụng mô hình đắt tiền cho khâu tư duy kiến trúc ban đầu (chỉ chạy một lần), sau đó chuyển sang mô hình chi phí thấp để nhân bản giao diện. Điều này giúp bạn tiết kiệm tới 70% hạn mức token.

---

## Tệp `mo-ta.md` – Bản Đồ Quan Hệ Sống Còn

Khi làm việc với bộ dữ liệu gồm 11 file CSV (khoảng 50.000 dòng dữ liệu về hoạt động tư vấn, lead, chi phí kênh, doanh thu), sai lầm lớn nhất là để AI tự đoán các mối quan hệ giữa các bảng.  
Một tệp văn bản `mo-ta.md` ngắn gọn dài 1 trang mô tả:
- Cột `ma_khach` trong file `khach_hang.csv` liên kết với cột nào trong file `hoat_dong_tu_van.csv`.
- Đơn vị tính của các cột thời lượng (giây hay phút).
- Ý nghĩa của các trạng thái giao dịch.

Dành 10 phút viết tệp mô tả này sẽ giúp bạn tiết kiệm cả buổi chiều khắc phục lỗi tính toán sai lệch.

---

## Điều Phối 5 Tác Nhân Con (Subagents) Chạy Song Song

Thay vì chờ đợi theo thứ tự tuần tự (làm xong bản 1 mới làm bản 2 mất 45 phút), chúng ta phân bổ cho **5 tác nhân con độc lập** chạy đồng thời:

```text
Prompt chỉ thị cho Claude Code:
Khung cấu trúc HTML đã hoàn tất và chuẩn xác về dữ liệu.
Nhiệm vụ: Tạo 5 tác nhân con chạy song song để thiết kế 5 bản giao diện hoàn chỉnh độc lập:
1. Bản v1: Phong cách Tạp chí hiện đại (Magazine).
2. Bản v2: Phong cách Dòng lệnh tối màu (Hacker CLI) cho phép gõ phím tìm nhanh.
3. Bản v3: Phong cách Thụy Sĩ tối giản, lưới căn chỉnh chuẩn xác (Swiss Minimalist).
4. Bản v4: Phong cách Bảng điều hành mật độ thông tin dày đặc (Executive Dense).
5. Bản v5: Phong cách In ấn tông màu kem ấm áp (Warm Print).

RÀNG BUỘC NGHIÊM NGẶT: Cả 5 bản phải giữ nguyên 100% dữ liệu gốc và mục "Tín hiệu bất thường (Signals)" phải tự động phát hiện đúng các điểm bất thường giống nhau. Lưu mỗi bản vào thư mục riêng từ v1 đến v5.
```

Sau khoảng 8 - 9 phút chạy song song, bạn sẽ có ngay 5 phiên bản dashboard hoàn chỉnh để lựa chọn bản phù hợp nhất với phong cách quản trị của doanh nghiệp mình.

---

## Tính Năng "Tín Hiệu Bất Thường" (Signal Detection)

Điểm đắt giá nhất của một Dashboard AI không nằm ở những biểu đồ tròn hay biểu đồ cột đẹp mắt, mà nằm ở **khả năng tự động phát hiện bất thường**:
- **Cảnh báo sớm:** Thuật toán tự động so sánh số liệu tuần này với trung bình 4 tuần trước. Nếu lead của một khách hàng giảm đột ngột từ 57 lead/ngày xuống còn 3 lead/ngày trong khi chi phí cho mỗi lead vọt lên gấp 10 lần, hệ thống sẽ đưa ngay cảnh báo màu đỏ lên đầu trang.
- **Tín hiệu chuyển đổi:** Phát hiện tỷ lệ chốt deal của một nhân viên tư vấn đang thấp bất thường (15% so với mức trung bình 24% của cả đội) để người quản lý kịp thời hỗ trợ đào tạo lại.

> [!IMPORTANT]
> **Nguyên tắc tính toán:** Mọi phép tính số học (tổng, trung bình, tỷ lệ) phải được tính bằng mã lệnh trực tiếp từ dữ liệu CSV. AI chỉ đảm nhận vai trò diễn giải ngôn ngữ tự nhiên và làm nổi bật tín hiệu bất thường. Tuyệt đối không để AI tự cộng trừ nhẩm trong đầu.

---

## Đóng Gói Thành Kỹ Năng & Tự Động Xuất Bản

Sau khi đã hoàn thiện bản thiết kế ưng ý:
1. **Gói thành Skill:** Yêu cầu Claude Code đóng gói quy trình thành lệnh `/dashboard-marketing`. Tháng sau khi có thư mục dữ liệu mới, bạn chỉ cần gõ đúng lệnh này là toàn bộ dashboard mới sẽ được tạo trong 20 phút.
2. **Lên lịch Cloud Routine:** Thiết lập routine chạy ngầm lúc 6:00 sáng mỗi ngày, tự động đọc file CSV mới tải lên Google Drive, cập nhật lại web dashboard và gửi thông báo qua email hoặc Telegram nếu xuất hiện tín hiệu bất thường nghiêm trọng.

Tham khảo thêm: Tích hợp bảng biểu với [Skill Thiết Kế Đồ Họa & Poster](#/skill-agent/poster-san-pham) và [Xây Dựng Portfolio / Dashboard Với Codex](#/blog/thiet-ke-portfolio-bang-codex).

---

### Nguồn tham khảo & Trích dẫn thực tế:
- Nguồn: AI 5 Phút
- *Kỹ thuật điều phối Subagents song song trên Claude Code Engine.*
- *AgentSkills Analytics & Automation Best Practices.*
