Trong kỷ nguyên mà hầu hết các ứng dụng trí tuệ nhân tạo đều phụ thuộc vào các trung tâm dữ liệu đám mây khổng lồ và kết nối Internet liên tục, một xu hướng kỹ thuật đang âm thầm bùng nổ mạnh mẽ: **Edge AI (Trí tuệ nhân tạo biên)** — chạy trực tiếp các mô hình máy học gọn nhẹ ngay trên phần cứng cục bộ giá rẻ.

Dự án mã nguồn mở **Fugleramme** (nguyên tác từ tiếng Na Uy có nghĩa là "Khung tranh tiếng chim") của kỹ sư Arne Giarver là một minh chứng xuất sắc cho tiềm năng của Edge AI. Thiết bị sử dụng một chiếc máy tính nhúng **Raspberry Pi**, một micro thu âm định hướng và một màn hình giấy điện tử (**e-ink display** 7 màu). Bất cứ khi nào có tiếng chim hót gần nhà, hệ thống sẽ tự động ghi âm phổ âm thanh, chạy mô hình nhận diện cục bộ và ngay lập tức hiển thị một bức tranh minh họa nghệ thuật cùng thông tin chi tiết về loài chim đó lên khung tranh.

Bài viết này hướng dẫn bạn cách tái hiện dự án Fugleramme, đồng thời mở rộng kiến trúc này sang các bài toán công nghiệp và an ninh gia đình.

---

## 1. Sơ Đồ Khối Kiến Trúc Phần Cứng & Dòng Xử Lý Tín Hiệu

```
┌────────────────────────────────────────────────────────────────────────┐
│                        THU NHẬN TÍN HIỆU VẬT LÝ                        │
│                 Micro USB đa hướng (48kHz / 16-bit)                    │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Luồng âm thanh liên tục (Ring Buffer)
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                     TIỀN XỬ LÝ TRÊN RASPBERRY PI                       │
│  - Phát hiện hoạt động âm thanh (VAD - Voice Activity Detection)        │
│  - Chuyển đổi âm thanh sang Phổ đồ tần số (Mel Spectrogram)            │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Mảng NumPy 2D
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│              MÔ HÌNH NHẬN DIỆN CỤC BỘ (EDGE INFERENCE)                 │
│         Mô hình BirdNET / TFLite chuyên dụng (Kích thước ~35MB)        │
│               - Phân loại trong 6.000+ loài sinh vật                    │
│               - Thời gian suy luận: ~250ms trên CPU ARM                │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Độ tin cậy (Confidence) > 85%
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                     KÍCH HOẠT HIỂN THỊ ĐỒ HỌA                          │
│  - Tra cứu kho ảnh vector / minh họa phong cách tranh khắc gỗ          │
│  - Render giao diện và truyền dữ liệu qua giao tiếp SPI                │
│  - Màn hình E-Ink 7 màu Waveshare 7.3 inch                             │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Danh Sách Linh Kiện Phần Cứng Yêu Cầu

1. **Bo mạch chủ**: Raspberry Pi 5 hoặc Raspberry Pi 4 Model B (RAM tối thiểu 2GB).
2. **Màn hình hiển thị**: Waveshare 7.3 inch 7-Color E-Paper Display (kết nối qua chân GPIO header).
3. **Micro thu âm**: Micro USB chống ồn tầm trung hoặc card âm thanh mở rộng USB I2S.
4. **Lưu trữ**: Thẻ nhớ MicroSD 32GB tốc độ cao (Class 10 A2).
5. **Khung tranh gỗ**: Kích thước tiêu chuẩn phù hợp với màn hình e-ink để trang trí phòng khách hoặc bàn làm việc.

---

## 3. Cài Đặt Phần Mềm & Mã Nguồn Cốt Lõi

### Bước 1: Cài đặt môi trường Python và thư viện
```bash
# Cập nhật hệ điều hành Raspberry Pi OS (Bookworm 64-bit)
sudo apt update && sudo apt upgrade -y
sudo apt install -y python3-pip python3-numpy portaudio19-dev

# Cài đặt thư viện xử lý âm thanh và giao tiếp màn hình
pip3 install sounddevice tflite-runtime Pillow spidev
```

### Bước 2: Tải mô hình nhận diện âm thanh cục bộ
Mô hình được tối ưu hóa theo định dạng TensorFlow Lite (TFLite), cho phép chạy cực kỳ nhẹ nhàng trên vi xử lý ARM mà không cần quạt tản nhiệt lớn:
```bash
git clone https://github.com/kahst/BirdNET-Pi.git
cd BirdNET-Pi
```

### Bước 3: Script điều khiển nhận diện và xuất màn hình E-ink
```python
# fugleramme_service.py
import time
import numpy as np
import sounddevice as sd
from PIL import Image, ImageDraw, ImageFont

CONFIDENCE_THRESHOLD = 0.85
SAMPLE_RATE = 48000
DURATION = 3.0 # Phân tích mỗi đoạn 3 giây

def analyze_audio_chunk(indata, frames, time_info, status):
    spectrogram = compute_mel_spectrogram(indata)
    species_name, confidence = run_tflite_inference(spectrogram)
    
    if confidence >= CONFIDENCE_THRESHOLD:
        print(f"[Phát hiện]: {species_name} (Độ tin cậy: {confidence:.2f})")
        update_eink_display(species_name)

def update_eink_display(species_name):
    # Tra cứu ảnh minh họa nghệ thuật lưu sẵn trong thư mục assets
    img_path = f"./assets/illustrations/{species_name}.png"
    img = Image.open(img_path)
    # Render thông tin tên loài và giờ phát hiện
    draw = ImageDraw.Draw(img)
    draw.text((20, 20), f"Phát hiện lúc: {time.strftime('%H:%M')}", fill="black")
    # Đẩy dữ liệu ra màn hình e-ink qua SPI
    epd.display(img)

# Lắng nghe âm thanh liên tục trong nền
with sd.InputStream(samplerate=SAMPLE_RATE, channels=1, callback=analyze_audio_chunk):
    while True:
        time.sleep(1)
```

---

## 4. Ứng Dụng Mở Rộng Sang An Ninh & Công Nghiệp

Kiến trúc phần cứng của Fugleramme không chỉ giới hạn ở việc nghe tiếng chim. Bạn có thể thay đổi mô hình TFLite để ứng dụng vào thực tế:
- **Hệ thống giám sát tiếng ồn đô thị**: Đo mức độ ô nhiễm tiếng ồn theo từng khung giờ.
- **An ninh gia đình**: Phát hiện tiếng vỡ kính, tiếng còi báo động khẩn cấp mà không cần truyền âm thanh người dùng lên đám mây, bảo vệ quyền riêng tư 100%.
- **Bảo trì dự đoán trong nhà xưởng (Predictive Maintenance)**: Nghe tiếng rung lắc bất thường của động cơ máy bay hoặc máy dệt để cảnh báo hỏng hóc trước khi xảy ra sự cố.

---

### Nguồn tham khảo & Tài liệu kỹ thuật
- Nguồn: SkillsBridge
- Kho mã nguồn: Fugleramme Open Source Project & BirdNET Cornell Lab of Ornithology
- Bài đọc tham khảo: [3 Nhóm Công Cụ GitHub Mã Nguồn Mở Cho Developer](#/blog/3-nhom-cong-cu-github-ma-nguon-mo-dot-pha-thu-nhap-freelancer-ai)
