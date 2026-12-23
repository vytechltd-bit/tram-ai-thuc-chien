Khi ứng dụng các mô hình lập trình tự hành, việc sử dụng một cửa sổ chat đơn lẻ để vừa thiết kế kiến trúc, vừa viết mã, vừa kiểm thử và vừa triển khai thường bộc lộ những hạn chế chết người. Khi một tác tử đơn độc (Single Agent) phải gánh vác toàn bộ quy trình, mô hình rất dễ rơi vào tình trạng tự thỏa hiệp: AI tự viết code lỗi và sau đó tự kiểm tra bằng những bài test hời hợt để tự xác nhận rằng mọi thứ đã hoàn hảo.

Để xây dựng các ứng dụng phần mềm có độ tin cậy cấp doanh nghiệp, cộng đồng kỹ sư Anthropic và người dùng **Claude Code** (công cụ dòng lệnh CLI chính thức của Anthropic) đã phát triển mô hình **Dây chuyền 4 Tác tử Lập trình Khép kín (4-Agent Automated Software Pipeline)**.

Bằng cách phân chia rõ ràng trách nhiệm giữa 4 tác tử độc lập, mô hình này tái hiện trọn vẹn quy trình làm việc chuẩn mực của một nhóm phát triển phần mềm chuyên nghiệp ngay bên trong terminal của bạn.

---

## 1. Sơ Đồ Kiến Trúc Dây Chuyền 4 AI Agent

Nguyên tắc cốt lõi của dây chuyền là **Phân tách trách nhiệm (Separation of Concerns)** và **Kiểm tra chéo độc lập (Independent Cross-Verification)**:

```
[Yêu Cầu Tính Năng Của Bạn]
           │
           ▼
┌─────────────────────────────────────┐
│ 1. ARCHITECT AGENT (Kiến Trúc Sư)   │ ──► Tạo SPEC.md & Task Breakdown
└──────────────────┬──────────────────┘
                   │
                   ▼
┌─────────────────────────────────────┐
│ 2. CODER AGENT (Lập Trình Viên)     │ ──► Hiện thực hóa mã nguồn (Code & Types)
└──────────────────┬──────────────────┘
                   │
                   ▼
┌─────────────────────────────────────┐
│ 3. REVIEWER AGENT (Soát Lỗi Độc Lập)│ ◄──► Phản hồi yêu cầu sửa nếu có lỗi logic
└──────────────────┬──────────────────┘
                   │ (Chấp thuận)
                   ▼
┌─────────────────────────────────────┐
│ 4. TESTER AGENT (Kỹ Sư Kiểm Thử)    │ ──► Viết Unit/Integration Test & Chạy Verify
└──────────────────┬──────────────────┘
                   │
                   ▼
[Tính Năng Hoàn Tất & Tự Động Commit]
```

Mỗi tác tử được trang bị một System Prompt riêng biệt, giới hạn công cụ cụ thể và giao tiếp với nhau thông qua các tệp tin tĩnh trên đĩa cứng (artifacts) thay vì chia sẻ bộ nhớ tạm.

---

## 2. Chi Tiết Vai Trò Và System Prompt Cho Từng Agent

### Agent 1: Architect Agent (Kiến Trúc Sư Phần Mềm)
* **Trách nhiệm:** Tiếp nhận yêu cầu thô từ người dùng, nghiên cứu codebase hiện có, thiết kế mô hình dữ liệu và lập bản đặc tả chi tiết `SPEC.md`.
* **Ràng buộc:** Tuyệt đối không viết code hiện thực; chỉ viết hợp đồng giao diện (Interface/Type definitions).
* **System Prompt:**
```text
Bạn là Architect Agent - Kiến trúc sư phần mềm cấp cao.
Nhiệm vụ của bạn:
1. Phân tích yêu cầu nghiệp vụ và cấu trúc thư mục hiện tại.
2. Thiết kế hợp đồng dữ liệu, định nghĩa Interface và schema rõ ràng.
3. Chia nhỏ công việc thành danh sách các nhiệm vụ cụ thể (atomic tasks).
4. Xuất kết quả duy nhất vào tệp docs/SPEC.md.
Ràng buộc: Không được viết mã nguồn thực thi logic chi tiết trong bước này.
```

