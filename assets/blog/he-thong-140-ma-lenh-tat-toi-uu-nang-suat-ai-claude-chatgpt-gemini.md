Một trong những rào cản lớn nhất đối với những người sử dụng cùng lúc nhiều công cụ trí tuệ nhân tạo (Claude cho tư duy logic, ChatGPT cho tìm kiếm và Gemini cho xử lý đa phương thức) chính là sự **thiếu nhất quán trong phương thức ra lệnh**. Khi phải chuyển đổi qua lại giữa các ứng dụng, người dùng thường mất thời gian viết lại các đoạn prompt dài dòng hoặc quên mất những quy tắc định dạng đã từng áp dụng thành công.

Giải pháp tối ưu nhất năm 2026 được các chuyên gia năng suất áp dụng chính là **Hệ thống Mã lệnh tắt chuẩn hóa (Cross-LLM Command Shortcuts)**. Thay vì phụ thuộc vào tính năng độc quyền của từng ứng dụng, hệ thống này sử dụng các thẻ lệnh có tính trực quan cao, giúp bạn điều khiển bất kỳ cỗ máy AI nào với cùng một độ chuẩn xác và tốc độ tối đa.

Bài viết này tổng hợp và phân loại chi tiết **140+ mã lệnh tắt thực chiến** được chia thành 7 phân hệ tác vụ lớn trong công việc hàng ngày.

---

## 1. Cơ Chế Điều Khiển Đa Nền Tảng: Claude vs. ChatGPT vs. Gemini

Khi bạn gửi một mã lệnh tắt (ví dụ: `/CEO: Phân tích quyết định mở rộng chi nhánh mới`), mỗi mô hình sẽ phát huy thế mạnh riêng:
- **Claude (Anthropic)**: Xuất sắc trong việc bóc tách cấu trúc logic, lập luận trừu tượng và xây dựng văn phong sang trọng, tinh tế (dòng Claude Fable 5.1, Claude Sonnet 5).
- **ChatGPT (OpenAI)**: Xuất sắc trong việc suy luận toán học, phân tích chiến lược sâu và tạo bảng biểu tài chính (dòng GPT-6 Astra, GPT-5.6 Sol).
- **Gemini (Google)**: Xuất sắc trong việc cập nhật thông tin thị trường thời gian thực qua Google Search và trích xuất dữ liệu đa phương thức (dòng Gemini 3.8 Flash, Gemini 3.1 Pro).

```
  [ Mã Lệnh Chuẩn Hóa: /COMMAND ] 
                 │
                 ├──> Claude AI  ──> Tư duy chiến lược, Ngôn ngữ tự nhiên, Code sạch
                 ├──> ChatGPT    ──> Suy luận logic toán, Khung tham chiếu, Bảng biểu
                 └──> Gemini     ──> Dữ liệu thời gian thực, Xu hướng thị trường mới nhất
```

---

## 2. Bảng Tra Cứu 140+ Mã Lệnh Phân Theo 7 Phân Hệ Tác Vụ

