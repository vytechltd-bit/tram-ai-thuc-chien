# Phần máy chủ của Combo Skill

Trang `goi.html` gọi các API trong thư mục `api/`, chạy bằng Vercel Functions, không cần cài thêm thư viện.

## Cài đặt
1. Chạy `001_ma_truy_cap.sql` rồi `002_don_hang.sql` trong SQL Editor của Supabase.
   Đã chạy ngày 2026-12-23 trên dự án `kol-ai-skill-world`, dùng chung với agentskillsvn.
2. Bucket **private** tên `tram-goi` đã tạo. Đưa file vào theo đường dẫn `skills/<slug>.zip` và `kho-skill-thuc-chien.zip`.
3. Đặt biến môi trường trên Vercel, không ghi vào repo vì repo công khai:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `TRAM_KHOA_BAM`: chuỗi ngẫu nhiên dài. Đổi giá trị này là mọi mã đã cấp mất hiệu lực.
   - `TRAM_NGAN_HANG`, `TRAM_SO_TAI_KHOAN`, `TRAM_CHU_TAI_KHOAN`: tài khoản nhận tiền. Tên ngân hàng theo https://vietqr.app/banks.json, ví dụ `TPBank`.
   - `TRAM_SEPAY_API_KEY`: chuỗi ngẫu nhiên dài, trùng với khóa đặt trên SePay.
   - Tùy chọn, để gửi email qua Resend: `TRAM_RESEND_KEY`, `TRAM_EMAIL_BAO` (email chủ trang nhận tin có đơn),
     `TRAM_EMAIL_GUI` (tùy chọn, đổi địa chỉ gửi; mặc định `ma@mail.agentskillsvn.tech`, đã xác minh trên Resend). Thiếu `TRAM_RESEND_KEY` thì chỉ không có email.
4. Sau khi `/api/sepay` đã chạy trên live, vào SePay thêm một webhook **mới**, không sửa webhook của agentskillsvn:
   - URL `https://<tên miền>/api/sepay`, sự kiện tiền vào, đúng tài khoản ở `TRAM_SO_TAI_KHOAN`.
   - Xác thực kiểu API Key, dùng khóa riêng ở `TRAM_SEPAY_API_KEY`.
   - Tắt mục bỏ qua giao dịch không có mã thanh toán, vì nội dung của đơn ở đây bắt đầu bằng `TRAM`, khác tiền tố của agentskillsvn.
   - Bấm gửi thử, phải thấy 200. Trả 401 là sai khóa, 500 là thiếu biến môi trường.
   - Thử thật: tạo một đơn trên trang rồi chuyển số tiền nhỏ, trang phải báo đã nhận số tiền đó.
   Hai webhook chạy song song được: bên này chỉ nhận nội dung `TRAM...`, agentskillsvn chỉ nhận `DH...`.
   agentskillsvn trả `success: false` cho giao dịch lạ nên SePay có thể ghi lỗi ở webhook cũ. Tắt webhook cũ khi trang đó ngừng bán.
5. Điền tên, giá, thời hạn trong `assets/goi-cau-hinh.js`. Giá hoặc thời hạn còn `null` thì trang chưa nhận đơn.

## Quy tắc
- Lâu không có truy cập thì cơ sở dữ liệu tự ngủ. Lần gọi đầu sau đó chậm hơn, đo được khoảng 8 giây.
- Mã có dạng `TRAM-XXXX-XXXX-XXXX`, chỉ lưu bản băm. Khách mất mã: xem lại bằng `ma-cua-don.js`.
- Mỗi mã dùng tối đa 3 máy (cột `so_may_toi_da`). Bấm "Thoát mã" sẽ trả lại một lượt.
- Khóa mã: đặt `khoa = true`, có hiệu lực ngay ở lần tải tiếp theo.
- Nhập sai 10 lần trong 15 phút thì địa chỉ mạng đó phải chờ.
- Link tải sống 120 giây.

- Khách chuyển thiếu thì trang báo số còn thiếu, chuyển bù được cộng dồn. SePay gửi trùng chỉ tính một lần.
- Khách sửa hoặc xóa nội dung chuyển khoản thì đơn không tự khớp, cần xử lý tay.