### Agent 2: Coder Agent (Lập Trình Viên Thi Công)
* **Trách nhiệm:** Đọc tệp `docs/SPEC.md` và viết mã nguồn chính xác theo từng nhiệm vụ đã được phân rã.
* **Ràng buộc:** Không được tự ý thay đổi interface đã định nghĩa trong SPEC; giữ code sạch, ngắn gọn, tuân thủ nghiêm ngặt ESLint.
* **System Prompt:**
```text
Bạn là Coder Agent - Chuyên viên lập trình chuyên nghiệp.
Nhiệm vụ của bạn:
1. Đọc kỹ đặc tả tại docs/SPEC.md.
2. Hiện thực hóa các hàm và module tương ứng.
3. Đảm bảo toàn bộ kiểu dữ liệu chặt chẽ, không sử dụng kiểu 'any'.
4. Lưu các tệp mã nguồn vào đúng vị trí thư mục được chỉ định.
Ràng buộc: Bám sát 100% hợp đồng dữ liệu trong SPEC.md, không tự ý thêm bớt tính năng ngoài phạm vi.
```

### Agent 3: Reviewer Agent (Kỹ Sư Đánh Giá Độc Lập)
* **Trách nhiệm:** Soát xét diff của Coder Agent so với `SPEC.md`, tìm kiếm lỗ hổng bảo mật, lỗi logic và sự vi phạm quy chuẩn.
* **Ràng buộc:** Đóng vai người phản biện khó tính; nếu phát hiện vấn đề, từ chối nghiệm thu và xuất tệp `docs/REVIEW_FEEDBACK.md`.
* **System Prompt:**
```text
Bạn là Reviewer Agent - Chuyên gia bảo mật và chất lượng mã nguồn.
Nhiệm vụ của bạn:
1. Đọc diff giữa mã mới và mã cũ.
2. Đối chiếu với yêu cầu trong docs/SPEC.md.
3. Rà soát các lỗi rò rỉ bộ nhớ, race condition, lỗ hổng Injection và hiệu năng truy vấn.
4. Nếu đạt: ghi trạng thái APPROVED vào docs/REVIEW_STATUS.md.
5. Nếu không đạt: liệt kê chính xác số dòng lỗi và giải pháp khắc phục vào docs/REVIEW_FEEDBACK.md.
```

### Agent 4: Tester Agent (Kỹ Sư Kiểm Thử Tự Động)
* **Trách nhiệm:** Viết các kịch bản kiểm thử biên (Boundary tests, Negative tests), chạy test runner và báo cáo tỷ lệ bao phủ.
* **Ràng buộc:** Chỉ viết tệp kiểm thử (`*.test.ts`), không sửa mã nguồn gốc.
* **System Prompt:**
```text
Bạn là Tester Agent - Kỹ sư kiểm thử chất lượng phần mềm.
Nhiệm vụ của bạn:
1. Đọc docs/SPEC.md và mã nguồn vừa viết.
2. Viết bộ kiểm thử đơn vị và tích hợp toàn diện bằng Vitest/Jest.
3. Tập trung vào các trường hợp biên: dữ liệu rỗng, dữ liệu vượt ngưỡng, lỗi mạng và ngoại lệ.
4. Kích hoạt lệnh chạy test tự động trong terminal. Đảm bảo toàn bộ bài test vượt qua thành công.
```

---

## 3. Thiết Lập Script Điều Phối Tự Động Trong Terminal

Để 4 tác tử này tự động nối đuôi nhau thực thi trên terminal thông qua Claude Code CLI, bạn có thể thiết lập một kịch bản Bash điều phối `run-pipeline.sh`:

```bash
#!/bin/bash
# run-pipeline.sh - Kịch bản điều phối dây chuyền 4 AI Agent với Claude Code CLI

FEATURE_NAME="$1"
if [ -z "$FEATURE_NAME" ]; then
  echo "Cách dùng: ./run-pipeline.sh <ten-tinh-nang>"
  exit 1
fi

echo "=== [GIAI ĐOẠN 1: ARCHITECT AGENT THIẾT KẾ ĐẶC TẢ] ==="
claude -p "Đọc yêu cầu tính năng '$FEATURE_NAME'. Phân tích codebase và soạn thảo tệp docs/SPEC.md chi tiết theo vai trò Architect Agent."

if [ ! -f "docs/SPEC.md" ]; then
  echo "❌ Lỗi: Architect Agent chưa tạo được docs/SPEC.md!"
  exit 1
fi

echo "=== [GIAI ĐOẠN 2: CODER AGENT THI CÔNG MÃ NGUỒN] ==="
claude -p "Đọc docs/SPEC.md. Viết toàn bộ mã nguồn cần thiết cho tính năng theo vai trò Coder Agent."

echo "=== [GIAI ĐOẠN 3: REVIEWER AGENT ĐÁNH GIÁ ĐỘC LẬP] ==="
claude -p "Kiểm tra toàn bộ diff vừa tạo so với docs/SPEC.md. Đánh giá chất lượng và bảo mật theo vai trò Reviewer Agent. Ghi kết quả vào docs/REVIEW_STATUS.md."

if grep -q "REJECTED" "docs/REVIEW_STATUS.md"; then
  echo "⚠️ Reviewer từ chối nghiệm thu! Gọi Coder Agent sửa lỗi theo feedback..."
  claude -p "Đọc docs/REVIEW_FEEDBACK.md và sửa lại toàn bộ mã nguồn."
fi

echo "=== [GIAI ĐOẠN 4: TESTER AGENT VIẾT VÀ CHẠY TEST] ==="
claude -p "Đọc docs/SPEC.md và mã nguồn hiện tại. Viết bộ kiểm thử toàn diện vào thư mục tests/ và chạy npm test."

npm test
if [ $? -eq 0 ]; then
  echo "✅ TOÀN BỘ DÂY CHUYỀN 4 AGENT HOÀN TẤT THÀNH CÔNG! SẴN SÀNG COMMIT."
  git add .
  git commit -m "feat($FEATURE_NAME): implemented by 4-agent automated pipeline"
else
  echo "❌ Kiểm thử thất bại! Vui lòng kiểm tra lại log."
fi
```

---

## 4. Ba Quy Tắc Sống Còn Để Dây Chuyền Vận Hành Ổn Định

1. **Ranh Giới Bất Khả Xâm Phạm Giữa Coder Và Reviewer:** Tuyệt đối không gộp chung phiên làm việc (chat session) của Coder và Reviewer. Hai tác tử này phải chạy trên hai tiến trình độc lập để tránh hiện tượng mô hình tự bào chữa cho sai sót của chính mình.
2. **Đóng Băng Hợp Đồng Giao Diện (Contract Freezing):** Sau khi Architect Agent hoàn thành `SPEC.md`, không một tác tử nào được phép sửa đổi tệp này trừ khi có sự can thiệp trực tiếp từ lập trình viên con người.
3. **Lưu Trữ Trạng Thái Qua Artifacts Tĩnh:** Mọi giao tiếp giữa các agent đều diễn ra thông qua các tệp Markdown trên đĩa cứng (`SPEC.md`, `REVIEW_STATUS.md`, `FEEDBACK.md`). Điều này giúp bạn dễ dàng theo vết lịch sử (audit trail) và tái tạo lại lỗi nếu xảy ra sự cố.

---

## 5. Kết Luận

Mô hình dây chuyền 4 AI Agent lập trình khép kín với Claude Code là minh chứng rõ nét cho thấy tương lai của ngành kỹ thuật phần mềm: chúng ta đang chuyển dịch từ việc "tự tay viết từng dòng code" sang vai trò "người giám sát và quản lý một dây chuyền sản xuất phần mềm tự động".

Bằng cách thiết lập quy trình kiểm tra chéo nghiêm ngặt ngay từ đầu, bạn sẽ tạo ra những sản phẩm phần mềm chất lượng cao, an toàn và dễ bảo trì với tốc độ vượt bậc.

---

## Bài Viết Liên Quan:
* [Làm Chủ 'Dây Chuyền Sản Xuất Phần Mềm' Khép Kín Với AI Agents](#/blog/day-chuyen-san-xuat-phan-mem-khep-kin-ai-agents)
* [Alibaba Open Code Review: Công Cụ AI Đánh Giá Mã Nguồn Tự Động](#/blog/alibaba-open-code-review-cong-cu-ai-danh-gia-ma-nguon)
* [Single-Agent vs Multi-Agent: Chọn Kiến Trúc Nào Cho Dự Án AI?](#/blog/single-agent-vs-multi-agent-chon-kien-truc-nao)

*Nguồn tham khảo: Anthropic (Claude Code Documentation & Research Papers)*