### Phân Hệ 1: Tiếp Thị, Bán Hàng & Lan Tỏa Nội Dung (20 Mã Lệnh)
1. **/HOOK**: Tạo 10 câu mở đầu thu hút sự chú ý trong 3 giây đầu tiên cho video hoặc bài viết.
2. **/VIRAL**: Phân tích công thức lan truyền và thêm yếu tố cảm xúc (bất ngờ, hài hước, tranh cãi).
3. **/CTA**: Viết 5 lời kêu gọi hành động chuyển đổi cao đánh trúng tâm lý sợ bỏ lỡ (FOMO).
4. **/REEL**: Soạn kịch bản video dọc 30 giây kèm mô tả góc quay và âm thanh hiệu ứng.
5. **/THREAD**: Chuyển đổi một chủ đề dài thành chuỗi bài đăng Twitter/X hoặc Threads hấp dẫn.
6. **/CAROUSEL**: Lập dàn ý bộ slide 7 trang chia sẻ kiến thức trên Facebook và LinkedIn.
7. **/NEWSLETTER**: Soạn bản tin email định kỳ chia sẻ giá trị và gắn kết độc giả.
8. **/EMAIL-PITCH**: Viết email chào hàng gửi trực tiếp người ra quyết định (dưới 150 từ).
9. **/AD-COPY**: Viết 3 phiên bản văn bản quảng cáo Facebook/Meta Ads theo công thức AIDA.
10. **/VALUE-PROP**: Định vị tuyên ngôn giá trị độc bản (UVP) ngắn gọn trong 1 câu khẩu hiệu.
11. **/TAGLINE**: Sáng tạo 10 câu slogan thương hiệu dễ nhớ, giàu hình tượng.
12. **/OBJECTION**: Liệt kê 5 lý do khách hàng từ chối mua hàng và câu trả lời hóa giải thuyết phục.
13. **/BONUS**: Đề xuất 3 quà tặng kèm giá trị cao nhưng chi phí sản xuất thấp để tăng giá trị đơn hàng.
14. **/URGENCY**: Tạo yếu tố khan hiếm và cấp bách chân thực thúc đẩy khách hàng ra quyết định.
15. **/TESTIMONIAL**: Soạn bản câu hỏi phỏng vấn để thu thập lời chứng thực của khách hàng.
16. **/UNBOXING**: Viết kịch bản video trải nghiệm mở hộp sản phẩm chân thực.
17. **/COMPARISON**: Lập bảng so sánh trực quan sản phẩm của bạn với các giải pháp khác trên thị trường.
18. **/STORY-BRAND**: Định vị khách hàng là người hùng và thương hiệu của bạn là người dẫn đường.
19. **/PAIN-POINT**: Đào sâu nỗi đau thầm kín của khách hàng mục tiêu mà họ chưa nói thành lời.
20. **/UPSELL**: Kịch bản gợi ý nâng cấp gói dịch vụ ngay sau khi khách hàng vừa thanh toán thành công.

### Phân Hệ 2: Quản Trị Doanh Nghiệp & Chiến Lược Cấp Cao (20 Mã Lệnh)
21. **/CEO**: Tư duy từ góc nhìn của Giám đốc điều hành: tập trung vào bức tranh toàn cảnh và phân bổ nguồn lực.
22. **/STRATEGY**: Xây dựng chiến lược cạnh tranh khác biệt hóa thay vì tham gia cuộc chiến giảm giá.
23. **/FINANCE**: Thẩm định tính khả thi về mặt tài chính và thời gian hoàn vốn (ROI).
24. **/RISK**: Lập ma trận đánh giá rủi ro: Xác suất xảy ra vs Mức độ thiệt hại tiềm ẩn.
25. **/PRICING**: Thiết lập chiến lược định giá 3 gói dịch vụ (Gói mồi, Gói chủ lực, Gói cao cấp).
26. **/INVESTOR**: Soạn thảo bản cập nhật tiến độ hàng tháng gửi cho các nhà đầu tư và cổ đông.
27. **/PITCH-DECK**: Dàn ý 10 slide thuyết trình gọi vốn chuẩn Thung lũng Silicon.
28. **/CASH-FLOW**: Phân tích dòng tiền và cảnh báo các rủi ro cạn kiệt thanh khoản trong 6 tháng tới.
29. **/VALUATION**: Ước lượng giá trị doanh nghiệp dựa trên các chỉ số tài chính cơ bản.
30. **/ACQUISITION**: Đánh giá cơ hội và thách thức khi mua lại hoặc sáp nhập một sản phẩm đối thủ.
31. **/HIRING**: Soạn bản mô tả công việc (JD) tập trung vào kết quả đầu ra thay vì số năm kinh nghiệm.
32. **/CULTURE**: Xây dựng bộ quy tắc ứng xử nội bộ giúp giữ chân nhân tài và duy trì kỷ luật.
33. **/KPI-TREE**: Bẻ khóa mục tiêu doanh thu thành cây chỉ số định lượng cho từng phòng ban.
34. **/OKRs**: Thiết lập Mục tiêu và Kết quả Then chốt cho quý tiếp theo theo chuẩn Google.
35. **/COMPETITOR**: Phân tích chiến lược của 3 đối thủ lớn và chỉ ra điểm yếu chí mạng của họ.
36. **/MOAT**: Xác định "con hào kinh tế" bảo vệ doanh nghiệp bạn trước sự sao chép của đối thủ.
37. **/PARTNERSHIP**: Soạn thảo đề xuất hợp tác chiến lược cùng có lợi (Win-Win) với đối tác lớn.
38. **/BOARD-MEETING**: Chuẩn bị chương trình nghị sự cho cuộc họp hội đồng quản trị định kỳ.
39. **/LEGAL-AUDIT**: Rà soát các rủi ro pháp lý cơ bản trong hợp đồng hợp tác kinh doanh.
40. **/EXIT-STRATEGY**: Lên kế hoạch thoái vốn hoặc bán lại doanh nghiệp trong tương lai.

