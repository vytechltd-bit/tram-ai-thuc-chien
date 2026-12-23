Khi tương tác với [hệ sinh thái Claude AI](#/blog/cam-nang-he-sinh-thai-bo-tu-claude-chat-cowork-code-design), người dùng nghiệp dư thường mất từ 2 - 5 phút để gõ lại những đoạn bối cảnh rườm rà mỗi khi mở một phiên trò chuyện mới (*"Hãy đóng vai chuyên gia, viết văn phong tự nhiên, không dùng từ sáo rỗng, trả về dạng bảng..."*). Ngược lại, các power-user và kỹ sư công nghệ năm 2026 sử dụng **Mã lệnh tắt (Prompt Codes & Slash Commands)** — một phương thức điều khiển chuẩn hóa bằng tiền tố giúp định hình lập tức năng lực tư duy và cấu trúc dữ liệu của Claude chỉ sau một lần gõ phím.

Bài viết này là cuốn cẩm nang tra cứu toàn diện **hơn 100 mã lệnh điều khiển Claude**, phân loại theo 6 nhóm chức năng chuyên biệt kèm công thức ghép lệnh cộng dồn hiệu ứng thực chiến.

---

## 1. Công Thức Ghép Lệnh Cộng Dồn Hiệu Ứng (Command Chaining)

Điểm đắt giá nhất của hệ thống mã lệnh tắt là khả năng **kết hợp đa tầng**. Thay vì sử dụng đơn lẻ, bạn có thể ghép từ 2 đến 3 mã lệnh ở đầu yêu cầu để tạo ra kết quả có độ chính xác tuyệt đối:

```
  CÔNG THỨC:  [Mã Lệnh 1] + [Mã Lệnh 2] + : <Nội Dung Yêu Cầu>
```

**Ví dụ thực tế**:
- `/ghost + /bullet: Hãy tóm tắt các luận điểm cốt lõi của bài báo cáo tài chính này.`  
  *(Tác tử sẽ viết bằng văn phong tự nhiên không lộ dấu vết AI, đồng thời trình bày dạng danh sách gạch đầu dòng súc tích).*
- `/devil + /table: Đánh giá rủi ro của chiến dịch ra mắt tính năng đăng ký bằng ví Web3.`  
  *(Tác tử sẽ kích hoạt vai trò phản biện hoài nghi vạch trần lỗ hổng và xuất kết quả dưới dạng bảng đối chiếu).*

---

## 2. Nhóm 1: Viết Lách & Biên Tập Văn Phong Chuyên Sâu (15 Mã Lệnh)

1. **/ghost**: Viết lại văn bản thoát hẳn văn phong dịch máy, tự nhiên như người bản xứ.
2. **/human**: Xóa bỏ 100% các từ sáo rỗng đặc trưng của AI ("bước ngoặt", "thần thánh", "bức tranh toàn cảnh").
3. **/crisp**: Cắt tỉa tối đa các câu chữ rườm rà, giảm 40% độ dài mà vẫn giữ nguyên 100% ý nghĩa cốt lõi.
4. **/story**: Chuyển hóa dữ liệu hoặc thông điệp khô khan thành câu chuyện có bối cảnh, cao trào và bài học sâu sắc.
5. **/hook**: Viết 10 câu mở đầu thu hút sự chú ý trong 3 giây đầu tiên cho video ngắn hoặc bài đăng mạng xã hội.
6. **/analogy**: Giải thích một khái niệm kỹ thuật phức tạp bằng một hình ảnh ẩn dụ đời thường dễ hiểu.
7. **/simplify**: Đơn giản hóa nội dung để một học sinh lớp 6 hoặc người không chuyên ngành cũng hiểu ngay.
8. **/persuade**: Áp dụng các nguyên tắc tâm lý học thuyết phục để kêu gọi hành động (CTA).
9. **/tone-shift**: Đổi giọng điệu văn bản (từ trang trọng sang thân mật, từ phê phán sang khích lệ).
10. **/punchy**: Biến các đoạn văn dài thành những câu ngắn, dứt khoát, giàu năng lượng truyền cảm hứng.
11. **/polish**: Soát lỗi chính tả tiếng Việt, dấu câu và chuẩn hóa ngữ pháp bài bản.
12. **/expand**: Đào sâu một ý tưởng ngắn thành bài viết phân tích nhiều tầng luận điểm.
13. **/counter**: Viết một đoạn phản biện sắc bén đối lập hoàn toàn với luận điểm vừa đưa ra.
14. **/executive**: Soạn thảo bản tóm tắt dành riêng cho Giám đốc điều hành (dưới 1 trang giấy, nhấn mạnh vào con số và quyết định).
15. **/faq**: Chuyển đổi nội dung tài liệu thành bộ 5 câu hỏi thường gặp kèm câu trả lời ngắn gọn.

---

## 3. Nhóm 2: Artifacts & Thiết Kế Giao Diện Tương Tác (15 Mã Lệnh)

Dành riêng cho tính năng kết xuất [Claude Design & Artifacts](#/blog/lam-chu-claude-design-quy-trinh-7-buoc-ui-ux-interactive-prototype):
16. **/canvas**: Khởi tạo một ứng dụng tương tác hoàn chỉnh bằng React và Tailwind CSS trong một Artifact duy nhất.
17. **/bento**: Bố trí giao diện theo phong cách Bento Grid hiện đại của Apple.
18. **/proto**: Tạo bản mẫu ứng dụng có thể bấm nút, chuyển tab và điền form thời gian thực.
19. **/svg**: Xuất mã nguồn SVG vector chuẩn, có animation và tương thích dark mode.
20. **/darkmode**: Thiết lập giao diện tối cao cấp với bảng màu slate xám chì (#0f172a).
21. **/mobile**: Đóng khung giao diện theo tỷ lệ màn hình điện thoại iPhone (9:16 responsive).
22. **/chart**: Vẽ biểu đồ trực quan hóa dữ liệu (cột, tròn, đường) có tooltip hiển thị số liệu khi rê chuột.
23. **/timeline**: Dựng trục thời gian diễn biến sự kiện dạng đồ họa chuyển động.
24. **/flowchart**: Xuất sơ đồ khối luồng quy trình bằng cú pháp Mermaid.js.
25. **/table**: Định dạng dữ liệu thành bảng có tính năng tìm kiếm và sắp xếp cột.
26. **/modal**: Thêm cửa sổ pop-up hiển thị thông báo chi tiết khi người dùng tương tác.
27. **/form**: Tạo biểu mẫu nhập liệu có validate kiểm tra tính hợp lệ của email, số điện thoại.
28. **/card**: Dựng các thẻ bài viết bo góc mềm mại kèm hiệu ứng đổ bóng mượt mà.
29. **/badge**: Thêm các huy hiệu phân loại trạng thái (Hot, Mới, Đã xác thực, Đang xử lý).
30. **/clean-export**: Tối ưu mã nguồn Artifact, loại bỏ code thừa sẵn sàng copy dán vào dự án Next.js.

---

## 4. Nhóm 3: Tư Duy Chiến Lược & Phản Biện Đa Chiều (15 Mã Lệnh)

31. **/devil**: Kích hoạt vai trò "Luật sư của quỷ", chỉ ra 3 lý do vì sao dự án của bạn có thể phá sản.
32. **/firstprinciples**: Phân tích bài toán dựa trên nguyên lý khởi nguyên (First Principles), bóc tách về các định luật vật lý/kinh tế nền tảng.
33. **/socratic**: Sử dụng phương pháp gợi hỏi Socrates để dẫn dắt người dùng tự tìm ra câu trả lời thay vì đưa ra đáp án sẵn.
34. **/premortem**: Giả định rằng dự án đã thất bại hoàn toàn sau 6 tháng nữa, hãy phân tích những nguyên nhân dẫn đến thảm họa đó.
35. **/swot**: Lập ma trận điểm mạnh, điểm yếu, cơ hội và thách thức có số liệu dẫn chứng.
36. **/matrix**: Dựng ma trận 4 góc phần tư đối chiếu: Mức độ khẩn cấp vs Mức độ quan trọng (Eisenhower Matrix).
37. **/tradeoff**: Phân tích rõ những gì bạn phải đánh đổi khi lựa chọn giải pháp A thay vì giải pháp B.
38. **/scenarios**: Xây dựng 3 kịch bản tương lai: Lạc quan nhất, Bi quan nhất và Kịch bản có xác suất cao nhất.
39. **/rootcause**: Áp dụng kỹ thuật "5 Whys" để truy tìm nguyên nhân gốc rễ của sự cố.
40. **/falsify**: Đặt ra các tiêu chí cụ thể: Trong điều kiện nào thì giả thuyết này bị chứng minh là sai hoàn toàn?
41. **/stress-test**: Giả lập kịch bản người dùng tăng đột biến gấp 100 lần để tìm điểm nghẽn hệ thống.
42. **/cost-benefit**: Lập bảng phân tích tương quan giữa chi phí đầu tư và lợi ích thu về trong 12 tháng.
43. **/benchmark**: So sánh giải pháp đề xuất với tiêu chuẩn của các công ty công nghệ hàng đầu thế giới.
44. **/kpi**: Thiết lập bộ chỉ số đo lường hiệu quả định lượng (Metrics & Targets) cho từng giai đoạn.
45. **/decision**: Đưa ra kết luận dứt khoát: Nên làm (Go) hay Không nên làm (No-Go) dựa trên các phân tích trên.

---

## 5. Nhóm 4: Lập Trình & Gỡ Lỗi Kỹ Thuật (20 Mã Lệnh)

46. **/refactor**: Tái cấu trúc mã nguồn theo nguyên lý Clean Code và SOLID mà không thay đổi hành vi bên ngoài.
47. **/types**: Tự động sinh toàn bộ interface TypeScript và Zod schema từ dữ liệu JSON mẫu.
48. **/clean**: Rà soát và dọn dẹp các biến thừa, hàm không sử dụng và code smells.
49. **/unit**: Tự động viết test suite bao phủ các trường hợp biên bằng Jest hoặc Pytest.
50. **/e2e**: Viết kịch bản kiểm thử luồng người dùng End-to-End bằng Playwright.
51. **/mock**: Sinh bộ dữ liệu giả lập thực tế phục vụ kiểm thử frontend.
52. **/audit**: Quét toàn diện lỗ hổng bảo mật OWASP Top 10 và rò rỉ token bí mật.
53. **/explain-code**: Giải thích từng dòng code phức tạp kèm sơ đồ luồng dữ liệu cho người mới.
54. **/docstring**: Viết tài liệu kỹ thuật chuẩn JSDoc / Sphinx cho toàn bộ hàm và class.
55. **/regex**: Xây dựng biểu thức chính quy (Regular Expression) kèm giải thích chi tiết từng cụm ký tự.
56. **/sql-opt**: Phân tích và tối ưu câu lệnh truy vấn cơ sở dữ liệu để tránh quét toàn bộ bảng.
57. **/migrate**: Soạn thảo script migration dữ liệu an toàn cho PostgreSQL/MySQL.
58. **/dockerize**: Viết Dockerfile đa giai đoạn tối ưu dung lượng và bảo mật container.
59. **/ci**: Tạo tệp cấu hình pipeline tự động hóa GitHub Actions (`.github/workflows/`).
60. **/git-diff**: Đọc bản diff mã nguồn và soạn thảo thông điệp commit chuẩn Conventional Commits.
61. **/bisect**: Tác tử tự động tìm kiếm commit gây lỗi hồi quy trong lịch sử Git.
62. **/fix-bug**: Phân tích stack trace nhật ký lỗi và đưa ra bản vá chính xác kèm nguyên nhân.
63. **/security**: Kiểm tra cấu hình header an ninh của máy chủ (CORS, CSP, HSTS).
64. **/api-design**: Thiết kế tài liệu đặc tả RESTful API hoặc GraphQL chuẩn OpenAPI 3.0.
65. **/perf**: Tối ưu hiệu năng tải trang web, giảm thiểu độ trễ LCP và tối ưu hóa bộ nhớ RAM.

---

## 6. Nhóm 5: Nghiên Cứu & Đào Sâu Tri Thức (15 Mã Lệnh)

66. **/paper**: Tóm tắt bài báo khoa học theo cấu trúc: Vấn đề -> Phương pháp mới -> Kết quả định lượng -> Hạn chế.
67. **/synthesize**: Tổng hợp tri thức từ 3 nguồn tài liệu khác nhau thành một bức tranh toàn cảnh không trùng lặp.
68. **/factcheck**: Kiểm chứng lại các số liệu và tuyên bố thời gian nhạy cảm bằng nguồn tài liệu đáng tin cậy.
69. **/tldr**: Tóm tắt siêu ngắn gọn trong đúng 2 câu văn súc tích.
70. **/extract-qa**: Đọc toàn bộ tài liệu và trích xuất thành 10 cặp câu hỏi - đáp thông minh nhất.
71. **/compare**: Lập bảng so sánh đa chiều giữa hai giải pháp công nghệ hoặc hai sản phẩm đối thủ.
72. **/citation**: Trích dẫn nguồn tài liệu chuẩn mực theo định dạng APA hoặc Chicago.
73. **/deepdive**: Phân tích chi tiết một khía cạnh kỹ thuật chuyên sâu đến tận bản chất toán học/thuật toán.
74. **/timeline-hist**: Lập biên niên sử các mốc phát triển quan trọng của một công nghệ.
75. **/glossary**: Xây dựng bảng tra cứu thuật ngữ chuyên ngành có giải thích súc tích.
76. **/stats**: Trích xuất toàn bộ các số liệu thống kê và phần trăm có trong văn bản thành bảng số liệu.
77. **/verify**: Đối chiếu tuyên bố kỹ thuật với tài liệu đặc tả chính thức của hãng.
78. **/trend**: Dự báo 3 xu hướng phát triển tiếp theo của công nghệ này trong 12 - 24 tháng tới.
79. **/framework**: Đóng gói kiến thức vừa phân tích thành một mô hình tư duy (Mental Framework) 3 - 5 bước.
80. **/mindmap**: Chuyển đổi toàn bộ nội dung thành sơ đồ tư duy dạng văn bản thụt đầu dòng (Markdown Mindmap).

---

## 7. Nhóm 6: Slash Commands Chuyên Dụng Cho Claude Code CLI (20 Lệnh)

Khi lập trình trực tiếp trên dòng lệnh với [Claude Code](#/blog/day-chuyen-4-agent-claude-code-kien-truc-multi-agent):
81. **/cost**: Hiển thị chi tiết lượng token tiêu thụ và chi phí USD của phiên làm việc hiện tại.
82. **/compact**: Nén gọn lịch sử trò chuyện để giải phóng không gian cửa sổ ngữ cảnh mà không làm mất trạng thái dự án.
83. **/doctor**: Tự động kiểm tra sức khỏe môi trường lập trình (Node, Python, Git, khóa API).
84. **/init**: Quét toàn bộ repository và tự động sinh tệp cấu hình `CLAUDE.md` chuẩn mực.
85. **/review**: Kích hoạt chế độ rà soát mã nguồn tự động trước khi commit ([như trong gstack](#/blog/huong-dan-cai-dat-khai-thac-gstack-claude-code)).
86. **/test**: Chạy toàn bộ test suite của dự án và tự động sửa các bài kiểm thử bị hỏng.
87. **/pr**: Tự động đóng gói nhánh Git và tạo Pull Request kèm mô tả chi tiết lên GitHub.
88. **/clear**: Xóa sạch màn hình dòng lệnh của phiên làm việc hiện tại.
89. **/history**: Xem lại danh sách các lệnh và thao tác mà Claude Code đã thực hiện trên máy tính của bạn.
90. **/model**: Chuyển đổi linh hoạt giữa các mô hình (Claude Sonnet 5, Claude Opus 5, Claude Haiku 4.5) để tối ưu chi phí.
91. **/search**: Tìm kiếm nhanh các tệp tin hoặc chuỗi ký tự trong repository mà không cần rời terminal.
92. **/skills**: Liệt kê toàn bộ các [Agent Skills](#/blog/ban-do-60-agent-skills-tieu-chuan-claude-code-2026) đang được kích hoạt trong thư mục `.claude/skills/`.
93. **/terminal**: Mở rộng quyền thực thi lệnh shell an toàn trong môi trường sandbox.
94. **/context**: Kiểm tra xem Claude Code đang nạp những tệp tin nào vào bộ nhớ đệm.
95. **/bug**: Tự động gửi báo cáo lỗi kỹ thuật về cho đội ngũ phát triển Anthropic.
96. **/config**: Mở tệp cấu hình thiết lập toàn cục của Claude Code CLI.
97. **/diff**: Xem lại toàn bộ các dòng code đã thay đổi so với commit trước đó.
98. **/undo**: Hoàn tác lại thao tác chỉnh sửa tệp tin gần nhất mà Claude vừa thực hiện.
99. **/exit**: Lưu trạng thái phiên làm việc và đóng cửa sổ dòng lệnh Claude Code an toàn.
100. **/ship**: Chạy quy trình kiểm tra cuối cùng và đẩy code lên máy chủ phát hành.

---

## 8. Mẹo Lưu Trữ Để Gõ Tắt Trong 0.5 Giây

Để không phải nhớ toàn bộ 100 mã lệnh, bạn có thể áp dụng 2 cách cài đặt tiện lợi:
- **Trên Claude.ai Web**: Lưu các mã lệnh thường dùng nhất vào mục **Project Instructions** hoặc tạo các Custom Artifacts đóng vai trò là "bảng điều khiển".
- **Trên máy tính cá nhân (macOS / Windows)**: Sử dụng các công cụ gõ tắt văn bản như Raycast Snippets, Alfred hoặc TextExpander. Chỉ cần gõ `;ghost` là hệ thống tự động bung ra toàn bộ câu lệnh định hình văn phong tự nhiên.

---

### Lời kết
Làm chủ hơn 100 mã lệnh tắt điều khiển Claude không chỉ giúp bạn tiết kiệm hàng trăm giờ lao động thủ công mỗi năm, mà quan trọng hơn: nó biến bạn thành một **người điều hành AI có tư duy hệ thống và kỷ luật thực thi cao độ**.

---

### Nguồn tham khảo & Đọc thêm
- Nguồn: Cường Mê AI
- *Anthropic Official Documentation: Claude Code CLI Slash Command Reference (docs.anthropic.com)*
- *Trạm AI Thực Chiến - Cẩm nang hệ sinh thái bộ tứ Claude 2026*
