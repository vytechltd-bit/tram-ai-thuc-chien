> **Tóm tắt nhanh (TL;DR):** OpenAI chính thức công bố **ChatGPT Images 2.5** tích hợp công cụ vẽ phác thảo **@Sketch** và tính năng bình luận ghim vùng cục bộ (pin comments). Thay vì phải vật lộn mô tả vị trí không gian phức tạp bằng văn bản ("con mèo nằm ở góc 1/3 bên phải, lệch 15 độ"), người dùng chỉ cần vẽ vài nét phác thô trực tiếp trong khung chat để AI khóa chặt bố cục và kết xuất ảnh chân thực trong thời gian giảm 50%. Bài viết hướng dẫn chi tiết kỹ thuật kết hợp giữa Sketch thô và Master Prompt để đạt chất lượng ảnh chuẩn thương mại.

---

## 1. Rào cản lớn nhất của Prompt bằng Chữ: Sự bất lực trong diễn đạt không gian

Dù các mô hình sinh ảnh AI như Midjourney v7 hay DALL-E 3 đã đạt độ chi tiết kinh ngạc, điểm yếu chí mạng của chúng luôn là **Spatial Reasoning (Khả năng định vị không gian)** qua ngôn ngữ tự nhiên:

```
Thử thách Prompt bằng chữ thuần túy:
"Hãy vẽ một chiếc bàn gỗ sồi, phía trên góc trái có một tách cà phê bốc khói, 
ở giữa là cuốn sổ da mở sẵn, và ở góc trên bên phải là một chiếc kính râm..."

❌ KẾT QUẢ THƯỜNG GẶP:
- Tách cà phê nhảy sang góc phải
- Kính râm nằm đè lên cuốn sổ
- Tỷ lệ kích thước các đồ vật bị méo mó, không đúng phối cảnh
```

Lý do rất đơn giản: Ngôn ngữ chữ viết là dữ liệu tuần tự 1 chiều (1D sequence), trong khi hội họa và nhiếp ảnh là không gian 2D/3D (Spatial dimension). Ép một mô hình ngôn ngữ hiểu tọa độ chính xác chỉ bằng câu chữ là cách tiếp cận không tối ưu.

---

## 2. ChatGPT Images 2.5 & `@Sketch`: Ngôn ngữ giao tiếp Đa Phương Thức Hoàn Chỉnh

OpenAI đã giải quyết nút thắt này bằng cách biến nét vẽ thành token thị giác định hướng (Visual Conditioning Tokens):

```
                     ┌──────────────────────────────────────────────┐
                     │          QUY TRÌNH SÁNG TẠO 2.5              │
                     └──────────────────────┬───────────────────────┘
                                            │
        ┌───────────────────────────────────┴───────────────────────────────────┐
        ▼                                                                       ▼
[@Sketch Canvas]                                                       [Master Prompt Text]
- Vài nét vẽ que nguệch ngoạc                                          - Phong cách điện ảnh (Cinematic)
- Xác lập bố cục & tỷ lệ (Layout & Scale)                              - Ánh sáng vàng hoàng hôn (Golden hour)
- Phân chia tiền cảnh / hậu cảnh                                        - Vật liệu da thuộc, gỗ tự nhiên
        │                                                                       │
        └───────────────────────────────────┬───────────────────────────────────┘
                                            ▼
                       ┌────────────────────────────────────────┐
                       │     ChatGPT Images 2.5 Neural Engine   │
                       ├────────────────────────────────────────┤
                       │ - Giảm 50% thời gian kết xuất (Latency)│
                       │ - Ánh sáng vật lý phân bổ tự nhiên     │
                       │ - Khóa chặt bố cục theo đường nét sketch│
                       └────────────────────┬───────────────────┘
                                            │
                                            ▼
                              [Ảnh thành phẩm hoàn hảo]
```

### 2 tính năng đột phá trong phiên bản 2.5:
1. **Lệnh `@Sketch` tích hợp:** Gõ `@Sketch` trong chat để mở một bảng vẽ kỹ thuật số tối giản. Bạn chỉ cần vẽ bằng chuột máy tính hoặc bút cảm ứng trên iPad/Smartphone. AI không chấm điểm nét vẽ đẹp hay xấu; nó dùng nét vẽ để trích xuất ma trận biên độ (Edge Map / Bounding Box).
2. **Ghim bình luận sửa vùng cục bộ (Inpainting Pin Comments):** Thay vì phải sinh lại toàn bộ bức ảnh khi muốn sửa một chi tiết nhỏ, bạn click chuột vào đúng mắt chú mèo và để lại bình luận: *"Đổi mắt thành màu xanh lục ngọc bích"*. Hệ thống chỉ mask vùng đó và giữ nguyên 99% các chi tiết còn lại.