### Phân Hệ 3: Kịch Bản & Sáng Tạo Đa Phương Thức (20 Mã Lệnh)
41. **/SCRIPT**: Viết kịch bản video hoàn chỉnh gồm 2 cột: Cột hình ảnh (Visual) và Cột lời thoại (Audio).
42. **/STORY**: Xây dựng cốt truyện theo cấu trúc 3 hồi kinh điển (Thiết lập -> Đối đầu -> Tháo gỡ).
43. **/VOICEOVER**: Soạn văn bản thu âm có đánh dấu các điểm ngắt nghỉ và nhấn giọng cảm xúc.
44. **/B-ROLL**: Liệt kê danh sách các cảnh quay phụ trợ minh họa cho lời phát biểu.
45. **/AUDIO-SFX**: Gợi ý các hiệu ứng âm thanh (tiếng chuông, tiếng bước chân, tiếng gió) tạo không khí.
46. **/CINEMATIC**: Mô tả góc quay điện ảnh (góc máy thấp, lia ngang, xóa phông).
47. **/CHARACTER-BIO**: Xây dựng hồ sơ nhân vật: tính cách, quá khứ, động lực và xung đột nội tâm.
48. **/SCENE-CARD**: Bóc tách bối cảnh, đạo cụ và tâm lý nhân vật trước khi bấm máy.
49. **/DIALOGUE**: Viết lời thoại tự nhiên, giàu cá tính, không bị gượng gạo hay mang tính kịch nói.
50. **/TWIST**: Tạo cú lật bất ngờ ở cuối kịch bản khiến người xem phải trầm trồ.
51. **/PACING**: Điều chỉnh nhịp điệu câu chuyện (tăng tốc ở cảnh cao trào, lắng đọng ở cảnh suy ngẫm).
52. **/LOGLINE**: Tóm tắt cốt truyện phim/video trong đúng 1 câu duy nhất đầy sức gợi.
53. **/TREATMENT**: Soạn bản đề cương chi tiết mô tả phong cách thị giác và âm nhạc của tác phẩm.
54. **/STORYBOARD**: Mô tả chi tiết từng khung hình cho họa sĩ vẽ phân cảnh.
55. **/PODCAST**: Kịch bản buổi trò chuyện phỏng vấn sâu giữa Host và Chuyên gia khách mời.
56. **/INTERVIEW**: Bộ 10 câu hỏi phỏng vấn khai thác những góc nhìn chưa từng công bố của nhân vật.
57. **/ACT-STRUCTURE**: Phân rã nội dung bài thuyết trình theo cấu trúc Hành trình của Người Hùng.
58. **/COMEDY**: Chèn thêm yếu tố dí dỏm, châm biếm thông minh làm nhẹ không khí bài thuyết trình.
59. **/EMOTIONAL-ARC**: Vẽ biểu đồ cảm xúc của người xem từ lúc bắt đầu đến khi kết thúc.
60. **/ENDING**: Viết đoạn kết ấn tượng, để lại dư âm sâu sắc và truyền cảm hứng hành động.

