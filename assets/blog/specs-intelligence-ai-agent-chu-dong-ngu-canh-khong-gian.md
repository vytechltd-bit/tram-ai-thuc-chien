> **Tóm tắt nhanh (TL;DR):** Snap công bố nền tảng **Specs Intelligence** chạy xuyên suốt trên iPhone, Mac và kính thực tế tăng cường (AR Specs). Đánh dấu bước chuyển dịch mang tính cách mạng từ mô hình **Reactive Chatbot** (chờ con người gõ prompt) sang **Proactive Ambient Agent** (chủ động dự đoán nhu cầu theo bối cảnh thực tế). Hệ thống tự động gom tài liệu trước giờ họp, hiển thị lộ trình dẫn đường khi đứng trước ga tàu và phân chia không gian sống qua cấu trúc **Corners** và **Goals**, đồng thời áp dụng chính sách bảo mật Zero-Training nghiêm ngặt.

---

## 1. Sự kết thúc của kỷ nguyên "Chatbot thụ động chờ lệnh"

Suốt từ năm 2022 đến 2025, trải nghiệm AI phần lớn gói gọn trong một ô nhập liệu (Text Input Box):
- Con người phải tự nhớ việc cần làm.
- Con người phải tự nghĩ ra câu prompt phù hợp.
- Con người phải chờ mô hình phản hồi và tự đem kết quả đi dán vào nơi khác.

```
Mô hình Phản xạ thụ động (Reactive AI):
Người dùng nhớ việc ──► Mở App ──► Soạn Prompt ──► Chờ LLM sinh chữ ──► Tự xử lý

Mô hình Tác nhân chủ động (Proactive Ambient AI - Snap Specs):
Cảm biến vị trí / Lịch trình ──► Ngữ cảnh hóa (Context Engine)
                                       │
                                       ▼
             Dự đoán nhu cầu trước thời điểm (Just-in-Time Anticipation)
                                       │
                                       ▼
  Hiển thị gợi ý ngắn gọn ngay tầm mắt kính AR hoặc thông báo tóm tắt trên Mac
```

Khi con người đeo kính AR hoặc làm việc trên máy tính, việc phải dừng tay gõ phím để hỏi AI là một trải nghiệm gián đoạn dòng suy nghĩ (Cognitive Friction). **Snap Specs Intelligence** ra đời để AI trở thành một "bóng hình thông thái" âm thầm đồng hành.

---

## 2. Các trụ cột cấu trúc của Specs Intelligence

Snap thiết kế hệ thống quanh các thành phần định hình ngữ cảnh sống của người dùng:

```
┌────────────────────────────────────────────────────────────────────────┐
│                      SNAP SPECS INTELLIGENCE CORE                      │
├───────────────────────────────────┬────────────────────────────────────┤
│           CORNERS                 │               GOALS                │
│    (Không gian ngữ cảnh)          │     (Mục tiêu dài hạn & ngắn hạn)  │
│ - Góc Công việc (Work Corner)     │ - Chuẩn bị thuyết trình Q3         │
│ - Góc Gia đình (Family Corner)    │ - Chạy bộ 5km mỗi sáng             │
│ - Góc Học tập & Sáng tạo          │ - Học đàm thoại tiếng Nhật         │
├───────────────────────────────────┴────────────────────────────────────┤
│                       BỘ XỬ LÝ DỰ ĐOÁN THỜI ĐIỂM                       │
│ - Phân tích sự kiện Google Calendar sắp diễn ra trong 10 phút          │
│ - Nhận diện địa điểm vật lý (GPS, Wifi BSSID, Gaze tracking kính AR)   │
│ - Trích xuất email trao đổi gần nhất liên quan đến đối tác cuộc họp   │
├────────────────────────────────────────────────────────────────────────┤
│                       CỔNG PHÊ DUYỆT BẢO VỆ CON NGƯỜI                  │
│  - AI chỉ đưa ra gợi ý / bản nháp, KHÔNG tự ý gửi tin nhắn hoặc mua vé │
│  - Xử lý lai: Cục bộ trên chip Apple/Snapdragon + Đám mây bảo mật      │
│  - Cam kết Zero-Training: Dữ liệu cá nhân không dùng để huấn luyện AI   │
└────────────────────────────────────────────────────────────────────────┘
```

### 1. Corners (Khoanh vùng không gian sống)
Ngăn chặn hiện tượng chồng chéo ngữ cảnh. Khi bạn đang ở trong *Work Corner*, AI sẽ không làm bạn phân tâm bởi các việc mua sắm gia đình. Ngược lại, khi về nhà vào buổi tối, các thông báo chỉ số KPI công việc sẽ tự động lùi vào hậu cảnh.

### 2. Goals (Định hướng mục tiêu hành vi)
Thay vì chỉ là cuốn sổ ghi chú thụ động, *Goals* đóng vai trò là "la bàn" để AI xếp hạng mức độ ưu tiên của các thông tin xuất hiện trong ngày. Nếu mục tiêu tuần này của bạn là *Chốt hợp đồng với đối tác X*, hệ thống sẽ chủ động ghim email của đối tác X lên đầu trang tổng quan.

### 3. Just-in-Time Surfacing (Gợi ý đúng thời điểm)
Trước khi bước vào phòng họp 5 phút, màn hình kính AR hoặc thanh menu bar trên Mac sẽ hiện lên 3 gạch đầu dòng:
- Mục tiêu chính của cuộc họp.
- Câu hỏi chưa được giải quyết trong email hôm qua.
- Thống kê doanh thu gần nhất của khách hàng.

---

## 3. Bản thiết kế kỹ thuật: Xây dựng Proactive Event Engine bằng TypeScript

