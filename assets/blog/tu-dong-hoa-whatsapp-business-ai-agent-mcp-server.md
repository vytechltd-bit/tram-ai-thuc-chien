WhatsApp Business từ lâu đã là kênh liên lạc và chốt đơn chủ lực của hàng triệu doanh nghiệp kinh doanh xuyên biên giới và các sàn thương mại điện tử. Tuy nhiên, việc vận hành đội ngũ trực chat 24/7 luôn tốn kém chi phí, trong khi các giải pháp chatbot dạng cây quyết định (rule-based bot) cũ kỹ thường gây ức chế cho khách hàng vì sự cứng nhắc.

Với việc Meta chính thức phát hành **WhatsApp Business Tools MCP Server**, các doanh nghiệp hiện đã có thể kết nối trực tiếp các AI Coding & Business Agent (như Claude Code, Cursor, Codex, hoặc Antigravity) vào hạ tầng WhatsApp Cloud API. Điều này mở ra khả năng tự động hóa vượt bậc: AI không chỉ trả lời tin nhắn mà còn có thể tra cứu đơn hàng trong cơ sở dữ liệu, kiểm tra tồn kho và kích hoạt kịch bản upsell một cách thông minh.

Dưới đây là cẩm nang hướng dẫn triển khai từ kỹ sư hệ thống của Trạm AI Thực Chiến.

---

## 1. Sơ Đồ Kiến Trúc Hệ Thống WhatsApp MCP

```
┌────────────────────────────────────────────────────────────────────────┐
│                        NGƯỜI DÙNG CUỐI (WHATSAPP)                      │
│                  Khách hàng gửi tin nhắn thoại / văn bản               │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Webhook HTTPS
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                      META WHATSAPP CLOUD API                           │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ JSON Payload
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                 WHATSAPP BUSINESS TOOLS MCP SERVER                     │
│  - Tool: send_whatsapp_message                                         │
│  - Tool: get_conversation_context                                     │
│  - Tool: search_product_catalog                                       │
│  - Tool: update_customer_crm_tag                                      │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Function Calling
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                       AI AGENT ORCHESTRATION                           │
│     [Triage Agent: Lọc ý định] ──► [Sales Agent: Tư vấn & Chốt đơn]    │
│                                └──► [Support Agent: Xử lý khiếu nại]  │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Hướng Dẫn Cấu Hình Chi Tiết

### Bước 1: Chuẩn bị thông tin xác thực trên Meta for Developers
1. Truy cập trang Meta for Developers và mở ứng dụng WhatsApp Business của bạn.
2. Lấy 3 thông số bắt buộc:
   - `WHATSAPP_PHONE_NUMBER_ID`: ID số điện thoại đăng ký nhận tin.
   - `WHATSAPP_BUSINESS_ACCOUNT_ID`: ID tài khoản doanh nghiệp.
   - `WHATSAPP_SYSTEM_USER_ACCESS_TOKEN`: Mã truy cập vĩnh viễn cấp quyền `whatsapp_business_messaging`.

### Bước 2: Thiết lập MCP Server trong môi trường Node.js
Tạo tệp cấu hình cho tác tử điều phối:

```json
{
  "mcpServers": {
    "whatsapp-business": {
      "command": "npx",
      "args": ["-y", "@meta/whatsapp-business-mcp"],
      "env": {
        "WHATSAPP_TOKEN": "EAAX...YOUR_TOKEN",
        "PHONE_NUMBER_ID": "10928374658",
        "CATALOG_SYNC_ENABLED": "true",
        "PII_MASKING_ENABLED": "true"
      }
    }
  }
}
```

---

## 3. Phân Luồng Đa Tác Tử (Multi-Agent Swarm) Xử Lý Tin Nhắn

Để tối ưu chi phí token và tránh quá tải, không nên dùng mô hình đắt nhất cho mọi tin nhắn. Chúng tôi áp dụng kiến trúc [Kiến Trúc Multi-Agent Swarm Tiết Kiệm Chi Phí](#/blog/kien-truc-multi-agent-swarm-ruflo-claude-flow-toi-uu-chi-phi):

1. **Tác tử Tiền Trạm (Triage Agent - Dùng model siêu nhẹ như Claude Haiku 4.5 hoặc GPT-5.6 Luna)**:
   - Đọc tin nhắn đến từ khách hàng.
   - Phân loại: Đây là câu hỏi giá sản phẩm, yêu cầu tra cứu đơn hay khiếu nại chất lượng?
2. **Tác tử Chuyên Môn (Sales / Support Agent - Dùng Claude Sonnet 5 hoặc GPT-6 Astra)**:
   - Gọi tool `search_product_catalog` để lấy giá thực tế và link thanh toán.
   - Trả lời khách hàng bằng tiếng Việt tự nhiên, thân thiện, không dùng đại từ nhân xưng thô cứng.
3. **Tác tử Báo Động (Escalation Agent)**:
   - Nếu phát hiện từ khóa giận dữ hoặc tranh chấp tài chính, lập tức chuyển tiếp đoạn hội thoại cho nhân viên trực chat con người.

---

## 4. Rào Chắn Vệ Sinh Dữ Liệu Khách Hàng (PII Hygiene)

> [!IMPORTANT]
> Dữ liệu trên WhatsApp chứa nhiều thông tin nhạy cảm (Số điện thoại, địa chỉ nhận hàng, số tài khoản ngân hàng). Hãy luôn kích hoạt tính năng **PII Masking** trên MCP Server để che giấu các thông tin này trước khi chuyển nội dung tới mô hình AI LLM, tuân thủ nghiêm ngặt quy chuẩn bảo mật doanh nghiệp.

---

### Nguồn tham khảo & Tài liệu kỹ thuật
- Nguồn: SkillsBridge
- Tài liệu tích hợp: Meta WhatsApp Cloud API Documentation
- Kiến trúc mở rộng: [Kiến Trúc Multi-Agent Swarm Tiết Kiệm Chi Phí](#/blog/kien-truc-multi-agent-swarm-ruflo-claude-flow-toi-uu-chi-phi)