### Phân Hệ 4: Phân Tích Dữ Liệu & Thống Kê (20 Mã Lệnh)
61. **/ANALYZE**: Phân tích toàn diện bộ số liệu và chỉ ra 3 phát hiện bất thường quan trọng nhất.
62. **/DATA**: Làm sạch bảng dữ liệu, xử lý ô trống và chuẩn hóa định dạng số/ngày tháng.
63. **/SQL**: Viết câu lệnh truy vấn cơ sở dữ liệu tốc độ cao kèm giải thích từng mệnh đề.
64. **/TREND**: Nhận diện xu hướng tăng trưởng hoặc suy giảm dài hạn qua các chu kỳ.
65. **/ANOMALY**: Phát hiện các điểm dữ liệu dị biệt (Outliers) có thể là dấu hiệu gian lận hoặc lỗi hệ thống.
66. **/CHURN**: Phân tích nguyên nhân khách hàng rời bỏ dịch vụ và dự báo nhóm có nguy cơ cao.
67. **/RETENTION**: Tính toán tỷ lệ giữ chân người dùng qua các mốc 7 ngày, 30 ngày, 90 ngày.
68. **/LTV**: Ước tính Giá trị vòng đời khách hàng dựa trên lịch sử mua sắm thực tế.
69. **/CAC**: Tính toán Chi phí thu hút một khách hàng mới trên từng kênh truyền thông.
70. **/FUNNEL**: Phân tích phễu chuyển đổi và chỉ ra bước nào đang làm rơi rớt khách hàng nhiều nhất.
71. **/COHORT**: Lập bảng phân tích nhóm khách hàng theo tháng đăng ký đầu tiên.
72. **/FORECAST**: Dự báo doanh thu 3 tháng tới dựa trên dữ liệu lịch sử và yếu tố mùa vụ.
73. **/CLEANSE**: Hướng dẫn script Python làm sạch tập dữ liệu CSV bị lỗi font tiếng Việt.
74. **/OUTLIER**: Đề xuất phương pháp xử lý các giá trị cực đoan để không làm sai lệch số trung bình.
75. **/CORRELATION**: Tìm mối tương quan giữa hai biến số (ví dụ: thời gian xem video vs tỷ lệ mua hàng).
76. **/REGRESSION**: Thiết lập mô hình hồi quy tuyến tính dự đoán kết quả đầu ra.
77. **/DASHBOARD-SPEC**: Thiết kế đặc tả các biểu đồ cần có trên bảng điều khiển quản trị.
78. **/PIVOT**: Hướng dẫn tạo bảng tổng hợp Pivot Table nhiều tầng trong Excel / Google Sheets.
79. **/HEATMAP**: Mô tả biểu đồ nhiệt thị giác hóa mật độ hoạt động của khách hàng theo khung giờ.
80. **/STAT-SIG**: Kiểm tra xem sự chênh lệch giữa hai nhóm thử nghiệm A/B có ý nghĩa thống kê hay chỉ do ngẫu nhiên.

### Phân Hệ 5: Kỹ Thuật Phần Mềm & Lập Trình (20 Mã Lệnh)
81. **/TECH**: Đánh giá giải pháp công nghệ dưới góc nhìn của kỹ sư trưởng hệ thống.
82. **/DEV**: Viết mã nguồn hoàn chỉnh có xử lý lỗi ngoại lệ và chú thích rõ ràng.
83. **/ARCHITECT**: Thiết kế kiến trúc phần mềm phân tầng (Clean Architecture / Microservices).
84. **/CLEAN-CODE**: Tối ưu mã nguồn theo các nguyên tắc Clean Code và quy chuẩn đặt tên biến.
85. **/REFACTOR**: Tái cấu trúc đoạn code phức tạp thành các hàm nhỏ gọn, dễ kiểm thử.
86. **/SAST**: Quét bảo mật mã nguồn tĩnh, phát hiện các lỗ hổng rò rỉ bộ nhớ hoặc injection.
87. **/UNIT-TEST**: Viết bộ test case kiểm thử đơn vị với độ bao phủ nhánh điều kiện cao.
88. **/INTEGRATION**: Kiểm tra tính tương thích khi kết nối giữa module A và module B.
89. **/DOCKER**: Tạo tệp Dockerfile tối ưu dung lượng và Docker Compose đa dịch vụ.
90. **/K8S**: Viết manifest Kubernetes (Deployment, Service, Ingress) chuẩn an ninh.
91. **/CI-CD**: Thiết lập luồng tự động hóa kiểm thử và triển khai với GitHub Actions.
92. **/API-SPEC**: Soạn thảo tài liệu đặc tả API chuẩn OpenAPI/Swagger 3.0.
93. **/SECURITY-AUDIT**: Rà soát các cấu hình phân quyền và mã hóa mật khẩu trong cơ sở dữ liệu.
94. **/DEBUG**: Đọc nhật ký lỗi (Stack trace) và chỉ ra chính xác dòng code gây lỗi kèm cách sửa.
95. **/LOG-PARSER**: Trích xuất các sự kiện quan trọng từ tệp nhật ký máy chủ hàng nghìn dòng.
96. **/BENCHMARK**: Đo lường và so sánh tốc độ thực thi giữa hai thuật toán khác nhau.
97. **/DB-MIGRATE**: Viết script di chuyển dữ liệu có khả năng hoàn tác (Rollback) an toàn.
98. **/PERF-TUNE**: Tối ưu bộ nhớ cache (Redis) và cấu hình máy chủ web để giảm thời gian phản hồi.
99. **/CORS**: Hướng dẫn cấu hình chia sẻ tài nguyên nguồn gốc chéo an toàn cho API.
100. **/ENV-VARS**: Lập danh sách các biến môi trường cần thiết kèm tệp mẫu `.env.example`.