Làm thế nào để các nhà phát triển phần mềm có thể tự xây dựng cơ chế gợi ý chủ động (Proactive Agent) tương tự Snap Specs? Dưới đây là mô hình kiến trúc State Machine hướng sự kiện:

```typescript
// proactive_context_engine.ts

interface UserContext {
  currentTime: Date;
  location: string;
  upcomingEvent?: { title: string; attendees: string[]; startTime: Date };
  currentCorner: 'WORK' | 'PERSONAL';
  activeGoal: string;
}

interface ProactiveSuggestion {
  id: string;
  confidenceScore: number; // 0.0 đến 1.0
  title: string;
  summary: string;
  actionPayload?: () => Promise<void>;
}

class ProactiveContextEngine {
  private lastSuggestedTime: number = 0;
  private cooldownMs: number = 15 * 60 * 1000; // Nghỉ 15 phút giữa các gợi ý để tránh làm phiền

  public evaluateContext(context: UserContext): ProactiveSuggestion | null {
    const now = context.currentTime.getTime();

    // 1. Kiểm tra ngưỡng chống làm phiền (Anti-spam cooldown)
    if (now - this.lastSuggestedTime < this.cooldownMs) {
      return null;
    }

    // 2. Kịch bản: Sắp diễn ra cuộc họp quan trọng trong 10 phút tới
    if (context.upcomingEvent && context.currentCorner === 'WORK') {
      const minutesUntilMeeting = (context.upcomingEvent.startTime.getTime() - now) / (1000 * 60);

      if (minutesUntilMeeting > 0 && minutesUntilMeeting <= 10) {
        this.lastSuggestedTime = now;
        return {
          id: 'meeting_briefing',
          confidenceScore: 0.95,
          title: `Chuẩn bị cho cuộc họp: ${context.upcomingEvent.title}`,
          summary: `Đối tác tham dự: ${context.upcomingEvent.attendees.join(', ')}. Đang mở sẵn tài liệu liên quan đến mục tiêu "${context.activeGoal}".`
        };
      }
    }

    // 3. Kịch bản: Di chuyển đến địa điểm mới
    if (context.location === 'AIRPORT' && context.currentCorner === 'PERSONAL') {
      this.lastSuggestedTime = now;
      return {
        id: 'flight_pass_ready',
        confidenceScore: 0.98,
        title: 'Đã đến Sân bay Quốc tế',
        summary: 'Thẻ lên máy bay QR Code và thông tin cửa ra máy bay đã sẵn sàng mở trên màn hình.'
      };
    }

    return null;
  }
}

// Thử nghiệm thực tế
const engine = new ProactiveContextEngine();
const currentContext: UserContext = {
  currentTime: new Date(),
  location: 'OFFICE',
  currentCorner: 'WORK',
  activeGoal: 'Ký kết hợp đồng phân phối sản phẩm',
  upcomingEvent: {
    title: 'Họp đàm phán thương mại với TechCorp',
    attendees: ['director@techcorp.com', 'pm@techcorp.com'],
    startTime: new Date(Date.now() + 8 * 60 * 1000) // 8 phút nữa
  }
};

const alert = engine.evaluateContext(currentContext);
if (alert) {
  console.log(`[PROACTIVE DISCOVERY]: ${alert.title}`);
  console.log(`-> Chi tiết: ${alert.summary}`);
}
```

---

## 4. So sánh: Snap Specs Intelligence vs Apple Intelligence vs Google CC

| Tiêu chí | Snap Specs Intelligence | Apple Intelligence | Google CC (Family Agent) |
| :--- | :--- | :--- | :--- |
| **Phương thức kích hoạt** |  Chủ động hoàn toàn (Proactive) | ⚠️ Bán chủ động (Siri App Intents) |  Chủ động thông báo việc nhà |
| **Giao diện hiển thị** | Kính AR Specs + iPhone + Mac | iOS / iPadOS / macOS UI | Màn hình Nest Hub, Pixel Tablet |
| **Phân vùng không gian** | Mô hình *Corners* độc lập | Focus Modes (Chế độ tập trung) | Phân chia hồ sơ thành viên |
| **Khả năng tự động hành động** | ❌ Chỉ đưa gợi ý, chờ người duyệt | ⚠️ Tự động một số tác vụ hệ thống | ⚠️ Gửi nhắc nhở và phân việc |
| **Chính sách dữ liệu** | Zero-Training, mã hóa đám mây lai | Private Cloud Compute (PCC) | Google Cloud Security |

---

## 5. Thách thức lớn nhất: Ranh giới mong manh giữa "Hữu ích" và "Làm phiền"

Nếu một trợ lý AI chủ động hiển thị quá nhiều thông báo không cần thiết, người dùng sẽ lập tức tắt tính năng đó trong vòng 24 giờ. Để thành công, các hệ thống Proactive AI cần giải quyết bài toán:
- **Độ tin cậy của mô hình dự đoán (Prediction Confidence):** Chỉ xuất hiện khi độ tin cậy vượt ngưỡng 90%. Nếu không chắc chắn, hãy giữ im lặng.
- **Tôn trọng trạng thái chú ý (Deep Work Respect):** Khi camera hoặc cảm biến nhận thấy người dùng đang tập trung cao độ (nhìn thẳng vào màn hình code, gõ phím liên tục), tuyệt đối không chèn pop-up lên tầm nhìn.
- **Minh bạch về dữ liệu:** Cho phép người dùng dễ dàng xem lại lý do vì sao một gợi ý được đưa ra (Explainability).

---

## Nguồn tham khảo kỹ thuật
- Nguồn: SkillsBridge
- Báo cáo công bố sản phẩm: Snap Partner Summit 2026 — Augmented Reality & Spatial AI Keynote.