---

## 3. Công thức kết hợp "Sketch Thô + Master Prompt" Chuẩn Chuyên Gia

Để tận dụng tối đa sức mạnh của ChatGPT Images 2.5, hãy áp dụng quy trình 4 bước chuẩn sau:

```
[Bước 1: Vẽ khung xương] ──► [Bước 2: Viết Style Prompt] ──► [Bước 3: Ghim chỉnh sửa] ──► [Bước 4: Xuất File]
```

### Bản mẫu Prompt phối hợp hoàn hảo:

```markdown
**Chỉ dẫn phong cách (Style Guidance):**
- **Thể loại:** Chụp ảnh thương mại sản phẩm (Commercial Product Photography).
- **Ánh sáng:** Studio lighting với softbox từ góc 45 độ bên trái, rim light vàng nhẹ phía sau lưng.
- **Tiêu cự & Ống kính:** 85mm f/1.8, xóa phông mịn màng (creamy bokeh).
- **Tuân thủ Sketch:** Bám sát vị trí hình học của khối hộp ở giữa và chiếc lá phía bên phải như đã phác thảo trong bảng vẽ @Sketch.
- **Độ phân giải:** 4K, kết cấu bề mặt nhôm mờ (matte anodized aluminum) sắc nét từng vết xước tế vi.
```

---

## 4. So sánh: Images 2.5 Sketch vs Midjourney ControlNet vs DALL-E 3

| Tiêu chí | ChatGPT Images 2.5 (Tháng 09/2026) | Midjourney v7 | ControlNet (Stable Diffusion) |
| :--- | :--- | :--- | :--- |
| **Giao diện phác thảo** |  Vẽ trực tiếp trong chat (`@Sketch`) | ❌ Không có (Phải nạp file ảnh) | ⚠️ Cài đặt WebUI phức tạp |
| **Sửa vùng bằng Comment** |  Click ghim và chat tự nhiên | ⚠️ Vary (Region) phải bôi cọ |  Inpainting thủ công |
| **Thời gian tạo ảnh** |  Rất nhanh (~4 đến 8 giây) | ⚠️ 20 - 45 giây | Phụ thuộc GPU cục bộ |
| **Khả năng giữ tính nhất quán** |  Cực cao qua nhiều lượt chat | ⚠️ Cần dùng `--cref` và seed |  Cần checkpoint LoRA |
| **Độ thân thiện người dùng** | Dành cho mọi người dùng văn phòng | Dành cho Designer/Promptist | Dành cho kỹ sư AI chuyên sâu |

---

## 5. Ứng dụng thực tế trong công việc thường nhật

1. **Phác thảo Wireframe giao diện Website:**
   Vẽ một hình chữ nhật cho Header, 3 ô vuông cho tính năng sản phẩm và 1 nút tròn CTA. Yêu cầu AI: *"Biến bản phác này thành giao diện landing page hiện đại cho ứng dụng SaaS quản lý công việc theo phong cách Dark Mode kính mờ (Glassmorphism)"*.
2. **Thiết kế Poster và Bìa Sách:**
   Định vị chính xác chỗ nào đặt tiêu đề, chỗ nào đặt nhân vật chính để không bị chèn chữ lên mặt nhân vật.
3. **Ý tưởng sản phẩm cơ khí & nội thất:**
   Kỹ sư phác thảo nhanh tỷ lệ bàn trà và ghế sofa trong phòng khách để khách hàng hình dung không gian trước khi dựng 3D CAD.

---

## 6. Lời khuyên tối ưu trải nghiệm vẽ Sketch

- **Đừng cố vẽ chi tiết:** Hãy dùng hình tròn, hình vuông và các đường thẳng đơn giản. AI hiểu bố cục hình học tốt hơn là các nét vẽ cọ rối rắm.
- **Ghi chú chữ ngay trên bảng vẽ:** Bạn có thể viết chữ nhỏ như *"Cửa sổ"*, *"Cây xanh"*, *"Đèn bàn"* ngay bên cạnh nét phác; ChatGPT Images 2.5 có thể đọc và hiểu được các nhãn văn bản này để gán đúng đối tượng.
- **Tận dụng tính năng Undo/Redo:** Sử dụng tính năng bình luận ghim để thử nghiệm nhiều màu sắc khác nhau trước khi chốt phương án cuối cùng.

---

## Nguồn tham khảo kỹ thuật
- Nguồn: SkillsBridge
- Tài liệu công bố sản phẩm: *ChatGPT Images 2.5 Release Notes* — OpenAI (Tháng 09/2026).