### Phân Hệ 6: Năng Suất & Quản Trị Thời Gian (20 Mã Lệnh)
101. **/PRODUCTIVITY**: Tối ưu hóa quy trình làm việc cá nhân, loại bỏ 80% tác vụ vô ích.
102. **/INBOX-ZERO**: Phân loại hòm thư đến và dự thảo phản hồi cho toàn bộ email tồn đọng.
103. **/MEETING-MINUTES**: Chuyển đổi bản ghi âm cuộc họp thành biên bản súc tích kèm phân công nhiệm vụ.
104. **/ACTION-ITEMS**: Lọc ra danh sách việc cần làm: Ai làm gì, hạn chót khi nào, tiêu chí hoàn thành là gì.
105. **/POMODORO**: Cắt nhỏ một mục tiêu lớn thành các phiên làm việc 25 phút tập trung cao độ.
106. **/DAILY-STANDUP**: Soạn báo cáo nhanh 3 câu: Việc đã làm hôm qua, Việc sẽ làm hôm nay, Trở ngại gặp phải.
107. **/WEEKLY-REVIEW**: Đặt bộ 5 câu hỏi tự vấn nhìn nhận lại hiệu suất của tuần vừa qua.
108. **/PRIORITIZE**: Sắp xếp danh sách 10 đầu việc theo thứ tự ưu tiên giảm dần dựa trên tác động.
109. **/DELEGATE**: Hướng dẫn giao việc rõ ràng cho cấp dưới để tránh phải làm lại nhiều lần.
110. **/ELIMINATE**: Xác định 3 công việc bạn nên dừng làm ngay lập tức vì không mang lại giá trị.
111. **/ENERGY-MAP**: Phân bổ công việc nặng vào khung giờ có năng lượng sinh học cao nhất trong ngày.
112. **/CALENDAR-BLOCK**: Lên lịch trình làm việc theo khối thời gian (Time-blocking) chống phân tâm.
113. **/TASK-SLICE**: Chia nhỏ một bài viết hoặc dự án lớn thành các bước vi mô dễ bắt đầu.
114. **/DECISION-MEMO**: Soạn tài liệu đề xuất quyết định kinh doanh trên đúng 1 mặt giấy A4.
115. **/HABIT**: Thiết kế chuỗi thói quen tốt dựa trên nguyên lý Nguyên tử lực (Atomic Habits).
116. **/DEEP-WORK**: Thiết lập quy tắc cô lập không gian để làm việc sâu không bị làm phiền.
117. **/DISTRACTION-BLOCK**: Chiến lược vượt qua sự thôi thúc lướt mạng xã hội khi làm việc khó.
118. **/BRAIN-DUMP**: Xả toàn bộ các suy nghĩ hỗn loạn trong đầu ra văn bản rồi sắp xếp lại ngăn nắp.
119. **/RETROSPECTIVE**: Tổng kết dự án: Điều gì đã làm tốt, Điều gì chưa tốt, Bài học rút ra là gì.
120. **/REST-SCHEDULE**: Thiết kế lịch trình nghỉ ngơi và phục hồi năng lượng trí não sau giai đoạn chạy nước rút.

