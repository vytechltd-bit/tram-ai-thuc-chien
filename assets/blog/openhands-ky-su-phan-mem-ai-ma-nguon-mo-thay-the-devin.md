Đầu năm 2024, khi Cognition Labs công bố Devin – mô hình "Kỹ sư phần mềm AI tự hành đầu tiên trên thế giới", cả ngành công nghệ đã chấn động trước viễn cảnh một tác tử AI có thể tự đọc issue, tự gõ lệnh terminal, tự viết code và tự sửa lỗi. Tuy nhiên, sự khép kín, danh sách chờ đợi kéo dài và mức chi phí đắt đỏ của Devin đã thúc đẩy cộng đồng công nghệ tìm kiếm một giải pháp thay thế tự do và minh bạch hơn.

Đó chính là lúc dự án mã nguồn mở **OpenHands** (tiền thân là OpenDevin) ra đời. Được bảo trợ bởi tổ chức All-Hands AI và đóng góp bởi hàng ngàn kỹ sư trên toàn cầu, OpenHands nhanh chóng vươn lên vị trí dẫn đầu trên bảng xếp hạng **SWE-bench** (bài kiểm tra chuẩn mực quốc tế về năng lực giải quyết các lỗi phần mềm thực tế trong các kho mã nguồn GitHub).

Khác với các tiện ích mở rộng IDE chỉ gợi ý từng đoạn code ngắn, OpenHands là một kỹ sư phần mềm thực thụ hoạt động trong một môi trường hộp cát (Sandbox), có toàn quyền sử dụng Terminal, trình duyệt web và công cụ chỉnh sửa tệp tin để hoàn thành trọn vẹn một dự án phần mềm.

Dưới đây là hướng dẫn chi tiết cách triển khai OpenHands cục bộ bằng Docker và trải nghiệm quy trình giao việc tự động sửa lỗi thực tế.

---

## 1. Kiến Trúc Vận Hành Của OpenHands

Sức mạnh của OpenHands nằm ở vòng lặp tương tác giữa tác tử và môi trường thực thi (**Agent-Environment Loop**):

```
┌────────────────────────────────────────────────────────┐
│             OPENHANDS AGENT BRAIN                      │
│   (Claude 3.5 Sonnet / GPT-4o / DeepSeek / Local LLM)  │
└──────────────────────────┬─────────────────────────────┘
                           │ Lên kế hoạch & Ra quyết định
                           ▼
┌────────────────────────────────────────────────────────┐
│             DOCKER EXECUTION SANDBOX                   │
│  ┌────────────────────┐      ┌──────────────────────┐  │
│  │   Bash Terminal    │      │     File Editor      │  │
│  │   (pip, npm, git)  │      │   (Read, Write, Diff)│  │
│  └────────────────────┘      └──────────────────────┘  │
│  ┌────────────────────┐      ┌──────────────────────┐  │
│  │    Web Browser     │      │   Jupyter Runtime    │  │
│  │   (Search docs)    │      │   (Data exploration) │  │
│  └────────────────────┘      └──────────────────────┘  │
└──────────────────────────┬─────────────────────────────┘
                           │ Quan sát kết quả (Observation)
                           ▼
              [Phản hồi & Lặp lại cho đến khi PASS]
```

1. **Bộ não suy luận (Agent Core):** Hỗ trợ nhiều mô hình tư duy khác nhau (CodeActAgent, PlannerAgent). Tác tử phân tích yêu cầu bằng ngôn ngữ tự nhiên, chia nhỏ thành các bước thực thi và tự kiểm tra tiến độ.
2. **Hộp cát Docker biệt lập (Docker Sandbox):** Toàn bộ các thao tác nguy hiểm như chạy lệnh terminal, cài đặt thư viện (`npm install`, `pip install`) đều diễn ra bên trong container. Máy tính cá nhân của bạn hoàn toàn an toàn trước các rủi ro phát sinh từ mã nguồn thử nghiệm.
3. **Giao diện làm việc trực quan (Modern Web UI):** Tích hợp sẵn khung chat, trình duyệt tệp tin, cửa sổ terminal tương tác trực tiếp và khung xem trước kết quả ứng dụng web.

---

## 2. Hướng Dẫn Cài Đặt Và Triển Khai Bằng Docker

OpenHands hỗ trợ triển khai trên Linux, macOS và Windows (thông qua WSL2) chỉ bằng một câu lệnh Docker duy nhất.

### Bước 1: Chuẩn bị môi trường
* Đảm bảo máy tính đã cài đặt **Docker Desktop** và Docker daemon đang chạy.
* Chuẩn bị sẵn API Key của mô hình khuyến nghị: **Claude 3.5 Sonnet** (Anthropic) hoặc **GPT-4o** (OpenAI). OpenHands cũng hỗ trợ kết nối mô hình cục bộ qua Ollama.

### Bước 2: Kích hoạt OpenHands qua Docker
Mở Terminal và chạy lệnh sau (thay thế biến môi trường tương ứng):

```bash
docker run -it --rm --pull=always \
    -e SANDBOX_USER_ID=$(id -u) \
    -e WORKSPACE_BASE=$PWD/workspace \
    -e LLM_MODEL="anthropic/claude-3-5-sonnet-20241022" \
    -e LLM_API_KEY="sk-ant-api-your-key-here" \
    -v /var/run/docker.sock:/var/run/docker.sock \
    -v $PWD/workspace:/opt/workspace_base \
    -p 3000:3000 \
    --name openhands-app \
    docker.all-hands.dev/all-hands-ai/openhands:0.14
```

