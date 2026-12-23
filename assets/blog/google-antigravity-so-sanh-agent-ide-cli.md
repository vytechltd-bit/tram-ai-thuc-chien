Khi Google lần đầu giới thiệu Antigravity, phần lớn lập trình viên chỉ xem đây là một bản fork từ VS Code với trợ lý ảo tích hợp. Tuy nhiên, sau các đợt tái cấu trúc mạnh mẽ từ nhóm Google DeepMind, Antigravity đã phát triển thành một hệ sinh thái lập trình tự động với kiến trúc 4 thành phần tách biệt: **Agent (Antigravity 2.0)**, **IDE**, **CLI** và **Web Client**.

Việc không hiểu rõ sự khác biệt giữa các phiên bản này khiến nhiều kỹ sư lúng túng khi chọn công cụ: Lúc nào nên mở IDE để code, lúc nào nên giao việc cho Agent chạy nền, và khi nào nên dùng CLI để tự động hóa trong terminal?

Bài viết này bóc tách bản chất kiến trúc, cơ chế hoạt động và bảng so sánh chi tiết giữa 3 phiên bản chủ chốt của Google Antigravity.

---

## 1. Bối Cảnh: Từ Một IDE Gây Tranh Cãi Đến Nền Tảng 4 Mặt

Ban đầu, Antigravity ra mắt dưới dạng một IDE giao diện đồ họa. Điểm trừ lớn nhất ở giai đoạn đầu là trải nghiệm nặng nề, phụ thuộc vào cửa sổ chat và chưa giải quyết được bài toán tự chủ (autonomy) của AI.

Để giải quyết vấn đề đó, Google đã chia tách Antigravity thành 4 thực thể chuyên biệt:

```mermaid
flowchart TD
    A["Hệ Sinh Thái Google Antigravity"] --> B["Antigravity 2.0 (Agent Headless)"]
    A --> C["Antigravity IDE (VS Code Fork)"]
    A --> D["Antigravity CLI (Go Binary)"]
    A --> E["Web Client (Cloud Sandbox)"]
    
    B -->|Điều phối| F["Multi-Agent Swarm / Subagents"]
    C -->|Giao tiếp người-máy| G["Artifacts & UI Visual Preview"]
    D -->|Tốc độ cao| H["Terminal / CI/CD Automation"]
    E -->|Môi trường đám mây| I["Remote Workspace / Dev Container"]
```

Mỗi thành phần giải quyết một bài toán riêng trong chu trình phát triển phần mềm hiện đại.

---

## 2. Antigravity 2.0 (Agent): Trọng Tâm Điều Phối Đa Tác Nhân

Antigravity 2.0 đánh dấu bước chuyển dịch lớn nhất: Chuyển từ công cụ **hỗ trợ gõ code (copilot)** sang **hệ thống điều hành tác nhân tự trị (agentic orchestration)**.

### 2.1 Các nguyên lý kiến trúc cốt lõi
* **Cơ chế Subagent phân quyền:** Thay vì một con bot duy nhất ôm đồm mọi việc, Antigravity 2.0 cho phép chia nhỏ bài toán thành các subagent độc lập: Subagent chuyên đọc tài liệu/research, subagent chuyên viết code, subagent chuyên chạy test và bảo mật.
* **Giao tiếp phi đồng bộ nền (Reactive Messaging):** Hệ thống không bắt lập trình viên phải ngồi đợi. Agent gửi yêu cầu chạy test hoặc build nền, tự động thức giấc khi có kết quả trả về (`Task ID` và `System Notification`).
* **Lưu vết trạng thái liên tục (State Persistence):** Toàn bộ lịch sử hành vi, công cụ được gọi và kết quả được lưu trữ dạng `transcript.jsonl`, đảm bảo phiên làm việc có thể khôi phục 100% nếu máy chủ khởi động lại.

### 2.2 Các Slash Commands mới đáng chú ý
Phiên bản 2.0 cung cấp bộ lệnh điều khiển hành vi cấp cao:
* `/teamwork`: Khởi tạo môi trường làm việc phối hợp giữa nhiều subagent cùng lúc.
* `/browser`: Trao quyền cho agent mở trình duyệt thực tế, chụp ảnh màn hình và debug giao diện responsive.
* `/goal`: Thiết lập chế độ chạy kiên trì qua đêm (autonomous run) cho đến khi hoàn thành mục tiêu phức tạp.
* `/grill-me`: Chế độ phỏng vấn phản biện, nơi agent chất vấn ngược lại kiến trúc sư trước khi bắt tay vào viết code.

### 2.3 Mô hình nền tảng (Foundation Models)
Antigravity 2.0 khai thác sức mạnh của **Gemini 2.5 Flash** (xử lý tác vụ nhanh, cửa sổ ngữ cảnh khổng lồ 2M tokens) kết hợp cùng **Gemini 3 Thinking** cho các bài toán phân tích thuật toán, tái cấu trúc hệ thống và gỡ lỗi đa tầng.

---

## 3. Antigravity IDE: Giao Diện Trực Quan & Cơ Chế Artifacts

Antigravity IDE là phiên bản dành cho lập trình viên muốn làm việc trong không gian quen thuộc của VS Code nhưng có thêm sự tương tác sâu với AI.