### Phân Hệ 7: Học Tập & Tiếp Thu Tri Thức Siêu Tốc (20 Mã Lệnh)
121. **/LEARN**: Xây dựng lộ trình học tập một kỹ năng mới từ con số 0 trong vòng 30 ngày.
122. **/EXPLAIN-ELI5**: Giải thích khái niệm chuyên môn phức tạp như đang nói chuyện với một đứa trẻ 5 tuổi.
123. **/FEYNMAN**: Áp dụng kỹ thuật Feynman: giải thích lại kiến thức bằng từ ngữ của chính mình để phát hiện lỗ hổng hiểu biết.
124. **/SOCRATIC**: Đặt câu hỏi phản biện liên tục để kiểm tra độ sâu sắc của kiến thức vừa học.
125. **/FLASHCARD**: Tạo bộ 20 thẻ ghi nhớ hỏi - đáp ngắn gọn để ôn tập lặp lại ngắt quãng (Anki-style).
126. **/QUIZ**: Tạo đề thi trắc nghiệm 5 câu có đáp án giải thích chi tiết để tự kiểm tra kiến thức.
127. **/EXAM-PREP**: Chiến lược ôn thi tập trung vào 20% kiến thức trọng tâm chiếm 80% số điểm.
128. **/MINDMAP**: Dựng cấu trúc sơ đồ tư duy phân nhánh hiển thị dạng danh sách thụt lề Markdown.
129. **/CHUNKING**: Gom cụm các mẩu thông tin rời rạc thành các khối tri thức có ý nghĩa liên kết.
130. **/ANALOGY-CRAFT**: Sáng tạo một câu chuyện ngụ ngôn ẩn dụ cho quy luật kinh tế/khoa học này.
131. **/SUMMARY-2MIN**: Tóm tắt nội dung cuốn sách dày 300 trang trong đúng 2 phút đọc.
132. **/CONTRAST**: Phân biệt rạch ròi điểm giống và khác nhau giữa hai khái niệm dễ gây nhầm lẫn.
133. **/MNEMONIC**: Tạo câu khẩu quyết hoặc từ viết tắt mẹo ghi nhớ dãy dữ liệu khó thuộc.
134. **/EXPERIMENT**: Đề xuất một bài tập thực hành nhỏ để áp dụng lý thuyết vừa đọc vào thực tế ngay hôm nay.
135. **/CASE-STUDY**: Phân tích một bài học thành công hoặc thất bại thực tế của thương hiệu lớn minh họa cho lý thuyết này.
136. **/PRACTICE-DRILL**: Bài tập tình huống thử thách phản xạ giải quyết vấn đề dưới áp lực thời gian.
137. **/CRITIQUE**: Chỉ ra những hạn chế hoặc quan điểm trái chiều của các học giả về học thuyết này.
138. **/RECAP**: Nhắc lại 3 điểm mấu chốt cần ghi nhớ nhất sau khi kết thúc buổi học.
139. **/APPLICATION**: Gợi ý cách áp dụng kiến thức này để giải quyết một bài toán cụ thể tại thị trường Việt Nam.
140. **/META-LEARN**: Hướng dẫn cách tối ưu hóa chính quy trình học tập của bộ não bạn (học cách học).

---

## 3. Hướng Dẫn Cài Đặt Gõ Tắt Bằng Công Cụ Tiện Ích

Để sử dụng các mã lệnh trên chỉ trong 0.5 giây mà không cần nhớ cú pháp:
- **Trên máy tính Windows**: Tải phần mềm miễn phí **Beeftext** hoặc **AutoHotkey**. Tạo snippet gán phím tắt (ví dụ: gõ `!hook` thì tự động chuyển thành `/HOOK: `).
- **Trên máy tính Mac**: Sử dụng tính năng **Raycast Snippets** hoặc **Alfred Text Replacement**.
- **Trên điện thoại di động (iOS / Android)**: Vào mục `Cài đặt -> Bàn phím -> Thay thế văn bản`.

---

### Lời kết
Khi bạn sở hữu một hệ thống 140+ mã lệnh tắt được chuẩn hóa, bạn không còn phải "nói chuyện phiếm" với AI nữa. Bạn trở thành một **chỉ huy công nghệ điều khiển các siêu trí tuệ** với tốc độ tư duy và năng lực thực thi vượt trội trên mọi nền tảng.

---

### Nguồn tham khảo & Đọc thêm
- Nguồn: Cường Mê AI
- *Cross-LLM Benchmark: Command Prompt Efficiency Standards 2026*
- *Trạm AI Thực Chiến - Cẩm nang 100+ mã lệnh tắt điều khiển Claude*