*Giải thích các tham số quan trọng:*
* `-v $PWD/workspace:/opt/workspace_base`: Gắn thư mục `workspace` trên máy bạn vào OpenHands. Mọi mã nguồn mà AI tạo ra sẽ được lưu trực tiếp tại đây.
* `-v /var/run/docker.sock:/var/run/docker.sock`: Cho phép OpenHands khởi tạo các container sandbox con để chạy mã nguồn một cách an toàn.
* `-p 3000:3000`: Mở giao diện web tại cổng 3000.

### Bước 3: Truy cập giao diện làm việc
Sau khi container khởi động thành công, mở trình duyệt và truy cập:
```text
http://localhost:3000
```
Bạn sẽ thấy một bảng điều khiển hoàn chỉnh với thanh chat bên trái, trình soạn thảo code ở giữa và cửa sổ terminal chạy ngầm bên phải.

---

## 3. Thực Nghiệm: Giao Việc Cho AI Tự Động Sửa Bug Và Tạo Pull Request

Hãy cùng theo dõi quy trình OpenHands tự động giải quyết một yêu cầu thực tế trong dự án:

### Nhiệm vụ giao cho AI:
> *"Trong thư mục workspace có dự án Python Flask. Hiện tại API /api/calculate-discount đang bị lỗi tính sai phần trăm khi người dùng áp dụng mã giảm giá lớn hơn 100%. Hãy tìm nguyên nhân, viết unit test tái hiện lỗi, sửa lại code và chạy pytest để xác nhận."*

### Các hành động tự hành của OpenHands:
1. **Khảo sát mã nguồn:** AI tự gõ lệnh `ls -la` và dùng công cụ đọc tệp để xem qua cấu trúc thư mục và đọc tệp `app.py`.
2. **Tái hiện lỗi:** AI tự tạo tệp `tests/test_discount.py` và viết một ca kiểm thử với trường hợp mã giảm giá 120%. Khi chạy lệnh `pytest`, bài test báo **FAILED** đúng như dự đoán.
3. **Hiện thực hóa bản vá:** AI mở tệp `services/discount.py`, thêm logic kiểm tra điều kiện chặn trên (Capping validation) để giới hạn mức giảm giá tối đa không vượt quá 100%.
4. **Kiểm chứng toàn diện:** AI chạy lại lệnh `pytest tests/`. Toàn bộ bài kiểm thử chuyển sang màu **PASSED**.
5. **Đóng gói công việc:** AI gõ các lệnh Git:
   ```bash
   git checkout -b fix/discount-capping
   git add .
   git commit -m "fix(discount): cap maximum discount percentage at 100%"
   ```
Toàn bộ quá trình diễn ra hoàn toàn tự động chỉ trong vòng 3 phút mà không cần con người phải can thiệp gõ lệnh.

---

## 4. So Sánh Độc Lập: OpenHands vs Devin vs Cursor

| Tiêu Chí So Sánh | Cursor IDE | Devin (Cognition) | OpenHands (Mã Nguồn Mở) |
| :--- | :--- | :--- | :--- |
| **Mô hình hoạt động** | Trợ lý trong IDE (Copilot-style) | Tác tử độc lập trên cloud | **Tác tử độc lập trên máy chủ riêng** |
| **Chi phí sử dụng** | ~20$/tháng | ~500$/tháng (giới hạn suất) | **Hoàn toàn miễn phí (chỉ trả phí API)** |
| **Bảo mật dữ liệu** | Phụ thuộc chính sách vendor | Dữ liệu chạy trên cloud Devin | **100% On-Premise, chạy trong Docker nội bộ** |
| **Tùy biến mô hình LLM** | Cố định theo Cursor | Cố định mô hình riêng | **Tự do chọn Claude, OpenAI, DeepSeek, Ollama** |
| **Tự động chạy test & bash** | Hạn chế (cần người bấm duyệt) | Tự động hoàn toàn | **Tự động hoàn toàn trong Sandbox an toàn** |

---

## 5. Kết Luận

OpenHands là một bước tiến vượt bậc của cộng đồng mã nguồn mở trong việc dân chủ hóa công nghệ kỹ sư phần mềm tự hành. Bằng việc kết hợp tính linh hoạt của các mô hình ngôn ngữ tiên tiến với môi trường sandbox an toàn của Docker, OpenHands mang lại sức mạnh tương đương các giải pháp thương mại đắt đỏ nhưng với mức độ bảo mật và quyền kiểm soát tuyệt đối.

Nếu bạn đang tìm kiếm một trợ lý kỹ thuật có thể tự động xử lý các issue tồn đọng, viết tài liệu và kiểm thử mã nguồn cho kho dự án của mình, OpenHands chính là công cụ hàng đầu đáng để cài đặt và trải nghiệm ngay hôm nay.

---

## Bài Viết Liên Quan:
* [Claude Code: Xây Dựng Dây Chuyền 4 AI Agent Lập Trình Tự Động Khép Kín](#/blog/claude-code-day-chuyen-4-agent-lap-trinh-tu-dong)
* [Top 5 Kho Mã Nguồn AI Agent Đột Phá Nhất Trên GitHub](#/blog/top-5-kho-ma-nguon-ai-agent-dot-pha-tren-github)
* [Alibaba Open Code Review: Công Cụ AI Đánh Giá Mã Nguồn Tự Động](#/blog/alibaba-open-code-review-cong-cu-ai-danh-gia-ma-nguon)

*Nguồn tham khảo: OpenHands Community (OpenHands/OpenHands GitHub Repository)*
