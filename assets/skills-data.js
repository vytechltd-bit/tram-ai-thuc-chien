/* Tạo bởi tools/import_agentskills.py */
window.TRAM_SKILLS = {
 "groups": [
  {
   "id": "video-edit",
   "name": "Edit video"
  },
  {
   "id": "youtube",
   "name": "YouTube"
  },
  {
   "id": "image",
   "name": "Tạo và chỉnh sửa ảnh"
  },
  {
   "id": "sales",
   "name": "Marketing và bán hàng"
  },
  {
   "id": "agent",
   "name": "Tự động hóa"
  },
  {
   "id": "edu",
   "name": "Giáo dục và đào tạo"
  }
 ],
 "items": [
  {
   "slug": "dieu-khien-notebooklm-tu-dong",
   "title": "Tự Động Hóa Google NotebookLM & Studio Đa Phương Tiện",
   "kind": "skill",
   "groups": [
    "agent",
    "edu"
   ],
   "short": "Điều khiển Google NotebookLM tự động qua AI Agent: trích xuất dữ liệu có trích dẫn, nạp đa nguồn tài liệu và tạo podcast Audio Overview, infographic, sơ đồ tư duy.",
   "desc": "Bộ kỹ năng tự động hóa chuyên sâu giúp AI Agent (Claude, Cursor, Antigravity) trực tiếp thao tác trên trình duyệt với Google NotebookLM thông qua browser automation.\n\nKhông cần click chuột thủ công tốn thời gian: Agent tự động nạp nguồn tài liệu (Web URL, video YouTube, Google Docs, tệp văn bản), trò chuyện trích xuất tri thức với hệ thống trích dẫn nguồn sát với tài liệu gốc, và kích hoạt toàn bộ tính năng tạo sản phẩm từ Studio (bao gồm Audio Overview podcast đàm thoại 2 người dẫn chuyện cực kỳ sống động, Study Guide cẩm nang học tập, Briefing Doc tóm tắt điều hành, Timeline dòng thời gian, FAQ và Infographic đồ họa thông tin trực quan).\n\nToàn bộ kết quả trích xuất và file tổng quan sẽ được tự động lưu về thư mục workspace của bạn dưới dạng tệp Markdown (.md) chuẩn mực.",
   "features": [
    "Tự động hóa nạp đa nguồn: Web URL, video YouTube, tài liệu Google Docs và tệp tải lên",
    "Trích xuất thông tin chuyên sâu kèm trích dẫn nguồn (citations) nguyên bản từ sổ tay",
    "Tự động sinh Podcast Audio Overview với prompt đàm thoại 2 host tự nhiên, chân thực",
    "Xuất trọn bộ tài liệu Studio: Study Guide, Briefing Doc, Timeline, FAQ, Infographic, Mind Map",
    "Cơ chế kiểm soát bất đồng bộ (async wait), tự động lưu kết quả Markdown về workspace"
   ],
   "audience": "Nhà nghiên cứu, sinh viên, học viên, Content Creator làm podcast/shorts, chuyên viên phân tích dữ liệu và doanh nghiệp cần tổng hợp tri thức quy mô lớn.",
   "usage": "Tải bộ kỹ năng về, nạp file SKILL.md vào thư mục ~/.claude/skills/notebooklm hoặc .cursorrules của dự án. Kích hoạt với lệnh: \"Mở NotebookLM và nghiên cứu chủ đề [X], tạo podcast Audio Overview\".",
   "tags": [
    "NotebookLM",
    "Google AI",
    "Audio Overview",
    "Research Agent",
    "SKILL.md",
    "Tự động hóa",
    "Podcast AI"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/dieu-khien-notebooklm-tu-dong.webp"
  },
  {
   "slug": "thuong-hieu-ca-nhan",
   "title": "Thương Hiệu Cá Nhân & Text Overlay",
   "kind": "skill",
   "groups": [
    "image",
    "sales"
   ],
   "short": "Dựng bộ ảnh có tiêu đề, badge và nhận diện đồng nhất.",
   "desc": "Kỹ năng chuyên biệt giúp chuyên gia, nhà sáng lập và nhà sáng tạo nội dung thiết kế bộ ảnh chân dung thương hiệu cá nhân chuyên nghiệp. Tự động thêm tiêu đề thu hút, badge chứng nhận uy tín và typography đồng bộ trên mọi nền tảng mạng xã hội (Facebook, LinkedIn, YouTube).",
   "features": [
    "Định hình phong cách thương hiệu cá nhân sang trọng, đáng tin cậy",
    "Tự động chèn text overlay, tagline và badge chuyên gia tinh tế",
    "Xuất đồng bộ kích thước chuẩn ảnh bìa, avatar cho Facebook và LinkedIn",
    "Tương thích hoàn hảo với Midjourney, Flux và Canva"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Brand System",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/thuong-hieu-ca-nhan.webp"
  },
  {
   "slug": "poster-san-pham",
   "title": "Poster Sản Phẩm",
   "kind": "skill",
   "groups": [
    "image",
    "sales"
   ],
   "short": "Một ảnh sản phẩm thành bản đồ 10 poster đồng bộ.",
   "desc": "Biến 1 bức ảnh chụp sản phẩm thông thường thành chiến dịch 10 concept poster quảng cáo đa phong cách, đa bố cục chuẩn thương mại điện tử, bảo toàn tối đa hình dáng, màu sắc và logo sản phẩm thực tế.",
   "features": [
    "Nhân bản 1 ảnh sản phẩm thành 10 concept poster cao cấp",
    "Tối ưu ánh sáng studio, bóng đổ chân thực và bối cảnh sang trọng",
    "Định dạng sẵn tỷ lệ 1:1 cho Shopee/TikTok Shop và 9:16 cho Story",
    "Tạo prompt tạo bối cảnh (background prompt) ăn khớp tuyệt đối"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Campaign",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/poster-san-pham.webp"
  },
  {
   "slug": "xoa-nen-anh",
   "title": "Xóa Nền Ảnh",
   "kind": "skill",
   "groups": [
    "image"
   ],
   "short": "Tách nền sạch, giữ tóc và xuất PNG trong suốt.",
   "desc": "Tách nền siêu chính xác cho người và vật thể phức tạp. Giữ trọn từng sợi tóc tơ, vải mỏng xuyên thấu và phản chiếu thủy tinh, xuất file PNG trong suốt độ phân giải gốc không bị lem viền.",
   "features": [
    "Tách nền mượt mà với tóc bay, lông thú cưng và vật thể trong suốt",
    "Loại bỏ hoàn toàn viền halo trắng/đen thường gặp khi tách thủ công",
    "Hỗ trợ xuất hàng loạt cho shop bán lẻ và thiết kế bao bì",
    "Giữ nguyên độ sắc nét và profile màu gốc của ảnh"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Cutout",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/xoa-nen-anh.webp"
  },
  {
   "slug": "xoa-logo-anh",
   "title": "Xóa Logo, Vật Thể",
   "kind": "skill",
   "groups": [
    "image"
   ],
   "short": "Loại chi tiết thừa và phục hồi nền tự nhiên.",
   "desc": "Xóa sạch watermark, logo bản quyền, người lạ đi qua, biển báo hoặc chi tiết thừa trong ảnh. Tự động phục hồi kết cấu bề mặt nền (gỗ, cát, bầu trời, vải) một cách tự nhiên và liền mạch.",
   "features": [
    "Nhận diện và xóa vật thể thừa không để lại vệt mờ",
    "Tái tạo cấu trúc texture nền tự nhiên liền mạch bằng quy trình inpainting chuyên sâu",
    "Xóa watermark đa lớp phức tạp mà không làm biến dạng vùng lân cận",
    "Tối ưu tốc độ xử lý nhanh cho các chiến dịch chỉnh sửa ảnh tư liệu"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Cleanup",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/xoa-logo-anh.webp"
  },
  {
   "slug": "chinh-sua-anh",
   "title": "Chỉnh Sửa Ảnh",
   "kind": "skill",
   "groups": [
    "image"
   ],
   "short": "Làm nét, cân sáng màu và phục hồi chân dung.",
   "desc": "Bộ công cụ làm nét chi tiết, cân bằng ánh sáng ngược sáng, làm mịn da tự nhiên không bị giả, và phục hồi màu sắc sống động cho ảnh chụp thiếu sáng hoặc chụp bằng điện thoại đời cũ.",
   "features": [
    "Làm nét chân dung và khử noise hạt nhiễu chuyên nghiệp",
    "Cân chỉnh ánh sáng, tăng dynamic range và tái hiện chiều sâu",
    "Chỉnh màu da (skin tone) hồng hào tự nhiên chuẩn thẩm mỹ Việt",
    "Khôi phục độ tương phản cho ảnh chụp trong điều kiện ánh sáng yếu"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Restore",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/chinh-sua-anh.webp"
  },
  {
   "slug": "tang-chat-luong-4k",
   "title": "Tăng Chất Lượng 4K",
   "kind": "skill",
   "groups": [
    "image"
   ],
   "short": "Phóng ảnh theo kích thước đích, hạn chế chi tiết giả.",
   "desc": "Nâng cấp độ phân giải ảnh lên chuẩn 4K/8K siêu nét với thuật toán AI Super-Resolution độc quyền. Phóng to ảnh gấp 4-8 lần để in ấn khổ lớn hoặc chiếu màn hình LED mà không hề vỡ nét hay sinh chi tiết ảo.",
   "features": [
    "Phóng to ảnh x4 đến x8 lần giữ nguyên cấu trúc vi mô",
    "Tái tạo đường nét sắc sảo, thích hợp cho in ấn tranh và backdrop",
    "Khử artifact mờ nén của ảnh tải từ mạng xã hội",
    "Bảo toàn tính trung thực của tác phẩm gốc"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Upscale",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/tang-chat-luong-4k.webp"
  },
  {
   "slug": "multishot",
   "title": "Multishot",
   "kind": "skill",
   "groups": [
    "image"
   ],
   "short": "Tạo nhiều góc máy nhất quán từ một ảnh tham chiếu.",
   "desc": "Từ 1 bức ảnh nhân vật hoặc sản phẩm duy nhất, tạo ra chuỗi nhiều góc máy điện ảnh chuẩn kịch bản: toàn cảnh (wide shot), trung cảnh (medium shot), cận cảnh (close-up) và góc nhìn qua vai (over-the-shoulder).",
   "features": [
    "Bảo toàn tối đa nhận diện gương mặt và trang phục của nhân vật qua các góc máy",
    "Tạo góc nhìn toàn cảnh thiết lập không gian câu chuyện (establishing shot)",
    "Tạo góc quay cận cảnh biểu cảm ấn tượng cho phân đoạn cao trào",
    "Cung cấp prompt chi tiết sẵn sàng render video với Runway/Luma"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Cinematic",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/multishot.webp"
  },
  {
   "slug": "hoan-doi-nhan-vat",
   "title": "Hoán Đổi Nhân Vật",
   "kind": "skill",
   "groups": [
    "image"
   ],
   "short": "Đặt nhân vật thương hiệu vào bối cảnh mới mà không trôi mặt.",
   "desc": "Kỹ thuật hoán đổi khuôn mặt và nhận diện nhân vật (Identity Preservation) đỉnh cao. Cho phép đặt nhân vật thương hiệu hoặc người mẫu vào bất kỳ bối cảnh lịch sử, viễn tưởng hay sự kiện thời trang nào mà không hề lệch mặt.",
   "features": [
    "Bảo toàn tỷ lệ giải phẫu học và thần thái khuôn mặt nguyên bản",
    "Tự động hòa trộn màu da, ánh sáng môi trường và góc chiếu sáng",
    "Hỗ trợ cả nhân vật nam, nữ, người mẫu thực tế và avatar 3D",
    "Đi kèm kho dữ liệu mẫu preset ánh sáng và bối cảnh chuẩn quốc tế"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Identity",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/hoan-doi-nhan-vat.webp"
  },
  {
   "slug": "stickman-animation",
   "title": "Stickman Animation",
   "kind": "skill",
   "groups": [
    "youtube"
   ],
   "short": "Lên ý tưởng, viết voice-over và tạo storyboard stickman đồng bộ theo từng khung hình.",
   "desc": "Quy trình trọn gói sản xuất video tài chính/tri thức phong cách hoạt hình người que (Stickman Documentary). Tự động lên ý tưởng cuốn hút, viết lời bình voice-over nhịp nhàng và dựng storyboard chi tiết theo từng khung hình.",
   "features": [
    "Cấu trúc kịch bản tài chính/tâm lý giữ chân người xem trung bình >70%",
    "Mô tả chi tiết từng cử chỉ chuyển động hài hước của nhân vật Stickman",
    "Tích hợp công thức hook 3 giây đầu gây tò mò cực đại",
    "Bộ prompt hình ảnh đen trắng tối giản, dễ dàng vẽ hoặc animate"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "YouTube Documentary",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/stickman-animation.webp"
  },
  {
   "slug": "skeleton-shorts-generator",
   "title": "Skeleton Shorts Generator",
   "kind": "skill",
   "groups": [
    "youtube"
   ],
   "short": "Quy trình kịch bản 60s, phân cảnh 12 scene và bộ prompt AI tạo hình ảnh/video bộ xương 3D trong suốt phát quang.",
   "desc": "Bộ quy trình SOP chuẩn SKILL.md hướng dẫn AI xây dựng kịch bản 60 giây và tạo trọn bộ prompt hình ảnh/chuyển động (tương thích Midjourney, Kling, Runway, CapCut) cho 12 phân cảnh nhân vật khung xương 3D phát quang độc đáo. Lưu ý: Sản phẩm cung cấp kịch bản, phân cảnh và prompt chuẩn xác cho các công cụ AI, người dùng dùng các prompt này để sinh ảnh/video và dựng hoàn thiện (không tự động render file MP4 độc lập).",
   "features": [
    "Xây dựng kịch bản 60s và cấu trúc phân cảnh 12 scene chặt chẽ theo từng mốc 5 giây",
    "Bộ prompt hình ảnh & chuyển động cho Midjourney, Kling, Runway tạo nhân vật khung xương 3D phát quang x-ray",
    "Lời dẫn hồi hộp, kịch bản giữ chân người xem tối ưu tỷ lệ xem lại (Loop View)",
    "Quy trình SOP chuẩn SKILL.md nạp dùng ngay trên Claude, Cursor, Codex hoặc ChatGPT"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, nạp file SKILL.md vào workspace AI (Claude, Codex, Cursor, ChatGPT) để AI tự động lên kịch bản và xuất bộ prompt phân cảnh theo yêu cầu.",
   "tags": [
    "Cinematic Shorts",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/skeleton-shorts-generator.webp"
  },
  {
   "slug": "mood-to-video-package",
   "title": "Mood to Video Package",
   "kind": "skill",
   "groups": [
    "youtube"
   ],
   "short": "Quy trình kịch bản, gợi ý âm nhạc và prompt phân cảnh 25–35 giây phong cách hoài niệm.",
   "desc": "Gói quy trình SOP chuẩn SKILL.md hướng dẫn AI chuyển hóa cảm xúc thành gói phân cảnh video 25-35 giây: kịch bản văn học, gợi ý giai điệu acoustic/lo-fi và prompt tạo hình ảnh/video cho Midjourney/Kling/CapCut.",
   "features": [
    "Chuyển hóa cảm xúc phức tạp thành hình ảnh giàu chất thơ và suy ngẫm",
    "Gợi ý nhịp cắt cảnh đồng điệu với nhịp thở và tiếng guitar mộc",
    "Kèm caption sâu sắc tăng lượt lưu và chia sẻ trên TikTok / Reels",
    "Phù hợp cho các kênh podcast tâm sự, chữa lành và lối sống"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Emotional Reels",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/mood-to-video-package.webp"
  },
  {
   "slug": "village-girls-giant-tech-story",
   "title": "Village Girls Giant Tech Story",
   "kind": "skill",
   "groups": [
    "youtube"
   ],
   "short": "Tạo 30 title và storyboard JSON 8–10 phút về năm cô gái làng quê cùng công nghệ khổng lồ.",
   "desc": "Tạo 30 tiêu đề triệu view và kịch bản storyboard chi tiết dài 8-10 phút về đề tài năm cô gái thôn quê tiếp cận công nghệ khổng lồ. Một thể loại video kể chuyện cực kỳ viral trên thị trường YouTube quốc tế.",
   "features": [
    "Xuất cấu trúc phân cảnh JSON chuẩn hóa cho đội ngũ làm phim AI",
    "30 tiêu đề giật tít đánh trúng tâm lý tò mò toàn cầu",
    "Phân đoạn nhịp nhàng tạo cảm giác hoành tráng giữa thiên nhiên và cơ khí",
    "Kịch bản lời dẫn tiếng Anh và tiếng Việt song ngữ"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Giant Tech Stories",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/village-girls-giant-tech-story.webp"
  },
  {
   "slug": "viral-stickman-engine",
   "title": "Viral Stickman Engine",
   "kind": "skill",
   "groups": [
    "youtube"
   ],
   "short": "Nghiên cứu, viết narration và tạo trọn bộ prompt ảnh, chuyển động, metadata và thumbnail.",
   "desc": "Bộ máy sản xuất video hoạt hình Stickman nâng cao: tự động nghiên cứu insight chủ đề, viết voice-over, lập prompt cử động nhân vật, tối ưu thẻ tags SEO và thiết kế ý tưởng thumbnail có tỷ lệ click (CTR) kỷ lục.",
   "features": [
    "Động cơ phân tích chủ đề đang thịnh hành trên YouTube thế giới",
    "Soạn lời bình voice-over chuyên sâu, lập luận sắc bén và lôi cuốn",
    "Tạo prompt hình ảnh động cho từng mốc thời gian (timestamp)",
    "Thiết kế 3 concept thumbnail người que tương phản cao"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Stickman Production",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/viral-stickman-engine.webp"
  },
  {
   "slug": "dang-1-thoai-thumbnail",
   "title": "Edit Video Nói Chuyện Tự Động",
   "kind": "skill",
   "groups": [
    "video-edit"
   ],
   "short": "Cắt khoảng lặng, tạo thumbnail mở đầu và phụ đề động theo lời nói.",
   "desc": "Quy trình dựng video nói chuyện (talking-head) chuyên nghiệp: tự động cắt bỏ khoảng lặng thừa, tạo thumbnail mở đầu gây ấn tượng mạnh và thiết kế phụ đề chuyển động (auto dynamic subtitles) theo từng nhịp nói.",
   "features": [
    "Lọc sạch câu nói vấp, tiếng thở và khoảng lặng chết trong video",
    "Tự động tạo concept thumbnail mở đầu giữ chân 3 giây đầu",
    "Phụ đề chữ nhảy màu bắt mắt kiểu Alex Hormozi",
    "Tăng gấp đôi tốc độ hoàn thiện video hằng ngày cho nhà sáng tạo"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Talking Head",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/dang-1-thoai-thumbnail.webp"
  },
  {
   "slug": "dang-2-hieu-ung-cao-cap",
   "title": "Video Nói Chuyện Hiệu Ứng Cao Cấp",
   "kind": "skill",
   "groups": [
    "video-edit"
   ],
   "short": "Nâng cấp talking-head bằng hiệu ứng, nhịp dựng và lớp đồ họa chuyên nghiệp.",
   "desc": "Nâng tầm video nói chuyện lên chất lượng truyền hình cao cấp: chèn b-roll thông minh, hiệu ứng âm thanh SFX chuẩn thời điểm, zoom nhấp nhả (punch-in/punch-out) và các lớp đồ họa motion graphics tinh tế.",
   "features": [
    "Chiến lược zoom khung hình kích thích thị giác không gây nhàm chán",
    "Gợi ý b-roll và hình ảnh minh họa đắt giá theo nội dung nói",
    "Tích hợp hiệu ứng âm thanh whoosh, pop, ding đúng nhịp cao trào",
    "Tạo cảm giác chuyên nghiệp như video của các studio hàng đầu"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Premium Effects",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/dang-2-hieu-ung-cao-cap.webp"
  },
  {
   "slug": "dang-3-huong-dan-toi-gian",
   "title": "Video Hướng Dẫn Tối Giản Cho Coach",
   "kind": "skill",
   "groups": [
    "video-edit",
    "edu"
   ],
   "short": "Dựng video hướng dẫn rõ ràng, tối giản và tập trung vào nội dung giảng dạy.",
   "desc": "Dành riêng cho diễn giả, chuyên gia đào tạo và Coach: dựng video bài giảng, hướng dẫn kiến thức với phong cách tối giản thanh lịch, loại bỏ các chi tiết rối mắt để người học tập trung tối đa vào thông điệp.",
   "features": [
    "Bố cục khung hình sạch sẽ, tone màu trung tính sang trọng",
    "Làm nổi bật các đề mục, tóm tắt ý chính bằng bullet point chuyển động",
    "Tối ưu âm thanh giọng nói trong trẻo, ấm áp và có chiều sâu",
    "Tiết kiệm 80% thời gian dựng khóa học và bài giảng online"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Coach Tutorial",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/dang-3-huong-dan-toi-gian.webp"
  },
  {
   "slug": "dang-4-infographic-trang",
   "title": "Talking-head Kiểu Infographic",
   "kind": "skill",
   "groups": [
    "video-edit",
    "edu"
   ],
   "short": "Kết hợp người nói với infographic nền trắng, sạch và dễ theo dõi.",
   "desc": "Mô hình video kết hợp người nói với infographic bảng trắng hiện đại. Tự động chuyển các số liệu, biểu đồ tài chính và sơ đồ tư duy phức tạp thành đồ họa trực quan, dễ hiểu trong 3 giây.",
   "features": [
    "Minh họa số liệu khô khan thành biểu đồ thanh và sơ đồ sinh động",
    "Phong cách nền trắng tinh giản chuẩn tài chính và công nghệ cao",
    "Đồng bộ thời điểm xuất hiện của số liệu khớp với lời thuyết trình",
    "Tạo dựng uy tín chuyên gia vượt trội đối với khán giả theo dõi"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Infographic",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/dang-4-infographic-trang.webp"
  },
  {
   "slug": "cap-do-1-khung-don",
   "title": "Cắt Video Dài Thành Nhiều Short",
   "kind": "skill",
   "groups": [
    "youtube",
    "video-edit"
   ],
   "short": "Tìm đoạn đáng xem và đóng gói video dài thành nhiều short dọc.",
   "desc": "Tự động phân tích video dài (podcast, livestream, hội thảo, phỏng vấn), tìm kiếm các phân đoạn cao trào nhất và cắt thành chuỗi Short/Reels/TikTok khung đơn 9:16 sắc nét.",
   "features": [
    "Quét và phát hiện các 'khoảnh khắc vàng' có tính chia sẻ cao",
    "Căn chỉnh chủ thể luôn ở chính giữa khung hình dọc (auto-reframe)",
    "Bổ sung tiêu đề giật tít trên đầu khung hình và phụ đề phía dưới",
    "Quy trình phân tích nội dung, tìm đoạn vàng và gợi ý timeline cắt dựng 10-15 short dọc từ video dài"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Long to Shorts",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/cap-do-1-khung-don.webp"
  },
  {
   "slug": "cap-do-2-postcard-2-nguoi",
   "title": "Cắt Podcast 2 Người Thành Short",
   "kind": "skill",
   "groups": [
    "youtube",
    "video-edit"
   ],
   "short": "Tách podcast hai người thành short với bố cục và phụ đề phù hợp.",
   "desc": "Chuyên trị định dạng Podcast phỏng vấn 2 người: tách khung hình thành dạng Postcard chia đôi (trên/dưới hoặc trái/phải), tự động chuyển camera sang người đang nói và chèn sóng âm thanh sống động.",
   "features": [
    "Bố cục postcard 2 người nói chuyện cân đối, thẩm mỹ",
    "Nhận diện giọng nói để zoom cận cảnh người đang phát biểu",
    "Thêm thanh progress bar và visualizer sóng âm thanh",
    "Đóng gói hoàn chỉnh sẵn sàng tải lên YouTube Shorts và TikTok"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Podcast Clips",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/cap-do-2-postcard-2-nguoi.webp"
  },
  {
   "slug": "multiclip-ghep-nhac-trend",
   "title": "Ghép Nhiều Clip Theo Nhạc Trend",
   "kind": "skill",
   "groups": [
    "video-edit"
   ],
   "short": "Phân tích nhạc và ghép nhiều clip đúng beat thành montage dọc.",
   "desc": "Phân tích cấu trúc sóng âm của bài hát thịnh hành (TikTok Trending Beat), bắt đúng từng tiếng trống drop để ghép chuỗi nhiều clip ngắn thành video montage tràn đầy năng lượng.",
   "features": [
    "Bắt beat chính xác đến từng mili-giây cho các đoạn nhạc hot trend",
    "Sắp xếp nhịp cắt nhanh chậm đan xen tạo cảm xúc thăng hoa",
    "Gợi ý hiệu ứng chuyển cảnh flash trắng, zoom xoay bắt mắt",
    "Rất thích hợp cho video du lịch, thời trang, thể thao và ẩm thực"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Beat Montage",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/multiclip-ghep-nhac-trend.webp"
  },
  {
   "slug": "multiclip-1-video-highlight",
   "title": "AI Tự Cắt Highlight Theo Nhạc",
   "kind": "skill",
   "groups": [
    "video-edit"
   ],
   "short": "Tìm highlight trong một video và dựng lại theo nhịp nhạc.",
   "desc": "Quy trình SOP chuẩn SKILL.md hướng dẫn AI phân tích kịch bản video (vlog, sự kiện, podcast), xác định các thời điểm đắt giá nhất và gợi ý timeline cắt dựng, nhịp điệu chuyển cảnh khớp nhạc trên CapCut/Premiere.",
   "features": [
    "Gợi ý lọc bỏ các đoạn rung lắc, khoảng lặng hoặc thừa thãi",
    "Xác định khoảnh khắc đắt giá (nụ cười, điểm nhấn, cao trào cảm xúc)",
    "Đề xuất nhịp dựng và hiệu ứng tăng tốc (speed ramping) khớp giai điệu",
    "Quy trình SOP chuẩn nạp dùng ngay trên Claude, Cursor, Codex hoặc ChatGPT"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Auto Highlight",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/multiclip-1-video-highlight.webp"
  },
  {
   "slug": "viral-facebook-reel-maker",
   "title": "Viral Facebook Reel Maker",
   "kind": "skill",
   "groups": [
    "video-edit",
    "sales"
   ],
   "short": "Phân tích kênh tham chiếu, dựng Reel từ media riêng và chuẩn bị đăng sau bước duyệt cuối.",
   "desc": "Chiến lược sản xuất Facebook Reels toàn diện: quét và phân tích các kênh đối thủ triệu view cùng ngành, dựng kịch bản từ tư liệu riêng của bạn, tối ưu nhịp dựng giữ chân người xem và chuẩn bị sẵn file đăng tải.",
   "features": [
    "Phân tích thuật toán phân phối nội dung của Facebook Reels 2026",
    "Xây dựng hook thị giác và văn phong kích thích nút Chia sẻ",
    "Tối ưu tỷ lệ tương tác bình luận và thời gian xem trung bình",
    "Kèm checklist kiểm tra chất lượng bản xuất trước khi đăng"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Reel Production",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/viral-facebook-reel-maker.webp"
  },
  {
   "slug": "edit-captioned-vertical-video",
   "title": "Edit Captioned Vertical Video",
   "kind": "skill",
   "groups": [
    "video-edit"
   ],
   "short": "Dựng video dọc từ footage có sẵn với chữ, nhạc, logo và kiểm tra bản xuất.",
   "desc": "Dựng video dọc từ các cảnh quay có sẵn: chèn phụ đề động đa sắc màu, tích hợp logo thương hiệu, chèn nhạc nền đã xử lý âm lượng chống đè tiếng nói và kiểm định chuẩn kích thước xuất bản.",
   "features": [
    "Phụ đề chữ nhảy mượt mà tự động đổi màu theo nhịp nhấn nhá",
    "Cân bằng âm lượng (ducking) giữa nhạc nền và giọng đọc",
    "Tự động chèn watermark và logo bản quyền chống reup",
    "Xuất file MP4 tối ưu chuẩn 1080x1920 60fps nhẹ và mượt"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Captioned Shorts",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/edit-captioned-vertical-video.webp"
  },
  {
   "slug": "visual-secret-code-director",
   "title": "Visual Secret Code Director",
   "kind": "skill",
   "groups": [
    "image"
   ],
   "short": "Phân tích ảnh, đề xuất 3–5 hướng biến đổi bằng visual code rồi tạo theo lựa chọn.",
   "desc": "Kỹ năng đặc quyền sử dụng bộ mã 252 Visual Codes: phân tích ảnh gốc của bạn, đề xuất 3-5 phong cách biến đổi thị giác đột phá (cyberpunk, retro 90s, vaporwave, bauhaus, cinematic moody) và xuất prompt tương thích.",
   "features": [
    "Truy cập kho 252 visual code độc quyền tạo phong cách nghệ thuật độc lạ",
    "Phân tích cấu trúc ảnh và đề xuất hướng sáng tạo phá cách",
    "Tự động sinh prompt chất lượng cao cho Midjourney và Stable Diffusion",
    "Tạo sự khác biệt tuyệt đối so với các hình ảnh AI đại trà"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "252 Visual Codes",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/visual-secret-code-director.webp"
  },
  {
   "slug": "thu-vien-bieu-cam",
   "title": "Thư Viện Biểu Cảm",
   "kind": "skill",
   "groups": [
    "image"
   ],
   "short": "Điều khiển biểu cảm, ánh mắt và ngôn ngữ cơ thể mà không làm trôi nhận diện.",
   "desc": "Điều khiển chính xác 50+ trạng thái biểu cảm gương mặt (vui mừng, ngạc nhiên, suy tư, hoài nghi, giận dữ, xúc động) và hướng ánh mắt của nhân vật AI mà không làm biến dạng khuôn mặt gốc.",
   "features": [
    "Bộ catalog 50+ biểu cảm tinh tế từ cơ mặt đến khóe mắt",
    "Kiểm soát hướng nhìn: nhìn thẳng ống kính, nhìn nghiêng 45 độ, nhìn xa xăm",
    "Bảo toàn tối đa cấu trúc nhận diện nhân vật thương hiệu",
    "Giúp nhân vật AI trở nên có hồn, truyền cảm và sống động như người thật"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Expression Director",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/thu-vien-bieu-cam.webp"
  },
  {
   "slug": "youtube-thumbnail-strategist",
   "title": "YouTube Thumbnail Strategist",
   "kind": "skill",
   "groups": [
    "youtube",
    "image",
    "sales"
   ],
   "short": "Biến title hoặc script thành ba giả thuyết thumbnail và prompt có thể sản xuất.",
   "desc": "Chiến lược gia Thumbnail YouTube: phân tích tiêu đề và nội dung video để đưa ra 3 giả thuyết thị giác đối lập (Gây sốc, Tò mò, Bằng chứng không thể tin được) kèm câu lệnh tạo ảnh tương phản cao tối ưu CTR.",
   "features": [
    "Phân tích tâm lý học thị giác tăng tỷ lệ click (CTR) vượt 12%",
    "3 phong cách thiết kế thumbnail đối kháng để thử nghiệm A/B",
    "Quy tắc phối màu tương phản nóng - lạnh kích thích nhãn cầu",
    "Hướng dẫn đặt text ngắn dưới 4 từ tăng khả năng đọc trên điện thoại"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Thumbnail Strategy",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/youtube-thumbnail-strategist.webp"
  },
  {
   "slug": "veo3-lipsync-prompts",
   "title": "Veo 3 Lip-sync Prompts",
   "kind": "skill",
   "groups": [
    "video-edit"
   ],
   "short": "Chia lời thoại tiếng Việt thành prompt Veo 3 dài 6–8 giây, khớp môi và giữ nhân vật.",
   "desc": "Tự động phân đoạn kịch bản thoại tiếng Việt thành chuỗi prompt ngắn 6-8 giây tối ưu hóa cho mô hình video Google Veo 3: đảm bảo khớp khẩu hình môi (lip-sync), đồng bộ biểu cảm và giữ vững đặc điểm nhân vật.",
   "features": [
    "Phân chia nhịp thoại tiếng Việt khớp với thời lượng sinh video của AI",
    "Prompt mô tả chi tiết chuyển động môi và biểu cảm cơ mặt",
    "Giữ nguyên trang phục, kiểu tóc và bối cảnh xuyên suốt các shot quay",
    "Tiết kiệm tối đa credit render khi làm phim và video ngắn với Veo 3"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Veo 3 Prompting",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/veo3-lipsync-prompts.webp"
  },
  {
   "slug": "flow-tvc-director",
   "title": "Flow TVC Director",
   "kind": "skill",
   "groups": [
    "video-edit",
    "sales"
   ],
   "short": "Điều khiển Google Flow để tạo TVC ngắn không thoại từ tài sản nhân vật và bối cảnh của bạn.",
   "desc": "Đạo diễn TVC không thoại chuẩn điện ảnh bằng Google Flow: điều khiển chuyển động camera, ánh sáng và bố cục nghệ thuật từ tài sản thương hiệu và nhân vật của bạn thành thước phim quảng cáo cuốn hút.",
   "features": [
    "Thiết lập ngôn ngữ chuyển động máy quay (Dolly, Pan, Orbit, Drone Shot)",
    "Kể chuyện bằng hình ảnh thuần túy (Visual Storytelling) không cần thoại",
    "Chuyển tiếp nhịp nhàng giữa sản phẩm và cảm xúc người tiêu dùng",
    "Cung cấp storyboard chi tiết chuẩn bị cho quá trình render"
   ],
   "audience": "Content Creators, Video Editors, Marketers, Doanh nghiệp và Chuyên gia ứng dụng AI tại Việt Nam",
   "usage": "Tải file ZIP, giải nén và nạp trực tiếp vào công cụ AI hoặc ứng dụng dựng phim của bạn.",
   "tags": [
    "Cinematic TVC",
    "Google Drive",
    "Agent Skill",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/flow-tvc-director.webp"
  },
  {
   "slug": "edit-video-zoom",
   "title": "Edit Video Zoom & Webinar Tự Động",
   "kind": "skill",
   "groups": [
    "video-edit",
    "edu"
   ],
   "short": "Tự động phát hiện và cắt bỏ các khoảng lặng, lọc đoạn thừa và dựng video họp Zoom/webinar thành bài giảng hoàn chỉnh.",
   "desc": "Giải pháp tự động hóa biên tập video chuyên dụng dành riêng cho các video ghi hình từ Zoom, Google Meet, Microsoft Teams hoặc các buổi Webinar, đào tạo trực tuyến dài hàng tiếng đồng hồ.\n\nVideo họp hay bài giảng trực tuyến thường kéo dài và chứa vô số khoảng ngập ngừng, khoảng lặng 'chết' khi thao tác kỹ thuật, sự cố chia sẻ màn hình hoặc tiếng thở dài, tiếng 'à... ừm'. Việc ngồi tua lại từng phút trên phần mềm dựng phim để cắt gọt thủ công ngốn từ 3 đến 5 tiếng cho mỗi video, làm cạn kiệt năng lượng của người đào tạo.\n\nKỹ năng này mang đến bước đột phá về hiệu suất: Tự động phân tích dòng âm thanh và hình ảnh, nhận diện chuẩn xác các đoạn im lặng thừa và ngắt lời không cần thiết để cắt cúp mượt mà. Hệ thống tự động căn chỉnh Zoom Crop linh hoạt giữa gương mặt diễn giả và nội dung slide màn hình, giúp video thành phẩm sinh động như chương trình truyền hình thay vì bản ghi Zoom buồn ngủ. Đầu ra là kịch bản cắt dựng (cutlist timeline) sẵn sàng đưa vào CapCut, Premiere hoặc xuất thẳng video bài giảng sắc nét lưu hành nội bộ.",
   "features": [
    "Tự động phát hiện và cắt bỏ các khoảng lặng, đoạn ngập ngừng và thời gian chết khi chia sẻ màn hình",
    "Cơ chế Zoom Crop thông minh chuyển đổi linh hoạt giữa khung hình diễn giả và slide tài liệu",
    "Xuất danh sách mốc thời gian cắt dựng (cutlist) chuẩn xác từng giây cho CapCut và Premiere",
    "Giữ trọn vẹn âm thanh lời thoại mạch lạc, tự nhiên, không bị giật tiếng hay mất chữ",
    "Tiết kiệm đến 80% thời gian hậu kỳ cho giảng viên, huấn luyện viên và diễn giả trực tuyến"
   ],
   "audience": "Giảng viên online, Huấn luyện viên (Coach), Diễn giả, Chuyên viên đào tạo nội bộ và các Doanh nghiệp tổ chức webinar thường xuyên.",
   "usage": "Nạp file SKILL.md vào AI hoặc công cụ tự động hóa. Cung cấp file ghi âm/video Zoom hoặc phụ đề để AI tạo danh sách cắt cúp và tự động xử lý dựng phim.",
   "tags": [
    "Zoom Video",
    "Webinar",
    "Auto Cut",
    "Video Meeting",
    "CapCut",
    "SKILL.md",
    "Agent Skill"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/edit-video-zoom.webp"
  },
  {
   "slug": "video-tu-dong-google-flow",
   "title": "Tạo Video Tự Động Với Google Flow",
   "kind": "skill",
   "groups": [
    "agent",
    "video-edit",
    "sales"
   ],
   "short": "Chuyển hóa kịch bản chữ thành chuỗi video AI điện ảnh sống động thông qua quy trình Google Flow.",
   "desc": "Quy trình tự động hóa sản xuất video đỉnh cao kết hợp sức mạnh của Google Flow và các mô hình sinh video thế hệ mới, biến ý tưởng kịch bản thành video hoàn chỉnh chỉ trong vài phút.\n\nMuốn làm video quảng cáo, giới thiệu sản phẩm hay video bán hàng nhưng không có trường quay, không có thiết bị máy ảnh đắt tiền và cũng không đủ tự tin đứng trước ống kính. Chi phí thuê ekip quay dựng ngoài lên tới hàng chục triệu đồng cho mỗi chiến dịch nhưng thời gian sản xuất lại kéo dài.\n\nKỹ năng này giải quyết triệt để vấn đề: Chỉ cần cung cấp kịch bản nội dung, hệ thống sẽ tự động bóc tách từng phân cảnh, tạo prompt chuẩn hình ảnh và điều khiển Google Flow kết xuất video chuyển động mượt mà. Đảm bảo tính nhất quán tuyệt đối về nhân vật, ánh sáng, phong cách mỹ thuật và màu sắc xuyên suốt từ đầu đến cuối clip. Đầu ra đạt chuẩn độ phân giải cao, phù hợp hoàn hảo cho cả video ngắn (Reels, TikTok) và video ngang YouTube.",
   "features": [
    "Tự động phân rã kịch bản thành storyboard đa cảnh có thời lượng và mô tả chuyển động chuẩn xác",
    "Công thức prompt tạo hình ảnh và chuyển động chuyên sâu tương thích tối ưu với Google Flow",
    "Duy trì nhận diện nhân vật chính và bối cảnh đồng nhất qua từng cảnh quay",
    "Hỗ trợ xuất video đa tỷ lệ khung hình: 9:16 dọc cho Shorts/Reels và 16:9 chuẩn YouTube",
    "Không đòi hỏi máy tính cấu hình đồ họa khủng, thao tác thuận tiện ngay trên trình duyệt web"
   ],
   "audience": "Chủ shop online, Nhà sáng tạo nội dung, Marketer, Doanh nghiệp SME cần sản xuất video quảng cáo và TVC đều đặn với chi phí tối ưu.",
   "usage": "Nạp file SKILL.md vào ChatGPT hoặc Gemini, nhập kịch bản sản phẩm hoặc câu chuyện của bạn. AI sẽ xuất bộ prompt và hướng dẫn đẩy trực tiếp vào Google Flow.",
   "tags": [
    "Google Flow",
    "AI Video",
    "Text to Video",
    "Video Automation",
    "Cinematic",
    "SKILL.md",
    "Agent Skill"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/video-tu-dong-google-flow.webp"
  },
  {
   "slug": "subagent-cham-soc",
   "title": "Subagent Chăm Sóc & Tư Vấn Khách Hàng Tự Động",
   "kind": "agent",
   "groups": [
    "agent",
    "sales"
   ],
   "short": "Phản hồi bình luận Facebook/YouTube tự nhiên, linh hoạt theo ngữ cảnh, bám sát sản phẩm và dẫn dắt chốt đơn.",
   "desc": "Subagent trí tuệ nhân tạo chuyên biệt được huấn luyện chuyên sâu cho nghiệp vụ chăm sóc khách hàng và phản hồi tương tác trên mạng xã hội (Facebook Fanpage, YouTube Channel).\n\nKhách hàng bình luận hỏi mua hoặc cần tư vấn lúc đêm muộn hoặc khi chủ shop đang bận rộn; nếu phản hồi chậm chỉ sau 15-30 phút là khách đã sang mua của đối thủ. Các kịch bản bot cũ dạng bấm phím 1-2 hoặc tự động trả lời theo từ khóa thường rất vô cảm, cứng nhắc, hay trả lời sai câu hỏi khiến khách hàng khó chịu và bỏ đi.\n\nSubagent này mang lại giải pháp hoàn hảo: Giao tiếp tự nhiên, thấu hiểu ngữ cảnh câu hỏi, trả lời mềm mại, linh hoạt như một chuyên viên tư vấn tận tâm. Hệ thống bám sát thông tin sản phẩm và bảng giá được cung cấp, tuyệt đối không bịa đặt hay nói sai thông tin. Đồng thời, Subagent biết cách khéo léo dẫn dắt khách hàng để lại thông tin hoặc nhắn tin riêng (inbox) để chốt đơn thành công.",
   "features": [
    "Xử lý tương tác 24/7 tức thì, không bỏ sót bất kỳ bình luận tiềm năng nào của khách hàng",
    "Ngôn từ biến hóa đa dạng, lịch thiệp, giàu cảm xúc, xóa bỏ hoàn toàn cảm giác chat với máy móc",
    "Cơ chế kiểm soát sự thật (Grounding): Bám chặt vào bảng thông tin sản phẩm và chính sách giá",
    "Bộ quy tắc dẫn dắt khéo léo từ bình luận công khai chuyển sang hội thoại chốt đơn kín",
    "Phân loại mức độ nóng của khách hàng (lead scoring) để ưu tiên hỗ trợ những người sắp mua"
   ],
   "audience": "Chủ shop bán hàng online, Đội ngũ kinh doanh Fanpage, Youtuber sở hữu kênh bán hàng và các Doanh nghiệp dịch vụ muốn nâng cao trải nghiệm khách hàng.",
   "usage": "Nạp bảng thông tin sản phẩm và giá vào cấu hình Agent. Cấp quyền đọc bình luận Fanpage hoặc dùng trực tiếp trong công cụ tự động hóa để phản hồi tức thì.",
   "tags": [
    "AI Agent",
    "CSKH",
    "Facebook Comment",
    "YouTube Reply",
    "Lead Conversion",
    "SKILL.md",
    "Customer Care"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/subagent-cham-soc.webp"
  },
  {
   "slug": "subagent-nghien-cuu",
   "title": "Subagent Nghiên Cứu Xu Hướng & Phân Tích Đối Thủ",
   "kind": "agent",
   "groups": [
    "agent",
    "youtube"
   ],
   "short": "Tự động quét chủ đề hot, giải mã công thức video triệu view của đối thủ và lập ma trận ý tưởng nội dung.",
   "desc": "Trợ lý AI nghiên cứu thị trường đắc lực giúp các nhà sáng tạo nội dung, chủ doanh nghiệp và đội ngũ marketing làm chủ chiến lược nội dung dựa trên dữ liệu thực tế thay vì suy đoán mơ hồ.\n\nNgười làm nội dung thường xuyên rơi vào tình trạng bí ý tưởng, mất nhiều ngày loay hoay không biết nên làm video về chủ đề gì tiếp theo. Tốn hàng giờ lướt mạng xã hội xem video của đối thủ nhưng không biết cách phân tích xem vì sao video của họ lại lên xu hướng, dẫn đến việc sản xuất nội dung tốn nhiều công sức nhưng lượng view vẫn lẹt đẹt.\n\nSubagent nghiên cứu sẽ giúp bạn: Tự động quét và phát hiện các xu hướng ngách đang tăng trưởng nóng trước khi đối thủ kịp nhận ra. Bóc tách chi tiết cấu trúc video triệu view của đối thủ (cách đặt tiêu đề, góc tiếp cận, móc câu giữ chân 3 giây đầu, nhịp dựng và lời kêu gọi). Từ đó, tự động tổng hợp thành ma trận ý tưởng nội dung độc đáo cho kênh của bạn với xếp hạng ưu tiên rõ ràng theo tiềm năng chuyển đổi.",
   "features": [
    "Thu thập và phân tích dữ liệu đa nguồn từ các kênh nội dung hàng đầu trong ngành",
    "Bóc tách cấu trúc 3 phần (Mở bài - Thân bài - Kêu gọi) của các video đạt triệu lượt xem",
    "Lập ma trận ý tưởng nội dung (Idea Matrix) phân bổ theo từng tệp khán giả mục tiêu",
    "Đánh giá xếp hạng tiềm năng chuyển đổi và mức độ cạnh tranh của từng chủ đề",
    "Xuất báo cáo định dạng Markdown chuẩn mực, dễ dàng lưu trữ và chia sẻ cho đội nhóm"
   ],
   "audience": "YouTuber, TikToker, Đội ngũ Content Marketing, Chuyên viên phát triển kênh và Chủ doanh nghiệp trực tiếp xây dựng thương hiệu cá nhân.",
   "usage": "Cung cấp tên ngành hàng hoặc link 3 kênh đối thủ tiêu biểu. Kích hoạt Subagent để nhận báo cáo phân tích chiến lược và 20 ý tưởng video tiềm năng nhất.",
   "tags": [
    "Market Research",
    "Competitor Analysis",
    "Trend Discovery",
    "Content Strategy",
    "AI Agent",
    "SKILL.md"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/subagent-nghien-cuu.webp"
  },
  {
   "slug": "seo-video-youtube",
   "title": "Subagent SEO Kênh YouTube Đẩy Lên Đề Xuất",
   "kind": "agent",
   "groups": [
    "youtube",
    "sales",
    "agent"
   ],
   "short": "Tối ưu tiêu đề giật tít chuẩn SEO, mô tả giàu từ khóa LSI, thẻ tags và timeline kích hoạt thuật toán đề xuất.",
   "desc": "Bộ kỹ năng tối ưu hóa công cụ tìm kiếm và cơ chế đề xuất chuyên sâu dành cho YouTuber, nhà sáng tạo nội dung và doanh nghiệp muốn đưa video lên vị trí hiển thị đắt giá trên YouTube.\n\nBỏ ra nhiều ngày để viết kịch bản, quay và dựng một video chỉn chu nhưng khi đăng lên chỉ nhận được vài chục lượt xem. Nguyên nhân chính là do tiêu đề quá nhạt nhòa, mô tả trống rỗng và thiếu thẻ tag chuẩn, khiến thuật toán YouTube không nhận diện được nội dung để phân phối tới người xem phù hợp.\n\nSubagent SEO YouTube sẽ tái cấu trúc toàn diện hồ sơ dữ liệu (metadata) của video: Tạo ra các tiêu đề kép vừa đánh trúng tâm lý tò mò để tăng tỷ lệ nhấp chuột (High CTR), vừa chứa các từ khóa có lượng tìm kiếm cao. Soạn phần mô tả chuẩn SEO chứa từ khóa ngữ nghĩa liên quan (LSI Keywords) kèm các phân đoạn thời gian (Timestamps) giúp giữ chân người xem lâu hơn. Đồng thời gợi ý bộ thẻ tags phân tầng và định hướng thiết kế Thumbnail tương phản cao, kích hoạt mạnh mẽ thuật toán phân phối đề xuất.",
   "features": [
    "Đề xuất tiêu đề tối ưu tâm lý kích thích nhấp chuột (High CTR) kết hợp từ khóa tìm kiếm hot",
    "Soạn mô tả chuẩn SEO 3 đoạn tối ưu vị trí hiển thị trên cả Google Search và YouTube Search",
    "Tạo danh sách phân đoạn thời gian (Timestamps) tự động giúp người xem dễ theo dõi",
    "Bộ từ khóa thẻ tag phân tầng: từ khóa rộng, từ khóa chuyên sâu và từ khóa thương hiệu",
    "Gợi ý ý tưởng thiết kế hình thu nhỏ (Thumbnail Direction) tạo độ tương phản bắt mắt"
   ],
   "audience": "YouTuber, Nhà đào tạo trực tuyến, Chủ doanh nghiệp xây dựng kênh bán hàng và Đội ngũ quản trị kênh YouTube.",
   "usage": "Cung cấp bản nháp kịch bản hoặc chủ đề video. Subagent sẽ xuất trọn gói gói Metadata hoàn chỉnh gồm Tiêu đề, Mô tả SEO, Timestamps và Tags để bạn copy paste vào YouTube Studio.",
   "tags": [
    "YouTube SEO",
    "Algorithm",
    "CTR Optimization",
    "Metadata",
    "Video Tags",
    "SKILL.md",
    "Agent Skill"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/seo-video-youtube.webp"
  },
  {
   "slug": "dang-bai-tu-dong-da-kenh",
   "title": "Viết & Đăng Bài Facebook Chuẩn Giọng Kênh",
   "kind": "skill",
   "groups": [
    "sales",
    "agent"
   ],
   "short": "Học sâu phong cách viết của bạn, sản xuất bài đăng kèm concept ảnh/video và tự động lên lịch xuất bản.",
   "desc": "Công cụ tự động hóa sản xuất nội dung bài viết mạng xã hội với khả năng mô phỏng chuẩn xác giọng văn, cá tính và phong cách giao tiếp đặc trưng của kênh bạn.\n\nDuy trì bài đăng đều đặn mỗi ngày trên Fanpage hay trang cá nhân là một gánh nặng lớn. Khi dùng các công cụ AI thông thường để viết bài, nội dung thường mang nặng tính 'sách vở', nhiều từ ngữ sáo rỗng, mở đầu và kết bài rập khuôn khiến người đọc nhận ra ngay là bài viết do máy tạo, làm giảm uy tín của thương hiệu.\n\nKỹ năng này mang đến giải pháp khác biệt: Học sâu giọng điệu (Tone of Voice) từ chính các bài viết mẫu bạn tâm đắc nhất, giữ nguyên bản sắc và cảm xúc chân thật. Sản xuất trọn gói bài viết hoàn chỉnh gồm câu mở đầu thu hút, câu chuyện giá trị và lời kêu gọi hành động tự nhiên. Đồng thời gợi ý ý tưởng hình ảnh/carousel tương thích và cung cấp khung giờ vàng để lên lịch đăng bài đều đặn mỗi ngày.",
   "features": [
    "Học sâu giọng điệu (Tone of Voice) từ bài viết mẫu, giữ nguyên bản sắc thương hiệu",
    "Tạo cấu trúc bài viết cuốn hút: Móc câu mở đầu hấp dẫn, chia sẻ giá trị và CTA rõ ràng",
    "Đề xuất gợi ý hình ảnh và bố cục album/carousel đồng bộ với nội dung bài viết",
    "Cung cấp khung thời gian vàng đăng bài tối ưu theo hành vi của tệp khán giả mục tiêu",
    "Hỗ trợ định dạng sẵn sàng dán trực tiếp vào trình quản trị Fanpage hoặc công cụ hẹn giờ"
   ],
   "audience": "Chủ thương hiệu cá nhân, Người kinh doanh online, Đội ngũ vận hành Fanpage Facebook và các Chuyên gia tư vấn xây dựng tệp người theo dõi.",
   "usage": "Nạp 3 bài viết tiêu biểu của bạn để AI học phong cách. Nhập chủ đề hoặc thông điệp bài viết mới, AI sẽ tạo bài đăng chuẩn giọng kèm gợi ý ảnh minh họa.",
   "tags": [
    "Facebook Content",
    "Tone of Voice",
    "Social Media",
    "Post Scheduling",
    "Copywriting",
    "SKILL.md",
    "Content Creator"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/dang-bai-tu-dong-da-kenh.webp"
  },
  {
   "slug": "tao-video-viral",
   "title": "Công Thức Sản Xuất Video Dễ Lên Xu Hướng",
   "kind": "skill",
   "groups": [
    "video-edit",
    "youtube"
   ],
   "short": "Bẻ khóa thuật toán giữ chân người xem: Hook 3 giây đầu không thể lướt qua, nhịp dựng cuốn hút và kích hoạt chia sẻ.",
   "desc": "Bộ khung kỹ năng và công thức kịch bản dựng phim chuyên nghiệp được đúc kết từ hàng trăm video triệu lượt xem trên nền tảng TikTok, Shorts và Reels.\n\nBỏ ra rất nhiều tâm huyết làm video nhưng người xem thường bấm lướt qua ngay từ 2 giây đầu tiên. Tỷ lệ giữ chân người xem (Audience Retention) sụt giảm thê thảm khiến thuật toán nền tảng lập tức ngừng phân phối video, kênh mãi không thể bứt phá lên xu hướng dù đã thử nhiều cách.\n\nKỹ năng này cung cấp giải pháp toàn diện: Kho công thức Hook giật mở đầu 3 giây thị giác và thính giác khiến người xem lập tức dừng tay lướt. Thiết kế nhịp độ kịch bản với các điểm đổi góc nhìn liên tục mỗi 4-6 giây, kết hợp âm thanh tạo điểm nhấn giúp duy trì tỷ lệ xem hết video (Completion Rate) ở mức cao nhất. Đồng thời tích hợp khéo léo các điểm kích hoạt tranh luận lành mạnh hoặc chia sẻ giá trị, đẩy video bùng nổ lượt bình luận và lan tỏa tự nhiên.",
   "features": [
    "Kho công thức Hook mở đầu 3 giây tối ưu tỷ lệ dừng lướt (Stop-scrolling rate)",
    "Thiết kế nhịp độ kịch bản duy trì tỷ lệ xem hết video (Completion rate) trên 75%",
    "Cài cắm điểm kích hoạt tương tác tự nhiên ở phần giữa và cuối video",
    "Gợi ý cách chọn hiệu ứng âm thanh (SFX) và nhạc nền bắt xu hướng ăn khớp với nội dung",
    "Áp dụng linh hoạt cho cả video nói chuyện, video minh họa và video giới thiệu sản phẩm"
   ],
   "audience": "Content Creator làm video ngắn, Đội ngũ xây kênh TikTok/Shorts/Reels, Doanh nghiệp muốn tăng lượng khách hàng tiềm năng qua video ngắn.",
   "usage": "Nhập ý tưởng sản phẩm hoặc chủ đề muốn truyền tải. AI sẽ lập tức xuất kịch bản phân cảnh chi tiết từng giây với câu thoại mở đầu và hướng dẫn hiệu ứng dựng phim.",
   "tags": [
    "Viral Video",
    "TikTok Trends",
    "Retention Pacing",
    "Video Script",
    "Shorts Formula",
    "SKILL.md",
    "Viral Content"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/tao-video-viral.webp"
  },
  {
   "slug": "reel-facebook-viral",
   "title": "Xây Kênh Facebook Reels Tự Động Từ Kho Video",
   "kind": "skill",
   "groups": [
    "sales",
    "video-edit",
    "agent"
   ],
   "short": "Tái chế kho video có sẵn thành chuỗi Reels bắt mắt, tự chèn nhạc trend, phụ đề động và hẹn lịch xuất bản.",
   "desc": "Quy trình tự động hóa tái sử dụng tài nguyên video thông minh, biến các video tư liệu sẵn có trong máy tính thành cỗ máy kéo tương tác và người theo dõi tự nhiên trên Facebook Reels.\n\nFacebook Reels hiện là kênh kéo lượt xem miễn phí cực kỳ mạnh mẽ, nhưng việc quay mới video mỗi ngày là điều bất khả thi với người bận rộn. Trong khi đó, trong máy có hàng chục video quay sản phẩm, video chia sẻ, livestream cũ nhưng nằm yên một chỗ vì không có thời gian cắt dựng lại.\n\nKỹ năng này giải quyết triệt để vấn đề: Phân tích kho video thô của bạn, trích xuất những khoảnh khắc đắt giá nhất để tạo thành chuỗi các video ngắn có nội dung hoàn chỉnh. Tự động cắt cúp khung hình dọc 9:16 chuẩn xác, thêm phụ đề chuyển động bắt mắt, phối nhạc nền xu hướng và thiết kế tiêu đề nổi bật trên video. Đồng thời soạn sẵn nội dung bài đăng kèm hashtag tối ưu cho từng clip, sẵn sàng lên lịch đăng đều đặn 2-3 clip mỗi ngày mà không tốn công sức làm thủ công.",
   "features": [
    "Khai thác tối đa kho video cũ, chuyển đổi thành hàng chục clip ngắn chất lượng cao",
    "Tự động căn chỉnh bố cục khung hình dọc 9:16 chuẩn hiển thị trên thiết bị di động",
    "Tạo phụ đề động bắt mắt đồng bộ nhịp nhàng theo giọng nói nhân vật",
    "Gợi ý nhạc nền thịnh hành giúp video dễ dàng tiếp cận người xem mới",
    "Lên kế hoạch phát hành đều đặn duy trì tần suất tương tác ổn định cho trang"
   ],
   "audience": "Chủ shop bán lẻ, Doanh nghiệp sở hữu nhiều video tư liệu, Chuyên gia livestream và Người làm tiếp thị muốn phủ sóng Reels Facebook.",
   "usage": "Nạp kho video tư liệu cũ của bạn vào hệ thống. Kỹ năng sẽ tự động tìm đoạn hay nhất, tạo phụ đề, chọn nhạc trend và xuất file video sẵn sàng đăng tải.",
   "tags": [
    "Facebook Reels",
    "Video Repurposing",
    "Reels Automation",
    "Caption Generator",
    "Viral Shorts",
    "SKILL.md",
    "Social Growth"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/reel-facebook-viral.webp"
  },
  {
   "slug": "ke-chuyen-ban-hang",
   "title": "Kể Chuyện Bán Hàng (Một ý tưởng, 8 cách kể)",
   "kind": "skill",
   "groups": [
    "sales"
   ],
   "short": "Biến ý tưởng, trải nghiệm hoặc thông điệp sản phẩm thành 8 góc kể chuyện tiếng Việt cuốn hút, kết nối tự nhiên với giá trị bán hàng.",
   "desc": "Bạn có chuyện để chia sẻ, có sản phẩm để giới thiệu, nhưng cứ mở trang soạn bài là không biết bắt đầu từ đâu?\n\nBạn đưa ra ý tưởng, trải nghiệm hoặc hình ảnh. Skill ke-chuyen-ban-hang giúp bạn tìm góc kể, viết thành bài và kết nối tự nhiên với giá trị sản phẩm mà không bị gượng ép.\n\nThay vì phải nghĩ lại một đoạn prompt dài mỗi lần cần viết nội dung, bạn chỉ cần gọi skill và nói điều mình muốn kể.\n\n8 góc kể được tích hợp sẵn:\n1. Góc của chính mình: Trải nghiệm, cảm xúc và bài học thực tế.\n2. Góc của người còn lại: Nhu cầu và khó khăn của khách hàng hoặc người đọc.\n3. Góc của người đứng ngoài: Quan sát tình huống và những điều phía sau kết quả.\n4. Góc nhìn rộng hơn: Kết nối câu chuyện với một vấn đề chung của thị trường.\n5. Từ chuyện lớn kéo xuống chuyện nhỏ: Dùng tình huống cụ thể để làm rõ một ý lớn.\n6. Từ chi tiết nhỏ đào xuống nguyên nhân: Tìm điều đáng kể từ một thao tác quen thuộc.\n7. Nhìn về quá khứ: So sánh trước, sau và bước ngoặt thay đổi.\n8. Nhìn về tương lai: Gợi suy nghĩ về khả năng, lựa chọn và bước tiếp theo.\n\nSkill mặc định viết bằng tiếng Việt, xưng hô 'mình – bạn', chuẩn văn hóa giao tiếp mạng xã hội và nội dung đọc thành lời.",
   "features": [
    "Tìm 8 góc kể cho cùng một chủ đề: Đa dạng hóa góc nhìn trước khi viết",
    "Viết bài hoàn chỉnh theo góc bạn chọn: Từ câu mở đầu đến câu chốt tự nhiên",
    "Viết cả 8 phiên bản: Dễ dàng thử nghiệm A/B trên các kênh truyền thông",
    "Kể chuyện từ ảnh, ghi chú hoặc trải nghiệm: Biến chất liệu có sẵn thành nội dung có diễn tiến",
    "Chỉnh sửa bài theo yêu cầu: Ngắn hơn, gần gũi hơn, đổi xưng hô hoặc thêm lời mời hành động"
   ],
   "audience": "Người bán hàng online, người xây dựng thương hiệu cá nhân, copywriter và người sáng tạo nội dung muốn giới thiệu sản phẩm qua câu chuyện.",
   "usage": "Cài SKILL.md vào thư mục skills của Codex. Trong hội thoại, gõ -chuyen-ban-hang kèm chủ đề, người đọc và yêu cầu để AI tự động triển khai.",
   "tags": [
    "Kể Chuyện Bán Hàng",
    "Storytelling",
    "Copywriting",
    "Sales Pitch",
    "8 Góc Kể",
    "Codex Skill",
    "SKILL.md",
    "Content Marketing"
   ],
   "compat": [
    "Codex",
    "ChatGPT",
    "Claude",
    "Antigravity",
    "Gemini"
   ],
   "image": "assets/skills/ke-chuyen-ban-hang.webp"
  }
 ]
};
