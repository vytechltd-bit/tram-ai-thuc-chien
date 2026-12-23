> **Tóm tắt nhanh (TL;DR):** Việc tạo video bằng AI thường gặp phải trở ngại lớn nhất: **Sự thiếu nhất quán của nhân vật và bối cảnh qua các cảnh quay (Visual Consistency)**. Cảnh 1 nhân vật mặc áo xanh mặt tròn, sang cảnh 2 lại biến thành người khác mặc áo đỏ. **Storyboard Studio** giải quyết bài toán này bằng cách tự động phân rã kịch bản thành bảng phân cảnh có cấu trúc, khóa chặt định danh nhân vật (Seed / Face LoRA) và sinh prompt camera đồng nhất.

---

## 1. Nỗi ám ảnh "Nhân vật biến hình" trong sản xuất Video AI

Khi bạn tạo một video ngắn hoặc TVC quảng cáo gồm 8 phân cảnh liên tiếp, việc duy trì một khuôn mặt và trang phục nhất quán đòi hỏi kỹ năng prompt cực kỳ phức tạp:

```
Tạo video AI truyền thống:
Kịch bản ──► Tạo từng ảnh riêng lẻ ──► Ghép video ──► Nhân vật bị thay đổi diện mạo, bối cảnh méo mó!

Quy trình chuẩn hóa với Storyboard Studio:
Kịch bản ──► Trích xuất Character Sheet & Setting Sheet ──► Khóa Seed & Reference ID ──► Render nhất quán 100%
```

---

## 2. Quy trình 4 bước tạo Storyboard chuẩn điện ảnh

```
┌────────────────────────────────────────────────────────────────────────┐
│                      QUY TRÌNH STORYBOARD STUDIO                       │
├────────────────────────────────────────────────────────────────────────┤
│ BƯỚC 1: PHÂN RÃ KỊCH BẢN (Script Breakdown)                           │
│ - Tách kịch bản thành các cảnh 5-8 giây                                │
│ - Xác định: Hành động, Cảm xúc, Góc máy (Wide, Medium, Close-up)       │
├────────────────────────────────────────────────────────────────────────┤
│ BƯỚC 2: KHÓA ĐỊNH DANH NHÂN VẬT (Character Locking)                   │
│ - Tạo bộ 4 góc chụp nhân vật gốc (Chính diện, Nghiêng 45, Góc nghiêng) │
│ - Gán mã token định danh (ví dụ: @Alex_Founder)                        │
├────────────────────────────────────────────────────────────────────────┤
│ BƯỚC 3: ĐỒNG BỘ ÁNH SÁNG & BỐI CẢNH (Lighting & Atmosphere)            │
│ - Quy định tông màu (Color Palette): Cyberpunk, Warm Corporate, Nordic  │
│ - Khóa nguồn sáng: Soft daylight từ cửa sổ phía sau                    │
├────────────────────────────────────────────────────────────────────────┤
│ BƯỚC 4: XUẤT PROMPT CHO MÔ HÌNH VIDEO (Luma, Runway Gen-3, Kling)      │
│ - Sinh cấu trúc Camera Motion: Pan left, Dolly in, Crane down          │
│ - Gói JSON xuất thẳng vào pipeline tự động hóa                         │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Bản mẫu JSON Storyboard chuẩn cho đội ngũ sản xuất

```json
{
  "project_name": "AI SaaS Product Launch TVC",
  "aspect_ratio": "16:9",
  "character_registry": {
    "lead_engineer": {
      "name": "David",
      "age": 32,
      "clothing": "dark navy minimalist hoodie, titanium round glasses",
      "reference_seed": 89412034
    }
  },
  "scenes": [
    {
      "scene_number": 1,
      "duration_seconds": 6,
      "camera_shot": "Cinematic Medium Shot, slow push-in",
      "action_description": "David ngồi trước màn hình 3 màn hình cong trong phòng làm việc tối, mắt phản chiếu dòng mã màu xanh lục.",
      "prompt": "David with dark navy hoodie, round glasses sitting at dark dev workstation, 3 curved monitors glow, intense focus, slow dolly-in, 8k cinematic lighting."
    }
  ]
}
```

---

## Nguồn tham khảo kỹ thuật
- Nguồn: SkillsBridge
