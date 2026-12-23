> **Tóm tắt nhanh (TL;DR):** Nếu email của bạn vẫn chỉ dùng `Chào {{Tên}}` hay `Công ty {{Ten_Cong_Ty}}`, người nhận sẽ nhận ra ngay đó là thư rác được gửi đồng loạt cho 5.000 người. Kỹ thuật **Biến Mềm (Soft Variables)** giải quyết triệt để vấn đề này: Bạn tự tay viết 90% khung email bằng chất giọng thật của mình, và chỉ để AI điền đúng 2 - 3 cụm từ (tối đa 10 - 15 từ) dựa trên nỗi đau thực tế của từng khách hàng.

---

## Biến Cứng Và Biến Mềm: Khác Nhau Ở Đâu?

Hãy quan sát sự khác biệt khi tiếp cận một khách hàng tên Lan, làm kế toán tại Đà Nẵng, đăng ký vì *"muốn dùng AI làm báo cáo nhanh hơn"* và gặp khó khăn *"sếp không tin số liệu AI làm ra"*:

| Đặc điểm so sánh | Biến cứng truyền thống (Merge Tags) | Biến mềm AI (Soft Variables) |
|---|---|---|
| **Cơ chế xử lý** | Sao chép nguyên văn cột dữ liệu và dán vào ô trống | Đọc toàn bộ hàng dữ liệu, suy luận ngữ cảnh và chắp bút cụm từ phù hợp |
| **Câu văn đầu ra** | *"Cảm ơn bạn đăng ký vì muốn dùng AI làm báo cáo nhanh hơn."* | *"nhất là khi bạn đang muốn rút ngắn mấy buổi tối làm báo cáo cuối tháng"* |
| **Cảm nhận của người nhận** | Rập khuôn, vô cảm, nhận diện ngay là email máy móc | Được thấu hiểu sâu sắc, viết riêng cho cá nhân mình |
| **Tỷ lệ phản hồi (Reply rate)** | Dưới 3% | Đạt từ 18% - 25% trong các chiến dịch thực tế |

---

## Vì Sao Tuyệt Đối Không Cho AI Viết Trọn Vẹn Cả Lá Thư?

Nhiều người mắc sai lầm khi giao toàn quyền: *"Hãy viết một email chào hàng cho từng khách hàng trong danh sách"*.  
Hậu quả là những lá thư dài dòng, văn hoa giả tạo, lạm dụng dấu gạch ngang dài (`—`), tràn ngập lời khen quá đà và câu từ sáo rỗng. Độc giả hiện nay có bộ lọc tinh vi: Nhìn thấy cấu trúc văn phong AI là xóa ngay sau 2 giây.

**Quy tắc vàng của AgentSkills:**
- **90% là chữ của bạn:** Thể hiện sự gãy gọn, kinh nghiệm bán hàng thực tế và phong cách xưng hô chân thật của người Việt.
- **10% là chữ của AI:** Nhưng đó là 10% chứa đựng sự sắc sảo nhất – điểm trúng khó khăn đặc thù của người nhận.

---

## Quy Trình 4 Bước Triển Khai Thực Chiến

```mermaid
graph LR
    A[Google Sheet 100 Khách] --> B[Mẫu Email Chứa 3 Biến Mềm]
    B --> C[Claude Code Tab Code & Drive Connector]
    C --> D[Kiểm Tra Rà Soát Dưới 15 Từ]
    D --> E[Gửi Test 5 Email Thật Qua Gmail]
```

### Bước 1: Chuẩn bị mẫu email chuẩn với tên biến mang tính chỉ thị
Mở tệp mẫu email, thiết kế vị trí biến mềm sao cho tên biến chính là một câu lệnh hướng dẫn:

```text
Chào {{tên}},

Chào mừng bạn tham gia cộng đồng AgentSkills Việt Nam. Mình rất vui khi bạn có mặt ở đây, nhất là vì {{lý do ngắn gọn và chân thực khiến bạn này quan tâm tới AI}}.

Mình chỉ muốn chia sẻ 3 điều ngắn gọn:
1. Mỗi tuần đội ngũ sẽ gửi một hướng dẫn thực chiến kèm file mẫu. Tài liệu này đặc biệt phù hợp với bạn vì {{lý do ngắn giải thích tài liệu giúp ích cho ngành nghề hoặc công cụ của bạn}}.
2. Cứ thoải mái đặt câu hỏi trong nhóm, mình và các anh em kỹ thuật sẽ phản hồi trong ngày.
3. Mình biết vấn đề đang làm bạn trăn trở nhất là {{khó khăn lớn nhất, diễn đạt lại thật ngắn gọn dưới 10 từ}}. Hãy coi cộng đồng là nơi đồng hành tháo gỡ rào cản đó.

Hẹn gặp bạn trong nhóm thảo luận!
Mai Anh
```

