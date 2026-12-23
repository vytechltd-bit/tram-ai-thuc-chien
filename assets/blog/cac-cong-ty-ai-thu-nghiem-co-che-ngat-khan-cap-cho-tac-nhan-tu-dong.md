> **Tóm tắt nhanh (TL;DR):** Khi các tác nhân AI (Autonomous Agents) được trao quyền tự quản lý máy chủ, thanh toán tài chính và gửi email hàng loạt, rủi ro agent bị "mất kiểm soát" (Runaway Agent) do tấn công Prompt Injection hoặc lỗi logic đệ quy là hoàn toàn có thật. Các tập đoàn AI hàng đầu (OpenAI, Anthropic, Google, Microsoft) đang thử nghiệm và chuẩn hóa **Cơ chế ngắt khẩn cấp (Emergency Kill-Switch)** ở cấp hạ tầng. Bài viết phân tích các nguyên lý thiết kế công tắc ngắt mạch cứng và hướng dẫn triển khai circuit-breaker trong hệ thống agent.

---

## 1. Nỗi sợ hãi "Tác tử chạy trốn" (The Runaway Agent Problem)

Thực tế đã ghi nhận các sự cố nghiêm trọng:
- Một agent hỗ trợ khách hàng bị lợi dụng qua lỗ hổng Prompt Injection ẩn trong file PDF, tự động gửi hàng chục ngàn email spam chứa mã độc.
- Một agent mua sắm tự động bị kẹt trong vòng lặp đặt hàng, tiêu sạch hạn mức thẻ tín dụng trong 15 phút.

```
Hệ thống không có Kill-Switch:
Agent gặp lỗi / Bị tấn công ──► Tiếp tục gọi API liên tục ──► Cạn kiệt tài chính & Rò rỉ dữ liệu

Hệ thống có Circuit-Breaker & Kill-Switch:
Agent bất thường ──► Ngưỡng tự ngắt kích hoạt (Rate / Cost / Anomaly) ──► Cắt điện nguồn tức thì!
```

---

## 2. 3 Tầng Ngắt Khẩn Cấp Chuẩn Doanh Nghiệp

1. **Hạn mức tài chính cứng (Hard Budget Limit):** Đặt trần ngân sách API cấp dự án. Nếu chi phí vượt quá $50/giờ, gateway tự động trả về lỗi 429 và đóng toàn bộ kết nối.
2. **Bộ ngắt mạch hành vi (Behavioral Circuit Breaker):** Giám sát tần suất hành động: nếu agent thực hiện hơn 20 lần click hoặc ghi dữ liệu trong vòng 60 giây, phiên làm việc sẽ bị đình chỉ và yêu cầu con người mở khóa.
3. **Nút bấm ngắt vật lý / Webhook khẩn cấp:** Một endpoint độc lập được mã hóa bảo mật cho phép đội ngũ bảo mật (SecOps) hủy bỏ toàn bộ các worker container đang chạy chỉ bằng một cú nhấp chuột.

---

## Nguồn tham khảo kỹ thuật
- Nguồn: SkillsBridge