### 3.1 Cơ chế "Artifacts" thu hẹp khoảng cách niềm tin (Trust Gap)
Vấn đề lớn nhất khi làm việc với AI là lập trình viên không dám tin tưởng ngay code do bot sinh ra. Antigravity IDE giải quyết bằng cơ chế **Artifacts**:
* AI không sửa trực tiếp vào file khi chưa được phép.
* Mọi kế hoạch, bản thiết kế giao diện và thay đổi code được đóng gói thành các tài liệu Artifact Markdown độc lập.
* IDE tích hợp trình render Artifact trực quan: Bạn xem trước giao diện web, kiểm tra diff từng dòng code và bấm nút **"Proceed"** để phê duyệt.

### 3.2 Lộ trình chuyển đổi
Hiện nay, Antigravity IDE đang dần được thu gọn vai trò. Google định vị IDE như một bề mặt hiển thị (presentation layer), trong khi toàn bộ logic phân tích được đẩy về Antigravity Agent chạy dưới nền.

---

## 4. Antigravity CLI: Viết Lại Hoàn Toàn Bằng Go

Một hiểu lầm phổ biến là Antigravity CLI chỉ là bản đổi tên (rebrand) của Gemini CLI trước đây. Trên thực tế, **Google đã viết lại toàn bộ CLI bằng ngôn ngữ Go**.

### 4.1 Điểm vượt trội của bản Go
* **Binary độc lập, khởi động tức thì:** Không phụ thuộc vào môi trường Node.js hay Python. Tệp binary thực thi có dung lượng nhỏ gọn, khởi động dưới 50ms.
* **Tích hợp sâu trong Terminal và CI/CD:** Thích hợp cho các kỹ sư DevOps chạy kiểm thử tự động, quét mã bảo mật và review Pull Request trên GitHub Actions.
* **Đồng bộ trạng thái với Agent 2.0:** Bạn có thể khởi động một task từ terminal bằng CLI, sau đó mở Web Client hoặc IDE lên để theo dõi tiến độ mà không bị mất dấu ngữ cảnh.

---

## 5. Bảng So Sánh Chi Tiết 3 Phiên Bản

| Tiêu Chí So Sánh | Antigravity 2.0 (Agent) | Antigravity IDE | Antigravity CLI |
| :--- | :--- | :--- | :--- |
| **Bản chất** | Orchestrator điều phối đa tác tử | Giao diện phát triển tích hợp (GUI) | Công cụ dòng lệnh thực thi nhanh |
| **Ngôn ngữ lõi** | TypeScript / Python Agent SDK | Electron / VS Code Core | Go (Golang) |
| **Mức độ tự chủ** | Tự động hóa cao (Tự lập kế hoạch & chạy công cụ) | Bán tự động (Cần con người duyệt từng bước) | Điều khiển theo lệnh (Command-driven) |
| **Giao diện làm việc** | Headless / Chat Agent / Web UI | Cửa sổ soạn thảo đa năng + Artifacts Viewer | Terminal / Command Line |
| **Tiêu tốn tài nguyên** | Rất nhẹ (Xử lý trên Cloud / Background process) | Nặng (Tiêu tốn RAM của Electron) | Cực kỳ nhẹ (Single binary thực thi trực tiếp) |
| **Trường hợp tối ưu** | Giải quyết bài toán lớn, tính năng phức tạp, test tự động | Soạn thảo hàng ngày, tinh chỉnh CSS/UI, debug trực quan | Scripting tự động, CI/CD pipeline, chạy server từ xa |

---

## 6. Lời Khuyên Chọn Phiên Bản Cho Lập Trình Viên

* **Khi mới bắt đầu dự án:** Dùng **Antigravity 2.0 (Agent)** với lệnh `/plan` để khảo sát yêu cầu, thiết kế kiến trúc và scaffold khung sườn toàn bộ thư mục.
* **Khi tinh chỉnh giao diện & trải nghiệm người dùng:** Mở **Antigravity IDE** để tận dụng trình render Artifacts và khả năng live-preview CSS.
* **Khi kiểm thử, đóng gói và triển khai:** Sử dụng **Antigravity CLI** để chạy các lệnh pre-deploy check, quét secret và deploy trực tiếp lên staging/production.

---

## 🎁 Quà Tặng: Cheat Sheet 30 Slash Commands & Danh Mục Kỹ Năng Antigravity 2.0

> ### 📘 TÀI NGUYÊN THỰC HÀNH ANTIGRAVITY ĐỘC QUYỀN:
> 1. **Bảng Cheat Sheet 30 Slash Commands Antigravity 2.0 (PDF):** Cú pháp, ví dụ thực tế và mẹo phối hợp lệnh `/goal`, `/teamwork`, `/browser`.
> 2. **Danh Mục Kỹ Năng (Skills Catalog) Khuyên Dùng:** Hướng dẫn nạp và định nghĩa Custom Subagents chuẩn Google SDK.
> 3. **Template Cấu Hình `.gemini/` Chuẩn Doanh Nghiệp:** File mẫu phân quyền agent và chống rò rỉ mã nguồn.
> 
> 👉 **Nhận tài nguyên miễn phí:** Nhắn [Zalo Trạm AI Thực Chiến](https://zalo.me/0968126922) để nhận.

---

## Bài Viết Liên Quan:
* [Phân Biệt Bản Chất AI Workflow và AI Agents Năm 2026](#/blog/phan-biet-ai-workflow-va-ai-agents-thuc-chien)
* [Kiến Trúc Multi-Agent Phối Hợp Trong Doanh Nghiệp](#/blog/5-cap-do-trien-khai-ai-agent-doanh-nghiep)

*Nguồn tham khảo: Unicode.vn*