### Bước 2: Câu lệnh điều khiển Claude Code xử lý hàng loạt
Mở **Claude Code** (chuyển sang tab Code), kích hoạt kết nối Google Drive và gửi prompt sau:

```text
Dưới đây là mẫu email chào mừng. Ba chỗ trong ngoặc nhọn kép {{...}} là các biến mềm do bạn viết. Giọng văn: Thân thiện, ngắn gọn, nói thẳng, xưng mình gọi bạn, tuyệt đối không dùng dấu gạch ngang dài.

Nhiệm vụ: Đọc Google Sheet tên 'dang-ky-hoi-vien' trong Drive (gồm 6 cột: Tên, Nghề nghiệp, Thành phố, Lý do đăng ký, Công cụ đang dùng, Khó khăn lớn nhất).

Yêu cầu thực thi:
1. Đọc TỪNG DÒNG dữ liệu một cách độc lập. Không suy diễn hoặc lấy mẫu đại diện.
2. Với MỖI dòng, viết giá trị cụ thể cho 3 biến mềm. Nếu hai khách hàng có cùng lý do, bạn phải kết hợp thêm nghề nghiệp và công cụ của họ để tạo ra hai câu diễn đạt hoàn toàn khác nhau.
3. KHÔNG chỉnh sửa bảng tính gốc. Hãy tạo bảng tính mới tên 'dang-ky-hoi-vien-ca-nhan-hoa' giữ nguyên 6 cột cũ và bổ sung 3 cột mới ở cuối: 'Ly_Do_AI', 'Loi_Ich_AI', 'Kho_Khan_AI'.
4. Kiểm tra đảm bảo đủ 100% số dòng, không để ô trống trước khi trả về liên kết.
```

### Bước 3: Rà soát và ép độ dài xuống dưới 15 từ
Ở lần chạy đầu tiên, mô hình thường có xu hướng viết câu hoàn chỉnh có đầy đủ chủ ngữ vị ngữ (ví dụ: *"Khó khăn lớn nhất của chị Lan là sếp chưa tin tưởng số liệu"*). Khi ghép vào mẫu email, câu văn sẽ bị lặp từ và mất tự nhiên.

Hãy phản hồi ngay trong phiên làm việc:
```text
Kết quả rất tốt. Bây giờ hãy tinh chỉnh lại: Ép độ dài của 2 cột đầu xuống dưới 12 từ, cột khó khăn xuống 5-7 từ. Không viết thành câu độc lập có chủ ngữ, không nhắc lại tên riêng, chỉ viết thành một cụm vị ngữ để ráp nối liền mạch vào giữa câu văn. Cập nhật lại sang sheet phiên bản 2.
```

### Bước 4: Kiểm thử trực tiếp 5 email mẫu qua Gmail Connector
Kích hoạt kết nối **Gmail Connector** trên Claude Code. Yêu cầu mô hình chọn ngẫu nhiên 5 dòng dữ liệu trong bảng tính mới, ráp vào mẫu thư và gửi trực tiếp về hộp thư nội bộ của bạn để kiểm tra hiển thị thực tế trên điện thoại.

---

## Tiêu Chuẩn Bảo Mật Dữ Liệu Khách Hàng (Đức Thành lưu ý)

- **Nguyên tắc Secret Hygiene:** Khi xử lý danh sách khách hàng doanh nghiệp, loại bỏ các trường thông tin nhạy cảm (mật khẩu, số tài khoản ngân hàng, thông tin định danh cá nhân CCCD) trước khi đưa vào thư mục làm việc của tác nhân.
- **Quyền riêng tư:** Tận dụng bộ nhớ cục bộ trên máy và môi trường bảo mật của gói Claude Doanh nghiệp để đảm bảo dữ liệu không bị đem đi huấn luyện mô hình chung.

Liên kết hữu ích: Kết hợp kỹ thuật này cùng [Quy trình sản xuất Poster & Ảnh tư liệu](#/skill-agent/poster-san-pham) để đính kèm hình ảnh minh họa cá nhân hóa vào chiến dịch outreach.

---

### Nguồn tham khảo & Trích dẫn kỹ thuật:
- Nguồn: AI 5 Phút
- *Tài liệu tích hợp Google Workspace & Claude Code Connectors.*
- *Kiểm thử thực nghiệm hiệu quả chuyển đổi Email 2026: AgentSkills Lab.*
