/* Tạo bởi tools/build_skills.py từ tools/skills/, đừng sửa tay */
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
   "slug": "video-style",
   "name": "video-style",
   "title": "Video-style: Nhân Bản Mọi Phong Cách Video",
   "kind": "skill",
   "groups": [
    "video-edit",
    "youtube"
   ],
   "short": "Phân tích 2-3 video mẫu của bất kỳ kênh nào thành bộ skill và thư viện riêng, rồi tự động dựng video MP4 hoàn chỉnh ngay trên máy.",
   "intro": [
    "Bạn có 2-3 video mẫu của một kênh yêu thích và muốn làm video mới mang đúng nhịp cắt, bảng màu, bố cục và chuyển động của kênh đó mà không phải dựng tay từ đầu. Video-style đo đạc video mẫu, đóng gói thành một style skill kèm thư viện nhân vật, bối cảnh và đạo cụ tái sử dụng, rồi dựng cảnh bằng HTML, SVG, GSAP, Three.js và FFmpeg ngay trên máy.",
    "Bộ công cụ đi kèm sẵn 4 phong cách phổ biến (Vox, Rick's Clips, Zack D. Films, Fern), 5 preset mở rộng (BRU3D, BUILDCHAIN, KINETIC, PIXEL, ZELVA) cùng 3 thư viện phong cách đã nhân bản mẫu (my-apex, my-miko, my-aff). Mọi video đều dựng bản nháp 10-15 giây để chạy kiểm định 8 tiêu chí trước khi xuất bản dài."
   ],
   "input": [
    "2-3 file video mẫu bỏ vào thư mục refs theo tên phong cách (hỗ trợ mp4, mov, webm, mkv)",
    "Chủ đề, ý tưởng hoặc kịch bản bạn muốn làm video",
    "Định dạng khung hình (16:9 ngang hoặc 9:16 dọc) và thời lượng mong muốn"
   ],
   "output": [
    "File đặc tả phong cách, style skill riêng và thư viện nhân vật, bối cảnh, bảng màu",
    "Video nháp demo.mp4 (10-15 giây) và video hoàn chỉnh final.mp4 kèm phụ đề SRT",
    "Báo cáo kiểm định tự động kèm ảnh đối chiếu compare.jpg với khung hình gốc",
    "Tệp STATUS.md và nhật ký renders/LOG.md để nối tiếp công việc nếu hết lượt chat"
   ],
   "features": [
    {
     "t": "Đo và nhân bản mọi phong cách",
     "d": "Tự động đo nhịp cắt, tốc độ đọc, bảng màu và bố cục từ 2 phút đầu của các video mẫu, chỉ cần đưa vào một thư mục."
    },
    {
     "t": "Sẵn 4 style nổi tiếng và 5 preset mở rộng",
     "d": "Dùng ngay phong cách Vox, Rick's Clips, Zack D. Films (3D), Fern hoặc các preset mở rộng và 3 bộ thư viện mẫu đi kèm."
    },
    {
     "t": "Render tất định bằng code ngay trên máy",
     "d": "Dựng cảnh 2D/3D bằng SVG, Canvas, GSAP và Three.js qua Chrome rồi ghép MP4 bằng FFmpeg, 100% miễn phí phần hình ảnh."
    },
    {
     "t": "Giọng đọc miễn phí hoặc nâng cao",
     "d": "Cài sẵn giọng đọc offline miễn phí qua kokoro-js, hoặc tùy chọn gắn khóa API ai33.pro cho lời dẫn và hiệu ứng âm thanh Foley."
    },
    {
     "t": "Kiểm định 8 tiêu chí trước khi bàn giao",
     "d": "Tự soi nhịp shot, độ lớn âm thanh LUFS, lỗi chồng chữ DOM, khung hình đen hoặc đứng hình, và đối chiếu ảnh gốc qua compare.jpg."
    },
    {
     "t": "Không mất tiến độ giữa chừng",
     "d": "Lưu trạng thái từng bước trong STATUS.md và tích lũy bài học vào file style để các video sau tự động đẹp hơn."
    }
   ],
   "steps": [
    {
     "t": "Cài đặt một lần",
     "d": "Giải nén thư mục, mở dự án trong Google Antigravity và chạy bước thiết lập để tự kiểm tra Node.js, Chrome, FFmpeg và SFX."
    },
    {
     "t": "Bỏ video mẫu vào thư mục",
     "d": "Đưa 2-3 video của một kênh vào thư mục refs riêng để công cụ đo thông số và tạo skill phong cách mới."
    },
    {
     "t": "Dựng và duyệt bản nháp 15 giây",
     "d": "Chọn chủ đề để AI lên shot, dựng cảnh demo.mp4 và chạy QA đối chiếu với ảnh gốc cho tới khi đạt chuẩn."
    },
    {
     "t": "Xuất video hoàn chỉnh",
     "d": "Sau khi duyệt bản nháp, yêu cầu dựng bản đầy đủ thành final.mp4 kèm file phụ đề và kiểm tra QA lần cuối."
    }
   ],
   "need": [
    {
     "t": "Google Antigravity và Google Chrome",
     "d": "Hoạt động trên cả Windows và Mac. Chrome chạy ẩn để xuất từng khung hình độ nét cao."
    },
    {
     "t": "Node.js 18 trở lên",
     "d": "Miễn phí. Nếu máy chưa có, bộ thiết lập có hướng dẫn để AI tự cài bản cục bộ mà không cần quyền quản trị."
    },
    {
     "t": "2-3 file video mẫu của bạn",
     "d": "Bạn tự chuẩn bị và đặt vào thư mục refs; công cụ không tự tải video từ YouTube."
    },
    {
     "t": "Khóa ai33.pro (không bắt buộc)",
     "d": "Chỉ cần nếu muốn dùng giọng đọc hoặc hiệu ứng Foley nâng cao; mặc định có sẵn giọng miễn phí trên máy."
    }
   ],
   "setup": [
    "Giải nén file tải về thành thư mục Video-style và mở thư mục đó dưới dạng Project trong Google Antigravity.",
    "Mở tài liệu hướng dẫn START_HERE.md và bộ câu lệnh PROMPTS.md có sẵn trong thư mục để lấy câu lệnh cài đặt đầu tiên.",
    "Xác nhận cho AI chạy lệnh cài gói npm và kiểm tra setup.mjs cho tới khi báo hoàn tất."
   ],
   "platforms": [
    "antigravity"
   ],
   "platformNote": "Thiết kế tối ưu cho Google Antigravity kết hợp Google Chrome trên Windows và macOS. Các công cụ dựng phim, giọng đọc offline và FFmpeg được cài tự động ngay trong thư mục dự án.",
   "prompts": [
    "Cài đặt và kiểm tra toàn bộ môi trường cho dự án Video-style theo hướng dẫn thiết lập có sẵn.",
    "Phân tích các video mẫu trong thư mục refs/kenh_mau và tạo cho tôi một style skill riêng.",
    "Dùng style vừa tạo làm bản nháp demo 15 giây về chủ đề [điền chủ đề] rồi chạy kiểm tra QA."
   ],
   "limits": [
    "Bạn phải tự chuẩn bị sẵn 2-3 file video mẫu đặt vào thư mục refs, bộ công cụ không tải video từ YouTube hay mạng xã hội.",
    "Luôn chạy và duyệt bản nháp 10-15 giây trước khi dựng video dài để tránh tốn lượt sử dụng model.",
    "Các mô hình miễn phí có giới hạn lượt dùng theo tuần; nên mở chat mới cho mỗi video mới và dùng chức năng tiếp tục từ STATUS.md khi cần.",
    "Chỉ học phong cách dàn dựng, phải dùng nội dung, nhân vật và tư liệu hợp pháp của riêng bạn."
   ],
   "audience": [
    "Người làm kênh YouTube, Shorts, Reels muốn nhân bản phong cách dựng của kênh lớn",
    "Người thích quy trình tự động hóa bằng code tại máy, không muốn trả phí tạo video AI mỗi tháng",
    "Nhà sáng tạo nội dung cần giữ phong cách đồng nhất qua nhiều tập video"
   ],
   "tags": [
    "video-style",
    "nhân bản phong cách",
    "antigravity",
    "three.js",
    "gsap",
    "youtube automation"
   ],
   "image": "assets/skills/video-style.webp"
  },
  {
   "slug": "dieu-khien-notebooklm-tu-dong",
   "name": "notebooklm",
   "title": "Điều Khiển NotebookLM Bằng Lời",
   "kind": "skill",
   "groups": [
    "agent",
    "edu"
   ],
   "short": "Ra lệnh bằng lời để Claude mở NotebookLM, nạp tài liệu, hỏi đáp và bấm tạo podcast, infographic, slide.",
   "intro": [
    "Bạn có vài sổ tay NotebookLM và mỗi lần cần podcast hay bản tóm tắt lại phải mở web, dán từng link, chờ, bấm từng nút. Với skill này bạn gõ một câu, Claude dùng tiện ích Claude in Chrome thao tác ngay trên tài khoản NotebookLM của bạn.",
    "Câu trả lời lấy từ khung chat của chính sổ tay, dựa trên tài liệu bạn đã nạp. Khi tạo sản phẩm trong Studio, skill mở ô tùy chỉnh và viết prompt riêng theo mục đích của bạn trước khi bấm tạo. Nó cũng soạn được nội dung từ cuộc trò chuyện rồi nạp vào làm nguồn."
   ],
   "input": [
    "Tên sổ tay cần mở hoặc tên sổ tay muốn tạo mới",
    "Link web, link YouTube, văn bản, file trên máy hoặc Google Docs",
    "Câu hỏi hoặc loại sản phẩm bạn cần"
   ],
   "output": [
    "Câu trả lời đã trình bày gọn, lưu thành file .md nếu bạn muốn giữ",
    "Sổ tay mới đã đặt tên và nạp nguồn",
    "Podcast Audio Overview, infographic, slide, sơ đồ tư duy nằm trong Studio",
    "Study Guide, Briefing Doc, Timeline, FAQ, mục lục nằm trong Studio"
   ],
   "features": [
    {
     "t": "Hỏi đáp với sổ tay",
     "d": "Gõ câu hỏi vào khung chat của NotebookLM, đợi trả lời rồi trình bày lại cho bạn thành bản dễ đọc."
    },
    {
     "t": "Nạp nhiều loại nguồn",
     "d": "Thêm link web, video YouTube, đoạn văn bản, file trên máy hoặc Google Docs, rồi chờ NotebookLM xử lý xong."
    },
    {
     "t": "Tự soạn nguồn rồi nạp",
     "d": "Nghiên cứu một chủ đề hoặc tóm tắt cuộc trò chuyện, sau đó dán vào sổ tay dưới dạng văn bản."
    },
    {
     "t": "Tạo sản phẩm trong Studio",
     "d": "Chọn đúng loại bạn cần, viết prompt tùy chỉnh theo người nghe và mục đích, rồi bấm tạo."
    },
    {
     "t": "Lập sổ tay mới",
     "d": "Tạo sổ tay trống, đặt tiêu đề và nạp các nguồn bạn đưa trong cùng một yêu cầu."
    }
   ],
   "steps": [
    {
     "t": "Đăng nhập NotebookLM",
     "d": "Mở Chrome và đăng nhập tài khoản Google của bạn trước, skill không làm hộ bước đăng nhập."
    },
    {
     "t": "Nói việc cần làm",
     "d": "Nêu tên sổ tay, nguồn cần nạp và thứ bạn muốn nhận. Chưa nêu tên sổ tay thì Claude hỏi lại."
    },
    {
     "t": "Để Claude thao tác",
     "d": "Claude mở sổ tay, nạp nguồn, đặt câu hỏi hoặc viết prompt cho Studio ngay trên trình duyệt của bạn."
    },
    {
     "t": "Nhận kết quả",
     "d": "Câu trả lời hiện trong khung chat. Podcast và slide chạy tiếp ở NotebookLM, xong thì bạn mở Studio để nghe hoặc tải."
    }
   ],
   "need": [
    {
     "t": "Tiện ích Claude in Chrome",
     "d": "Bắt buộc. Skill bấm và gõ trên NotebookLM qua tiện ích này, thiếu nó thì không chạy được."
    },
    {
     "t": "Claude Code và gói Claude trả phí",
     "d": "Claude in Chrome chỉ mở cho tài khoản Claude trả phí."
    },
    {
     "t": "Tài khoản Google dùng được NotebookLM",
     "d": "Đăng nhập sẵn tại notebooklm.google.com trên Chrome. Số lượt tạo mỗi ngày tùy gói NotebookLM của bạn."
    }
   ],
   "setup": [
    "Cài tiện ích Claude in Chrome từ Chrome Web Store rồi đăng nhập cùng tài khoản Claude đang dùng.",
    "Trong Claude Code gõ `/chrome` để nối với trình duyệt, chọn cho phép khi được hỏi.",
    "Mở notebooklm.google.com và đăng nhập tài khoản Google."
   ],
   "platforms": [
    "claude-code"
   ],
   "platformNote": "Skill viết riêng cho tiện ích Claude in Chrome nên chỉ chạy với Claude Code có nối Chrome.",
   "prompts": [
    "Mở NotebookLM, vào sổ tay “Marketing 2026” và cho tôi các ý chính về chân dung khách hàng, lưu thành file .md.",
    "Tạo sổ tay NotebookLM mới tên “Dinh dưỡng cho bé”, thêm 3 link tôi gửi dưới đây rồi tạo podcast Audio Overview cho phụ huynh bận rộn.",
    "Tóm tắt cuộc trò chuyện này, thêm vào sổ tay “Dự án quán cà phê” trong NotebookLM rồi tạo infographic 5 ý quan trọng nhất."
   ],
   "limits": [
    "Claude bấm tạo xong là báo bạn, không ngồi chờ. Podcast mất nhiều phút và bạn tự mở Studio để tải về.",
    "Google hay đổi giao diện NotebookLM, có lúc nút bị ẩn hoặc đổi tên và Claude phải dò lâu hơn.",
    "Một số mục trong Studio có thể chưa xuất hiện ở tài khoản của bạn.",
    "Skill chỉ dùng những gì NotebookLM cho phép, không tăng thêm lượt tạo hay số nguồn."
   ],
   "audience": [
    "Sinh viên, học viên ôn thi từ nhiều tài liệu",
    "Giáo viên soạn tài liệu học và podcast bài giảng",
    "Người làm nội dung biến tài liệu thành podcast",
    "Người đi làm phải đọc nhiều báo cáo"
   ],
   "tags": [
    "NotebookLM",
    "podcast AI",
    "Audio Overview",
    "tóm tắt tài liệu",
    "infographic",
    "Claude in Chrome"
   ],
   "image": "assets/skills/dieu-khien-notebooklm-tu-dong.webp"
  },
  {
   "slug": "thuong-hieu-ca-nhan",
   "name": "thuong-hieu-ca-nhan",
   "title": "Chèn Chữ, Badge Thương Hiệu Lên Ảnh",
   "kind": "skill",
   "groups": [
    "image",
    "sales"
   ],
   "short": "Đặt tiêu đề và badge thương hiệu lên ảnh, xuất khổ 1080×1350 cho Facebook, Instagram, đủ dấu tiếng Việt.",
   "intro": [
    "Bạn có ảnh và một bài viết dài, cần tấm hình có tiêu đề để đăng Facebook. Skill rút ra câu 6 đến 9 từ, đặt chữ trắng đậm ở đáy ảnh, tô màu một cụm từ khóa và gắn tên thương hiệu ở góc phải.",
    "Phần chèn chữ chạy bằng một script Python nhỏ nên máy yếu vẫn dùng được và không tốn lượt tạo ảnh. Ai muốn dựng bộ ảnh chân dung cùng phong cách có thêm hướng dẫn cho ComfyUI, hoặc cách giữ khuôn mặt khi tạo ảnh trong ChatGPT."
   ],
   "input": [
    "Ảnh nền của bạn",
    "Tiêu đề, hoặc cả bài viết để AI rút câu",
    "Tên miền hay tên thương hiệu và mã màu nhấn"
   ],
   "output": [
    "Ảnh 1080×1350 (tỷ lệ 4:5) có tiêu đề và badge",
    "Nhiều bản khác tiêu đề nếu bài dài và bạn có nhiều ảnh",
    "Bản mô tả nhân vật dùng lại được khi dựng bộ ảnh chân dung"
   ],
   "features": [
    {
     "t": "Rút tiêu đề từ bài",
     "d": "Ưu tiên câu có số liệu, rồi đến câu mở bài và bài học. AI báo đã chọn câu nào để bạn sửa."
    },
    {
     "t": "Tô màu cụm từ khóa",
     "d": "Một cụm trong tiêu đề mang màu nhấn của bạn, phần còn lại màu trắng trên lớp nền tối dần."
    },
    {
     "t": "Tự chia dòng, chỉnh cỡ",
     "d": "Tiêu đề khoảng 8 đến 9 từ được chia thành hai dòng cân nhau, chữ tự nhỏ lại khi câu dài hơn."
    },
    {
     "t": "Gắn badge thương hiệu",
     "d": "Tên miền hoặc tên thương hiệu nằm trong khung trắng bo tròn. Chưa có thương hiệu thì bỏ badge, chữ tự dồn xuống."
    },
    {
     "t": "Dựng bộ ảnh chân dung",
     "d": "Hướng dẫn cài ComfyUI, chọn mô hình ảnh người và giữ phong cách khi tạo hàng loạt trên máy bạn."
    }
   ],
   "steps": [
    {
     "t": "Gửi ảnh và nội dung",
     "d": "Đưa đường dẫn ảnh kèm tiêu đề hoặc dán cả bài viết."
    },
    {
     "t": "Chốt badge và màu",
     "d": "AI hỏi một lần về tên thương hiệu và mã màu, sau đó dùng tiếp cho các ảnh cùng phiên."
    },
    {
     "t": "Xem ảnh",
     "d": "Đọc lại tiêu đề, xem cụm được tô màu. Muốn đổi thì nói câu mới."
    },
    {
     "t": "Tự đăng bài",
     "d": "Lấy file từ đường dẫn AI báo rồi đăng lên trang của bạn."
    }
   ],
   "need": [
    {
     "t": "Python và thư viện Pillow",
     "d": "Cả hai miễn phí, đủ để chèn chữ. Font chữ đậm có dấu tiếng Việt nằm sẵn trong bộ skill."
    },
    {
     "t": "ComfyUI, nếu dựng bộ ảnh hàng loạt",
     "d": "Miễn phí, nên có card NVIDIA từ 6 GB bộ nhớ. Bạn phải tự tải thêm mô hình ảnh."
    }
   ],
   "setup": [
    "Cài Python từ python.org nếu máy chưa có.",
    "Nói với AI: “Cài Pillow cho skill thương hiệu cá nhân”.",
    "Chỉ khi cần dựng ảnh hàng loạt: nhờ AI hướng dẫn cài ComfyUI và tải mô hình."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Cả ba đều chèn chữ được. Tạo ảnh chân dung mới thì dùng Codex hoặc Antigravity, còn Claude Code phải đi qua ComfyUI.",
   "prompts": [
    "Chèn chữ lên ảnh D:\\anh\\toi.jpg với tiêu đề “6 tháng bán hàng online một mình”, badge shopcuaban.com, màu nhấn #FF5C8A.",
    "Đọc bài viết dưới đây, rút một tiêu đề rồi làm ảnh quote từ ảnh D:\\anh\\ban-lam-viec.jpg, không cần badge.",
    "Viết bản mô tả cố định cho bộ ảnh thương hiệu cá nhân của tôi: nữ, vest be, nền studio sáng."
   ],
   "limits": [
    "Script chèn chữ chỉ có một kiểu bố cục và khổ 4:5, ảnh ngang bị cắt hai bên.",
    "Tiêu đề dài quá 9 từ làm chữ nhỏ lại hoặc tràn thêm dòng.",
    "Nửa dưới ảnh quá sáng hoặc nhiều chi tiết thì chữ khó đọc.",
    "Không tự đăng bài. Muốn ComfyUI ra đúng mặt bạn thì phải huấn luyện riêng từ 15 đến 20 ảnh."
   ],
   "audience": [
    "Người bán hàng xây trang cá nhân",
    "Chuyên gia, giảng viên đăng bài Facebook",
    "Người quản lý fanpage làm ảnh quote"
   ],
   "tags": [
    "thương hiệu cá nhân",
    "chèn chữ lên ảnh",
    "ảnh quote",
    "ảnh Facebook",
    "badge thương hiệu"
   ],
   "image": "assets/skills/thuong-hieu-ca-nhan.webp"
  },
  {
   "slug": "poster-san-pham",
   "name": "poster-san-pham",
   "title": "Poster Sản Phẩm",
   "kind": "skill",
   "groups": [
    "image",
    "sales"
   ],
   "short": "Từ một ảnh sản phẩm rõ nét, tạo 10 poster quảng cáo khổ 4:5 khác bố cục, giữ nguyên nhãn và bao bì.",
   "intro": [
    "Bạn có một tấm ảnh chụp sản phẩm và cần đủ ảnh chạy quảng cáo cho cả đợt bán. Gửi ảnh lên, skill lên kế hoạch rồi tạo 10 poster riêng, từ ảnh studio, cảnh dùng thật, cận chi tiết đến ảnh bìa gian hàng.",
    "Cả bộ chung bảng màu và ánh sáng nhưng mỗi poster có vai trò, góc máy và bố cục riêng, ý tưởng trùng nhau bị thay trước khi tạo. Logo, chữ trên nhãn, màu và tỷ lệ sản phẩm được khóa. Skill không tự thêm giá, khẩu hiệu hay công dụng."
   ],
   "input": [
    "Ảnh sản phẩm rõ nét, thấy đủ nhãn",
    "Ảnh phong cách muốn học theo, nếu có",
    "Câu chữ chính xác muốn đặt lên poster, nếu có"
   ],
   "output": [
    "10 poster thành 10 file ảnh riêng",
    "Khổ 4:5, đổi được khi bạn yêu cầu",
    "Tên ý tưởng ngắn cho từng poster"
   ],
   "features": [
    {
     "t": "Lên bộ 10 ý tưởng",
     "d": "Mỗi poster một việc: ảnh chủ đạo, chất liệu, cảnh dùng thật, chuyển động, cận chi tiết, bìa gian hàng và các vai khác."
    },
    {
     "t": "Khóa nhãn và bao bì",
     "d": "Giữ hình dáng, màu, logo, chữ và số lượng như ảnh gốc. Poster làm méo sản phẩm hoặc sai nhãn sẽ được tạo lại."
    },
    {
     "t": "Học theo ảnh phong cách",
     "d": "Lấy cách bố cục, ánh sáng và khoảng trống từ ảnh bạn gửi, không chép logo, người mẫu hay chữ của họ."
    },
    {
     "t": "Đặt chữ đã duyệt",
     "d": "Bạn đưa câu chữ thì giữ đúng từng ký tự. Nhờ AI viết thì bạn duyệt câu chữ trước khi lên ảnh."
    },
    {
     "t": "Chừa chỗ để chèn chữ",
     "d": "Có poster chừa sẵn khoảng trống, bạn mở bằng Canva hoặc Photoshop để đặt giá và ưu đãi."
    }
   ],
   "steps": [
    {
     "t": "Gửi ảnh sản phẩm",
     "d": "Chụp thẳng hoặc hơi nghiêng, đủ sáng, đọc được nhãn. Kèm ảnh phong cách nếu bạn có."
    },
    {
     "t": "Nói bối cảnh bán",
     "d": "Cho biết nơi đăng, khách mua và dịp bán. Thiếu thông tin thì AI tự suy từ sản phẩm."
    },
    {
     "t": "Duyệt câu chữ",
     "d": "Bước này chỉ có khi bạn muốn đặt chữ lên poster."
    },
    {
     "t": "Nhận theo từng lô",
     "d": "Poster được tạo thành từng nhóm nhỏ. Bạn chỉ ra tấm nào cần làm lại."
    }
   ],
   "need": [
    {
     "t": "Nền tảng tạo được ảnh",
     "d": "Dùng Codex, ChatGPT trên máy tính hoặc Antigravity, tài khoản còn đủ lượt cho ít nhất 10 ảnh."
    },
    {
     "t": "Ảnh sản phẩm của bạn",
     "d": "Một ảnh rõ là đủ bắt đầu. Skill chỉ dựng những góc suy ra an toàn từ ảnh đó."
    }
   ],
   "setup": [],
   "platforms": [
    "codex",
    "antigravity"
   ],
   "platformNote": "Trên Claude, skill chỉ viết được 10 prompt để bạn dán sang công cụ tạo ảnh.",
   "prompts": [
    "Tạo bộ 10 poster quảng cáo từ ảnh hũ mật ong này, không chèn chữ.",
    "Làm 10 poster cho chai serum này theo phong cách ảnh tham khảo tôi gửi kèm, dùng để chạy quảng cáo Facebook.",
    "Viết giúp tôi câu chữ cho đợt bán Tết của hộp trà này, tôi duyệt xong thì làm bộ 10 poster."
   ],
   "limits": [
    "Chữ nhỏ trên nhãn vẫn có thể sai nét, cần phóng to xem trước khi đăng hoặc in.",
    "Không dựng mặt sau, mặt bên hay phần bên trong nếu ảnh gốc không thấy.",
    "Bộ 10 poster tốn ít nhất 10 lượt tạo ảnh, chưa tính ảnh phải làm lại."
   ],
   "audience": [
    "Chủ shop online bán hàng đóng gói",
    "Người chạy quảng cáo cần nhiều mẫu ảnh",
    "Agency nhỏ làm ảnh cho khách",
    "Nhãn hàng mới chưa có ảnh studio"
   ],
   "tags": [
    "poster sản phẩm",
    "ảnh quảng cáo",
    "ảnh sản phẩm AI",
    "ảnh chạy ads",
    "poster bán hàng"
   ],
   "image": "assets/skills/poster-san-pham.webp"
  },
  {
   "slug": "xoa-nen-anh",
   "name": "xoa-nen-anh",
   "title": "Xóa Nền Ảnh",
   "kind": "skill",
   "groups": [
    "image"
   ],
   "short": "Tách nền ảnh người, sản phẩm, tranh vẽ ngay trên máy bạn, xuất PNG trong suốt hoặc JPG nền trắng.",
   "intro": [
    "Bạn có vài trăm ảnh sản phẩm cần nền trắng để đăng sàn, hoặc một tấm chân dung cần cắt ra ghép thumbnail. Đưa ảnh hay cả thư mục cho AI, skill gọi phần mềm rembg cài trên máy bạn để tách nền.",
    "Ảnh được xử lý tại máy nên không tính tiền theo tấm và không giới hạn số lượng. Skill chọn một trong 5 mô hình tách nền theo loại ảnh: ảnh chụp cần viền nét, ảnh trên 3000 px, tranh anime, hoặc lô lớn chạy trên máy yếu."
   ],
   "input": [
    "Một ảnh hoặc đường dẫn cả thư mục ảnh"
   ],
   "output": [
    "Ảnh PNG nền trong suốt",
    "Ảnh JPG nền trắng nếu bạn cần đăng sàn",
    "File mới nằm riêng, ảnh gốc giữ nguyên"
   ],
   "features": [
    {
     "t": "Giữ viền tóc và lông",
     "d": "Bật chế độ xử lý viền mềm ngay từ lần đầu, viền còn rỗ thì tăng mức xử lý hoặc đổi mô hình khác."
    },
    {
     "t": "Tách nền cả thư mục",
     "d": "Làm trước một tấm cho bạn xem viền, bạn ưng rồi mới chạy hết phần còn lại."
    },
    {
     "t": "Đổi sang nền trắng",
     "d": "Ghép chủ thể đã tách lên nền trắng và lưu JPG, hợp với ảnh sản phẩm đăng sàn."
    },
    {
     "t": "Giữ nguyên điểm ảnh gốc",
     "d": "Chỉ cắt nền, không vẽ lại chủ thể bằng AI, nên chữ trên bao bì và chất vải không bị biến dạng."
    }
   ],
   "steps": [
    {
     "t": "Đưa ảnh",
     "d": "Kéo ảnh vào khung chat hoặc dán đường dẫn thư mục, nói rõ bạn cần nền trong suốt hay nền trắng."
    },
    {
     "t": "Xem tấm mẫu",
     "d": "Với lô nhiều ảnh, skill làm một tấm trước để bạn duyệt chất lượng viền."
    },
    {
     "t": "Nhận ảnh",
     "d": "Skill lưu file mới và báo đường dẫn để bạn mở."
    }
   ],
   "need": [
    {
     "t": "Python 3.12 trở lên",
     "d": "Tải miễn phí tại python.org. Skill dùng nó để cài rembg."
    },
    {
     "t": "Máy tính Windows, macOS hoặc Linux",
     "d": "Không bắt buộc card đồ họa rời. Máy yếu có mô hình nhẹ riêng."
    },
    {
     "t": "Mạng ở lần chạy đầu",
     "d": "Mỗi mô hình tải về một lần, dung lượng khá lớn, những lần sau dùng lại."
    }
   ],
   "setup": [
    "Cài Python 3.12 nếu máy chưa có.",
    "Nói với AI: “Cài rembg cho skill xóa nền”. AI hỏi bạn rồi tự chạy lệnh cài vào một thư mục riêng, không đụng tới Python sẵn có."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Bản Claude trên web không chạm được vào máy bạn nên không dùng được skill này.",
   "prompts": [
    "Tách nền ảnh D:\\anh\\chan-dung.jpg, giữ kỹ phần tóc, xuất PNG trong suốt.",
    "Xóa nền toàn bộ ảnh trong thư mục D:\\shop\\ao-thun rồi đổi sang nền trắng để đăng sàn.",
    "Tách nhân vật anime trong ảnh này ra khỏi nền."
   ],
   "limits": [
    "Ảnh quá nhỏ hoặc nền gần trùng màu chủ thể sẽ khó có viền đẹp.",
    "Thủy tinh, voan mỏng và vật trong mờ cần xem lại từng tấm, có ca phải sửa tay.",
    "JPG không lưu được nền trong suốt, nên ảnh tách nền luôn xuất PNG."
   ],
   "audience": [
    "Shop online làm ảnh sản phẩm số lượng lớn",
    "Người làm thumbnail và banner",
    "Designer cần tách chủ thể nhanh"
   ],
   "tags": [
    "xóa nền",
    "tách nền",
    "nền trong suốt",
    "ảnh sản phẩm",
    "nền trắng"
   ],
   "image": "assets/skills/xoa-nen-anh.webp"
  },
  {
   "slug": "xoa-logo-anh",
   "name": "xoa-logo-anh",
   "title": "Xóa Logo, Vật Thể",
   "kind": "skill",
   "groups": [
    "image"
   ],
   "short": "Xóa logo, watermark, chữ thừa hoặc người lạ khỏi ảnh của bạn, vá lại nền và xuất file PNG mới.",
   "intro": [
    "Ảnh sản phẩm còn dính logo cũ, ảnh du lịch có người lạ đi ngang, ảnh tư liệu đóng ngày tháng ở góc. Bạn tô vùng cần xóa hoặc bấm vào vật thể, phần mềm IOPaint trên máy bạn sẽ xóa rồi vá nền theo phần xung quanh.",
    "Phần ảnh nằm ngoài vùng tô được giữ lại, trong khi công cụ tạo ảnh AI thường vẽ lại cả tấm. IOPaint chạy tại máy, dùng CPU cũng được, nên không tính tiền theo ảnh. Logo nằm cố định một góc thì có thể xử lý cả lô."
   ],
   "input": [
    "Ảnh gốc hoặc thư mục ảnh",
    "Vùng cần xóa: tô tay, bấm chọn hoặc tả vị trí"
   ],
   "output": [
    "Ảnh PNG đã xóa chi tiết thừa",
    "File mới nằm riêng, ảnh gốc giữ nguyên"
   ],
   "features": [
    {
     "t": "Tô hoặc bấm để chọn",
     "d": "Giao diện mở trong trình duyệt, bạn dùng cọ tô vùng cần xóa hoặc bấm vào vật thể để máy tự khoanh."
    },
    {
     "t": "Xóa cả viền và bóng",
     "d": "Vùng xóa được nới rộng hơn vật thể một chút, để mép chữ hoặc bóng đổ không sót lại trên nền."
    },
    {
     "t": "Xóa logo cả lô ảnh",
     "d": "Khi logo nằm cùng một chỗ, AI tạo vùng xóa theo tọa độ, làm một tấm mẫu rồi mới chạy phần còn lại."
    },
    {
     "t": "Chia nhỏ vật thể lớn",
     "d": "Vật thể chiếm nhiều diện tích được xóa thành nhiều lượt để giảm mảng nhòe và xám ở chỗ vá."
    }
   ],
   "steps": [
    {
     "t": "Đưa ảnh",
     "d": "Gửi đường dẫn ảnh và nói rõ cần xóa gì. Ảnh tải từ mạng thì AI hỏi bạn có quyền sử dụng không."
    },
    {
     "t": "Chọn vùng xóa",
     "d": "Tô trong giao diện IOPaint, hoặc để AI tạo vùng xóa khi vị trí logo đã rõ."
    },
    {
     "t": "Xem chỗ vá",
     "d": "Phóng ảnh lên 100% để xem. Còn vệt thì nới vùng xóa rồi chạy lại."
    },
    {
     "t": "Nhận file",
     "d": "AI báo đường dẫn ảnh mới. Với lô ảnh, bạn duyệt tấm mẫu trước."
    }
   ],
   "need": [
    {
     "t": "Python 3.11",
     "d": "Tải miễn phí tại python.org. Bản IOPaint mà skill dùng cần đúng phiên bản này."
    },
    {
     "t": "Máy Windows, macOS hoặc Linux",
     "d": "Chạy được bằng CPU. Card NVIDIA giúp xử lý nhanh hơn nhưng phải cài thêm bản PyTorch có CUDA."
    },
    {
     "t": "Mạng khi cài và chạy lần đầu",
     "d": "Gói cài khá nặng, lần chạy đầu còn tải thêm mô hình."
    }
   ],
   "setup": [
    "Cài Python 3.11 nếu máy chưa có.",
    "Nói với AI: “Cài IOPaint cho skill xóa logo”. AI cài vào thư mục riêng tram-ai-tools trong thư mục người dùng của bạn."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Bản Claude trên web không chạy được phần mềm trên máy bạn nên không dùng được skill này.",
   "prompts": [
    "Mở giao diện để tôi tự tô xóa người đi ngang trong ảnh D:\\anh\\da-lat.jpg.",
    "Xóa logo cũ ở góc dưới bên phải của tất cả ảnh trong thư mục D:\\shop\\anh-cu, đây là ảnh tôi tự chụp. Làm thử một tấm cho tôi xem trước.",
    "Xóa dòng ngày tháng in trên ảnh D:\\anh\\gia-dinh.png và vá lại nền."
   ],
   "limits": [
    "Nền hoa văn, chữ, mặt người hoặc họa tiết lặp dễ để lại vết vá.",
    "Vật thể càng lớn thì phần nền phải đoán càng nhiều, ảnh dễ nhòe.",
    "Skill từ chối xóa watermark trên ảnh bạn không có quyền sử dụng."
   ],
   "audience": [
    "Shop online dọn ảnh sản phẩm cũ",
    "Người làm nội dung dùng ảnh tự chụp",
    "Designer cần xóa chi tiết thừa",
    "Người chụp ảnh du lịch, gia đình"
   ],
   "tags": [
    "xóa logo",
    "xóa watermark",
    "xóa vật thể",
    "xóa người trong ảnh",
    "xóa chữ trên ảnh"
   ],
   "image": "assets/skills/xoa-logo-anh.webp"
  },
  {
   "slug": "chinh-sua-anh",
   "name": "chinh-sua-anh",
   "title": "Làm Nét, Làm Đẹp Ảnh Chân Dung",
   "kind": "skill",
   "groups": [
    "image"
   ],
   "short": "Làm nét ảnh mờ, phục hồi khuôn mặt, cân màu và làm mịn da ngay trên máy, xuất file JPG hoặc PNG mới.",
   "intro": [
    "Tấm chân dung cũ bị mờ, ảnh điện thoại thiếu sáng, da xỉn màu mà bạn vẫn muốn dùng làm ảnh đại diện. Skill làm nét toàn ảnh, phục hồi khuôn mặt, cân sáng màu, rồi làm mịn và sáng da ở mức vừa.",
    "Các bước chạy bằng công cụ mã nguồn mở Real-ESRGAN và CodeFormer trên máy bạn, không tính tiền theo ảnh. Mức phục hồi mặt mặc định nghiêng về giữ đúng người thật. Bạn chỉnh được độ mịn da, độ sáng da, hoặc tắt cả hai để giữ da tự nhiên."
   ],
   "input": [
    "Ảnh JPG hoặc PNG, định dạng khác sẽ được chuyển trước",
    "Yêu cầu riêng: giữ da tự nhiên, làm sáng da, mờ nền"
   ],
   "output": [
    "Ảnh JPG hoặc PNG đã làm nét, cân sáng màu",
    "Số điểm ảnh lớn hơn ảnh gốc",
    "File mới nằm riêng, ảnh gốc giữ nguyên"
   ],
   "features": [
    {
     "t": "Làm nét toàn ảnh",
     "d": "Real-ESRGAN phóng ảnh và làm rõ chi tiết. Ảnh lớn được chia thành từng ô để card đồ họa ít bộ nhớ vẫn chạy được."
    },
    {
     "t": "Phục hồi khuôn mặt mờ",
     "d": "CodeFormer dựng lại mắt, môi và đường nét, ở mức can thiệp vừa phải để hạn chế lệch mặt so với người thật. Bước này chỉ dùng cho ảnh cá nhân, phi thương mại."
    },
    {
     "t": "Cân sáng và màu",
     "d": "Kéo lại tương phản cho ảnh bệt màu và tăng nhẹ độ tươi, áp dụng được cho cả ảnh không có người."
    },
    {
     "t": "Mịn và sáng da",
     "d": "Hai mức chỉnh riêng cho độ mịn và độ sáng. Mặc định ở khoảng giữa, đặt về 0 nếu bạn muốn giữ nguyên da."
    },
    {
     "t": "Làm mờ nền khi cần",
     "d": "Tách người khỏi nền rồi chỉ làm mờ phần nền. Bước này dùng thêm skill Xóa Nền Ảnh."
    }
   ],
   "steps": [
    {
     "t": "Đưa ảnh",
     "d": "Gửi đường dẫn ảnh và nói dùng cho cá nhân hay cho kinh doanh, để AI chọn đúng các bước được phép chạy."
    },
    {
     "t": "Xem bản đầu",
     "d": "So khuôn mặt với ảnh gốc ở mức phóng 100%, nhất là mắt, răng và tóc."
    },
    {
     "t": "Chỉnh theo ý bạn",
     "d": "Yêu cầu giảm mịn da, bớt sáng hoặc phục hồi mặt mạnh hơn. Phục hồi càng mạnh thì mặt càng dễ khác người thật."
    },
    {
     "t": "Chạy cả lô",
     "d": "Với nhiều ảnh, bạn duyệt một tấm rồi AI làm tiếp số còn lại."
    }
   ],
   "need": [
    {
     "t": "Máy Windows",
     "d": "Lệnh cài đi kèm viết cho Windows. Máy Mac và Linux phải nhờ AI đổi lại lệnh."
    },
    {
     "t": "Python 3.11 và Git",
     "d": "Cả hai đều miễn phí, tải tại python.org và git-scm.com."
    },
    {
     "t": "Vài GB ổ đĩa trống",
     "d": "Dùng cho PyTorch, hai công cụ xử lý ảnh và các mô hình."
    },
    {
     "t": "Nên có card NVIDIA",
     "d": "Không có card vẫn chạy bằng CPU, thời gian chờ lâu hơn nhiều."
    }
   ],
   "setup": [
    "Cài Python 3.11 và Git.",
    "Nói với AI: “Cài bộ công cụ cho skill chỉnh sửa ảnh”, kèm thông tin máy bạn có card NVIDIA hay không.",
    "Cài thêm skill Xóa Nền Ảnh nếu bạn cần làm mờ nền."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Bản Claude trên web không chạy được bộ công cụ này vì nó nằm trên máy bạn.",
   "prompts": [
    "Làm nét ảnh D:\\anh\\chan-dung-cu.jpg, phục hồi khuôn mặt nhưng giữ đúng người thật.",
    "Cân lại sáng màu ảnh D:\\anh\\ho-so.jpg để làm ảnh CV, giữ da tự nhiên, không làm mịn.",
    "Làm nét ảnh món ăn D:\\quan\\pho-bo.png, ảnh không có người nên chỉ chỉnh nét và màu."
   ],
   "limits": [
    "CodeFormer có giấy phép phi thương mại. Ảnh dùng để bán hàng, quảng cáo hay trả khách sẽ bỏ bước phục hồi khuôn mặt, chỉ làm nét toàn ảnh, cân màu và làm đẹp da.",
    "Khuôn mặt quá nhỏ hoặc mờ nặng có thể ra khác người thật, vì chi tiết mất đi phải do mô hình đoán lại.",
    "Vùng nền có màu gần màu da có thể bị làm mịn và sáng theo.",
    "Không thay trang phục, kiểu tóc hay bối cảnh."
   ],
   "audience": [
    "Người cần cứu ảnh chân dung cũ",
    "Người làm ảnh đại diện, ảnh CV",
    "Shop chỉnh ảnh chụp bằng điện thoại",
    "Gia đình muốn làm lại ảnh kỷ niệm"
   ],
   "tags": [
    "làm nét ảnh",
    "phục hồi ảnh cũ",
    "làm đẹp khuôn mặt",
    "mịn da",
    "chỉnh màu ảnh"
   ],
   "image": "assets/skills/chinh-sua-anh.webp"
  },
  {
   "slug": "tang-chat-luong-4k",
   "name": "tang-chat-luong-4k",
   "title": "Tăng Chất Lượng Ảnh 4K",
   "kind": "skill",
   "groups": [
    "image"
   ],
   "short": "Phóng ảnh nhỏ lên cỡ 4K hoặc cỡ in bằng Upscayl trên máy bạn, chọn mô hình theo từng loại ảnh.",
   "intro": [
    "Khách gửi tấm ảnh nhỏ nhưng bạn cần in poster A2, hoặc cần cạnh dài khoảng 3840 px để chiếu màn hình. Skill tính số điểm ảnh cần có, rồi chọn mô hình và hệ số phóng cho bạn chạy trong phần mềm Upscayl.",
    "Ảnh in được tính từ kích thước giấy và DPI, ví dụ A2 ở 150 DPI cần khoảng 2480×3508 px. Skill chọn hệ số nhỏ nhất đủ dùng, vì phóng quá tay sẽ sinh chi tiết giả. Ảnh chụp, chân dung và tranh vẽ dùng mô hình khác nhau."
   ],
   "input": [
    "Một ảnh hoặc thư mục ảnh",
    "Mục đích dùng: màn hình, mạng xã hội hay in",
    "Kích thước in và DPI nếu cần in"
   ],
   "output": [
    "Ảnh đã phóng đến kích thước cần dùng",
    "File mới trong thư mục riêng, ảnh gốc giữ nguyên"
   ],
   "features": [
    {
     "t": "Tính cỡ ảnh để in",
     "d": "Bạn đưa số cm và DPI, skill đổi ra số điểm ảnh tối thiểu rồi chọn hệ số phóng tương ứng."
    },
    {
     "t": "Chọn mô hình theo ảnh",
     "d": "Có lựa chọn riêng cho 5 nhóm: ảnh chụp, chân dung, tranh vẽ, ảnh vốn khá nét và ảnh scan cũ."
    },
    {
     "t": "Phóng cả thư mục",
     "d": "Làm một tấm mẫu cho bạn duyệt, sau đó dùng chế độ Batch của Upscayl và đếm lại số file xuất ra."
    },
    {
     "t": "Giảm da sáp, chữ méo",
     "d": "Ảnh bị da sáp hoặc sinh sợi tóc giả thì đổi mô hình hoặc hạ xuống 2 lần rồi chạy lại."
    }
   ],
   "steps": [
    {
     "t": "Nói mục đích",
     "d": "Gửi đường dẫn ảnh, cho biết dùng trên màn hình hay in, kèm khổ giấy nếu in."
    },
    {
     "t": "Chạy trong Upscayl",
     "d": "AI thao tác hộ nếu nền tảng điều khiển được màn hình. Trường hợp còn lại, bạn bấm theo từng bước AI hướng dẫn."
    },
    {
     "t": "Xem ở mức 100%",
     "d": "So mặt, tóc, chữ và hoa văn với ảnh gốc, rồi chọn giữ hoặc chạy lại với mức nhẹ hơn."
    },
    {
     "t": "Chạy phần còn lại",
     "d": "Với lô ảnh, duyệt xong tấm mẫu thì phóng cả thư mục."
    }
   ],
   "need": [
    {
     "t": "Phần mềm Upscayl",
     "d": "Miễn phí, tải tại upscayl.org. Skill viết theo bản 2.15.0 trên Windows."
    },
    {
     "t": "Card đồ họa và driver mới",
     "d": "Upscayl xử lý ảnh bằng card đồ họa. Card ít bộ nhớ thì giảm Tile Size, thời gian chạy sẽ lâu hơn."
    }
   ],
   "setup": [
    "Tải và cài Upscayl từ upscayl.org.",
    "Mở Upscayl một lần để chắc ứng dụng chạy được. Nếu mở rồi tự tắt, cập nhật driver card đồ họa.",
    "Nếu bạn cài Upscayl ở thư mục khác hoặc dùng máy Mac, báo cho AI vị trí ứng dụng."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Upscayl là ứng dụng bấm tay. AI chỉ bấm hộ được khi có quyền điều khiển màn hình, còn lại bạn làm theo hướng dẫn.",
   "prompts": [
    "Phóng ảnh D:\\in\\poster.jpg để in khổ A2 ở 150 DPI, tính giúp tôi cần bao nhiêu pixel.",
    "Tăng chân dung D:\\anh\\me.jpg lên cạnh dài 3840 px, đừng để da bị như sáp.",
    "Phóng toàn bộ tranh anime trong thư mục D:\\tranh lên 4 lần, làm thử một tấm trước."
   ],
   "limits": [
    "Ảnh nguồn quá mờ thì phóng lên vẫn thiếu chi tiết, phần thêm vào do mô hình đoán.",
    "Chữ trong ảnh có thể bị méo. Cần chính xác thì chèn lại chữ sau khi phóng.",
    "Đủ số điểm ảnh chưa chắc in đẹp, còn tùy độ nét ảnh gốc và khoảng cách xem."
   ],
   "audience": [
    "Người làm in ấn, bảng hiệu",
    "Shop chỉ còn ảnh sản phẩm cỡ nhỏ",
    "Họa sĩ cần phóng tranh số",
    "Người làm video cần ảnh nền 4K"
   ],
   "tags": [
    "tăng chất lượng ảnh",
    "ảnh 4K",
    "phóng to ảnh",
    "upscale ảnh",
    "ảnh in khổ lớn",
    "Upscayl"
   ],
   "image": "assets/skills/tang-chat-luong-4k.webp"
  },
  {
   "slug": "multishot",
   "name": "multishot",
   "title": "Multishot: Một Ảnh Ra Nhiều Góc Máy",
   "kind": "skill",
   "groups": [
    "image"
   ],
   "short": "Từ một ảnh, tạo 9 ảnh dọc khác góc máy, hoặc một tờ storyboard đánh số kèm prompt video tổng hợp.",
   "intro": [
    "Bạn có một tấm ảnh nhân vật ưng ý nhưng cần thêm toàn cảnh, cận mặt, góc qua vai để dựng video. Gửi ảnh đó lên, skill tạo 9 ảnh dọc 9:16 của cùng khoảnh khắc, mỗi ảnh một góc máy.",
    "Thêm chữ “Video” vào yêu cầu, bạn nhận một tờ storyboard có hành động và cảm xúc đi tiếp qua từng ô, kèm một prompt video. Ảnh gốc được dùng lại ở mọi lần tạo để giữ mặt, tóc và trang phục. Ảnh lệch được sửa thêm một lượt."
   ],
   "input": [
    "Một ảnh nhân vật, sản phẩm hoặc bối cảnh rõ nét",
    "Số góc hoặc số ô, mặc định là 9",
    "Nội dung câu chuyện nếu làm storyboard"
   ],
   "output": [
    "Chế độ Multishot: 9 ảnh dọc 9:16 riêng, không chữ, không số",
    "Chế độ Video: một tờ storyboard dạng lưới, mỗi ô 9:16 có đánh số",
    "Một prompt video tổng hợp bằng tiếng Anh đi kèm storyboard"
   ],
   "features": [
    {
     "t": "Đổi góc máy, giữ khoảnh khắc",
     "d": "Chọn trong 12 kiểu góc như toàn cảnh, cận mặt, qua vai, từ trên xuống, để các ảnh trong bộ khác nhau rõ."
    },
    {
     "t": "Giữ mặt và trang phục",
     "d": "Khuôn mặt, tóc, quần áo, phụ kiện, logo và bối cảnh được nhắc lại trong từng lần tạo, luôn so với ảnh gốc."
    },
    {
     "t": "Kể chuyện qua từng ô",
     "d": "Mỗi ô storyboard là một hành động mới, có mở đầu, điểm nhấn và kết. Bạn chưa có kịch bản thì AI tự dựng từ ảnh."
    },
    {
     "t": "Viết prompt video",
     "d": "Một prompt chung cho cả chuỗi ô, chỉnh riêng cho Omni hoặc Seedance khi bạn ghi tên nền tảng."
    },
    {
     "t": "Nhận lệnh ngắn",
     "d": "Gửi ảnh kèm số 6 là ra 6 góc máy. Ghi “Video 6 Seedance” là ra storyboard 6 ô cùng prompt cho Seedance."
    }
   ],
   "steps": [
    {
     "t": "Gửi ảnh gốc",
     "d": "Chọn ảnh thấy rõ mặt và trang phục. Có nhiều ảnh thì để ảnh nhân vật ở vị trí đầu."
    },
    {
     "t": "Chọn chế độ",
     "d": "Để trống hoặc ghi số để lấy ảnh góc máy riêng, ghi thêm “Video” để lấy storyboard."
    },
    {
     "t": "Nhận bộ ảnh",
     "d": "AI tạo ngay mà không hỏi lại. Bạn chỉ ra tấm nào lệch để sửa."
    },
    {
     "t": "Dựng video",
     "d": "Mang ảnh hoặc storyboard cùng prompt sang công cụ tạo video bạn đang dùng."
    }
   ],
   "need": [
    {
     "t": "Nền tảng tạo được ảnh",
     "d": "Dùng Codex, ChatGPT trên máy tính hoặc Antigravity, tài khoản còn lượt tạo ảnh."
    },
    {
     "t": "Công cụ tạo video, nếu cần",
     "d": "Skill dừng ở ảnh và prompt. Muốn ra video thì bạn cần tài khoản Omni, Seedance hoặc công cụ khác."
    }
   ],
   "setup": [],
   "platforms": [
    "codex",
    "antigravity"
   ],
   "platformNote": "Claude không tạo được ảnh AI nên không làm ra bộ góc máy hay tờ storyboard.",
   "prompts": [
    "Tạo 6 góc quay khác nhau từ ảnh này, giữ nguyên mặt và trang phục.",
    "Video 6 Seedance cô gái mở hộp sản phẩm rồi dùng thử lần đầu.",
    "Video 9, dựng storyboard chàng trai chờ người yêu dưới mưa từ ảnh này."
   ],
   "limits": [
    "Mặt và chi tiết nhỏ vẫn có thể lệch giữa các ảnh, nhất là khi ảnh gốc mờ hoặc mặt bị che.",
    "Góc sau lưng hoặc phần bị khuất do AI đoán thêm.",
    "Không xuất ra video, chỉ có ảnh và prompt.",
    "Bộ nhiều ảnh tốn nhiều lượt tạo và có thể phải chia thành từng đợt."
   ],
   "audience": [
    "Người làm video AI cần ảnh khung đầu",
    "Người làm TVC, phim ngắn",
    "Shop cần nhiều góc từ một ảnh mẫu",
    "Người viết kịch bản cần storyboard"
   ],
   "tags": [
    "nhiều góc máy",
    "storyboard",
    "ảnh nhất quán nhân vật",
    "prompt video",
    "Seedance",
    "multishot"
   ],
   "image": "assets/skills/multishot.webp"
  },
  {
   "slug": "hoan-doi-nhan-vat",
   "name": "hoan-doi-nhan-vat-thuong-hieu",
   "title": "Hoán Đổi Nhân Vật",
   "kind": "skill",
   "groups": [
    "image"
   ],
   "short": "Đưa ảnh mẫu, nhận ảnh có bối cảnh và góc máy tương tự, người trong ảnh thay bằng nhân vật của bạn.",
   "intro": [
    "Bạn thấy một bộ ảnh có bối cảnh, góc máy và ánh sáng đúng ý, chỉ cần người trong ảnh là gương mặt của kênh mình. Gửi ảnh mẫu lên, skill tạo ảnh mới bám theo khung cảnh đó và thay người bằng nhân vật của bạn.",
    "Lần đầu, bạn đưa một ảnh nhân vật và đặt tên gọi cho nhân vật đó. Skill khóa cả gương mặt lẫn trang phục trong ảnh này, nên mọi ảnh làm sau đều chung một nhận diện."
   ],
   "input": [
    "Một ảnh nhân vật của bạn, rõ mặt và thấy trọn trang phục",
    "Một hoặc nhiều ảnh mẫu muốn làm theo"
   ],
   "output": [
    "Mỗi ảnh mẫu một ảnh mới, trả theo đúng thứ tự",
    "Tỷ lệ khung giữ như ảnh mẫu, trừ khi bạn yêu cầu khác"
   ],
   "features": [
    {
     "t": "Khóa mặt và trang phục",
     "d": "Mọi ảnh dùng cùng một ảnh gốc của nhân vật, nên gương mặt, quần áo và trang sức không lấy theo người trong ảnh mẫu."
    },
    {
     "t": "Bám theo khung cảnh mẫu",
     "d": "Giữ địa điểm, bố cục, góc máy, đạo cụ, ánh sáng và tông màu của từng ảnh bạn gửi lên."
    },
    {
     "t": "Làm theo bộ ảnh",
     "d": "Gửi 10 ảnh mẫu thì nhận 10 kết quả theo thứ tự. Từng ảnh được tạo riêng để không lẫn chi tiết."
    },
    {
     "t": "Đổi dáng khi không hợp đồ",
     "d": "Dáng trong ảnh mẫu không hợp với trang phục của nhân vật thì chuyển sang dáng tự nhiên hơn, vẫn giữ không gian và góc nhìn."
    },
    {
     "t": "Không tự thêm chữ",
     "d": "Ảnh mới không có thêm giá, logo hay câu quảng cáo. Chữ trong ảnh mẫu chỉ được làm lại khi bạn yêu cầu."
    }
   ],
   "steps": [
    {
     "t": "Cài nhân vật",
     "d": "Gửi ảnh nhân vật, đặt tên gọi và xác nhận bạn được phép dùng hình người đó."
    },
    {
     "t": "Gửi ảnh mẫu",
     "d": "Kéo một hay nhiều ảnh vào khung chat, xếp đúng thứ tự bạn muốn nhận."
    },
    {
     "t": "Duyệt khuôn mặt",
     "d": "AI đưa ảnh và hỏi nhân vật đã đủ giống để dùng chưa. Bạn là người quyết định."
    },
    {
     "t": "Làm lại ảnh lệch",
     "d": "Chỉ ra ảnh chưa đạt, AI tạo lại riêng ảnh đó."
    }
   ],
   "need": [
    {
     "t": "Nền tảng tạo được ảnh",
     "d": "Dùng Codex, ChatGPT trên máy tính hoặc Antigravity, tài khoản còn lượt tạo ảnh."
    },
    {
     "t": "Ảnh rõ mặt của nhân vật",
     "d": "Ảnh một người, đủ sáng, nhìn gần thẳng, thấy cả trang phục. Dùng ảnh của chính bạn, người đã đồng ý hoặc nhân vật do AI tạo."
    }
   ],
   "setup": [
    "Gửi ảnh nhân vật và nói: “Cài nhân vật này cho skill hoán đổi nhân vật, tên gọi là ...”.",
    "AI lưu ảnh cùng phần tả trang phục vào thư mục assets của skill để lần sau không hỏi lại.",
    "Muốn đổi nhân vật, gửi ảnh mới và yêu cầu AI thay ảnh cũ."
   ],
   "platforms": [
    "codex",
    "antigravity"
   ],
   "platformNote": "Claude không tạo được ảnh AI, chỉ soạn được câu lệnh cho từng ảnh mẫu để bạn dán sang nơi khác.",
   "prompts": [
    "Tạo cho nhân vật của tôi một hình ảnh tương tự hình ảnh tham chiếu.",
    "Hoán đổi nhân vật trong 10 ảnh này, trả kết quả đúng thứ tự từ 1 đến 10.",
    "Thay người trong ảnh quán cà phê này bằng nhân vật của tôi, đổi khung sang 9:16."
   ],
   "limits": [
    "Trang phục cố định theo ảnh nhân vật, muốn bộ đồ khác phải đưa ảnh nhân vật mới.",
    "Ảnh được AI vẽ lại, nên bối cảnh giống ảnh mẫu nhưng không trùng từng chi tiết.",
    "Mặt có thể lệch ở ảnh chụp xa hoặc góc nghiêng nhiều.",
    "Mỗi lần cài chỉ khóa một nhân vật."
   ],
   "audience": [
    "Kênh có nhân vật AI đại diện",
    "Shop dùng một người mẫu cho mọi ảnh",
    "Người làm bộ ảnh theo ảnh mẫu",
    "Agency quản lý nhân vật thương hiệu"
   ],
   "tags": [
    "hoán đổi nhân vật",
    "ghép mặt",
    "nhân vật thương hiệu",
    "người mẫu AI",
    "giữ khuôn mặt"
   ],
   "image": "assets/skills/hoan-doi-nhan-vat.webp"
  },
  {
   "slug": "stickman-animation",
   "name": "stickman-animation",
   "title": "Phim Tài Liệu Người Que",
   "kind": "skill",
   "groups": [
    "youtube"
   ],
   "short": "Từ một chủ đề, nhận lời đọc và prompt ảnh người que cho từng câu, video dài từ 30 giây đến 15 phút.",
   "intro": [
    "Bạn muốn làm kênh kể chuyện lịch sử, sinh học, tâm lý bằng người que nhưng tắc ở khâu chọn đề tài và chia cảnh. Skill đưa 10 ý tưởng, bạn chọn một số và một mức độ dài, nó viết lời đọc rồi chia thành từng ảnh.",
    "Điểm riêng là nhiều đồ họa giải thích: biểu đồ, bản đồ, dòng thời gian xen giữa cảnh nhân vật nền trắng. Có 5 mức độ dài, từ 15 ảnh cho short đến 365 ảnh cho video 15 phút. Cần thêm prompt chuyển động và nhân vật khóa ngoại hình thì chọn Video Người Que Kèm Prompt Chuyển Động."
   ],
   "input": [
    "Một chủ đề có sẵn, hoặc để skill gợi ý 10 ý tưởng",
    "Mức độ dài video, chọn A đến E"
   ],
   "output": [
    "Lời đọc hoàn chỉnh, 90 đến 2.500 từ tùy mức độ dài",
    "15 đến 365 prompt ảnh, mỗi prompt kèm câu đọc và số giây",
    "Một prompt thumbnail",
    "Mô tả video và hashtag"
   ],
   "features": [
    {
     "t": "Gợi ý 10 đề tài mỗi lượt",
     "d": "Mỗi đề tài có tiêu đề, câu mở đầu và góc kể. Gõ MORE IDEAS để lấy 10 đề tài khác, không lặp ý cũ."
    },
    {
     "t": "Viết lời đọc theo độ dài",
     "d": "Câu trong 30 giây đầu không quá 12 từ, mở bằng chi tiết lạ, kết bằng một câu gợi suy nghĩ."
    },
    {
     "t": "Chia ảnh khớp từng câu",
     "d": "Lời đọc được cắt nguyên văn vào từng ảnh theo thứ tự, phần lớn ảnh dài 2 đến 4 giây."
    },
    {
     "t": "Xen đồ họa giải thích",
     "d": "Video từ 2 phút trở lên có ít nhất một ảnh biểu đồ, bản đồ hoặc dòng thời gian sau mỗi 3 đến 5 ảnh."
    },
    {
     "t": "Tự chọn khung hình",
     "d": "Video 30 đến 60 giây dùng khung dọc 9:16, các mức dài hơn dùng khung ngang 16:9."
    },
    {
     "t": "Lọc prompt để dán hàng loạt",
     "d": "Bỏ số thứ tự, lời đọc và số giây, chỉ giữ prompt, mỗi prompt một dòng để dán vào công cụ tạo ảnh."
    }
   ],
   "steps": [
    {
     "t": "Đưa hoặc chọn chủ đề",
     "d": "Gõ chủ đề của bạn, hoặc xin ý tưởng rồi trả lời bằng số từ 1 đến 10."
    },
    {
     "t": "Chọn độ dài",
     "d": "Skill hiện 5 mức A đến E kèm số ảnh, bạn trả lời một chữ cái."
    },
    {
     "t": "Nhận trọn gói chữ",
     "d": "Skill viết liền lời đọc, prompt ảnh, prompt thumbnail, mô tả và hashtag, không dừng hỏi thêm."
    },
    {
     "t": "Tạo ảnh và dựng",
     "d": "Bạn dán prompt vào công cụ tạo ảnh, thu giọng đọc, rồi ghép theo số giây ghi ở từng ảnh."
    }
   ],
   "need": [
    {
     "t": "Công cụ tạo ảnh AI",
     "d": "Dùng để biến prompt thành ảnh. Video 5 đến 6 phút cần 148 ảnh, nên xem trước hạn mức gói của bạn."
    },
    {
     "t": "Giọng đọc",
     "d": "Tự thu hoặc dùng công cụ đọc văn bản. Skill chỉ viết lời."
    },
    {
     "t": "Phần mềm dựng video",
     "d": "Dùng để ghép ảnh với giọng đọc và nhạc."
    }
   ],
   "setup": [],
   "platforms": [
    "claude",
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Trên Codex và Antigravity, bạn có thể nhờ AI vẽ ảnh từ prompt; trên Claude, bạn mang prompt sang công cụ tạo ảnh khác.",
   "prompts": [
    "Gợi ý cho tôi 10 ý tưởng video người que về lịch sử và cơ thể người.",
    "Làm video người que về lý do con người ngủ mơ, độ dài A, lời đọc tiếng Việt.",
    "Lọc danh sách prompt dưới đây, chỉ giữ phần prompt, mỗi prompt một dòng."
   ],
   "limits": [
    "Skill xuất chữ và prompt. Tạo ảnh, làm ảnh chuyển động, thu giọng và dựng video là phần bạn làm.",
    "Không có prompt chuyển động riêng cho từng ảnh.",
    "Các mức 148 đến 365 ảnh rất dài, nên nhờ AI lưu ra file và làm theo từng đợt để khỏi bị cắt giữa chừng.",
    "Số liệu, tên nhà nghiên cứu trong lời đọc cần được bạn xem lại trước khi đăng."
   ],
   "audience": [
    "Người làm kênh YouTube kiến thức không lộ mặt",
    "Người làm short lịch sử, khoa học, tâm lý",
    "Giáo viên muốn có video minh họa bài giảng"
   ],
   "tags": [
    "người que",
    "stickman",
    "video kiến thức",
    "phim tài liệu",
    "prompt ảnh",
    "YouTube không lộ mặt"
   ],
   "image": "assets/skills/stickman-animation.webp"
  },
  {
   "slug": "skeleton-shorts-generator",
   "name": "skeleton-shorts-generator",
   "title": "Short Bộ Xương Trong Suốt 60 Giây",
   "kind": "skill",
   "groups": [
    "youtube"
   ],
   "short": "Chọn một ý tưởng, nhận đủ 12 prompt ảnh, 12 prompt chuyển động và lời đọc 60 giây cho short bộ xương.",
   "intro": [
    "Bạn thấy dạng short người trong suốt lộ xương, kiểu “Chuyện gì xảy ra nếu...”, và muốn làm kênh tương tự. Gõ “bắt đầu”, skill đưa ý tưởng tiếng Anh, bạn chọn một số là nhận cả bộ prompt và lời đọc.",
    "Skill có sẵn 117 tiêu đề đã đăng trong ngách này để lấy cảm hứng và tránh trùng đề tài. Mỗi short gồm 12 cảnh, mỗi cảnh 5 giây ở một bối cảnh khác nhau. Câu tả nhân vật giống hệt nhau trong mọi prompt ảnh để giữ ngoại hình."
   ],
   "input": [
    "Lệnh “bắt đầu” hoặc số ý tưởng bạn muốn",
    "Hoặc một chủ đề bạn đã có"
   ],
   "output": [
    "1 prompt ảnh mẫu nhân vật, toàn thân, nền trơn",
    "12 prompt ảnh cho 12 cảnh",
    "12 prompt chuyển động, mỗi clip 5 giây",
    "Lời đọc tiếng Anh 12 câu, 140 đến 155 từ"
   ],
   "features": [
    {
     "t": "Đưa ý tưởng theo số lượng",
     "d": "Mặc định 5 ý tưởng, hoặc đúng số bạn yêu cầu. Mỗi ý tưởng gồm tiêu đề tiếng Anh và một dòng tả góc kể."
    },
    {
     "t": "Giữ một nhân vật duy nhất",
     "d": "Có prompt tạo ảnh mẫu trước, sau đó cả 12 cảnh dùng cùng một câu tả cơ thể trong suốt và màu xương."
    },
    {
     "t": "Dựng 12 cảnh khác nơi",
     "d": "Mỗi prompt ghi rõ dáng đứng, tay chân, nét mặt, ánh sáng, góc máy và không khí của một bối cảnh riêng."
    },
    {
     "t": "Viết chuyển động cho từng ảnh",
     "d": "Mỗi clip có một động tác chính, một động tác phụ và hướng máy quay, không thêm vật thể ngoài ảnh gốc."
    },
    {
     "t": "Khớp lời đọc với cảnh",
     "d": "Mỗi câu 11 đến 13 từ, nói thẳng với người xem và tả điều cơ thể đang chịu trong cảnh đó."
    }
   ],
   "steps": [
    {
     "t": "Xin ý tưởng",
     "d": "Gõ “bắt đầu” hoặc “cho tôi 10 ý tưởng”. Đã có chủ đề thì đưa luôn để bỏ qua bước chọn."
    },
    {
     "t": "Chọn một số",
     "d": "Trả lời bằng số thứ tự của ý tưởng bạn thích."
    },
    {
     "t": "Chép 4 khối nội dung",
     "d": "Ảnh mẫu, prompt ảnh, prompt chuyển động và lời đọc nằm trong 4 khối riêng, mỗi khối có nút chép."
    },
    {
     "t": "Tạo clip và ghép",
     "d": "Bạn tạo ảnh mẫu, tạo 12 ảnh, làm chuyển động từng ảnh, thu giọng rồi ghép thành short."
    }
   ],
   "need": [
    {
     "t": "Công cụ tạo ảnh AI",
     "d": "Nên chọn loại nhận ảnh tham chiếu để dùng lại ảnh mẫu nhân vật cho 12 cảnh."
    },
    {
     "t": "Công cụ tạo video từ ảnh",
     "d": "Cần làm được clip khoảng 5 giây. Mỗi short dùng 12 clip."
    },
    {
     "t": "Giọng đọc và phần mềm dựng",
     "d": "Skill viết lời, bạn tự thu giọng, thêm nhạc và phụ đề."
    },
    {
     "t": "Python 3, không bắt buộc",
     "d": "Có thì AI dùng để dò lỗi cấu trúc khi chạy trên máy bạn. Tải miễn phí tại python.org."
    }
   ],
   "setup": [],
   "platforms": [
    "claude",
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Trên Codex và Antigravity, bạn có thể nhờ AI vẽ ảnh từ prompt; trên Claude, bạn mang prompt sang công cụ tạo ảnh khác.",
   "prompts": [
    "Bắt đầu",
    "Cho tôi 10 ý tưởng short bộ xương về những thứ xảy ra với cơ thể.",
    "Làm trọn bộ short bộ xương, khung dọc 9:16, về việc thức trắng 3 ngày liên tiếp."
   ],
   "limits": [
    "Skill xuất prompt và lời đọc. Ảnh, clip, giọng đọc và video cuối là phần bạn làm bằng công cụ khác.",
    "Prompt không ghi sẵn khung dọc 9:16, bạn cần chọn tỉ lệ trong công cụ tạo ảnh hoặc nói trước với AI.",
    "Tiêu đề, prompt và lời đọc mặc định tiếng Anh. Muốn lời đọc tiếng Việt thì yêu cầu và tự đo lại thời lượng.",
    "Danh sách 117 tiêu đề là bản chụp tháng 8/2026, không tự cập nhật."
   ],
   "audience": [
    "Người làm YouTube Shorts tiếng Anh không lộ mặt",
    "Người đang thử ngách cơ thể người, “What if”",
    "Người dựng video AI cần sẵn bộ prompt"
   ],
   "tags": [
    "short bộ xương",
    "skeleton shorts",
    "YouTube Shorts",
    "prompt video AI",
    "video What if"
   ],
   "image": "assets/skills/skeleton-shorts-generator.webp"
  },
  {
   "slug": "mood-to-video-package",
   "name": "mood-to-video-package",
   "title": "Trọn Gói Reel Hoài Niệm 25-35 Giây",
   "kind": "skill",
   "groups": [
    "youtube"
   ],
   "short": "Chọn tâm trạng và ngôn ngữ, nhận lời đọc, 7 đến 10 prompt ảnh hoài niệm, prompt thumbnail và caption.",
   "intro": [
    "Bạn làm trang về cha mẹ, tình cảm, chữa lành và cần đều đặn những reel ngắn có lời đọc chậm, hình vẽ hoài niệm. Skill hỏi ngôn ngữ và tâm trạng, đưa 10 chủ đề, bạn chọn một rồi nhận cả gói để sản xuất.",
    "Mọi ảnh dùng chung nét vẽ tay kiểu phim hoạt hình đời thường Nhật cuối thế kỷ 20: màu trầm, hạt giấy, nhiều khoảng trống. Lời đọc có hai bản, một bản sạch và một bản gắn chỉ dẫn cảm xúc cho ElevenLabs, đọc ra cùng một lời."
   ],
   "input": [
    "Ngôn ngữ của video, mặc định tiếng Anh",
    "Một trong 5 nhóm tâm trạng",
    "Số thứ tự chủ đề, hoặc chủ đề của riêng bạn"
   ],
   "output": [
    "Lời đọc 65 đến 95 từ, kèm bản có chỉ dẫn giọng cho ElevenLabs",
    "Bảng cảnh ghi câu đọc nào đi với hình nào",
    "7 đến 10 prompt ảnh dọc 9:16, mỗi prompt một dòng",
    "Một prompt thumbnail có sẵn 1 đến 2 từ viết tay",
    "Caption 2 đến 5 câu và 8 đến 15 hashtag"
   ],
   "features": [
    {
     "t": "Chọn từ 5 nhóm tâm trạng",
     "d": "Cha mẹ, bạn bè và tình yêu, cô đơn và bình yên, triết lý, bài học sống. Mỗi nhóm có tông kể và bối cảnh riêng."
    },
    {
     "t": "Gợi ý 10 chủ đề",
     "d": "Mỗi chủ đề kèm một câu gợi cảm xúc, viết bằng đúng ngôn ngữ bạn chọn cho người xem."
    },
    {
     "t": "Viết lời đọc có cú chốt",
     "d": "Lời đi từ câu mở, tình huống quen thuộc, đến một cách nhìn khác và dừng ở câu cuối đáng nhớ."
    },
    {
     "t": "Giữ một phong cách vẽ",
     "d": "Mỗi prompt ảnh đều ghi lại đủ nét vẽ, bảng màu và không khí, nên tạo riêng từng ảnh vẫn cùng một kiểu."
    },
    {
     "t": "Thiết kế thumbnail tối giản",
     "d": "Một biểu tượng, một người nhỏ trong khung rộng và một từ viết tay, chừa nhiều khoảng trống cho dễ nhìn trên điện thoại."
    }
   ],
   "steps": [
    {
     "t": "Chọn ngôn ngữ và tâm trạng",
     "d": "Trả lời gọn, ví dụ “tiếng Việt, 1” cho nhóm cha mẹ."
    },
    {
     "t": "Chọn chủ đề",
     "d": "Chọn một số từ 1 đến 10, hoặc gõ thẳng chủ đề của bạn."
    },
    {
     "t": "Nhận gói sản xuất",
     "d": "Skill trả đủ 10 phần trong một lượt, prompt ảnh và prompt thumbnail nằm trong khối riêng để chép."
    },
    {
     "t": "Tạo ảnh, giọng và dựng",
     "d": "Bạn tạo ảnh từ prompt, tạo giọng đọc, chọn nhạc rồi ghép theo bảng cảnh."
    }
   ],
   "need": [
    {
     "t": "Công cụ tạo ảnh AI",
     "d": "Mỗi video cần 7 đến 10 ảnh dọc và một thumbnail."
    },
    {
     "t": "ElevenLabs hoặc giọng thu tay",
     "d": "Bản lời có chỉ dẫn viết cho ElevenLabs. Tự thu giọng thì dùng bản sạch."
    },
    {
     "t": "Phần mềm dựng video",
     "d": "Dùng để ghép ảnh, giọng đọc, nhạc và thêm chuyển động nhẹ."
    }
   ],
   "setup": [],
   "platforms": [
    "claude",
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Trên Codex và Antigravity, bạn có thể nhờ AI vẽ ảnh từ prompt; trên Claude, bạn mang prompt sang công cụ tạo ảnh khác.",
   "prompts": [
    "Bắt đầu làm video tâm trạng, ngôn ngữ tiếng Việt.",
    "Tiếng Việt, nhóm cha mẹ, chủ đề: chiếc ghế trống trong bữa cơm tối.",
    "Làm gói video tiếng Anh về việc buông một người bạn cũ, dài khoảng 30 giây."
   ],
   "limits": [
    "Skill xuất lời và prompt. Ảnh, giọng đọc và video cuối là phần bạn làm bằng công cụ khác.",
    "Không gợi ý nhạc nền và không có prompt chuyển động cho ảnh.",
    "Chỉ làm đúng 5 nhóm tâm trạng. Đề tài kinh doanh, hài, thể thao, công nghệ nằm ngoài phạm vi.",
    "Công cụ tạo ảnh có thể viết sai dấu tiếng Việt trên thumbnail, khi đó nên tự chèn chữ."
   ],
   "audience": [
    "Chủ trang cảm xúc, chữa lành trên Facebook, TikTok",
    "Người làm reel không lộ mặt",
    "Người làm kênh podcast tâm sự"
   ],
   "tags": [
    "reel tâm trạng",
    "video hoài niệm",
    "video cảm xúc",
    "chữa lành",
    "kịch bản reel",
    "ElevenLabs"
   ],
   "image": "assets/skills/mood-to-video-package.webp"
  },
  {
   "slug": "village-girls-giant-tech-story",
   "name": "village-girls-giant-tech-story",
   "title": "Truyện 5 Cô Gái Làng Và Cỗ Máy Khổng Lồ",
   "kind": "skill",
   "groups": [
    "youtube"
   ],
   "short": "Chọn 1 trong 30 tiêu đề, nhận storyboard JSON 8 đến 10 phút với 60 đến 75 cảnh có lời đọc và prompt ảnh.",
   "intro": [
    "Bạn muốn làm video truyện viễn tưởng dài trên YouTube mà nhân vật không đổi áo, đổi mặt giữa các cảnh. Skill lo phần chữ cho một ngách cụ thể: năm cô gái làng Nam Á tìm thấy robot, xe tăng, rồng máy hoặc tàu vũ trụ khổng lồ.",
    "Năm nhân vật có tên, tuổi, vai trò và màu áo cố định, được tả lại đủ trong mọi prompt ảnh. Storyboard có 60 đến 75 cảnh nối giờ liền nhau, mỗi cảnh tối đa 8 giây. Cảnh thiếu nhân vật, lệch giờ hay sai cấu trúc đều được sửa trước khi giao."
   ],
   "input": [
    "Một số trong 30 tiêu đề được gợi ý",
    "Hoặc tiêu đề của riêng bạn",
    "Ngôn ngữ lời đọc, mặc định tiếng Anh"
   ],
   "output": [
    "30 tiêu đề để chọn, mặc định tiếng Anh",
    "Một storyboard JSON dài 8 đến 10 phút",
    "60 đến 75 cảnh, mỗi cảnh có mốc giờ, lời đọc và prompt ảnh 16:9"
   ],
   "features": [
    {
     "t": "Gợi ý 30 tiêu đề",
     "d": "Đổi cỗ máy, địa điểm, mối nguy và cái kết giữa các tiêu đề, bạn chọn số hoặc tự viết tiêu đề khác."
    },
    {
     "t": "Cố định năm nhân vật",
     "d": "Trưởng nhóm, kỹ sư, thợ máy, trinh sát và người lập kế hoạch, mỗi người một màu áo và một phần việc trong truyện."
    },
    {
     "t": "Dựng cốt truyện có nhân quả",
     "d": "Truyện đi từ phát hiện, bí mật cổ xưa, sửa máy, mối đe dọa cả làng đến trận cuối và cái kết."
    },
    {
     "t": "Viết prompt đứng một mình",
     "d": "Mỗi prompt có đủ năm nhân vật, cảnh đang diễn ra, góc máy và ánh sáng, nên chép riêng vẫn dùng được."
    },
    {
     "t": "Xuất JSON đúng cấu trúc",
     "d": "Mỗi cảnh một dòng gồm bốn trường, tiện đưa vào bảng tính hoặc công cụ tạo ảnh hàng loạt."
    }
   ],
   "steps": [
    {
     "t": "Lấy danh sách tiêu đề",
     "d": "Yêu cầu gợi ý tiêu đề, skill trả 30 dòng rồi chờ bạn chọn."
    },
    {
     "t": "Chọn hoặc tự đặt",
     "d": "Trả lời bằng số, hoặc gõ tiêu đề riêng kèm ngôn ngữ lời đọc."
    },
    {
     "t": "Nhận storyboard",
     "d": "Skill trả nguyên khối JSON. Muốn nhận file thì nói “lưu thành file JSON”."
    },
    {
     "t": "Sửa nếu cần",
     "d": "Nêu đoạn muốn đổi, skill giữ tiêu đề và nhân vật rồi xuất lại cả storyboard."
    },
    {
     "t": "Tạo hình và dựng",
     "d": "Bạn tạo ảnh từ từng prompt, làm chuyển động, thu giọng đọc và ghép video."
    }
   ],
   "need": [
    {
     "t": "Công cụ tạo ảnh AI",
     "d": "Mỗi video cần 60 đến 75 ảnh, nên xem trước hạn mức gói của bạn."
    },
    {
     "t": "Công cụ làm video, giọng đọc và dựng",
     "d": "Skill không tạo clip hay âm thanh, bạn chọn công cụ mình quen."
    },
    {
     "t": "Python 3 trên máy",
     "d": "Dùng để dò lỗi storyboard khi chạy trên máy bạn. Tải miễn phí tại python.org."
    }
   ],
   "setup": [],
   "platforms": [
    "claude",
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Trên Codex và Antigravity, bạn có thể nhờ AI vẽ ảnh từ prompt; trên Claude, bạn mang prompt sang công cụ tạo ảnh khác.",
   "prompts": [
    "Gợi ý cho tôi 30 tiêu đề về năm cô gái làng và công nghệ khổng lồ.",
    "Tôi chọn số 7, lời đọc tiếng Việt, lưu storyboard thành file JSON.",
    "Dùng tiêu đề của tôi: 5 Village Girls Repair A Giant Mech Dragon In The Cave And Save The Village"
   ],
   "limits": [
    "Skill chỉ xuất tiêu đề và storyboard. Ảnh, clip, giọng đọc và video cuối là phần bạn làm bằng công cụ khác.",
    "Chỉ viết đúng một ngách với năm nhân vật cố định, không đổi sang nhóm nhân vật khác.",
    "Không có prompt chuyển động, thumbnail, mô tả hay thẻ tag.",
    "Mặt nhân vật vẫn có thể lệch giữa các ảnh, nên dùng công cụ nhận ảnh tham chiếu."
   ],
   "audience": [
    "Người làm kênh truyện AI cho khán giả quốc tế",
    "Người dựng phim AI cần storyboard dài",
    "Nhóm sản xuất tạo ảnh hàng loạt từ JSON"
   ],
   "tags": [
    "truyện AI",
    "storyboard JSON",
    "robot khổng lồ",
    "video viễn tưởng",
    "kịch bản YouTube",
    "village girls"
   ],
   "image": "assets/skills/village-girls-giant-tech-story.webp"
  },
  {
   "slug": "viral-stickman-engine",
   "name": "viral-stickman-engine",
   "title": "Video Người Que Kèm Prompt Chuyển Động",
   "kind": "skill",
   "groups": [
    "youtube"
   ],
   "short": "Chọn ngách và số phút, nhận bộ 7 file gồm lời đọc, prompt ảnh, prompt chuyển động và phần đăng YouTube.",
   "intro": [
    "Bạn có công cụ biến ảnh thành video và muốn làm phim người que có cử động, nhưng ngồi viết hàng trăm prompt thì nản. Cho skill biết chủ đề và số phút, nó tra tư liệu, viết lời đọc rồi soạn đủ prompt ảnh lẫn prompt chuyển động.",
    "Điểm riêng là mỗi ảnh có một prompt chuyển động đi cùng, và ngoại hình nhân vật, bối cảnh được viết lại đầy đủ trong từng prompt để các ảnh giống nhau. Bạn nhập số phút tùy ý. Cần nhiều biểu đồ nền trắng hoặc short dọc 30 đến 60 giây thì chọn Phim Tài Liệu Người Que."
   ],
   "input": [
    "Một chủ đề, hoặc một trong 6 ngách có sẵn",
    "Số phút của video"
   ],
   "output": [
    "File lời đọc sạch, không lẫn link hay chú thích nguồn",
    "Danh sách prompt ảnh có mốc thời gian, khoảng 3 đến 5 giây một ảnh",
    "Danh sách prompt chuyển động, số lượng bằng số ảnh",
    "Hai file chỉ có prompt để dán hàng loạt",
    "Tiêu đề, mô tả, thẻ tag, prompt thumbnail và bảng thống kê số lượng"
   ],
   "features": [
    {
     "t": "Tìm đề tài theo ngách",
     "d": "Chọn một trong 6 ngách như người cổ đại, vũ trụ, động vật. Skill tra tiêu đề gần đây rồi đưa 5 đề tài kèm lý do."
    },
    {
     "t": "Viết lời đọc có dẫn chứng",
     "d": "Lời đọc theo 8 nhịp kể, nêu tên nghiên cứu, địa điểm, con số, và cứ 30 đến 60 giây lại đặt một câu hỏi."
    },
    {
     "t": "Giữ nhân vật đồng nhất",
     "d": "Tóc, màu da, quần áo, đồ vật được chốt trước rồi viết lại nguyên văn trong mọi prompt có nhân vật đó."
    },
    {
     "t": "Ghép chuyển động theo ảnh",
     "d": "Mỗi ảnh có prompt tả máy quay và nhân vật di chuyển ra sao, thay đổi giữa đứng yên, đẩy vào, lia và bám theo."
    },
    {
     "t": "Xuất file dán hàng loạt",
     "d": "Mỗi prompt nằm trên một dòng, cách nhau một dòng trống, có file riêng cho ảnh và cho chuyển động."
    },
    {
     "t": "Soạn phần đăng YouTube",
     "d": "Có tiêu đề, mô tả, thẻ tag tối đa 500 ký tự và một prompt thumbnail ngang 16:9 kèm 1 đến 3 từ."
    }
   ],
   "steps": [
    {
     "t": "Chọn chủ đề",
     "d": "Đưa chủ đề có sẵn để đi thẳng vào việc, hoặc chọn ngách rồi chọn một trong 5 tiêu đề."
    },
    {
     "t": "Nhập số phút",
     "d": "Skill tính số từ theo tốc độ đọc 145 từ mỗi phút. Video 5 phút khoảng 725 từ."
    },
    {
     "t": "Nhận 7 file",
     "d": "Skill làm liền từ lời đọc đến thumbnail. Muốn duyệt từng phần thì nói trước khi nó bắt đầu."
    },
    {
     "t": "Tạo hình và dựng",
     "d": "Bạn dán prompt ảnh để tạo ảnh, dùng prompt chuyển động cho từng ảnh, rồi ghép với giọng đọc."
    }
   ],
   "need": [
    {
     "t": "Tìm kiếm web đang bật",
     "d": "Skill cần tra tiêu đề gần đây và tư liệu cho lời đọc."
    },
    {
     "t": "Công cụ tạo ảnh và tạo video từ ảnh",
     "d": "Mỗi 3 đến 5 giây video cần một ảnh và một clip, nên tính trước credit của công cụ bạn dùng."
    },
    {
     "t": "Giọng đọc và phần mềm dựng",
     "d": "Skill chỉ viết lời, bạn tự thu giọng và ghép video."
    },
    {
     "t": "Python 3 trên máy",
     "d": "Dùng để tách file prompt và đếm số lượng khi chạy trên máy bạn. Tải miễn phí tại python.org."
    }
   ],
   "setup": [],
   "platforms": [
    "claude",
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Trên Codex và Antigravity, bạn có thể nhờ AI vẽ ảnh từ prompt; trên Claude, bạn mang prompt sang công cụ tạo ảnh khác.",
   "prompts": [
    "Bắt đầu làm video người que, cho tôi chọn ngách trước.",
    "Làm video người que 5 phút, khung ngang 16:9, về cách người tiền sử sống qua mùa đông.",
    "Viết lại prompt chuyển động cho ảnh 10 đến 20, giữ nguyên lời đọc và prompt ảnh."
   ],
   "limits": [
    "Skill xuất file chữ. Ảnh, clip, giọng đọc và bản dựng cuối là phần bạn làm bằng công cụ khác.",
    "Prompt ảnh không ghi sẵn khung dọc hay ngang, bạn cần nói tỉ lệ ngay từ đầu.",
    "Độ dài tính theo 145 từ mỗi phút, lời đọc tiếng Việt nên đọc thử để đo lại.",
    "Nguồn tư liệu không nằm trong file giao, bạn cần thì yêu cầu AI liệt kê riêng."
   ],
   "audience": [
    "Người làm kênh YouTube hoạt hình người que",
    "Người đã có công cụ biến ảnh thành video",
    "Nhóm sản xuất cần file prompt chạy hàng loạt"
   ],
   "tags": [
    "người que",
    "stickman",
    "prompt chuyển động",
    "video giải thích",
    "kịch bản YouTube",
    "hoạt hình AI"
   ],
   "image": "assets/skills/viral-stickman-engine.webp"
  },
  {
   "slug": "dang-1-thoai-thumbnail",
   "name": "dang-1-thoai-thumbnail",
   "title": "Edit Video Nói Chuyện Kèm Thumbnail",
   "kind": "skill",
   "groups": [
    "video-edit"
   ],
   "short": "Đưa clip một người nói trước camera, nhận video dọc đã cắt gọn, có thẻ tiêu đề mở đầu và phụ đề chạy theo lời.",
   "intro": [
    "Bạn quay xong một clip nói chuyện, trong đó có đoạn ngập ngừng, câu vấp và mấy giây đếm ngược đầu máy. Skill nghe lời nói thành chữ, cắt các đoạn thừa, viết tiêu đề mở đầu theo nội dung rồi gắn phụ đề động.",
    "Dạng 1 là bản gọn nhất trong bộ bốn kiểu edit video nói chuyện: không zoom, không hình chèn giữa video. Cần nhiều hiệu ứng thì chọn Dạng 2, video hướng dẫn ít chữ có nhạc dẫn thì Dạng 3, xen bảng infographic nền trắng thì Dạng 4."
   ],
   "input": [
    "Một video một người nói trước camera",
    "Màu thương hiệu và logo nếu có"
   ],
   "output": [
    "Một file MP4 dọc 9:16, 1080×1920, hoặc tỉ lệ bạn yêu cầu",
    "Thẻ tiêu đề 2-3 giây ở đầu video",
    "Phụ đề động gắn sẵn trên hình",
    "Tiếng gốc giữ nguyên"
   ],
   "features": [
    {
     "t": "Cắt khoảng lặng, giữ nhịp thở",
     "d": "Chỉ bỏ quãng im đủ dài và chừa đệm quanh mỗi điểm cắt, nên câu nói không bị cụt đầu cụt đuôi."
    },
    {
     "t": "Bỏ từ đệm và câu vấp",
     "d": "Cắt “ừm”, “à”, đoạn đếm ngược đầu máy. Câu nói lại nhiều lần thì giữ bản tốt nhất."
    },
    {
     "t": "Viết tiêu đề mở đầu",
     "d": "Đọc hết lời nói rồi viết tiêu đề 4-9 từ, có một cụm tô màu nhấn, không chép lại câu chào."
    },
    {
     "t": "Chọn 1 trong 6 bố cục thẻ",
     "d": "Có bố cục riêng cho video bán hàng, series nhiều tập, câu hỏi, vlog đời thường, tên thương hiệu và studio."
    },
    {
     "t": "Phụ đề chạy theo từng cụm",
     "d": "Chữ trắng dày hiện 1-3 từ mỗi lần, khớp lời nói, nằm ở phần dưới khung hình để không che mặt."
    }
   ],
   "steps": [
    {
     "t": "Đưa video",
     "d": "Chép clip vào thư mục input của dự án, kèm màu thương hiệu hoặc logo nếu bạn muốn dùng."
    },
    {
     "t": "Gọi Dạng 1",
     "d": "Nói “edit Dạng 1 cho video này”, thêm yêu cầu về tỉ lệ khung hoặc màu chữ nếu có."
    },
    {
     "t": "Đợi dựng",
     "d": "AI tải font còn thiếu, cắt gọn, viết tiêu đề, gắn phụ đề và xuất file mà không cần bạn thao tác thêm."
    },
    {
     "t": "Xem và sửa",
     "d": "Mở file trong thư mục output, đọc lại tiêu đề và phụ đề, chỗ nào chưa ưng thì nhắn AI sửa."
    }
   ],
   "need": [
    {
     "t": "Claude Code, Codex hoặc Antigravity",
     "d": "Cài trên máy tính Windows, macOS hoặc Linux. AI cần quyền đọc file và chạy lệnh trong thư mục dự án."
    },
    {
     "t": "Node.js 22.19 trở lên và bộ hyperframes",
     "d": "Đều miễn phí. hyperframes dựng chữ động và đồ họa, phải cài riêng vì không nằm trong file ZIP."
    },
    {
     "t": "Python 3.10 trở lên và ffmpeg",
     "d": "Miễn phí. Dùng để nghe lời nói thành chữ, cắt và xuất video ngay trên máy. Không bắt buộc card đồ họa rời."
    }
   ],
   "setup": [
    "Cài Node.js 22.19 trở lên tại nodejs.org và Python 3.10 trở lên tại python.org.",
    "Mở Terminal, chạy lệnh `npx skills add heygen-com/hyperframes` rồi chọn nhóm Core Skills.",
    "Mở thư mục dự án trong ứng dụng AI và nói: “Cài môi trường cho skill Dạng 1”. AI dò máy, cài ffmpeg, Whisper và các thư viện còn thiếu, gặp bước cần quyền hệ thống thì hỏi bạn."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Claude bản web không chạy được phần mềm dựng video trên máy bạn nên không dùng được skill này.",
   "prompts": [
    "Edit Dạng 1 cho video input/chia-se-kinh-nghiem.mp4, chữ nhấn màu vàng.",
    "Làm short talking-head đơn giản mà chuyên nghiệp từ clip này, thẻ mở đầu kiểu series, ghi tập 3.",
    "Edit Dạng 1 cho clip bán hàng này, giữ khung 9:16, tiêu đề mở đầu nói về lỗi chọn size giày."
   ],
   "limits": [
    "Không có zoom, hình minh họa, hiệu ứng tiếng hay nhạc nền tự thêm.",
    "Thumbnail ở đây là thẻ tiêu đề nằm trong video, skill không xuất ảnh bìa riêng.",
    "Tên riêng và từ tiếng Anh có thể bị nghe sai, bạn nên đọc lại phụ đề trước khi đăng.",
    "Clip lẫn nhiều tạp âm sẽ khó tách khoảng lặng, có thể còn sót đoạn thừa."
   ],
   "audience": [
    "Người quay video chia sẻ hằng ngày bằng điện thoại",
    "Chủ shop tự nói về sản phẩm trước camera",
    "Người mới làm kênh, cần một kiểu edit gọn"
   ],
   "tags": [
    "edit video nói chuyện",
    "talking head",
    "cắt khoảng lặng",
    "phụ đề động",
    "thumbnail mở đầu"
   ],
   "image": "assets/skills/dang-1-thoai-thumbnail.webp"
  },
  {
   "slug": "dang-2-hieu-ung-cao-cap",
   "name": "dang-2-hieu-ung-cao-cap",
   "title": "Edit Video Nói Chuyện Nhiều Hiệu Ứng",
   "kind": "skill",
   "groups": [
    "video-edit"
   ],
   "short": "Biến clip nói chuyện thành video có zoom theo giọng, hoạt họa minh họa, hiệu ứng tiếng và cảnh so sánh trước sau.",
   "intro": [
    "Clip chỉ có một khuôn mặt nói từ đầu đến cuối dễ đơn điệu, còn tự thêm hoạt họa thì phải canh từng giây. Skill cắt gọn clip, gắn thẻ mở đầu và phụ đề như Dạng 1, rồi thêm 7 lớp hiệu ứng theo lời đang nói.",
    "Các hiệu ứng lớn cách nhau ít nhất 6 giây và chiếm khoảng 40% video trở xuống, đoạn kể chuyện được để yên. Chọn Dạng 2 khi bạn muốn video nhiều chuyển động. Muốn gọn thì Dạng 1, ít hiệu ứng có nhạc dẫn thì Dạng 3, bảng trắng toàn màn hình thì Dạng 4."
   ],
   "input": [
    "Một video một người nói trước camera",
    "Màu thương hiệu nếu có",
    "Ảnh nền hoặc slide riêng nếu muốn dùng thay ảnh AI tìm"
   ],
   "output": [
    "Một file MP4 đã gắn đủ hình, chữ và tiếng",
    "Thẻ tiêu đề 2-3 giây ở đầu video",
    "Phụ đề động và từ khóa nhấn 2 màu",
    "Hoạt họa minh họa và hiệu ứng tiếng theo từng cảnh"
   ],
   "features": [
    {
     "t": "Zoom theo giọng nói",
     "d": "Khung hình tiến nhẹ khi giọng lên cao hoặc sang ý mới, hết đoạn nhấn thì lùi về như cũ."
    },
    {
     "t": "Dựng hoạt họa minh họa",
     "d": "Các bước hiện dần, đường nối vẽ chạy, icon nảy theo điều bạn đang nói, đặt dưới cằm để không che mặt."
    },
    {
     "t": "Thu mặt vào khung nhỏ",
     "d": "Khi hình minh họa lớn chạy, khuôn mặt thu vào ô tròn hoặc vuông khoảng 5-6 giây, tối đa một lần mỗi video."
    },
    {
     "t": "Tạo cảnh so sánh",
     "d": "Gặp ý “cách cũ, cách mới” thì dựng một trong 3 kiểu: trước và sau, thẻ VS, hoặc hai bên song song."
    },
    {
     "t": "Nhấn từ khóa 2 màu",
     "d": "Từ đáng nhớ hiện to hơn phụ đề, theo màu thương hiệu. Phụ đề tạm ẩn khi hiệu ứng lớn đang chạy."
    },
    {
     "t": "Khớp hiệu ứng tiếng",
     "d": "Tiếng whoosh, pop, tick rơi đúng lúc hình xuất hiện, lấy từ kho âm thanh miễn phí cho mục đích thương mại."
    }
   ],
   "steps": [
    {
     "t": "Đưa video",
     "d": "Chép clip vào thư mục input, gửi kèm mã màu thương hiệu, ảnh hoặc slide bạn muốn xuất hiện."
    },
    {
     "t": "Gọi Dạng 2",
     "d": "Nói “edit Dạng 2 cho video này”, chỉ rõ đoạn nào cần minh họa hoặc so sánh nếu bạn đã có ý."
    },
    {
     "t": "Đợi dựng",
     "d": "AI tải font, icon, tiếng và ảnh còn thiếu, cắt gọn video rồi dựng từng lớp hiệu ứng."
    },
    {
     "t": "Xem và sửa",
     "d": "Mở file trong thư mục output, ghi mốc giây của chỗ cần bớt hoặc đổi hiệu ứng để AI dựng lại."
    }
   ],
   "need": [
    {
     "t": "Claude Code, Codex hoặc Antigravity",
     "d": "Cài trên máy tính Windows, macOS hoặc Linux. AI cần quyền đọc file và chạy lệnh trong thư mục dự án."
    },
    {
     "t": "Node.js 22.19 trở lên và bộ hyperframes",
     "d": "Đều miễn phí. hyperframes dựng chữ động và đồ họa, phải cài riêng vì không nằm trong file ZIP."
    },
    {
     "t": "Python 3.10 trở lên và ffmpeg",
     "d": "Miễn phí. Dùng để nghe lời nói thành chữ, cắt và xuất video ngay trên máy. Không bắt buộc card đồ họa rời."
    },
    {
     "t": "Khóa API Pexels hoặc Unsplash (tùy chọn)",
     "d": "Tài khoản miễn phí, cần khi bạn muốn AI tự tìm ảnh minh họa. Có sẵn ảnh riêng thì bỏ qua."
    }
   ],
   "setup": [
    "Cài Node.js 22.19 trở lên tại nodejs.org và Python 3.10 trở lên tại python.org.",
    "Mở Terminal, chạy lệnh `npx skills add heygen-com/hyperframes` rồi chọn nhóm Core Skills.",
    "Mở thư mục dự án trong ứng dụng AI và nói: “Cài môi trường cho skill Dạng 2”. AI dò máy, cài ffmpeg, Whisper và các thư viện còn thiếu, gặp bước cần quyền hệ thống thì hỏi bạn."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Claude bản web không chạy được phần mềm dựng video trên máy bạn nên không dùng được skill này.",
   "prompts": [
    "Edit Dạng 2 cho video input/ban-hang-online.mp4, màu thương hiệu cam và trắng.",
    "Làm video talking-head nhiều hiệu ứng từ clip này, đoạn nói về cách cũ và cách mới thì dựng cảnh so sánh.",
    "Edit Dạng 2 cho clip này, dùng ảnh sản phẩm trong thư mục assets làm hình minh họa, bớt hiệu ứng tiếng."
   ],
   "limits": [
    "Dựng nhiều lớp nên lâu hơn Dạng 1, máy yếu sẽ phải chờ.",
    "Hợp với video một người, mặt rõ. Mặt bị che hoặc quay nghiêng nhiều thì vị trí hình chèn dễ lệch.",
    "Cảnh so sánh chỉ có khi lời nói thật sự có hai vế để so.",
    "Không tự tải nhạc trend có bản quyền, bạn phải đưa file nhạc mình có quyền dùng."
   ],
   "audience": [
    "Nhà sáng tạo làm kênh kiến thức, kinh doanh",
    "Người bán khóa học cần video quảng bá",
    "Editor nhận dựng video nói chuyện cho khách"
   ],
   "tags": [
    "edit video nói chuyện",
    "hiệu ứng video",
    "motion graphics",
    "zoom theo giọng nói",
    "so sánh trước sau"
   ],
   "image": "assets/skills/dang-2-hieu-ung-cao-cap.webp"
  },
  {
   "slug": "dang-3-huong-dan-toi-gian",
   "name": "dang-3-huong-dan-toi-gian",
   "title": "Edit Video Hướng Dẫn Tối Giản",
   "kind": "skill",
   "groups": [
    "video-edit",
    "edu"
   ],
   "short": "Dựng clip hướng dẫn thành video khung sạch: tiêu đề trắng lớn, từng ý chính hiện dần, nhạc nền và zoom rất nhẹ.",
   "intro": [
    "Bạn dạy yoga, tập gym hay tư vấn nghề, và muốn người xem chú ý vào bài hướng dẫn. Skill cắt gọn clip, đặt một tiêu đề trắng lớn phía trên khung, cho từng ý chính hiện theo lời nói và chèn câu mời nhắn tin ở chỗ hợp lý.",
    "Clip có lời thì nhạc tự hạ nhỏ để nghe rõ giọng, clip không lời thì nhạc mở to để dẫn cảm xúc. Chọn Dạng 3 khi muốn ít chuyển động. Cần phụ đề chạy theo lời thì Dạng 1, nhiều hiệu ứng thì Dạng 2, có sơ đồ và số liệu thì Dạng 4."
   ],
   "input": [
    "Một video hướng dẫn, có lời hoặc không lời",
    "Câu mời hành động bạn hay dùng nếu có",
    "File nhạc riêng nếu có"
   ],
   "output": [
    "Một file MP4 đã ghép chữ và nhạc",
    "Tiêu đề trắng lớn hiện suốt video hoặc vài giây đầu",
    "Chữ tóm tắt từng bước hoặc từng ý",
    "Dòng mời hành động dưới tiêu đề hoặc ở cuối video"
   ],
   "features": [
    {
     "t": "Viết tiêu đề bám khung",
     "d": "Rút câu đáng chú ý nhất thành tiêu đề khoảng 2 dòng, mặc định hiện suốt video, bạn có thể cho ẩn sau vài giây."
    },
    {
     "t": "Chia ý theo lời nói",
     "d": "Tự tách nội dung thành các bước hoặc các ý, mỗi ý một câu ngắn. Video không theo trình tự thì không đánh số."
    },
    {
     "t": "Tự chỉnh âm lượng nhạc",
     "d": "Nhận biết clip có lời hay không để chọn mức nhạc, giọng nói luôn nổi hơn nhạc nền."
    },
    {
     "t": "Chèn lời mời nhẹ",
     "d": "Đặt câu mời nhắn tin thành dòng nhỏ dưới tiêu đề hoặc lời khuyên cuối video, dùng câu của bạn nếu bạn đưa."
    },
    {
     "t": "Zoom tại chỗ chuyển ý",
     "d": "Khung hình chỉ nhích nhẹ khi sang ý mới, không zoom giữa câu đang nói."
    }
   ],
   "steps": [
    {
     "t": "Đưa video",
     "d": "Chép clip vào thư mục input, gửi kèm câu mời hành động và file nhạc nếu bạn đã có."
    },
    {
     "t": "Gọi Dạng 3",
     "d": "Nói “edit Dạng 3 cho video này”, chọn tiêu đề hiện suốt video hay chỉ vài giây đầu."
    },
    {
     "t": "Đợi dựng",
     "d": "AI tìm nhạc không lời miễn phí nếu bạn chưa đưa, cắt gọn, chia ý, viết chữ và xuất file."
    },
    {
     "t": "Đọc lại câu mời",
     "d": "Mở file trong thư mục output, xem tiêu đề và câu mời có đúng dịch vụ của bạn không rồi mới đăng."
    }
   ],
   "need": [
    {
     "t": "Claude Code, Codex hoặc Antigravity",
     "d": "Cài trên máy tính Windows, macOS hoặc Linux. AI cần quyền đọc file và chạy lệnh trong thư mục dự án."
    },
    {
     "t": "Node.js 22.19 trở lên và bộ hyperframes",
     "d": "Đều miễn phí. hyperframes dựng chữ động và đồ họa, phải cài riêng vì không nằm trong file ZIP."
    },
    {
     "t": "Python 3.10 trở lên và ffmpeg",
     "d": "Miễn phí. Dùng để nghe lời nói thành chữ, cắt và xuất video ngay trên máy. Không bắt buộc card đồ họa rời."
    }
   ],
   "setup": [
    "Cài Node.js 22.19 trở lên tại nodejs.org và Python 3.10 trở lên tại python.org.",
    "Mở Terminal, chạy lệnh `npx skills add heygen-com/hyperframes` rồi chọn nhóm Core Skills.",
    "Mở thư mục dự án trong ứng dụng AI và nói: “Cài môi trường cho skill Dạng 3”. AI dò máy, cài ffmpeg, Whisper và các thư viện còn thiếu, gặp bước cần quyền hệ thống thì hỏi bạn."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Claude bản web không chạy được phần mềm dựng video trên máy bạn nên không dùng được skill này.",
   "prompts": [
    "Edit Dạng 3 cho video input/bai-tap-lung.mp4, câu mời là “Nhắn mình để nhận lịch tập 7 ngày”.",
    "Làm video hướng dẫn tối giản từ clip không lời này, tìm nhạc nhẹ, tiêu đề hiện suốt video.",
    "Edit Dạng 3 cho clip coach này, tiêu đề chỉ hiện 5 giây đầu, dùng nhạc trong assets/music/nen.mp3."
   ],
   "limits": [
    "Không có phụ đề chạy từng từ theo lời, trên hình chỉ có tiêu đề và chữ tóm tắt ý.",
    "Không có hiệu ứng tiếng, hình minh họa, cảnh so sánh hay thẻ thumbnail mở đầu.",
    "Clip không lời thì AI thiếu căn cứ để chia ý, bạn nên gửi kèm nội dung từng bước.",
    "Không tự tải nhạc trend có bản quyền, bạn phải đưa file nhạc mình có quyền dùng."
   ],
   "audience": [
    "Coach, huấn luyện viên thể hình, giáo viên yoga",
    "Chuyên gia tư vấn làm video chia sẻ nghề",
    "Giảng viên cắt bài dạy thành clip ngắn"
   ],
   "tags": [
    "video hướng dẫn",
    "video coach",
    "edit tối giản",
    "chèn nhạc nền",
    "tiêu đề video"
   ],
   "image": "assets/skills/dang-3-huong-dan-toi-gian.webp"
  },
  {
   "slug": "dang-4-infographic-trang",
   "name": "dang-4-infographic-trang",
   "title": "Video Nói Chuyện Xen Infographic Trắng",
   "kind": "skill",
   "groups": [
    "video-edit",
    "edu"
   ],
   "short": "Xen vào clip nói chuyện các bảng infographic nền trắng toàn màn hình: thẻ so sánh, sơ đồ bước, danh sách, số liệu.",
   "intro": [
    "Bạn giải thích một việc có nhiều bước hay so sánh hai cách làm, người xem nghe mà khó hình dung. Skill đọc lời nói, chọn đoạn đáng minh họa rồi xen vào đó một bảng infographic nền trắng toàn màn hình, có icon, mũi tên và chữ hiện dần.",
    "Có 6 loại bảng để AI chọn theo nội dung, mỗi bảng trong cùng video có bố cục khác nhau. Chọn Dạng 4 khi nội dung nhiều sơ đồ, số liệu. Muốn hình chèn cùng khung với mặt thì Dạng 2, chỉ cần phụ đề thì Dạng 1, tối giản có nhạc thì Dạng 3."
   ],
   "input": [
    "Một video một người nói trước camera",
    "Hai màu thương hiệu nếu có, không có thì dùng đỏ và xanh navy",
    "Ảnh hoặc clip minh họa riêng nếu có"
   ],
   "output": [
    "Một file MP4 xen kẽ người nói và infographic",
    "Thẻ tiêu đề mở đầu và phụ đề động",
    "Hiệu ứng tiếng khi bảng bật lên và khi chữ chạy",
    "Màu hình đã chỉnh sáng, nét và bớt nhiễu"
   ],
   "features": [
    {
     "t": "Tự thiết kế infographic",
     "d": "Chọn giữa tiêu đề lớn, thẻ VS, sơ đồ bước, danh sách, số liệu và trích dẫn cho hợp đoạn đang nói."
    },
    {
     "t": "Đổi bố cục từng bảng",
     "d": "Bố cục, icon, màu nhấn và thứ tự hiện chữ thay đổi giữa các bảng, tránh lặp một mẫu trong video."
    },
    {
     "t": "Zoom theo cảm xúc",
     "d": "Đoạn có mặt người được đẩy khung rõ hơn ở lúc cao trào, nhịp nhanh hơn kiểu tối giản của Dạng 3."
    },
    {
     "t": "Chỉnh màu và làm nét",
     "d": "Áp sẵn một bộ màu: sáng nhẹ, tăng tương phản, làm dịu da, giảm nhiễu. Bạn không phải chọn thông số."
    },
    {
     "t": "Cắt gọn trước khi dựng",
     "d": "Bỏ khoảng lặng, từ đệm, câu vấp trước, sau đó mới canh thời điểm từng bảng theo bản đã cắt."
    },
    {
     "t": "Chèn cảnh minh họa",
     "d": "Chỗ nào bảng cần thêm hình thì ghép ảnh hoặc clip liên quan, dùng file của bạn hoặc ảnh miễn phí."
    }
   ],
   "steps": [
    {
     "t": "Đưa video",
     "d": "Chép clip vào thư mục input, gửi kèm hai màu thương hiệu và số liệu cần hiện đúng."
    },
    {
     "t": "Gọi Dạng 4",
     "d": "Nói “edit Dạng 4 cho video này”, chỉ ra đoạn muốn có sơ đồ hoặc bảng so sánh nếu bạn đã có ý."
    },
    {
     "t": "Đợi dựng",
     "d": "AI tải icon, font, tiếng còn thiếu, cắt gọn, thiết kế từng bảng, ghép vào video và chỉnh màu."
    },
    {
     "t": "Xem từng bảng",
     "d": "Mở file trong thư mục output, đọc lại chữ và số trên infographic, sai chỗ nào nhắn AI sửa chỗ đó."
    }
   ],
   "need": [
    {
     "t": "Claude Code, Codex hoặc Antigravity",
     "d": "Cài trên máy tính Windows, macOS hoặc Linux. AI cần quyền đọc file và chạy lệnh trong thư mục dự án."
    },
    {
     "t": "Node.js 22.19 trở lên và bộ hyperframes",
     "d": "Đều miễn phí. hyperframes dựng chữ động và đồ họa, phải cài riêng vì không nằm trong file ZIP."
    },
    {
     "t": "Python 3.10 trở lên và ffmpeg",
     "d": "Miễn phí. Dùng để nghe lời nói thành chữ, cắt và xuất video ngay trên máy. Không bắt buộc card đồ họa rời."
    },
    {
     "t": "Khóa API Pexels hoặc Unsplash (tùy chọn)",
     "d": "Tài khoản miễn phí, cần khi bạn muốn AI tự tìm ảnh minh họa. Có sẵn ảnh riêng thì bỏ qua."
    }
   ],
   "setup": [
    "Cài Node.js 22.19 trở lên tại nodejs.org và Python 3.10 trở lên tại python.org.",
    "Mở Terminal, chạy lệnh `npx skills add heygen-com/hyperframes` rồi chọn nhóm Core Skills.",
    "Mở thư mục dự án trong ứng dụng AI và nói: “Cài môi trường cho skill Dạng 4”. AI dò máy, cài ffmpeg, Whisper và các thư viện còn thiếu, gặp bước cần quyền hệ thống thì hỏi bạn."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Claude bản web không chạy được phần mềm dựng video trên máy bạn nên không dùng được skill này.",
   "prompts": [
    "Edit Dạng 4 cho video input/quy-trinh-lam-video.mp4, hai màu xanh lá và đen.",
    "Làm video có lớp phủ infographic trắng từ clip này, đoạn so sánh thủ công với dùng AI thì làm thẻ VS.",
    "Edit Dạng 4 cho clip này, ba bước đăng ký thì làm sơ đồ có icon, số liệu thì lên bảng riêng."
   ],
   "limits": [
    "Khi infographic hiện, bảng che kín khuôn mặt người nói.",
    "Số liệu lấy từ lời bạn nói, nói nhầm hoặc nghe sai thì bảng cũng sai.",
    "Bộ màu giúp hình 1080p nhìn nét hơn, không biến thành 4K.",
    "Clip kể chuyện, ít ý để vẽ thành bảng thì nên dùng Dạng 1 hoặc Dạng 3."
   ],
   "audience": [
    "Người làm kênh tài chính, công nghệ, kiến thức",
    "Giảng viên giải thích nội dung nhiều bước",
    "Doanh nghiệp làm video giới thiệu dịch vụ"
   ],
   "tags": [
    "infographic video",
    "talking head",
    "video nền trắng",
    "sơ đồ bước",
    "video so sánh"
   ],
   "image": "assets/skills/dang-4-infographic-trang.webp"
  },
  {
   "slug": "cap-do-1-khung-don",
   "name": "cap-do-1-khung-don",
   "title": "Cắt Video Dài Thành Nhiều Short",
   "kind": "skill",
   "groups": [
    "youtube",
    "video-edit"
   ],
   "short": "Đưa một video dài có một người nói, nhận nhiều short dọc 9:16 bám theo mặt, có thẻ mở đầu và phụ đề động.",
   "intro": [
    "Bạn có bài giảng hoặc buổi chia sẻ dài và muốn lấy short đăng dần. Skill nghe hết video, chấm điểm từng đoạn, chọn những đoạn có ý hay và đủ mở, thân, kết rồi cắt thành từng file dọc riêng.",
    "Khung dọc di chuyển theo khuôn mặt nên người nói không bị trôi khỏi hình. Cấp độ 1 dành cho video một người nói. Podcast hai người trò chuyện thì dùng Cấp độ 2, còn clip ngắn chỉ cần edit thành một video thì chọn bộ Dạng 1 đến Dạng 4."
   ],
   "input": [
    "Một video dài có một người nói",
    "Số lượng và độ dài short mong muốn nếu có",
    "Mô tả đoạn muốn ưu tiên nếu có"
   ],
   "output": [
    "Nhiều file MP4 dọc 9:16, thường 5-8 short nếu bạn không nêu số lượng",
    "Tên file đánh số theo điểm từ cao xuống thấp",
    "Mỗi short có thẻ tiêu đề mở đầu và phụ đề động"
   ],
   "features": [
    {
     "t": "Chấm điểm từng đoạn",
     "d": "So các đoạn theo lượng ý hay, câu chốt và độ đủ ý, rồi lấy những đoạn điểm cao không trùng nhau."
    },
    {
     "t": "Tìm đoạn theo mô tả",
     "d": "Bạn nói “đoạn nói về giá cả”, skill dò lời thoại theo nghĩa và ưu tiên đúng đoạn đó."
    },
    {
     "t": "Khung dọc bám mặt",
     "d": "Tính vị trí khuôn mặt suốt đoạn rồi dời khung cho mượt, giữ đủ đầu và mặt ở giữa hình."
    },
    {
     "t": "Chọn độ dài short",
     "d": "Có ba mức: dưới 30 giây, 30-60 giây, 60-90 giây, hoặc bạn tự đặt một con số khác."
    },
    {
     "t": "Hoàn thiện từng short",
     "d": "Mỗi đoạn được cắt khoảng lặng, bỏ câu vấp, viết tiêu đề 4-9 từ và gắn phụ đề khớp lời."
    }
   ],
   "steps": [
    {
     "t": "Đưa video dài",
     "d": "Chép file vào thư mục input của dự án, để nguyên bản ngang gốc cho khung còn chỗ di chuyển."
    },
    {
     "t": "Nêu yêu cầu",
     "d": "Nói “cắt video này thành short, Cấp độ 1”, thêm số lượng, độ dài hoặc chủ đề đoạn muốn lấy."
    },
    {
     "t": "Đợi cắt",
     "d": "AI nghe toàn bộ video, chọn đoạn, dời khung theo mặt rồi dựng lần lượt từng short."
    },
    {
     "t": "Chọn bài đăng",
     "d": "Mở thư mục output, xem từ file số 01 trở đi và giữ lại những short bạn muốn đăng."
    }
   ],
   "need": [
    {
     "t": "Claude Code, Codex hoặc Antigravity",
     "d": "Cài trên máy tính Windows, macOS hoặc Linux. AI cần quyền đọc file và chạy lệnh trong thư mục dự án."
    },
    {
     "t": "Node.js 22.19 trở lên và bộ hyperframes",
     "d": "Đều miễn phí. hyperframes dựng chữ động và đồ họa, phải cài riêng vì không nằm trong file ZIP."
    },
    {
     "t": "Python 3.10 trở lên và ffmpeg",
     "d": "Miễn phí. Dùng để nghe lời nói thành chữ, cắt và xuất video ngay trên máy. Không bắt buộc card đồ họa rời."
    }
   ],
   "setup": [
    "Cài Node.js 22.19 trở lên tại nodejs.org và Python 3.10 trở lên tại python.org.",
    "Mở Terminal, chạy lệnh `npx skills add heygen-com/hyperframes` rồi chọn nhóm Core Skills.",
    "Mở thư mục dự án trong ứng dụng AI và nói: “Cài môi trường cho skill Cấp độ 1”. AI dò máy, cài ffmpeg, Whisper và các thư viện còn thiếu, gặp bước cần quyền hệ thống thì hỏi bạn."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Claude bản web không chạy được phần mềm dựng video trên máy bạn nên không dùng được skill này.",
   "prompts": [
    "Cắt video dài input/bai-giang-marketing.mp4 thành short, Cấp độ 1, lấy 6 đoạn dài 30-60 giây.",
    "Tìm đoạn hay nhất trong video dài này, ưu tiên đoạn nói về giá cả, xuất 3 short dưới 30 giây.",
    "Cắt buổi chia sẻ này thành short theo Cấp độ 1, tiêu đề mở đầu kiểu series có số tập."
   ],
   "limits": [
    "Điểm chấm dựa trên lời nói, không đoán được short nào sẽ nhiều lượt xem.",
    "Video càng dài thì nghe và dựng càng lâu, nhất là máy không có card đồ họa rời.",
    "Cắt dọc từ khung ngang làm giảm độ nét, nên dùng file gốc 1080p trở lên.",
    "Video chủ yếu là màn hình, slide hoặc cảnh vật không hợp vì khung cần khuôn mặt để bám."
   ],
   "audience": [
    "Giảng viên có sẵn kho bài giảng dài",
    "Diễn giả muốn đăng lại buổi chia sẻ",
    "Chủ kênh YouTube cần nguồn Shorts",
    "Editor cắt short thuê cho khách"
   ],
   "tags": [
    "cắt video dài thành short",
    "youtube shorts",
    "reels",
    "khung dọc 9:16",
    "cắt bài giảng"
   ],
   "image": "assets/skills/cap-do-1-khung-don.webp"
  },
  {
   "slug": "cap-do-2-postcard-2-nguoi",
   "name": "cap-do-2-postcard-2-nguoi",
   "title": "Cắt Podcast 2 Người Thành Short",
   "kind": "skill",
   "groups": [
    "youtube",
    "video-edit"
   ],
   "short": "Cắt podcast hai người thành nhiều short dọc, tự đổi giữa một khung lớn và hai ô trên dưới theo người đang nói.",
   "intro": [
    "Podcast hai người quay ngang, đưa sang khung dọc thì thường mất một người. Skill chọn những đoạn hay trong buổi nói chuyện, xác định ai đang nói rồi dựng short có hai ô xếp trên dưới, mỗi ô bám một khuôn mặt.",
    "Một người nói dài thì khung lớn dành cho người đó, hai người hỏi đáp nhanh thì hiện cả hai ô để thấy phản ứng. Cấp độ 2 chỉ dành cho video hai người. Video một người nói thì dùng Cấp độ 1."
   ],
   "input": [
    "Một video dài có hai người nói chuyện, quay chung khung hoặc hai camera",
    "Mô tả đoạn muốn ưu tiên nếu có"
   ],
   "output": [
    "Nhiều file MP4 dọc 9:16, đánh số thứ tự",
    "Bố cục đổi giữa một khung và hai ô theo cuộc trò chuyện",
    "Mỗi short có thẻ tiêu đề mở đầu và phụ đề động"
   ],
   "features": [
    {
     "t": "Chọn đoạn đáng cắt",
     "d": "Chấm điểm theo ý hay, câu chốt và độ đủ ý, hoặc tìm đúng đoạn bạn tả như “đoạn tranh luận về giá”."
    },
    {
     "t": "Nhận ra người đang nói",
     "d": "So âm lượng với chuyển động môi của từng khuôn mặt, chạy ngay trên máy mà không cần thêm tài khoản."
    },
    {
     "t": "Đổi một khung, hai ô",
     "d": "Chuyển bố cục ở chỗ hết câu, có hiệu ứng mờ chồng ngắn hoặc phóng nhẹ để hình không giật."
    },
    {
     "t": "Bám mặt trong từng ô",
     "d": "Mỗi ô tự dời theo khuôn mặt của một người, giữ đủ phần đầu khi họ nghiêng hoặc nhích ghế."
    },
    {
     "t": "Đặt phụ đề giữa hai ô",
     "d": "Khi hiện cả hai người, phụ đề nằm ở vùng giữa để không che mặt ai."
    }
   ],
   "steps": [
    {
     "t": "Đưa podcast",
     "d": "Chép video vào thư mục input. Quay hai camera thì đưa cả hai file và nói rõ file nào là của ai."
    },
    {
     "t": "Nêu yêu cầu",
     "d": "Nói “cắt video podcast này thành short, Cấp độ 2”, thêm số lượng, độ dài hoặc chủ đề muốn lấy."
    },
    {
     "t": "Đợi dựng",
     "d": "AI nghe toàn bộ, chọn đoạn, gán người nói cho từng câu rồi dựng khung và phụ đề."
    },
    {
     "t": "Xem chỗ đổi khung",
     "d": "Mở thư mục output, xem khung có theo đúng người nói không, đoạn nào nhầm thì nhắn AI sửa."
    }
   ],
   "need": [
    {
     "t": "Claude Code, Codex hoặc Antigravity",
     "d": "Cài trên máy tính Windows, macOS hoặc Linux. AI cần quyền đọc file và chạy lệnh trong thư mục dự án."
    },
    {
     "t": "Node.js 22.19 trở lên và bộ hyperframes",
     "d": "Đều miễn phí. hyperframes dựng chữ động và đồ họa, phải cài riêng vì không nằm trong file ZIP."
    },
    {
     "t": "Python 3.10 trở lên và ffmpeg",
     "d": "Miễn phí. Dùng để nghe lời nói thành chữ, cắt và xuất video ngay trên máy. Không bắt buộc card đồ họa rời."
    },
    {
     "t": "Tài khoản Hugging Face (tùy chọn)",
     "d": "Miễn phí. Chỉ cần khi muốn dùng mô hình pyannote để tách người nói chính xác hơn, bạn phải tự chấp nhận điều khoản của mô hình."
    }
   ],
   "setup": [
    "Cài Node.js 22.19 trở lên tại nodejs.org và Python 3.10 trở lên tại python.org.",
    "Mở Terminal, chạy lệnh `npx skills add heygen-com/hyperframes` rồi chọn nhóm Core Skills.",
    "Mở thư mục dự án trong ứng dụng AI và nói: “Cài môi trường cho skill Cấp độ 2”. AI dò máy, cài ffmpeg, Whisper và các thư viện còn thiếu, gặp bước cần quyền hệ thống thì hỏi bạn."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Claude bản web không chạy được phần mềm dựng video trên máy bạn nên không dùng được skill này.",
   "prompts": [
    "Cắt podcast 2 người input/tap-12.mp4 thành short, Cấp độ 2, lấy 5 đoạn dưới 60 giây.",
    "Dùng khung postcard cho podcast này, ưu tiên đoạn hai người tranh luận về giá.",
    "Cắt buổi phỏng vấn này thành short theo Cấp độ 2, câu trả lời dài thì cho khách mời chiếm cả khung."
   ],
   "limits": [
    "Chỉ thiết kế cho hai người, podcast từ ba người trở lên không hợp.",
    "Cách nhận người nói mặc định cần hai người ngồi cố định, camera thấy rõ mặt. Che miệng bằng micro dễ bị nhầm.",
    "Hai người nói chồng lên nhau thì phụ đề và khung hình có thể gán sai người.",
    "Không có sóng âm thanh hay thanh tiến trình trên hình."
   ],
   "audience": [
    "Người làm podcast phỏng vấn",
    "Kênh talkshow có khách mời",
    "Editor cắt podcast thuê"
   ],
   "tags": [
    "cắt podcast",
    "podcast 2 người",
    "youtube shorts",
    "khung postcard",
    "chia đôi màn hình"
   ],
   "image": "assets/skills/cap-do-2-postcard-2-nguoi.webp"
  },
  {
   "slug": "multiclip-ghep-nhac-trend",
   "name": "multiclip-ghep-nhac-trend",
   "title": "Ghép Nhiều Clip Theo Nhịp Nhạc",
   "kind": "skill",
   "groups": [
    "video-edit"
   ],
   "short": "Đưa vài chục clip rời và một bài nhạc, nhận một video MP4 có điểm chuyển cảnh rơi đúng nhịp.",
   "intro": [
    "Bạn quay hàng chục clip ngắn về món ăn, chuyến đi hay sản phẩm và muốn ghép thành một video theo bài nhạc đang hot. Bỏ clip và nhạc vào thư mục, skill dò nhịp bài hát, lấy đoạn đẹp trong từng clip rồi cắt khớp vào nhịp.",
    "Skill đo cả độ mạnh nhẹ của bài nhạc để đặt clip ấn tượng nhất vào đoạn cao trào. Chọn skill này khi bạn đã có sẵn nhiều clip rời. Nếu chỉ có một video quay dài, dùng “Cắt Highlight Video Dài Theo Nhạc”, skill đó tự tìm cảnh giúp bạn."
   ],
   "input": [
    "Các clip video rời, tối đa vài chục file",
    "File nhạc bạn có quyền dùng",
    "File màu .cube nếu bạn có bộ màu riêng"
   ],
   "output": [
    "Một video MP4 ghép hoàn chỉnh, lưu trong thư mục output",
    "Khung dọc 9:16 nếu bạn yêu cầu, kể cả khi clip gốc quay ngang",
    "Nhạc đã trộn sẵn, giữ nhỏ tiếng gốc ở đoạn đáng nghe"
   ],
   "features": [
    {
     "t": "Cắt đúng nhịp nhạc",
     "d": "Mỗi điểm chuyển clip đặt vào một mốc nhịp mạnh, clip cần dài hơn thì kéo qua nhiều nhịp."
    },
    {
     "t": "Xếp clip theo cao trào",
     "d": "Mở đầu nhẹ, đoạn giữa dồn dập, clip đẹp nhất rơi vào điệp khúc hoặc đoạn drop, sau đó hạ nhịp để kết."
    },
    {
     "t": "Zoom giật theo nhịp",
     "d": "Phóng khung hình khoảng 7% trong một phần tư giây ở các nhịp mạnh, rồi trả về cỡ cũ."
    },
    {
     "t": "Phủ một tông màu",
     "d": "Chọn một trong các kiểu Cinematic, Golden Hour, Noir, Teal & Orange, hoặc dùng file .cube của bạn cho cả video."
    },
    {
     "t": "Chuyển ngang sang dọc",
     "d": "Khung 9:16 di chuyển theo khuôn mặt trong clip quay ngang, nhân vật không bị cắt nửa người."
    }
   ],
   "steps": [
    {
     "t": "Gom clip và nhạc",
     "d": "Bỏ clip vào thư mục input, bỏ file nhạc vào assets/music trong thư mục dự án."
    },
    {
     "t": "Nói yêu cầu",
     "d": "Cho biết khung ngang hay dọc, tông màu, có giữ tiếng gốc trong clip không."
    },
    {
     "t": "Skill phân tích và dựng",
     "d": "AI dò nhịp nhạc, xếp thứ tự clip, cắt ghép, chỉnh màu và trộn âm thanh."
    },
    {
     "t": "Xem và sửa",
     "d": "Mở file trong output, muốn đổi thứ tự clip hay bớt zoom thì nhắn để AI dựng lại."
    }
   ],
   "need": [
    {
     "t": "FFmpeg",
     "d": "Phần mềm miễn phí để cắt, ghép và xuất video."
    },
    {
     "t": "Python 3.10 trở lên",
     "d": "Miễn phí, dùng để dò nhịp nhạc và nhận diện khuôn mặt."
    },
    {
     "t": "File nhạc của bạn",
     "d": "Skill không tải hộ nhạc trend vì vướng bản quyền. Chưa có nhạc thì AI tìm bài miễn phí trên Pixabay."
    }
   ],
   "setup": [
    "Nói với AI: “Cài môi trường cho skill ghép clip theo nhạc”. AI dò máy rồi cài FFmpeg, Python và các thư viện còn thiếu.",
    "Bấm đồng ý khi máy hỏi quyền cài phần mềm.",
    "Muốn thêm chữ hoặc tiêu đề động trên video thì bảo AI cài thêm Node.js và skill hyperframes. Không cần chữ thì bỏ qua."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Bản Claude trên web không chạy được phần mềm dựng trên máy bạn nên không dùng được skill này.",
   "prompts": [
    "Ghép các clip trong thư mục input theo nhạc trong assets/music, xuất dọc 9:16 để đăng TikTok.",
    "Làm video bán hàng nhiều cảnh theo nhạc hot từ 15 clip quay áo khoác này, tông màu ấm, ít zoom giật.",
    "Làm video trend theo beat từ các clip đi Đà Lạt, tìm giúp tôi một bài nhạc miễn phí bản quyền."
   ],
   "limits": [
    "Nhạc trend bạn phải tự có file và tự chịu trách nhiệm bản quyền khi đăng.",
    "Bài nhạc nhịp mờ, ít trống thì điểm cắt khó rõ, nên chọn bài có tiết tấu dứt khoát.",
    "Clip mờ, rung hoặc thiếu sáng vẫn giữ nguyên lỗi đó, skill chỉ chỉnh màu.",
    "Skill hợp video chạy theo nhạc. Video nói chuyện cần giữ trọn câu thì không nên dùng."
   ],
   "audience": [
    "Chủ shop quay nhiều clip sản phẩm ngắn",
    "Người làm video du lịch, ẩm thực, thời trang",
    "Editor cần bản dựng theo nhạc để sửa tiếp"
   ],
   "tags": [
    "ghép clip theo nhạc",
    "video theo beat",
    "nhạc trend",
    "montage",
    "video TikTok"
   ],
   "image": "assets/skills/multiclip-ghep-nhac-trend.webp"
  },
  {
   "slug": "multiclip-1-video-highlight",
   "name": "multiclip-1-video-highlight",
   "title": "Cắt Highlight Video Dài Theo Nhạc",
   "kind": "skill",
   "groups": [
    "video-edit"
   ],
   "short": "Đưa một video quay dài và bài nhạc, nhận một video ngắn gồm các cảnh đẹp nhất, cắt khớp nhịp.",
   "intro": [
    "Bạn quay liền một mạch cảnh sản phẩm, hậu trường hoặc sự kiện và chưa cắt gì cả. Skill chia video đó thành từng đoạn theo điểm đổi cảnh, chọn những đoạn nét, đủ sáng, có chuyển động, rồi ghép lại theo nhạc thành video ngắn.",
    "Khi chọn cảnh, skill tránh lấy nhiều đoạn trông giống nhau và để dành đoạn đẹp nhất cho cao trào bài hát. Chọn skill này khi bạn chỉ có một video dài. Nếu đã có sẵn nhiều clip rời, dùng “Ghép Nhiều Clip Theo Nhịp Nhạc”."
   ],
   "input": [
    "Một video quay dài",
    "File nhạc bạn có quyền dùng",
    "Độ dài mong muốn: 15, 20, 30 giây hoặc trọn bài nhạc"
   ],
   "output": [
    "Một video highlight MP4, lưu trong thư mục output",
    "Khung dọc 9:16 nếu bạn yêu cầu, kể cả khi quay ngang",
    "Nhạc làm nền chính, tiếng gốc tắt hoặc để rất nhỏ"
   ],
   "features": [
    {
     "t": "Tự chia cảnh",
     "d": "Dò các điểm đổi cảnh trong video dài để tách thành những đoạn từ vài giây tới vài chục giây."
    },
    {
     "t": "Chấm điểm từng đoạn",
     "d": "Ưu tiên đoạn có chuyển động, hình nét, đủ sáng, và bỏ bớt những đoạn trùng góc quay."
    },
    {
     "t": "Chọn độ dài thành phẩm",
     "d": "Cố định 15, 20, 30 giây, dùng hết bài nhạc, hoặc để AI tự ước theo độ dài bài hát."
    },
    {
     "t": "Cắt khớp nhịp nhạc",
     "d": "Điểm chuyển cảnh rơi vào nhịp mạnh, kèm zoom giật khoảng 7% ở vài nhịp mạnh nhất."
    },
    {
     "t": "Chỉnh màu và khung dọc",
     "d": "Phủ một tông màu cho cả video, khung 9:16 chạy theo khuôn mặt khi cảnh có người."
    }
   ],
   "steps": [
    {
     "t": "Đưa video và nhạc",
     "d": "Bỏ video dài vào thư mục input, bỏ file nhạc vào assets/music trong thư mục dự án."
    },
    {
     "t": "Chọn độ dài",
     "d": "Nói số giây bạn cần. Không nói thì AI tự ước theo bài nhạc."
    },
    {
     "t": "Skill chọn cảnh và dựng",
     "d": "AI chia cảnh, chấm điểm, cắt theo nhịp, chỉnh màu và trộn âm thanh."
    },
    {
     "t": "Xem và đổi cảnh",
     "d": "Có cảnh chưa ưng thì nói mốc giây để AI thay bằng đoạn khác rồi xuất lại."
    }
   ],
   "need": [
    {
     "t": "FFmpeg",
     "d": "Phần mềm miễn phí để dò cảnh, cắt, ghép và xuất video."
    },
    {
     "t": "Python 3.10 trở lên",
     "d": "Miễn phí, dùng để dò nhịp nhạc và nhận diện khuôn mặt."
    },
    {
     "t": "File nhạc của bạn",
     "d": "Skill không tải hộ nhạc trend vì vướng bản quyền. Chưa có nhạc thì AI tìm bài miễn phí trên Pixabay."
    }
   ],
   "setup": [
    "Nói với AI: “Cài môi trường cho skill cắt highlight”. AI dò máy rồi cài FFmpeg, Python và các thư viện còn thiếu.",
    "Bấm đồng ý khi máy hỏi quyền cài phần mềm.",
    "Muốn thêm chữ hoặc tiêu đề động thì bảo AI cài thêm Node.js và skill hyperframes. Không cần chữ thì bỏ qua."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Bản Claude trên web không chạy được phần mềm dựng trên máy bạn nên không dùng được skill này.",
   "prompts": [
    "Cắt highlight từ video này ghép theo nhạc, dài 30 giây, khung dọc 9:16.",
    "Làm video bán hàng từ đoạn quay dài D:\\quay\\tui-xach.mp4 theo nhạc trong assets/music, dài 15 giây.",
    "AI tự cắt highlight từ video sự kiện của tôi, dùng trọn bài nhạc, tông màu Golden Hour."
   ],
   "limits": [
    "Skill chọn cảnh theo hình ảnh, không theo lời nói. Podcast, phỏng vấn cần giữ câu nói thì không hợp.",
    "Video chỉ có một góc máy đứng yên sẽ có ít cảnh để chọn, thành phẩm dễ bị lặp.",
    "Nhạc trend bạn phải tự có file và tự chịu trách nhiệm bản quyền khi đăng.",
    "AI có thể bỏ sót khoảnh khắc bạn thích. Nói trước mốc giây cần giữ thì chắc hơn."
   ],
   "audience": [
    "Chủ shop quay sản phẩm một lần liên tục",
    "Người quay sự kiện, hậu trường cần video tóm tắt",
    "Người làm nội dung có nhiều video dài chưa dùng"
   ],
   "tags": [
    "cắt highlight",
    "video highlight",
    "cắt video dài",
    "video theo nhạc",
    "video bán hàng"
   ],
   "image": "assets/skills/multiclip-1-video-highlight.webp"
  },
  {
   "slug": "viral-facebook-reel-maker",
   "name": "viral-facebook-reel-maker",
   "title": "Làm Reel Facebook, Có Sẵn Bộ Script",
   "kind": "skill",
   "groups": [
    "video-edit",
    "sales"
   ],
   "short": "Học cấu trúc từ kênh mẫu, dựng Reel 1080x1920 từ video của bạn, soạn caption và đặt lịch khi bạn duyệt.",
   "intro": [
    "Bạn có fanpage cần Reel đều đặn, có kho video và nhạc nhưng ngại dựng từng bài. Đưa link một kênh bạn muốn học, skill xem các bài của kênh đó làm chủ đề và mở đầu ra sao, rồi dựng Reel từ video của chính bạn.",
    "Skill kèm sẵn bốn script tạo thư mục, chọn video, dựng và soát file, chép vào máy là chạy. “Xây Kênh Facebook Reels Từ Kho Video” dựng ra cùng kiểu Reel nhưng hướng dẫn tiếng Việt gói trong một file, hợp khi bạn muốn tự đọc và sửa."
   ],
   "input": [
    "Link kênh Facebook muốn học theo và link fanpage của bạn",
    "Video gốc, nhạc nền, logo nếu có",
    "Nội dung chữ đã duyệt, hoặc nhờ AI viết nháp"
   ],
   "output": [
    "Reel MP4 1080x1920, 30 fps, mặc định 20 giây",
    "Ba ảnh xem trước tại 25%, 50% và 75% thời lượng",
    "Caption cho từng Reel",
    "File ghi video, nhạc nào đã dùng và lịch đăng"
   ],
   "features": [
    {
     "t": "Phân tích kênh mẫu",
     "d": "Ghi lại chủ đề, kiểu mở đầu, độ dài caption, nhịp đăng và số tương tác nhìn thấy, chỉ học cấu trúc."
    },
    {
     "t": "Chia sẵn kho tư liệu",
     "d": "Tạo 8 thư mục riêng cho video gốc, nhạc, logo, nội dung, thành phẩm, ảnh xem trước, nhật ký và phân tích."
    },
    {
     "t": "Chọn video ít dùng nhất",
     "d": "Sổ ghi số lần dùng của từng file, video chưa dùng được lấy trước rồi mới quay lại video cũ."
    },
    {
     "t": "Dựng chữ trên nền video",
     "d": "Tiêu đề và nội dung hiện cố định suốt video, chữ trắng, từ khóa vàng chanh, nền làm tối và chạy chậm."
    },
    {
     "t": "Đặt lịch lên fanpage",
     "d": "Mở Facebook hoặc Meta Business Suite, tải video, điền caption, chọn giờ trống. Mặc định 9 giờ và 20 giờ."
    }
   ],
   "steps": [
    {
     "t": "Khai báo thương hiệu",
     "d": "Đưa link kênh mẫu, link fanpage và nơi đặt thư mục làm việc."
    },
    {
     "t": "Bỏ tư liệu vào thư mục",
     "d": "AI tạo thư mục, bạn chép video, nhạc và logo vào đúng chỗ."
    },
    {
     "t": "Duyệt nội dung và Reel",
     "d": "Đọc chữ trên hình, caption và xem video. Muốn đổi phần nào thì AI chỉ sửa phần đó."
    },
    {
     "t": "Đăng hoặc đặt lịch",
     "d": "AI tóm tắt tên trang, ngày, giờ rồi dừng lại, bạn gõ “Duyệt” thì mới bấm."
    }
   ],
   "need": [
    {
     "t": "FFmpeg và FFprobe",
     "d": "Bộ phần mềm miễn phí để dựng video, cài một lần."
    },
    {
     "t": "Python 3.10 trở lên",
     "d": "Miễn phí, dùng để chạy các script của skill."
    },
    {
     "t": "Kho video và nhạc của bạn",
     "d": "Cần ít nhất một video và một file nhạc. Logo thì có cũng được."
    },
    {
     "t": "Fanpage và trình duyệt cho AI điều khiển",
     "d": "Chỉ cần khi muốn AI tải bài lên. Bạn tự đăng nhập Facebook, không gửi mật khẩu vào chat."
    }
   ],
   "setup": [
    "Nói với AI: “Cài FFmpeg và Python cho skill làm Reel”, bấm đồng ý khi máy hỏi quyền.",
    "Muốn đăng bài: kết nối trình duyệt với AI rồi tự đăng nhập Facebook trong trình duyệt đó."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Dựng video chạy được trên cả ba. Phần đăng bài cần nền tảng đang có quyền điều khiển trình duyệt.",
   "prompts": [
    "Thiết lập thư mục làm Reel cho thương hiệu Mộc An, kênh mẫu là [dán link], đăng lên fanpage [dán link].",
    "Làm Reel tiếp theo với nội dung này, giữ nguyên từng chữ: [dán nội dung].",
    "Đặt lịch Reel vừa duyệt lên fanpage vào giờ trống gần nhất."
   ],
   "limits": [
    "Chữ hiện cố định cả video, không có phụ đề chạy theo giọng nói.",
    "Script dựng dùng nhạc nền và bỏ tiếng gốc, nên không hợp video có người nói.",
    "Tiêu đề dài quá bốn dòng dễ đè xuống phần nội dung, nên viết ngắn.",
    "Hai skill làm Reel Facebook cho ra cùng kiểu video, chỉ cần cài một."
   ],
   "audience": [
    "Chủ fanpage cần Reel đều mỗi tuần",
    "Người quản lý nhiều thương hiệu, mỗi nơi một kho riêng",
    "Shop có sẵn nhiều video quay sản phẩm"
   ],
   "tags": [
    "reel facebook",
    "đặt lịch reel",
    "phân tích kênh mẫu",
    "video fanpage",
    "meta business suite"
   ],
   "image": "assets/skills/viral-facebook-reel-maker.webp"
  },
  {
   "slug": "edit-captioned-vertical-video",
   "name": "edit-captioned-vertical-video",
   "title": "Dựng Video Dọc Có Chữ, Nhạc, Logo",
   "kind": "skill",
   "groups": [
    "video-edit"
   ],
   "short": "Đưa video, nhạc và đoạn chữ của bạn, nhận video dọc MP4 1080x1920 có chữ cố định và logo.",
   "intro": [
    "Bạn đã có cảnh quay, bài nhạc và đoạn chữ muốn đưa lên hình, chỉ thiếu người dựng. Skill cắt video về khung 9:16, làm tối nền cho dễ đọc, xếp tiêu đề và nội dung lên trên, thêm nhạc rồi xuất MP4.",
    "Sau khi dựng, skill xem ba khung hình ở 25%, 50%, 75% thời lượng. Chữ tràn, logo che mặt hay nền quá sáng thì tự chỉnh rồi xuất lại. Skill chỉ lo khâu dựng. Cần học kênh mẫu và đặt lịch fanpage thì chọn “Làm Reel Facebook, Có Sẵn Bộ Script”."
   ],
   "input": [
    "Một hoặc nhiều video gốc",
    "File nhạc bạn có quyền dùng",
    "Tiêu đề, nội dung và các từ cần tô màu",
    "Logo nền trong suốt nếu muốn"
   ],
   "output": [
    "Video MP4 1080x1920, 30 fps, mặc định 20 giây",
    "Ba ảnh xem trước để duyệt nhanh",
    "File chữ .ass để chỉnh lại khi cần"
   ],
   "features": [
    {
     "t": "Đưa chữ lên hình",
     "d": "Tiêu đề lớn, nội dung nhỏ hơn, hiện cùng lúc suốt video, giữ đúng từng chữ bạn đã duyệt."
    },
    {
     "t": "Tô màu từ khóa",
     "d": "Chữ trắng, cụm từ bạn chọn chuyển vàng chanh, đổi được mã màu trong file cấu hình."
    },
    {
     "t": "Làm chậm và làm tối nền",
     "d": "Mặc định chạy nửa tốc độ, mờ và tối nhẹ, cảnh 10 giây kéo thành 20 giây."
    },
    {
     "t": "Cắt khung dọc không méo",
     "d": "Phóng video cho kín khung 9:16 rồi cắt phần thừa, hình không bị kéo giãn."
    },
    {
     "t": "Sửa đúng chỗ bạn nói",
     "d": "Đổi cỡ chữ, nhạc, logo hay độ tối thì chỉ phần đó thay đổi, các phần khác giữ như bản trước."
    }
   ],
   "steps": [
    {
     "t": "Đưa tư liệu",
     "d": "Gửi đường dẫn video, nhạc, logo và dán đoạn chữ cần hiện."
    },
    {
     "t": "Nói kiểu trình bày",
     "d": "Cho biết từ cần tô màu, thời lượng, độ nhanh chậm. Không nói thì dùng kiểu mặc định."
    },
    {
     "t": "Xem bản dựng",
     "d": "Mở video và ảnh xem trước, nhắn phần cần đổi để AI xuất lại."
    }
   ],
   "need": [
    {
     "t": "FFmpeg và FFprobe",
     "d": "Bộ phần mềm miễn phí để dựng video, cài một lần."
    },
    {
     "t": "Python 3.10 trở lên",
     "d": "Miễn phí, dùng để chạy script dựng kèm skill."
    },
    {
     "t": "Một file nhạc",
     "d": "Script cần có nhạc mới chạy. Muốn video im lặng thì để âm lượng nhạc bằng 0."
    },
    {
     "t": "Font có dấu tiếng Việt",
     "d": "Mặc định là Arial, có sẵn trên Windows và macOS. Muốn font khác thì cài vào máy trước."
    }
   ],
   "setup": [
    "Nói với AI: “Cài FFmpeg và Python cho skill dựng video dọc”, bấm đồng ý khi máy hỏi quyền."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Bản Claude trên web không chạy được phần mềm dựng trên máy bạn nên không dùng được skill này.",
   "prompts": [
    "Dựng video dọc từ D:\\quay\\quan-ca-phe.mp4, nhạc nen.mp3, giữ nguyên đoạn chữ này: [dán nội dung].",
    "Làm 5 video dọc từ 5 clip trong thư mục này, mỗi clip một đoạn chữ trong file noi-dung.txt.",
    "Sửa video vừa rồi: chữ to hơn, nền tối hơn, dời logo xuống dưới, còn lại giữ nguyên."
   ],
   "limits": [
    "Chữ đứng yên cả video. Skill không tự nghe lời nói để tạo phụ đề chạy theo.",
    "Script bỏ tiếng gốc và chỉ dùng nhạc, không hợp video có người nói.",
    "Đoạn chữ dài phải giảm cỡ, trên điện thoại sẽ khó đọc.",
    "Skill không viết chiến lược kênh và không đăng bài."
   ],
   "audience": [
    "Người làm video trích dẫn, mẹo ngắn",
    "Shop cần video dọc có chữ từ clip quay sẵn",
    "Editor phải ra nhiều video cùng một kiểu"
   ],
   "tags": [
    "video dọc",
    "chèn chữ vào video",
    "video 9:16",
    "chèn logo",
    "reel",
    "tiktok"
   ],
   "image": "assets/skills/edit-captioned-vertical-video.webp"
  },
  {
   "slug": "visual-secret-code-director",
   "name": "visual-secret-code-director",
   "title": "Biến Đổi Ảnh Với 252 Mã Hình Ảnh",
   "kind": "skill",
   "groups": [
    "image"
   ],
   "short": "Đưa một tấm ảnh, nhận 3 đến 5 phương án biến đổi kèm tỷ lệ khung, chọn số nào AI tạo ảnh theo số đó.",
   "intro": [
    "Bạn có một tấm ảnh sản phẩm hoặc chân dung trông bình thường, muốn làm mới mà chưa biết xin AI kiểu gì. Skill xem ảnh, chỉ ra điểm đang tốt và điểm nên sửa, rồi đưa 3 đến 5 phương án khác nhau về ý tưởng.",
    "Các phương án lấy từ danh mục 252 mã hình ảnh có mô tả tiếng Việt, chia đều thành 21 nhóm như góc máy, ánh sáng, bản vẽ kỹ thuật, poster, mặt cắt sản phẩm. Bạn chỉ cần trả lời một con số, AI tự viết prompt đầy đủ và tạo ảnh từ ảnh gốc."
   ],
   "input": [
    "Một tấm ảnh rõ chủ thể",
    "Mục đích dùng ảnh, nếu có: đăng Facebook, làm poster, ảnh bìa",
    "Chi tiết phải giữ: khuôn mặt, logo, chữ, màu thương hiệu"
   ],
   "output": [
    "Nhận xét ngắn về ảnh gốc",
    "3 đến 5 phương án, mỗi phương án ghi rõ ảnh sẽ ra sao, giữ gì, tỷ lệ nào, hợp kênh nào",
    "Một ảnh mới theo phương án bạn chọn"
   ],
   "features": [
    {
     "t": "Đọc ảnh trước khi đề xuất",
     "d": "Xác định chủ thể, lỗi bố cục hoặc ánh sáng nên sửa và những chi tiết phải giữ trước khi gợi ý phương án."
    },
    {
     "t": "Đưa phương án khác hẳn nhau",
     "d": "Mỗi phương án dùng một mã chính, thêm tối đa 2 mã phụ hợp nhau, nên bạn được chọn giữa các ý tưởng riêng biệt."
    },
    {
     "t": "Bóc tách và giải thích sản phẩm",
     "d": "Có nhóm mã cho mặt cắt, tách lớp, bản vẽ kỹ thuật, chú thích linh kiện và các bước sử dụng, hợp làm ảnh hướng dẫn."
    },
    {
     "t": "Đổi phong cách và bối cảnh",
     "d": "Có nhóm mã cho khung hình điện ảnh, ánh sáng studio, tranh sơn dầu, bìa tạp chí, poster và cảnh dùng sản phẩm tại nhà."
    },
    {
     "t": "Chọn tỷ lệ theo kênh đăng",
     "d": "Gợi ý 1:1, 4:5, 9:16, 16:9 kèm lý do, giữ tỷ lệ gốc khi cắt khung làm mất chủ thể."
    },
    {
     "t": "Báo lỗi trên ảnh kết quả",
     "d": "Mặt, tay, logo hay chữ bị sai thì nói rõ chỗ sai và đề xuất sửa đúng phần đó để bạn quyết định."
    }
   ],
   "steps": [
    {
     "t": "Gửi ảnh",
     "d": "Kéo ảnh vào khung chat, ghi thêm bạn định đăng ở đâu và chi tiết nào không được đổi."
    },
    {
     "t": "Đọc các phương án",
     "d": "AI trả về 3 đến 5 phương án có đánh số và chưa tạo ảnh ở bước này."
    },
    {
     "t": "Chọn một số",
     "d": "Trả lời “phương án 2” hoặc gõ thẳng mã bạn thích, muốn sửa ý nào thì nói luôn."
    },
    {
     "t": "Nhận ảnh",
     "d": "AI tạo ảnh từ ảnh gốc, ghi lại mã và tỷ lệ đã dùng, bạn so mặt, logo và chữ trước khi đăng."
    }
   ],
   "need": [
    {
     "t": "Công cụ AI tạo được ảnh",
     "d": "Cần Codex hoặc Antigravity bản máy tính, tài khoản còn lượt tạo ảnh. Skill không kèm công cụ tạo ảnh riêng."
    }
   ],
   "setup": [],
   "platforms": [
    "codex",
    "antigravity"
   ],
   "platformNote": "Claude đọc được ảnh và đưa phương án, nhưng không tạo được ảnh nên bạn phải mang prompt sang công cụ khác.",
   "prompts": [
    "Xem ảnh sản phẩm này rồi đề xuất vài hướng làm ảnh bán hàng trên Facebook, giữ nguyên logo và màu hộp.",
    "Ảnh chân dung này hơi nhạt, gợi ý cho tôi các phương án chuyên nghiệp hơn, giữ đúng khuôn mặt.",
    "Tôi muốn ảnh giải thích cấu tạo bên trong của chiếc máy này, chọn mã phù hợp và cho tôi phương án khung 4:5."
   ],
   "limits": [
    "252 mã là nhãn gợi ý phong cách, mô hình tạo ảnh có thể hiểu lệch và cho kết quả khác nhau giữa các lần.",
    "Khuôn mặt, logo và chữ nhỏ vẫn có thể bị vẽ sai, bạn cần so với ảnh gốc trước khi đăng.",
    "Ảnh mặt cắt, X-quang hay ảnh nhiệt chỉ để minh họa, không dùng để chẩn đoán, đo đạc hoặc phân biệt hàng thật giả."
   ],
   "audience": [
    "Shop online cần làm mới ảnh sản phẩm",
    "Designer tìm ý tưởng trước khi dựng",
    "Người làm nội dung Facebook, TikTok",
    "Giáo viên làm hình minh họa cấu tạo"
   ],
   "tags": [
    "biến đổi ảnh",
    "phong cách ảnh AI",
    "ảnh sản phẩm",
    "prompt ảnh",
    "ý tưởng poster"
   ],
   "image": "assets/skills/visual-secret-code-director.webp"
  },
  {
   "slug": "thu-vien-bieu-cam",
   "name": "thu-vien-bieu-cam",
   "title": "Thư Viện Biểu Cảm Nhân Vật AI",
   "kind": "skill",
   "groups": [
    "image"
   ],
   "short": "Tả cảnh hoặc đưa ảnh nhân vật, nhận prompt chỉ đạo nét mặt, ánh mắt, dáng người mà vẫn giữ đúng khuôn mặt.",
   "intro": [
    "Nhân vật AI của bạn hay bị mắt đờ, cười cứng, hoặc cứ đổi biểu cảm là thành người khác. Skill đọc xem cảnh đang có chuyện gì, chọn một cảm xúc hợp nhất rồi tả bằng mí mắt, lông mày, miệng, góc đầu và vai.",
    "Thư viện có 100 biểu cảm, mỗi biểu cảm chia 5 mức từ thoáng qua tới cường điệu. Kèm theo là 10 tư thế đầu, 17 phản ứng cơ thể và bộ từ vựng riêng về ánh mắt. Khóa nhận diện luôn được ưu tiên trước cảm xúc."
   ],
   "input": [
    "Mô tả cảnh hoặc chủ đề thumbnail",
    "Ảnh nhân vật cần giữ khuôn mặt",
    "Ảnh mẫu biểu cảm, nếu muốn chép nét mặt từ ảnh khác"
   ],
   "output": [
    "Prompt tạo hoặc sửa ảnh viết thành câu, dùng cho GPT Image hoặc Google Flow",
    "Ảnh đã đổi biểu cảm nếu công cụ AI của bạn tạo được ảnh",
    "Bảng phân tích biểu cảm, mức độ, hướng nhìn khi bạn yêu cầu"
   ],
   "features": [
    {
     "t": "Chọn biểu cảm theo tình huống",
     "d": "Đọc chuyện vừa xảy ra và nhân vật đang phản ứng với cái gì, rồi chọn một trong 100 biểu cảm có sẵn."
    },
    {
     "t": "Chỉnh cường độ 5 mức",
     "d": "Chân dung điện ảnh dùng mức nhẹ, thumbnail dùng mức 3 hoặc 4, mức 5 dành cho meme và hoạt hình."
    },
    {
     "t": "Khóa khuôn mặt gốc",
     "d": "Giữ khung xương, dáng mắt, màu mắt, mũi, tóc, tuổi, màu da và kính, chỉ thay đổi cơ mặt và ánh nhìn."
    },
    {
     "t": "Chép biểu cảm sang người khác",
     "d": "Lấy cảm xúc từ ảnh A đặt lên người trong ảnh B, người trong ảnh B không bị giống sang ảnh A."
    },
    {
     "t": "Pha hai lớp cảm xúc",
     "d": "Ghép một cảm xúc chính với một sắc thái phụ, ví dụ tiếc nuối thoáng chút hy vọng, thể hiện bằng khóe miệng và chân mày."
    },
    {
     "t": "Chặn mắt to, da trắng tự động",
     "d": "Prompt dặn rõ không phóng mắt, không gọt mặt, không thêm trang điểm hay làm nhân vật trẻ đi."
    }
   ],
   "steps": [
    {
     "t": "Tả cảnh hoặc gửi ảnh",
     "d": "Nói nhân vật đang gặp chuyện gì, gửi kèm ảnh nếu cần giữ đúng một khuôn mặt."
    },
    {
     "t": "Nói rõ ảnh nào làm gì",
     "d": "Khi chép biểu cảm, ghi “ảnh A lấy biểu cảm, ảnh B giữ khuôn mặt” để AI không nhầm vai."
    },
    {
     "t": "Nhận prompt hoặc ảnh",
     "d": "AI chọn biểu cảm, mức độ và hướng nhìn, rồi viết prompt hoặc tạo ảnh luôn nếu công cụ hỗ trợ."
    },
    {
     "t": "Chỉnh mức độ",
     "d": "Thấy quá tay hoặc quá nhạt thì bảo giảm hay tăng một mức, ví dụ từ mức 4 về mức 3."
    }
   ],
   "need": [
    {
     "t": "Không cần cài phần mềm",
     "d": "Skill chỉ gồm các file hướng dẫn, dùng được ngay trên công cụ AI của bạn."
    },
    {
     "t": "Công cụ tạo ảnh để ra ảnh",
     "d": "Dùng Codex, Antigravity, hoặc dán prompt vào Google Flow. Lượt tạo ảnh tính theo gói của bạn."
    }
   ],
   "setup": [],
   "platforms": [
    "claude",
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Claude chỉ viết prompt, còn Codex và Antigravity viết prompt rồi tạo hoặc sửa ảnh luôn.",
   "prompts": [
    "Đổi biểu cảm người trong ảnh này sang ngạc nhiên mức 4 để làm thumbnail YouTube, giữ đúng khuôn mặt và kính.",
    "Ảnh A lấy biểu cảm, ảnh B giữ khuôn mặt. Chép nét mặt hoảng hốt từ ảnh A sang người trong ảnh B.",
    "Viết prompt cho cảnh cô gái đọc lại thư cũ bên cửa sổ, buồn nhẹ nhưng còn chút hy vọng, khung hình cận mặt."
   ],
   "limits": [
    "Prompt giảm việc trôi khuôn mặt, kết quả còn phụ thuộc mô hình tạo ảnh và độ rõ của ảnh gốc.",
    "Thư viện nghiêng nhiều về buồn, giận, căng thẳng, khinh miệt. Nhóm vui có ít lựa chọn hơn.",
    "Cảnh toàn thân từ xa hầu như không thấy chi tiết mắt, lúc đó skill dựa vào dáng người và góc đầu.",
    "Tên biểu cảm và mẫu prompt viết bằng tiếng Anh, có kèm nghĩa tiếng Việt cho 100 biểu cảm."
   ],
   "audience": [
    "Người làm thumbnail YouTube",
    "Người xây nhân vật AI cố định",
    "Người làm truyện tranh, phim ngắn AI",
    "Designer làm ảnh quảng cáo có người"
   ],
   "tags": [
    "biểu cảm nhân vật",
    "ánh mắt",
    "thumbnail",
    "giữ khuôn mặt",
    "prompt ảnh",
    "nhân vật AI"
   ],
   "image": "assets/skills/thu-vien-bieu-cam.webp"
  },
  {
   "slug": "youtube-thumbnail-strategist",
   "name": "youtube-thumbnail-strategist",
   "title": "Chiến Lược Thumbnail YouTube",
   "kind": "skill",
   "groups": [
    "youtube",
    "image",
    "sales"
   ],
   "short": "Đưa tiêu đề hoặc kịch bản, nhận 3 phương án thumbnail khác ý tưởng, prompt tạo ảnh và bảng điểm từng bản.",
   "intro": [
    "Bạn có tiêu đề hoặc kịch bản nhưng chưa biết thumbnail nên cho thấy điều gì, hoặc đã có ảnh mà nhìn trên điện thoại thì rối. Skill chốt người xem, lời hứa của video, rồi dựng ba phương án A/B/C hoặc chấm ảnh có sẵn.",
    "Ba phương án phải cho ba lý do bấm khác nhau; đổi màu hay đổi mũi tên không được tính là bản mới. Mỗi bản được chấm trên thang 100 với 10 tiêu chí. Hứa sai nội dung hoặc chữ chỉ lặp tiêu đề thì bị loại, dù điểm cao."
   ],
   "input": [
    "Tiêu đề, ý tưởng hoặc kịch bản video",
    "Ảnh thumbnail có sẵn nếu cần chấm",
    "Ảnh nhân vật, sản phẩm, màu kênh nếu bắt buộc phải có"
   ],
   "output": [
    "Bản chốt chiến lược: người xem, lời hứa, câu hỏi mở",
    "3 phương án A/B/C có bố cục, chữ, màu, điểm mạnh và rủi ro",
    "Prompt tạo ảnh 16:9 kèm prompt loại trừ khi bạn yêu cầu",
    "Bảng điểm và gợi ý bản nên thử trước"
   ],
   "features": [
    {
     "t": "Chọn kiểu bố cục theo nội dung",
     "d": "Có 9 kiểu như so sánh, trước và sau, tương phản kích thước. Kênh không lộ mặt vẫn có kiểu phù hợp."
    },
    {
     "t": "Chia việc cho tiêu đề và ảnh",
     "d": "Tiêu đề nêu vấn đề, ảnh đưa bằng chứng, mâu thuẫn hoặc hệ quả, nên hai phần không nói lại cùng một ý."
    },
    {
     "t": "Viết prompt đủ để dựng",
     "d": "Prompt ghi vị trí theo phần trăm, thứ tự lớp, ánh sáng, vai trò từng màu và vùng chừa trống để đặt chữ."
    },
    {
     "t": "Chấm thumbnail có sẵn",
     "d": "Xem ảnh ở cỡ lớn và cỡ nhỏ khoảng 240 px, chỉ ra điểm yếu lớn nhất và chỗ sửa ít mà đáng nhất."
    },
    {
     "t": "Sửa đúng phần bạn yêu cầu",
     "d": "Giữ nguyên tiêu đề, người xem, nhận diện kênh và các chi tiết bạn đã chốt, chỉ thay phần cần đổi."
    }
   ],
   "steps": [
    {
     "t": "Đưa thông tin video",
     "d": "Dán tiêu đề và kịch bản. Càng rõ video thật sự có gì, phương án càng bám đúng nội dung."
    },
    {
     "t": "Xem ba phương án",
     "d": "So lý do bấm, bố cục, điểm và rủi ro của A, B, C rồi chọn bản muốn làm."
    },
    {
     "t": "Lấy prompt hoặc ảnh",
     "d": "Yêu cầu viết prompt cho bản đã chọn. Trên nền tảng có tạo ảnh, bạn nhờ AI vẽ luôn."
    },
    {
     "t": "Chèn chữ và thử",
     "d": "Đặt chữ bằng phần mềm thiết kế, rồi đưa tối đa ba bản vào tính năng thử thumbnail của YouTube."
    }
   ],
   "need": [
    {
     "t": "Tiêu đề hoặc kịch bản video",
     "d": "Thiếu kịch bản vẫn làm được, phần chưa rõ sẽ được ghi thành giả định."
    },
    {
     "t": "Công cụ tạo ảnh AI",
     "d": "Chỉ cần khi bạn muốn ra ảnh từ prompt. Phần tư vấn và chấm điểm không cần."
    },
    {
     "t": "Phần mềm thiết kế để chèn chữ",
     "d": "AI tạo ảnh hay viết sai chữ, nhất là dấu tiếng Việt."
    }
   ],
   "setup": [],
   "platforms": [
    "claude",
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Codex và Antigravity tạo được ảnh từ prompt; trên Claude, bạn nhận chiến lược, prompt và bảng điểm rồi tạo ảnh ở nơi khác.",
   "prompts": [
    "Tạo 3 concept thumbnail A/B/C kèm prompt cho video: Tôi sống bằng 50 nghìn một ngày trong một tuần.",
    "Chấm thumbnail trong ảnh này, tiêu đề là “Tool miễn phí đấu tool 200 đô”, chỉ ra chỗ cần sửa trước.",
    "Đây là kịch bản video lịch sử không lộ mặt, gợi ý thumbnail không dùng khuôn mặt người."
   ],
   "limits": [
    "Điểm số cho biết bản nào nên thử trước, không dự đoán được lượt bấm. Kết quả phải xem trên YouTube.",
    "Chưa có ảnh thật thì điểm chỉ tính cho ý tưởng, chưa tính chất lượng hình và chữ.",
    "Chỉ làm thumbnail video YouTube khung ngang 16:9, không làm poster hay ảnh bài đăng mạng xã hội."
   ],
   "audience": [
    "Người làm YouTube tự làm thumbnail",
    "Designer nhận làm thumbnail cho kênh",
    "Chủ kênh không lộ mặt cần ý tưởng hình"
   ],
   "tags": [
    "thumbnail YouTube",
    "ý tưởng thumbnail",
    "prompt thumbnail",
    "chấm thumbnail",
    "thử nghiệm A/B"
   ],
   "image": "assets/skills/youtube-thumbnail-strategist.webp"
  },
  {
   "slug": "veo3-lipsync-prompts",
   "name": "veo3-lipsync-prompts",
   "title": "Prompt Veo 3 Khớp Môi Tiếng Việt",
   "kind": "skill",
   "groups": [
    "video-edit"
   ],
   "short": "Đưa ảnh nhân vật và lời thoại tiếng Việt, nhận đủ bộ prompt Veo 3 cho từng clip 6 đến 8 giây.",
   "intro": [
    "Bạn có ảnh nhân vật và một đoạn lời thoại, nhưng dán cả đoạn vào Veo 3 thì clip nuốt chữ hoặc nói chưa hết câu đã cắt. Skill chia lời thoại thành từng đoạn vừa một clip rồi viết prompt riêng cho mỗi đoạn.",
    "Mỗi clip thường chứa 15 đến 18 chữ, câu có tiếng Anh, con số hay tên riêng thì rút còn 14 đến 17. Lời thoại được giữ đúng từng chữ, đúng thứ tự. Toàn bộ prompt trả về trong một lần, dù lời thoại dài phải chia nhiều clip."
   ],
   "input": [
    "Một ảnh nhân vật rõ mặt",
    "Lời thoại tiếng Việt đầy đủ",
    "Một ảnh sản phẩm, nếu nhân vật giới thiệu hàng"
   ],
   "output": [
    "Bảng tổng: số clip, số chữ và thời gian nói ước tính của từng clip",
    "Mỗi clip một prompt gồm hai khối JSON: thiết lập và cảnh quay",
    "Lời thoại nằm sẵn trong prompt, chép sang Google Flow là dùng"
   ],
   "features": [
    {
     "t": "Chia thoại theo nhịp nói",
     "d": "Tính theo tốc độ khoảng 160 chữ mỗi phút, cắt ở chỗ ngắt câu tự nhiên, không clip nào vượt 8 giây nói."
    },
    {
     "t": "Giữ nguyên lời bạn viết",
     "d": "Chỉ sửa dấu câu và chữ hoa, không thêm từ đệm, không rút gọn, ghép các đoạn lại vẫn đủ lời gốc."
    },
    {
     "t": "Khóa nhân vật trong từng prompt",
     "d": "Lặp lại đầy đủ mô tả mặt, tóc, kính, trang phục ở mọi prompt để mỗi clip chạy độc lập vẫn ra cùng người."
    },
    {
     "t": "Thêm sản phẩm khi có ảnh",
     "d": "Khóa hình dáng, màu, bao bì và nhãn nhìn thấy trong ảnh. Không gửi ảnh thì prompt bỏ hẳn phần sản phẩm."
    },
    {
     "t": "Giữ khung hình ổn định",
     "d": "Đặt máy tĩnh, cỡ trung cận, mỗi clip một cử chỉ nhỏ để miệng nhân vật khớp lời rõ hơn."
    },
    {
     "t": "Chặn âm thanh thừa",
     "d": "Prompt yêu cầu lời thoại sạch, không nhạc nền, tiếng vang, tiếng cười hay câu nói thêm sau chữ cuối."
    }
   ],
   "steps": [
    {
     "t": "Gửi ảnh và lời thoại",
     "d": "Đính kèm ảnh nhân vật trước, ảnh sản phẩm sau nếu có, rồi dán toàn bộ lời thoại."
    },
    {
     "t": "Xem bảng chia clip",
     "d": "Đọc số clip và số chữ mỗi clip để ước lượng credit cần dùng trong Flow."
    },
    {
     "t": "Tạo từng clip",
     "d": "Mở Google Flow, chọn chế độ Thành phần, gắn đúng thứ tự ảnh rồi dán từng prompt."
    },
    {
     "t": "Ghép video",
     "d": "Tải các clip về và ghép theo số thứ tự bằng phần mềm dựng bạn hay dùng."
    }
   ],
   "need": [
    {
     "t": "Tài khoản Google Flow",
     "d": "Cần quyền dùng Veo 3 và đủ credit, mỗi prompt là một lần tạo video."
    },
    {
     "t": "Ảnh nhân vật rõ mặt",
     "d": "Ảnh thấy rõ mặt, tóc và trang phục để prompt có chi tiết mà khóa."
    }
   ],
   "setup": [],
   "platforms": [
    "claude",
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "",
   "prompts": [
    "Viết bộ prompt Veo 3 khớp môi cho nhân vật trong ảnh này với lời thoại sau: [dán lời thoại].",
    "Ảnh 1 là người dẫn, ảnh 2 là hộp kem chống nắng. Chia lời giới thiệu dưới đây thành các prompt Veo 3: [dán lời thoại].",
    "Lời thoại này có nhiều từ tiếng Anh và con số, chia clip ngắn lại rồi viết prompt nhân vật nói cho Google Flow: [dán lời thoại]."
   ],
   "limits": [
    "Skill chỉ viết prompt, bạn tự tạo clip trong Google Flow và tự ghép.",
    "Prompt không khóa được chất giọng, nên giọng giữa các clip có thể lệch nhau.",
    "Veo vẫn có lúc đọc sai hoặc lệch môi, clip hỏng phải tạo lại và tốn thêm credit.",
    "Chỉ hợp video nhân vật nói trước máy, không dùng cho video chỉ có giọng đọc phủ hình."
   ],
   "audience": [
    "Người làm video nhân vật AI nói",
    "Shop cần người giới thiệu sản phẩm bằng AI",
    "Người bán khóa học, làm video chia sẻ",
    "Người làm video ngắn không muốn lộ mặt"
   ],
   "tags": [
    "veo 3",
    "khớp môi",
    "lip sync",
    "google flow",
    "prompt video",
    "nhân vật nói"
   ],
   "image": "assets/skills/veo3-lipsync-prompts.webp"
  },
  {
   "slug": "flow-tvc-director",
   "name": "flow-tvc-director",
   "title": "Đạo Diễn TVC Google Flow Nhiều Clip",
   "kind": "skill",
   "groups": [
    "video-edit",
    "sales"
   ],
   "short": "Nói một câu ý tưởng, AI mở Google Flow, gắn nhân vật và bối cảnh của bạn, tạo TVC dọc 10 giây không thoại.",
   "intro": [
    "Bạn đã có avatar và ảnh bối cảnh trong Google Flow, nhưng mỗi lần làm TVC lại phải chọn từng thứ, viết prompt tiếng Anh rồi ngồi canh. Skill tự thao tác trên trình duyệt từ lúc mở project tới lúc bật video cho bạn xem.",
    "Đây là bản đầy đủ: có file lưu project, tên nhân vật và trang phục cố định cho những lần sau, có cách nối 3 clip thành chuyện 30 giây. Bạn chỉ cần clip lẻ 10 giây thì chọn Tạo TVC 10 Giây Với Google Flow, gọn hơn."
   ],
   "input": [
    "Một câu ý tưởng: ai, làm gì, ở đâu",
    "Nhân vật hoặc avatar đã lưu trong Google Flow",
    "Ảnh bối cảnh thật, thêm ảnh sản phẩm nếu quảng cáo hàng"
   ],
   "output": [
    "Video dọc 9:16 dài 10 giây, không thoại, ở độ phân giải cao nhất Flow đang cho chọn",
    "Bộ 3 clip nối tiếp nhau nếu bạn đặt TVC 30 giây",
    "File MP4 trên máy khi bạn yêu cầu tải"
   ],
   "features": [
    {
     "t": "Thao tác thật trong Flow",
     "d": "Mở project, gắn nhân vật rồi bối cảnh, chọn model Omni 1.1 Flash, tỷ lệ, thời lượng và bấm tạo thay bạn."
    },
    {
     "t": "Nhớ nhân vật và trang phục",
     "d": "Lưu link project, tên gọi tắt của nhân vật và bộ đồ đã chốt, lần sau nói “tôi” là AI chọn đúng avatar."
    },
    {
     "t": "Dựng 10 giây thành câu chuyện",
     "d": "Chia 2 đến 3 cảnh có mốc thời gian, phần lớn là cận mặt, hành động kéo dài tới gần khung cuối."
    },
    {
     "t": "Nối 3 clip thành 30 giây",
     "d": "Viết trước chuỗi hành động, khung cuối clip trước khớp khung đầu clip sau, từ mục tiêu tới hành động rồi kết quả."
    },
    {
     "t": "Giữ đúng bối cảnh của bạn",
     "d": "Khóa kiến trúc, đồ vật và góc nhìn trong ảnh, ra căn phòng gần giống cũng bị tính là lỗi."
    },
    {
     "t": "Tự sửa video lỗi một lần",
     "d": "Mặt đổi, sai bối cảnh hoặc đứng hình sớm thì viết lại prompt và tạo lại, vẫn lỗi thì báo bạn quyết định."
    }
   ],
   "steps": [
    {
     "t": "Thiết lập lần đầu",
     "d": "Bạn tự đăng nhập Google Flow, chọn hoặc tạo project, rồi cho AI biết tên avatar, nhân vật và trang phục muốn giữ."
    },
    {
     "t": "Gửi ý tưởng",
     "d": "Nói một câu gồm nhân vật, hành động và bối cảnh, kèm số clip nếu muốn làm 30 giây."
    },
    {
     "t": "Để AI tạo video",
     "d": "AI gắn tài sản, viết prompt và bấm tạo. Bạn giữ trình duyệt mở và đừng thao tác chen vào."
    },
    {
     "t": "Xem và quyết định",
     "d": "AI bật video trong Flow, bạn ưng thì bảo tải về, chưa ưng thì nói chỗ cần đổi."
    }
   ],
   "need": [
    {
     "t": "Tài khoản Google Flow có credit",
     "d": "Một clip 10 giây 720p từng hiển thị 15 credit hồi tháng 9/2026. Bạn xem lại con số trong Flow trước khi tạo."
    },
    {
     "t": "AI điều khiển được trình duyệt",
     "d": "Codex hoặc Antigravity có trình duyệt, Claude Code thì cần thêm Claude in Chrome."
    },
    {
     "t": "Nhân vật và bối cảnh của bạn",
     "d": "Tạo sẵn nhân vật hoặc avatar trong Flow và tải ảnh bối cảnh lên. Skill không kèm nhân vật mẫu."
    }
   ],
   "setup": [
    "Bật quyền điều khiển trình duyệt cho công cụ AI, tự đăng nhập Google Flow trong trình duyệt đó.",
    "Nói với AI: “Thiết lập Flow TVC lần đầu cho tôi”, rồi chọn project và cho AI biết tên nhân vật đang lưu trong Flow."
   ],
   "platforms": [
    "codex",
    "claude-code",
    "antigravity"
   ],
   "platformNote": "Skill viết sẵn cho trình duyệt trong Codex, dùng Claude Code thì phải cài Claude in Chrome.",
   "prompts": [
    "Thiết lập lần đầu cho tôi: mở Google Flow, chọn project và lưu tên avatar của tôi.",
    "Làm TVC tôi đi giữa thảo nguyên lúc hoàng hôn, ba góc quay cận điện ảnh.",
    "Làm TVC 30 giây gồm 3 clip nối nhau: nhân vật chính bước vào showroom, mở cửa xe rồi ngồi sau tay lái."
   ],
   "limits": [
    "Video không có thoại và giọng đọc, nhạc chỉ thêm khi bạn yêu cầu.",
    "Bản 30 giây ra 3 clip rời, bạn tự ghép bằng phần mềm dựng.",
    "Mỗi lần tạo lại đều tốn thêm credit, kể cả lần AI tự sửa lỗi.",
    "Flow đổi giao diện, đổi model hoặc chặn prompt thì AI có thể phải dừng và hỏi bạn."
   ],
   "audience": [
    "Người làm thương hiệu cá nhân có avatar riêng",
    "Môi giới bất động sản có ảnh nhà thật",
    "Shop làm video sản phẩm sang trọng",
    "Người làm TVC AI đều đặn hằng tuần"
   ],
   "tags": [
    "google flow",
    "tvc quảng cáo",
    "video avatar",
    "video điện ảnh",
    "omni flash",
    "video 30 giây"
   ],
   "image": "assets/skills/flow-tvc-director.webp"
  },
  {
   "slug": "edit-video-zoom",
   "name": "edit-video-zoom",
   "title": "Cắt Buổi Zoom Thành Chuỗi Bài Giảng",
   "kind": "skill",
   "groups": [
    "video-edit",
    "edu"
   ],
   "short": "Đưa file ghi Zoom dài, nhận chuỗi video 16:9 chia theo chủ đề, có tiêu đề, mô tả và chương mục.",
   "intro": [
    "Bạn dạy qua Zoom hai tiếng, file ghi có đoạn chờ vào phòng, khoảng lặng, chuyện ngoài lề và tiếng ồn. Skill lọc ồn, chép lời thành chữ, đọc hết nội dung rồi chia buổi đó thành nhiều bài nối tiếp nhau.",
    "Mặc định chia 5 phần. Nội dung không tách đẹp thành 5 thì AI hỏi bạn trước khi đổi số phần. Skill cắt tối đa 30% thời lượng, bỏ trọn câu và giữ lại tiếng cười, câu chuyện thật của lớp để bài giảng còn không khí."
   ],
   "input": [
    "Một file video ghi buổi Zoom, webinar hoặc coaching",
    "Số phần mong muốn nếu khác 5",
    "Tên khóa học, logo nếu muốn có đoạn mở đầu"
   ],
   "output": [
    "Chuỗi video MP4 1920x1080, mặc định 5 phần",
    "File tiêu đề, mô tả và mốc chương mục cho từng phần",
    "Dàn ý cả buổi, kèm danh sách đoạn đã cắt và lý do",
    "Bản tóm tắt chữ và 2-3 bài tập mỗi phần nếu bạn cần"
   ],
   "features": [
    {
     "t": "Làm sạch tiếng Zoom",
     "d": "Giảm ồn nền, cân lại lúc nói gần và nói xa mic, đưa âm lượng về mức hợp với video online."
    },
    {
     "t": "Chia bài theo chủ đề",
     "d": "Điểm chia nằm ở câu chuyển ý, không chẻ đôi khái niệm, thời lượng các phần lệch nhau khoảng 20%."
    },
    {
     "t": "Cắt đoạn thừa",
     "d": "Bỏ đoạn chờ, thử mic, lặp ý, chuyện lạc đề và rút ngắn các khoảng lặng từ 2 giây trở lên."
    },
    {
     "t": "Nối các phần thành khóa học",
     "d": "Đầu mỗi phần nhắc lại một đoạn ngắn của phần trước bằng chính cảnh quay gốc, góc màn hình ghi số phần."
    },
    {
     "t": "Viết mô tả và chương mục",
     "d": "Mốc thời gian tính theo video đã cắt, dán vào mô tả YouTube là nhận thành chương."
    },
    {
     "t": "Chỉnh màu webcam",
     "d": "Tăng nhẹ tương phản, độ sáng, màu và độ nét để hình bớt xỉn."
    }
   ],
   "steps": [
    {
     "t": "Đưa file Zoom",
     "d": "Gửi đường dẫn video, tên khóa học và số phần bạn muốn."
    },
    {
     "t": "Chốt cách chia",
     "d": "AI lập dàn ý, hỏi lại bạn nếu nội dung không hợp với số phần đã định."
    },
    {
     "t": "Chọn phần thêm",
     "d": "Trả lời có cần phụ đề, nhạc nền, bản tóm tắt và bài tập hay không."
    },
    {
     "t": "Nhận chuỗi video",
     "d": "Mở thư mục output, nghe lại các mối nối rồi đăng kèm tiêu đề và mô tả."
    }
   ],
   "need": [
    {
     "t": "FFmpeg",
     "d": "Phần mềm miễn phí để lọc tiếng, cắt và xuất video."
    },
    {
     "t": "Python",
     "d": "Miễn phí, dùng để chạy faster-whisper chép lời giảng ngay trên máy."
    },
    {
     "t": "Ổ cứng còn trống",
     "d": "Mỗi buổi tạo thêm một bản video đã lọc tiếng và các file thành phẩm."
    },
    {
     "t": "Thời gian để máy chạy",
     "d": "Không cần card đồ họa rời, nhưng máy chỉ có CPU sẽ chép lời và xuất video lâu hơn."
    }
   ],
   "setup": [
    "Nói với AI: “Cài FFmpeg, Python và faster-whisper cho skill cắt Zoom”, bấm đồng ý khi máy hỏi quyền.",
    "Muốn canh khung theo khuôn mặt thì bảo AI cài thêm mediapipe và OpenCV."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Bản Claude trên web không chạy được phần mềm dựng trên máy bạn nên không dùng được skill này.",
   "prompts": [
    "Cắt buổi Zoom D:\\zoom\\dao-tao-sale.mp4 thành chuỗi khóa học 5 phần, tên chuỗi “Xử lý từ chối”.",
    "Chia video webinar này thành nhiều video theo chủ đề tự nhiên, đề xuất số phần trước khi cắt.",
    "Edit video Zoom buổi coaching này thành 3 phần, thêm bản tóm tắt chữ và bài tập cho học viên."
   ],
   "limits": [
    "Skill làm video dài khung ngang. Muốn cắt short dọc thì cần skill khác.",
    "Tên riêng, thuật ngữ và đoạn nhiều người nói chồng nhau có thể bị chép sai, bạn nên đọc lại tiêu đề và mô tả.",
    "Tiếng rè hoặc mất tiếng do rớt mạng không cứu được, đoạn đó thường phải bỏ.",
    "Skill xuất video hoàn chỉnh, không tạo file dự án CapCut hay Premiere."
   ],
   "audience": [
    "Giảng viên dạy online qua Zoom",
    "Coach muốn đóng gói buổi huấn luyện thành khóa học",
    "Phòng đào tạo nội bộ của công ty",
    "Đơn vị tổ chức webinar"
   ],
   "tags": [
    "edit video zoom",
    "cắt video zoom",
    "webinar",
    "khóa học online",
    "cắt khoảng lặng",
    "chương mục youtube"
   ],
   "image": "assets/skills/edit-video-zoom.webp"
  },
  {
   "slug": "video-tu-dong-google-flow",
   "name": "video-tu-dong-google-flow",
   "title": "Tạo TVC 10 Giây Với Google Flow",
   "kind": "skill",
   "groups": [
    "agent",
    "video-edit",
    "sales"
   ],
   "short": "AI tự mở Google Flow trên trình duyệt, gắn nhân vật và bối cảnh của bạn, tạo một clip TVC dọc 10 giây.",
   "intro": [
    "Bạn cần một clip quảng cáo ngắn từ avatar và ảnh bối cảnh có sẵn, nhưng ngại mò giao diện Google Flow và viết prompt tiếng Anh. Bạn gửi một câu ý tưởng, AI chọn cài đặt, viết prompt, bấm tạo rồi phát video cho bạn xem.",
    "Đây là bản gọn: một file hướng dẫn, mỗi lần làm một clip 10 giây không thoại. Bạn cần khóa trang phục, lưu cấu hình riêng hoặc kể chuyện 30 giây bằng 3 clip nối nhau thì chọn Đạo Diễn TVC Google Flow Nhiều Clip."
   ],
   "input": [
    "Một câu ý tưởng video",
    "Nhân vật hoặc avatar đã lưu trong Google Flow",
    "Ảnh bối cảnh muốn dùng"
   ],
   "output": [
    "Một video dọc 9:16 dài 10 giây, không thoại",
    "Độ phân giải cao nhất Flow đang cho chọn",
    "File MP4 trên máy khi bạn yêu cầu tải"
   ],
   "features": [
    {
     "t": "Bấm tạo thay bạn",
     "d": "Chọn chế độ Video, Thành phần, model Omni 1.1 Flash, tỷ lệ 9:16, 10 giây và một bản duy nhất."
    },
    {
     "t": "Viết prompt từ một câu",
     "d": "Biến ý tưởng thành hành động có mở đầu, cao trào và kết, chia 2 cảnh, nhiều nhất 3 cảnh."
    },
    {
     "t": "Dùng đúng tài sản đã chọn",
     "d": "Không thấy nhân vật hay bối cảnh bạn gọi tên thì hỏi lại, không lấy thứ gần giống để thay."
    },
    {
     "t": "Soi video ở ba đoạn",
     "d": "Xem đầu, giữa và cuối clip, mặt méo hoặc sai bối cảnh thì viết lại prompt và tạo lại một lần."
    },
    {
     "t": "Tránh prompt bị chặn nhầm",
     "d": "Bỏ tên riêng và các từ dễ dính bộ lọc người nổi tiếng, vẫn bị chặn thì dừng và đề nghị đổi nhân vật."
    }
   ],
   "steps": [
    {
     "t": "Đăng nhập và chọn project",
     "d": "Lần đầu, bạn tự đăng nhập Google Flow, chọn hoặc tạo project và cho AI biết tên nhân vật muốn dùng."
    },
    {
     "t": "Gửi ý tưởng",
     "d": "Nói một câu gồm nhân vật, hành động và bối cảnh, thêm chữ “tạo” để AI được phép bấm tạo."
    },
    {
     "t": "Chờ AI chạy",
     "d": "AI thao tác trên trình duyệt và đợi Flow xuất video, bạn đừng đóng cửa sổ đó."
    },
    {
     "t": "Xem rồi tải",
     "d": "AI phát video trong Flow, bạn ưng thì bảo tải MP4 về máy."
    }
   ],
   "need": [
    {
     "t": "Tài khoản Google Flow có credit",
     "d": "Mỗi lần tạo đều trừ credit của bạn, xem mức giá hiện tại ngay trong Flow."
    },
    {
     "t": "AI điều khiển được trình duyệt",
     "d": "Claude Code kèm Claude in Chrome, hoặc Codex, Antigravity có trình duyệt."
    },
    {
     "t": "Nhân vật và ảnh bối cảnh",
     "d": "Tạo nhân vật hoặc avatar trong Flow trước, bối cảnh thì tải ảnh lên project."
    }
   ],
   "setup": [
    "Bật quyền điều khiển trình duyệt cho công cụ AI, tự đăng nhập Google Flow trong trình duyệt đó.",
    "Chọn hoặc tạo project, rồi cho AI biết tên nhân vật đúng như đang hiện trong Flow."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Claude Code cần cài thêm Claude in Chrome, bản Claude trên web không chạy được skill này.",
   "prompts": [
    "Mở Flow, tạo TVC 10 giây avatar của tôi ngồi làm việc trong văn phòng ở ảnh bối cảnh này.",
    "Tạo video bằng avatar của tôi đi dạo trên bãi biển lúc bình minh, xong tải MP4 về máy.",
    "Làm TVC nhân vật chính cầm ly cà phê bên cửa sổ quán, ánh mắt nhìn về máy quay ở cuối clip."
   ],
   "limits": [
    "Mỗi lượt ra một clip 10 giây, không có thoại hay giọng đọc.",
    "Không có file cấu hình riêng, bạn nên giữ sẵn link project và tên nhân vật để nhắc AI ở lần sau.",
    "Lần AI tự tạo lại do lỗi cũng tốn credit như lần đầu.",
    "Flow đổi giao diện hoặc đổi model thì AI có thể thao tác chậm hoặc phải hỏi bạn."
   ],
   "audience": [
    "Chủ shop cần clip quảng cáo ngắn",
    "Người mới dùng Google Flow",
    "Người có avatar muốn làm video nhanh"
   ],
   "tags": [
    "google flow",
    "video tự động",
    "tvc 10 giây",
    "video avatar",
    "video dọc"
   ],
   "image": "assets/skills/video-tu-dong-google-flow.webp"
  },
  {
   "slug": "subagent-cham-soc",
   "name": "subagent-cham-soc",
   "title": "Agent Trả Lời Bình Luận Khách",
   "kind": "agent",
   "groups": [
    "agent",
    "sales"
   ],
   "short": "Đưa bình luận Facebook, YouTube cho AI, nhận câu trả lời tự nhiên, mỗi câu một kiểu, đúng nội dung bài.",
   "intro": [
    "Một bài đăng có vài trăm bình luận xin link, khen, hỏi giá, lẫn cả khiếu nại, và trả lời câu nào cũng “Cảm ơn bạn nhé” thì ai cũng thấy là máy. Agent này đọc từng bình luận, chia nhóm và soạn câu trả lời riêng.",
    "Câu trả lời dài ngắn khác nhau, có câu chỉ vài chữ, có câu gọi tên và nhắc đúng điều khách vừa kể. Gặp câu hỏi thật, nó đọc lại caption để trả lời. Không chắc về giá, link hay chính sách thì mời khách nhắn riêng, không đoán."
   ],
   "input": [
    "Bình luận dán vào chat, hoặc bài viết cần xử lý trên Fanpage",
    "Khoảng thời gian cần trả lời, ví dụ 2 ngày qua",
    "Giọng điệu thương hiệu và thông tin sản phẩm được phép nói"
   ],
   "output": [
    "Câu trả lời riêng cho từng bình luận",
    "Bình luận chia nhóm: hỏi thông tin, khiếu nại, khen, spam, kèm cách xử lý",
    "Mẫu trả lời nhanh cho câu hỏi lặp lại nhiều",
    "Trả lời đã gửi công khai trên Fanpage nếu bạn cho dùng trình duyệt"
   ],
   "features": [
    {
     "t": "Chia nhóm bình luận",
     "d": "Tách câu hỏi, khiếu nại, lời khen và spam, kèm đề xuất cách xử lý cho từng nhóm."
    },
    {
     "t": "Mỗi câu trả lời một kiểu",
     "d": "Thay đổi cả độ dài lẫn cách đặt câu, không đăng hai câu giống nhau dưới cùng một bình luận."
    },
    {
     "t": "Trả lời đúng câu hỏi",
     "d": "Đọc caption và tiêu đề bài viết để lấy thông tin, chỉ khẳng định điều có ghi trong bài."
    },
    {
     "t": "Làm việc trên Business Suite",
     "d": "Mở từng bài, tải hết bình luận trong khoảng thời gian bạn chọn, bỏ qua câu trang đã trả lời."
    },
    {
     "t": "Chừa ca khó cho bạn",
     "d": "Gặp cãi nhau, câu khó hiểu hoặc câu hỏi thiếu thông tin thì để lại chờ bạn quyết định."
    }
   ],
   "steps": [
    {
     "t": "Khai báo kênh",
     "d": "Cho biết tên trang, giọng điệu muốn giữ và những thông tin AI không được tự nói."
    },
    {
     "t": "Giao bình luận",
     "d": "Dán bình luận vào chat, hoặc chỉ bài viết và khoảng thời gian cần xử lý trên Fanpage."
    },
    {
     "t": "Duyệt vài câu đầu",
     "d": "Yêu cầu AI soạn thử 5 đến 10 câu, bạn chỉnh giọng rồi mới cho làm tiếp."
    },
    {
     "t": "Xử lý phần còn lại",
     "d": "AI gửi các câu còn lại, bạn trả lời những bình luận được chừa ra."
    }
   ],
   "need": [
    {
     "t": "Công cụ điều khiển trình duyệt",
     "d": "Chỉ cần khi muốn AI tự gửi trả lời. Với Claude Code thì dùng tiện ích Claude in Chrome, cần gói Claude trả phí."
    },
    {
     "t": "Quyền quản lý Fanpage",
     "d": "Tài khoản Facebook đăng nhập trên trình duyệt phải trả lời được bình luận trong Meta Business Suite."
    },
    {
     "t": "Thông tin sản phẩm rõ ràng",
     "d": "Giá, chính sách, link nên ghi trong caption hoặc gửi trước để AI có căn cứ trả lời."
    }
   ],
   "setup": [
    "Chỉ cần soạn câu trả lời thì bỏ qua các bước cài tiện ích.",
    "Cài tiện ích Claude in Chrome từ Chrome Web Store rồi đăng nhập cùng tài khoản Claude đang dùng.",
    "Trong Claude Code gõ `/chrome` để nối với trình duyệt, chọn cho phép khi được hỏi.",
    "Đăng nhập Meta Business Suite trên Chrome.",
    "Mở file SKILL.md, thay “[Tên kênh của bạn]” bằng tên kênh thật."
   ],
   "platforms": [
    "claude",
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Claude trên web chỉ soạn câu trả lời để bạn dán; muốn AI tự gửi trên Fanpage thì dùng Claude Code, Codex hoặc Antigravity có bật công cụ trình duyệt.",
   "prompts": [
    "Trả lời bình luận trong 2 ngày qua của bài mới nhất trên Fanpage tôi. Soạn trước 5 câu cho tôi duyệt rồi mới gửi.",
    "Soạn phản hồi khách hàng cho 20 bình luận dưới đây, xưng “shop” gọi “chị”, chưa rõ giá thì mời nhắn riêng.",
    "Phân loại các bình luận YouTube này thành hỏi thông tin, khiếu nại, khen, spam và đề xuất cách xử lý từng nhóm."
   ],
   "limits": [
    "AI chỉ chạy khi bạn giao việc, không trực bình luận 24/7.",
    "Skill trả lời công khai dưới bài, không tự nhắn Messenger trừ khi bạn yêu cầu rõ.",
    "Các bước tự gửi mới có cho Facebook qua Meta Business Suite. Với YouTube, AI soạn câu trả lời và bạn đăng.",
    "Khiếu nại và chuyện tiền bạc nên để người thật đọc lại trước khi gửi."
   ],
   "audience": [
    "Chủ shop online nhiều bình luận mỗi ngày",
    "Admin Fanpage và nhóm Facebook",
    "YouTuber muốn trả lời người xem đều",
    "Nhân viên chăm sóc khách hàng"
   ],
   "tags": [
    "trả lời bình luận",
    "chăm sóc khách hàng",
    "comment Facebook",
    "Fanpage",
    "Meta Business Suite",
    "bình luận YouTube"
   ],
   "image": "assets/skills/subagent-cham-soc.webp"
  },
  {
   "slug": "subagent-nghien-cuu",
   "name": "subagent-nghien-cuu",
   "title": "Agent Tìm Trend, Lên Ý Tưởng Nội Dung",
   "kind": "agent",
   "groups": [
    "agent",
    "youtube"
   ],
   "short": "Đưa ngách và vài kênh tham khảo, nhận danh sách ý tưởng video, bài đăng xếp theo mức tiềm năng.",
   "intro": [
    "Đến lịch làm nội dung tuần mới mà bạn chưa biết quay gì, lướt kênh người khác cả buổi vẫn không chốt được đề tài. Agent này tìm tin và trend trong vài tuần gần đây, xem kênh cùng ngách, rồi lập danh sách ý tưởng cho bạn chọn.",
    "Mỗi ý tưởng có tên chủ đề, góc tiếp cận, lý do nên làm lúc này và mức tiềm năng cao, trung bình hoặc thấp. Trước khi đề xuất, nó xem các tiêu đề gần đây của bạn để giữ giọng kênh và tránh trùng đề tài. Tin nào chưa chắc thì ghi rõ mức tin cậy."
   ],
   "input": [
    "Ngách, nền tảng và đối tượng khán giả",
    "1 đến 2 kênh cùng ngách muốn tham khảo",
    "Số ý tưởng và khoảng thời gian cần lên kế hoạch",
    "Link kênh của bạn hoặc vài tiêu đề gần đây"
   ],
   "output": [
    "Danh sách ý tưởng xếp từ tiềm năng cao xuống thấp",
    "Góc tiếp cận và lý do nên làm cho từng ý tưởng",
    "Nhận xét kênh cùng ngách: đề tài, tiêu đề, vì sao có tương tác"
   ],
   "features": [
    {
     "t": "Tìm trend mới",
     "d": "Tra cứu trên web về ngách của bạn, ưu tiên nguồn ra trong vài tuần gần nhất."
    },
    {
     "t": "Đọc kênh cùng ngách",
     "d": "Xem tiêu đề, góc tiếp cận và tương tác công khai để rút ra lý do nội dung đó được quan tâm."
    },
    {
     "t": "Xếp hạng ý tưởng",
     "d": "Chấm cao, trung bình, thấp theo độ nóng của chủ đề và mức hợp với kênh bạn."
    },
    {
     "t": "Giữ giọng kênh",
     "d": "Xem tiêu đề, video gần đây của bạn, chỉ lặp đề tài cũ khi có góc nhìn hoàn toàn mới."
    },
    {
     "t": "Vừa sức người làm",
     "d": "Ưu tiên ý tưởng một người có AI hỗ trợ làm được, xếp sau những ý cần ê-kíp lớn."
    }
   ],
   "steps": [
    {
     "t": "Khai báo kênh",
     "d": "Cho biết nền tảng, ngách, khán giả và 1 đến 2 kênh bạn muốn tham khảo."
    },
    {
     "t": "Chốt phạm vi",
     "d": "Nói cần bao nhiêu ý tưởng, cho tuần hay tháng, có giới hạn trong chủ đề nào không."
    },
    {
     "t": "Nhận danh sách",
     "d": "AI tìm trend, xem kênh tham khảo rồi trả danh sách đã xếp theo tiềm năng."
    },
    {
     "t": "Chọn và đào tiếp",
     "d": "Bạn chọn vài ý, yêu cầu thêm góc tiếp cận khác hoặc lên lịch làm trong tuần."
    }
   ],
   "need": [
    {
     "t": "Công cụ AI có tìm kiếm web",
     "d": "Phải bật tìm kiếm web thì AI mới lấy được tin và trend mới."
    },
    {
     "t": "Tiện ích Claude in Chrome, không bắt buộc",
     "d": "Cần khi muốn Claude Code tự xem YouTube Studio hoặc trang Facebook của bạn. Không cài thì dán tiêu đề vào chat."
    }
   ],
   "setup": [],
   "platforms": [
    "claude",
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Claude trên web tìm kiếm được tin tức nhưng không mở được YouTube Studio của bạn, hãy dán sẵn vài tiêu đề gần đây.",
   "prompts": [
    "Nghiên cứu trend ngách nấu ăn cho người bận rộn, đưa tôi 10 ý tưởng video YouTube cho tháng tới.",
    "Phân tích đối thủ giúp tôi: [dán link kênh]. Video nào của họ được quan tâm, vì sao, và tôi nên làm góc nào khác?",
    "Lên kế hoạch nội dung tuần này cho trang Facebook bán đồ gốm, 5 bài, một người làm được."
   ],
   "limits": [
    "AI chỉ đọc được số liệu công khai, không thấy lượt giữ chân hay doanh thu của kênh khác.",
    "Mức tiềm năng là nhận định để bạn chọn đề tài, skill không dự báo lượt xem.",
    "Facebook và TikTok chặn nhiều nội dung khi chưa đăng nhập, có lúc bạn phải dán tiêu đề hoặc ảnh chụp.",
    "Skill dừng ở ý tưởng và góc tiếp cận, chưa viết kịch bản đầy đủ."
   ],
   "audience": [
    "YouTuber, TikToker bí đề tài",
    "Chủ shop tự làm nội dung Fanpage",
    "Nhân viên content lên lịch tuần, tháng",
    "Người mới mở kênh cần chọn đề tài"
   ],
   "tags": [
    "tìm trend",
    "ý tưởng content",
    "phân tích đối thủ",
    "kế hoạch nội dung",
    "ý tưởng video"
   ],
   "image": "assets/skills/subagent-nghien-cuu.webp"
  },
  {
   "slug": "seo-video-youtube",
   "name": "seo-video-youtube",
   "title": "SEO Video YouTube Ngay Trong Studio",
   "kind": "agent",
   "groups": [
    "youtube",
    "sales",
    "agent"
   ],
   "short": "Đưa link video, AI điền tiêu đề, mô tả, chương, từ khóa, thẻ và màn hình kết thúc vào YouTube Studio.",
   "intro": [
    "Video vừa tải lên còn trống mô tả, chưa có chương, chưa gắn thẻ, và bạn phải mở từng mục trong YouTube Studio để điền. Bạn đưa link video, skill mở Studio trên trình duyệt, làm lần lượt 7 phần rồi bấm Lưu.",
    "Mốc chương lấy từ công cụ Hỏi Studio của YouTube, dựa trên nội dung thật của video. Tiêu đề được so với những video nhiều lượt xem nhất trên kênh bạn và chỉ sửa khi lệch kiểu. Từ khóa trộn cụm ngắn với cụm 4 đến 6 từ, dùng gần hết 500 ký tự YouTube cho phép."
   ],
   "input": [
    "Link video hoặc trang video đang mở trong YouTube Studio",
    "Đoạn giới thiệu cố định cuối mô tả của kênh, nếu có",
    "Danh sách video cũ cần thay đoạn cố định, nếu làm hàng loạt"
   ],
   "output": [
    "Mô tả đủ đoạn mở đầu, thông tin kênh, chương có mốc giờ và hashtag",
    "Ô từ khóa gần đầy 500 ký tự",
    "2 thẻ video liên quan và màn hình kết thúc 2 video",
    "Tiêu đề chỉnh theo kiểu các video nhiều lượt xem của kênh",
    "Tất cả đã lưu trong YouTube Studio"
   ],
   "features": [
    {
     "t": "Lấy chương từ video thật",
     "d": "Nhờ Hỏi Studio phân tích nội dung, lấy danh sách chương kèm mốc thời gian rồi đưa vào gần cuối mô tả."
    },
    {
     "t": "Gắn thẻ và màn hình kết thúc",
     "d": "Thêm 2 video cùng chủ đề vào thẻ, đặt mẫu 2 video ở khoảng 20 giây cuối."
    },
    {
     "t": "Điền từ khóa từng cụm",
     "d": "Gõ từng cụm một để YouTube tách đúng, cụm nào bị dính vào nhau thì sửa lại ngay."
    },
    {
     "t": "Chỉnh tiêu đề theo kênh",
     "d": "Xem các tiêu đề nhiều lượt xem nhất của kênh, tìm điểm chung và chỉ sửa tiêu đề đang lệch."
    },
    {
     "t": "Dựng mô tả theo thứ tự",
     "d": "Đoạn mở đầu nằm trên cùng, tiếp theo là thông tin kênh, chương video, cuối cùng là hashtag."
    },
    {
     "t": "Cập nhật hàng loạt video cũ",
     "d": "Thay đoạn giới thiệu cố định theo từng đợt tối đa 30 video, giữ nguyên phần riêng của mỗi video."
    }
   ],
   "steps": [
    {
     "t": "Mở YouTube Studio",
     "d": "Đăng nhập đúng kênh trên trình duyệt và để giao diện tiếng Việt."
    },
    {
     "t": "Đưa link video",
     "d": "Nói “SEO đầy đủ cho video này”. Lần đầu bạn gửi thêm đoạn giới thiệu cố định của kênh."
    },
    {
     "t": "Để AI làm từng mục",
     "d": "AI lấy chương, gắn thẻ, đặt màn hình kết thúc, điền từ khóa, chỉnh tiêu đề và mô tả."
    },
    {
     "t": "Xem lại trong Studio",
     "d": "AI lưu xong sẽ báo. Bạn đọc lại tiêu đề, mô tả rồi tự chuyển video sang công khai."
    },
    {
     "t": "Duyệt từng đợt",
     "d": "Khi làm nhiều video cũ, AI báo số đã xong sau mỗi đợt và chờ bạn nói tiếp tục."
    }
   ],
   "need": [
    {
     "t": "Công cụ điều khiển trình duyệt",
     "d": "Bắt buộc để điền và lưu vào Studio. Với Claude Code thì dùng tiện ích Claude in Chrome, cần gói Claude trả phí."
    },
    {
     "t": "Quyền sửa video trên kênh",
     "d": "Tài khoản Google đang đăng nhập phải là chủ kênh hoặc có quyền chỉnh sửa trong YouTube Studio."
    },
    {
     "t": "Kênh có nút Hỏi Studio",
     "d": "Skill lấy mốc chương từ đây. Kênh chưa có nút này thì bạn đưa bản lời thoại kèm mốc giờ."
    }
   ],
   "setup": [
    "Cài tiện ích Claude in Chrome từ Chrome Web Store rồi đăng nhập cùng tài khoản Claude đang dùng.",
    "Trong Claude Code gõ `/chrome` để nối với trình duyệt, chọn cho phép khi được hỏi.",
    "Mở studio.youtube.com, đăng nhập kênh và chuyển ngôn ngữ sang tiếng Việt."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Codex và Antigravity cần bật công cụ trình duyệt; Claude trên web chỉ viết được tiêu đề, mô tả, từ khóa để bạn tự dán.",
   "prompts": [
    "SEO đầy đủ cho video này: [dán link video]. Đoạn giới thiệu cố định của kênh tôi ở bên dưới.",
    "Video mới trên kênh tôi chưa được SEO. Thêm chương, từ khóa, thẻ và màn hình kết thúc, giữ nguyên tiêu đề.",
    "Thay đoạn giới thiệu cố định mới cho 10 video nhiều lượt xem nhất của kênh, làm xong thì dừng lại báo tôi."
   ],
   "limits": [
    "Skill không tra lượng tìm kiếm của từ khóa và không cam kết thứ hạng hay lượt xem.",
    "Skill không làm thumbnail và không tự chuyển video sang công khai.",
    "Thao tác dựa vào tên nút tiếng Việt của Studio, giao diện tiếng Anh hoặc khi YouTube đổi nút có thể bị vướng.",
    "Kênh mới ít video thì thiếu tiêu đề để so và thiếu video liên quan để gắn thẻ."
   ],
   "audience": [
    "YouTuber tự đăng và tự làm SEO",
    "Người quản lý nhiều kênh YouTube",
    "Doanh nghiệp có kênh video sản phẩm",
    "Giảng viên đăng bài giảng lên YouTube"
   ],
   "tags": [
    "SEO YouTube",
    "từ khóa YouTube",
    "mô tả video",
    "tiêu đề video",
    "chương video",
    "YouTube Studio"
   ],
   "image": "assets/skills/seo-video-youtube.webp"
  },
  {
   "slug": "dang-bai-tu-dong-da-kenh",
   "name": "dang-bai-tu-dong-da-kenh",
   "title": "Viết & Đăng Bài Facebook Đúng Giọng Kênh",
   "kind": "skill",
   "groups": [
    "sales",
    "agent"
   ],
   "short": "Đưa link kênh Facebook và ý tưởng, nhận bài viết đúng giọng kênh kèm nội dung ảnh hoặc kịch bản Reel.",
   "intro": [
    "Bài nhờ AI viết thường đọc là biết máy viết, đăng lên lạc hẳn với những bài cũ của bạn. Skill này đọc khoảng 10 bài gần nhất trên chính kênh bạn để học cách mở bài, độ dài, nhịp câu, xưng hô và lời kêu gọi, rồi mới viết.",
    "Bạn chỉ đưa ý tưởng, skill tự chọn bài chữ, ảnh đơn, carousel hay Reel và nói ngắn gọn lý do. Bài duyệt xong, nó mở Facebook hoặc Meta Business Suite, điền sẵn nội dung và dừng trước nút Đăng. Bạn xác nhận thì nó mới bấm."
   ],
   "input": [
    "Link kênh Facebook của bạn",
    "Ý tưởng, chủ đề hoặc thông tin sản phẩm",
    "Ảnh, video thật được phép đăng",
    "Ngày giờ và múi giờ nếu muốn hẹn lịch"
   ],
   "output": [
    "Bài Facebook hoàn chỉnh theo giọng kênh",
    "Chữ trên từng ảnh, từng trang carousel hoặc kịch bản Reel",
    "Lời kêu gọi và hashtag nếu kênh bạn vẫn dùng",
    "Bài đã đăng hoặc đã lên lịch sau khi bạn xác nhận"
   ],
   "features": [
    {
     "t": "Học giọng từ kênh bạn",
     "d": "Đọc khoảng 10 bài gần nhất, tách bài tự viết khỏi bài chia sẻ, ghi nhận hook, xưng hô và cách xuống dòng."
    },
    {
     "t": "Tự chọn định dạng",
     "d": "Chọn bài chữ, ảnh đơn, carousel, infographic hoặc Reel dựa trên ý tưởng và mục tiêu, kèm lý do ngắn."
    },
    {
     "t": "Viết cả phần hình",
     "d": "Soạn chữ cho từng ảnh hoặc kịch bản video đi cùng, bạn chuyển thẳng cho người thiết kế hay người quay."
    },
    {
     "t": "Giữ đúng sự thật",
     "d": "Thiếu số liệu hay trải nghiệm thì hỏi bạn, không tự thêm kết quả hoặc câu chuyện chưa từng xảy ra."
    },
    {
     "t": "Đăng và hẹn lịch",
     "d": "Điền bài cùng ảnh, video vào Facebook hoặc Meta Business Suite, cho bạn xem trước rồi chờ xác nhận mới bấm."
    }
   ],
   "steps": [
    {
     "t": "Khai báo kênh",
     "d": "Lần đầu bạn gửi link Facebook, mục tiêu của kênh và ảnh nào được dùng công khai."
    },
    {
     "t": "Đưa ý tưởng",
     "d": "Gửi chủ đề hoặc thông tin sản phẩm. Skill viết bài, chọn định dạng và soạn phần hình."
    },
    {
     "t": "Duyệt bản cuối",
     "d": "Bạn đọc, yêu cầu sửa câu chữ hoặc đổi định dạng cho tới khi ưng."
    },
    {
     "t": "Chọn giờ đăng",
     "d": "Nói đăng ngay hay hẹn giờ, trên trang nào. Bạn tự nhập mật khẩu và mã OTP nếu Facebook hỏi."
    },
    {
     "t": "Xác nhận lần cuối",
     "d": "Skill nhắc lại trang, câu mở đầu và giờ đăng. Bạn đồng ý thì nó bấm nút và báo kết quả."
    }
   ],
   "need": [
    {
     "t": "Trang hoặc hồ sơ Facebook",
     "d": "Nên để công khai và có sẵn khoảng 10 bài để học giọng. Kênh mới thì dán vài bài mẫu bạn tự viết."
    },
    {
     "t": "Công cụ điều khiển trình duyệt",
     "d": "Chỉ cần cho phần đăng và hẹn lịch. Với Claude Code thì dùng tiện ích Claude in Chrome, cần gói Claude trả phí."
    },
    {
     "t": "Ảnh hoặc video của bạn",
     "d": "Skill viết nội dung cho hình, bạn chuẩn bị file ảnh hoặc video để đăng kèm."
    }
   ],
   "setup": [
    "Chỉ cần viết bài thì bỏ qua các bước dưới.",
    "Cài tiện ích Claude in Chrome từ Chrome Web Store rồi đăng nhập cùng tài khoản Claude đang dùng.",
    "Trong Claude Code gõ `/chrome` để nối với trình duyệt, chọn cho phép khi được hỏi.",
    "Đăng nhập Facebook hoặc Meta Business Suite trên Chrome."
   ],
   "platforms": [
    "claude",
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Claude trên web viết được bài nhưng không đăng hộ, phần đăng và hẹn lịch cần Claude Code, Codex hoặc Antigravity có bật công cụ trình duyệt.",
   "prompts": [
    "Đây là link trang Facebook của tôi: [dán link]. Hãy đọc các bài gần đây rồi viết bài giới thiệu lớp yoga buổi sáng, mục tiêu kéo inbox.",
    "Viết bài Facebook về 5 lỗi hay gặp khi bảo quản cà phê rang, tự chọn định dạng phù hợp và viết luôn chữ trên từng ảnh.",
    "Lên lịch bài vừa duyệt lên trang của tôi lúc 20 giờ tối thứ Sáu, giờ Việt Nam. Cho tôi xem trước khi bấm."
   ],
   "limits": [
    "Skill chỉ làm cho Facebook, chưa đăng sang TikTok, Instagram hay Zalo.",
    "Skill viết chữ cho ảnh và kịch bản video, không tạo ảnh hay dựng video.",
    "Mỗi lần đăng đều phải có bạn xác nhận, không chạy ngầm tự đăng hằng ngày.",
    "Kênh để riêng tư hoặc có quá ít bài thì khó học giọng, bạn cần dán bài mẫu vào."
   ],
   "audience": [
    "Chủ shop tự viết bài cho Fanpage",
    "Người làm thương hiệu cá nhân trên Facebook",
    "Nhân viên content quản lý nhiều trang",
    "Coach, giảng viên cần đăng bài đều"
   ],
   "tags": [
    "viết bài Facebook",
    "đăng bài Facebook",
    "lên lịch bài đăng",
    "caption",
    "carousel",
    "content Fanpage"
   ],
   "image": "assets/skills/dang-bai-tu-dong-da-kenh.webp"
  },
  {
   "slug": "tao-video-viral",
   "name": "tao-video-viral",
   "title": "Dựng Video Tin Tức, Review, Giới Thiệu",
   "kind": "skill",
   "groups": [
    "video-edit",
    "youtube"
   ],
   "short": "Từ ý tưởng, bài viết hoặc link, dựng video dọc MP4 bằng hình thật, có giọng đọc và phụ đề karaoke.",
   "intro": [
    "Bạn có một link bài báo, một sản phẩm cần review hoặc vài dòng ý tưởng và muốn ra video dọc hoàn chỉnh. Skill đọc nguồn, viết kịch bản, gom ảnh và video thật, thêm giọng đọc rồi dựng thành MP4.",
    "Ít nhất 70% thời lượng phải là ảnh hoặc video thật về đúng chủ đề. Thiếu tư liệu thì AI dừng lại báo phần còn thiếu, không vẽ hình thay thế. Bài review dựng từ tài liệu cũng không được nói như thể đã dùng thử."
   ],
   "input": [
    "Ý tưởng, văn bản, link bài viết hoặc ảnh tham chiếu",
    "Ảnh, video thật nếu bạn có sẵn",
    "Dạng video: tin tức, review hoặc giới thiệu",
    "File giọng đọc riêng nếu muốn"
   ],
   "output": [
    "Video MP4 dọc 1080x1920, 30 fps, mặc định 45 giây",
    "Bảng ảnh xem trước các cảnh để duyệt trước khi xuất",
    "Danh sách nguồn ảnh, video đã dùng",
    "Cảnh TVC 4-10 giây từ ảnh nhân vật nếu bạn cần"
   ],
   "features": [
    {
     "t": "Ba khung kịch bản",
     "d": "Tin tức, review và giới thiệu có cách chia giây riêng, co giãn từ 15 đến 90 giây."
    },
    {
     "t": "Hook trong 2 giây đầu",
     "d": "Mở bằng câu hỏi, hệ quả hoặc lời nhận định, phần kết phải trả lời đúng điều đã mở."
    },
    {
     "t": "Phụ đề chạy theo lời",
     "d": "Mỗi lần hiện 2-5 từ, từ đang đọc đổi sang vàng, khớp với mốc thời gian của giọng đọc."
    },
    {
     "t": "Tìm và ghi nguồn tư liệu",
     "d": "Ưu tiên file của bạn, rồi tới trang chính thức và báo gốc, lưu lại link cùng cảnh sử dụng."
    },
    {
     "t": "Giữ dấu tiếng Việt",
     "d": "Font lỗi dấu, chữ tràn khung hoặc che mặt thì đổi font, dời chữ rồi mới cho bạn duyệt."
    },
    {
     "t": "Làm cảnh TVC",
     "d": "Dùng Google Flow biến ảnh nhân vật thành cảnh quay ngắn, giữ khuôn mặt, trang phục và đạo cụ."
    }
   ],
   "steps": [
    {
     "t": "Đưa đề bài",
     "d": "Dán link, ý tưởng hoặc ảnh, nói dạng video và số giây."
    },
    {
     "t": "Bổ sung tư liệu",
     "d": "AI tìm ảnh, video thật và báo nếu thiếu, bạn gửi thêm khi có."
    },
    {
     "t": "Duyệt bảng cảnh",
     "d": "Xem các khung hình, chữ và nhịp, nhắn phần muốn đổi."
    },
    {
     "t": "Nói “xuất”",
     "d": "AI chỉ xuất MP4 sau khi bạn đồng ý, rồi gửi file và danh sách nguồn."
    }
   ],
   "need": [
    {
     "t": "Node.js 22.19 trở lên và bộ hyperframes",
     "d": "Đều miễn phí. hyperframes dựng chữ động và cảnh, phải cài riêng vì không nằm trong file ZIP."
    },
    {
     "t": "FFmpeg",
     "d": "Miễn phí, dùng để xử lý và đọc thông số video xuất ra."
    },
    {
     "t": "Giọng đọc tiếng Việt",
     "d": "Dùng công cụ giọng đọc AI đang có trên máy, hoặc bạn gửi file tự thu."
    },
    {
     "t": "Tài khoản Google Flow",
     "d": "Chỉ cần khi làm cảnh TVC từ ảnh, mỗi cảnh tạo ra tính credit theo tài khoản của bạn."
    }
   ],
   "setup": [
    "Cài Node.js 22.19 trở lên tại nodejs.org. FFmpeg có thể nhờ AI cài.",
    "Mở Terminal, chạy lệnh `npx skills add heygen-com/hyperframes` rồi chọn nhóm Core Skills.",
    "Muốn làm cảnh TVC thì đăng nhập Google Flow trong trình duyệt của bạn."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Cần nền tảng chạy được lệnh trên máy. Làm cảnh TVC cần thêm quyền điều khiển trình duyệt để mở Google Flow.",
   "prompts": [
    "Làm video tin tức 45 giây từ bài báo này: [dán link].",
    "Làm video review nồi chiên không dầu 60 giây từ ảnh và clip trong D:\\review, nêu cả nhược điểm.",
    "Làm cảnh TVC 10 giây khung dọc từ ảnh người mẫu này, giữ nguyên khuôn mặt và trang phục."
   ],
   "limits": [
    "Chủ đề ít ảnh, video thật thì skill dừng cho tới khi bạn bổ sung tư liệu.",
    "Ảnh và video lấy từ nguồn khác vẫn có bản quyền, bạn cần xin phép hoặc cân nhắc trước khi đăng.",
    "Giọng AI có thể đọc sai tên riêng, nên nghe hết video trước khi đăng.",
    "Skill xuất file video, bạn tự đăng lên kênh."
   ],
   "audience": [
    "Người làm kênh tin tức, review ngắn",
    "Shop cần video giới thiệu sản phẩm",
    "Người làm TikTok, Reels, Shorts không quay mặt"
   ],
   "tags": [
    "video tin tức",
    "video review",
    "phụ đề karaoke",
    "tiktok",
    "shorts",
    "tvc ngắn"
   ],
   "image": "assets/skills/tao-video-viral.webp"
  },
  {
   "slug": "reel-facebook-viral",
   "name": "reel-facebook-viral",
   "title": "Xây Kênh Facebook Reels Từ Kho Video",
   "kind": "skill",
   "groups": [
    "sales",
    "video-edit",
    "agent"
   ],
   "short": "Biến kho video của bạn thành Reel 9:16 có chữ và nhạc, soạn caption, đặt lịch lên fanpage sau khi duyệt.",
   "intro": [
    "Trong máy bạn có hàng chục video quay sản phẩm, quán xá, hậu trường mà chưa đăng. Bỏ chúng vào kho cùng nhạc và nội dung chữ, mỗi lần nói “làm Reel tiếp theo” là skill lấy một video chưa dùng để dựng bài mới.",
    "Toàn bộ hướng dẫn bằng tiếng Việt nằm trong một file, bạn đọc và sửa quy tắc cho thương hiệu mình được. Lần đầu AI tự ghi 5 file công cụ ra máy. Muốn có sẵn script để chạy ngay thì chọn “Làm Reel Facebook, Có Sẵn Bộ Script”."
   ],
   "input": [
    "Video gốc, nhạc nền, logo nếu có",
    "Nội dung chữ đã duyệt, hoặc nhờ AI viết nháp",
    "Link kênh muốn học theo và link fanpage của bạn"
   ],
   "output": [
    "Reel MP4 1080x1920, 30 fps, mặc định 20 giây",
    "Ba ảnh xem trước tại 25%, 50% và 75% thời lượng",
    "Caption cho từng Reel",
    "Lịch đăng, mặc định tối đa 2 bài mỗi ngày"
   ],
   "features": [
    {
     "t": "Xoay vòng kho video",
     "d": "Dùng hết video chưa đăng rồi mới lặp lại, file bạn đánh dấu chặn thì không lấy."
    },
    {
     "t": "Giữ nguyên chữ đã duyệt",
     "d": "Chế độ giữ nguyên chỉ đổi chỗ xuống dòng. AI chỉ viết lại khi bạn cho phép."
    },
    {
     "t": "Dựng Reel chữ cố định",
     "d": "Video chạy chậm một nửa, nền tối nhẹ, tiêu đề lớn, từ khóa màu vàng chanh, nhạc nhỏ dần ở giây cuối."
    },
    {
     "t": "Học từ kênh mẫu",
     "d": "Xếp hạng bài của kênh theo lượt thích, bình luận, chia sẻ, lượt xem để rút ra chủ đề và cách mở bài."
    },
    {
     "t": "Đặt lịch đăng bài",
     "d": "Tìm giờ trống gần nhất, không xếp hai bài cùng một giờ, quảng cáo và tùy chọn trả phí luôn tắt."
    }
   ],
   "steps": [
    {
     "t": "Thiết lập lần đầu",
     "d": "Đưa link kênh mẫu và fanpage, AI tạo thư mục làm việc cùng file cấu hình thương hiệu."
    },
    {
     "t": "Bỏ tư liệu vào kho",
     "d": "Chép video, nhạc và logo vào ba thư mục đầu tiên."
    },
    {
     "t": "Gọi làm Reel",
     "d": "Nói “làm Reel tiếp theo”, kèm nội dung chữ nếu bạn đã có."
    },
    {
     "t": "Xem và duyệt",
     "d": "Xem video, caption, giờ đăng. Bạn gõ “Lên lịch” thì AI mới bấm nút."
    }
   ],
   "need": [
    {
     "t": "FFmpeg và FFprobe",
     "d": "Bộ phần mềm miễn phí để dựng video, cài một lần."
    },
    {
     "t": "Python 3.10 trở lên",
     "d": "Miễn phí, dùng để chạy các script của skill."
    },
    {
     "t": "Kho video và nhạc của bạn",
     "d": "Cần ít nhất một video và một file nhạc. Logo thì có cũng được."
    },
    {
     "t": "Fanpage và trình duyệt cho AI điều khiển",
     "d": "Chỉ cần khi muốn AI tải bài lên. Bạn tự đăng nhập Facebook, không gửi mật khẩu vào chat."
    }
   ],
   "setup": [
    "Nói với AI: “Chuẩn bị công cụ cho skill Reel”. AI cài FFmpeg, Python nếu thiếu và ghi 5 file công cụ vào thư mục reel-tools.",
    "Muốn đăng bài: kết nối trình duyệt với AI rồi tự đăng nhập Facebook trong trình duyệt đó."
   ],
   "platforms": [
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "Dựng video chạy được trên cả ba. Phần đăng bài cần nền tảng đang có quyền điều khiển trình duyệt.",
   "prompts": [
    "Thiết lập kênh Reel Facebook cho quán cà phê của tôi, kênh mẫu [dán link], fanpage [dán link].",
    "Dựng 5 Reel từ kho video, mỗi Reel một nội dung trong file noi-dung.txt, chưa đăng vội.",
    "Làm Reel tiếp theo và lên lịch 20 giờ tối mai, cho tôi xem trước khi đăng."
   ],
   "limits": [
    "Skill không tự tìm đoạn hay trong livestream dài. Nó lấy từ đầu video, nên hãy cắt sẵn clip ngắn vào kho.",
    "Chữ hiện cố định, không có phụ đề chạy theo lời nói, tiếng gốc bị thay bằng nhạc.",
    "Nhạc bạn phải tự cung cấp và có quyền sử dụng.",
    "Hai skill làm Reel Facebook cho ra cùng kiểu video, chỉ cần cài một."
   ],
   "audience": [
    "Chủ quán, chủ shop có nhiều video chưa đăng",
    "Người chạy fanpage một mình",
    "Đội nội dung muốn tự sửa quy tắc dựng Reel"
   ],
   "tags": [
    "facebook reels",
    "kho video",
    "làm reel hàng loạt",
    "lên lịch reel",
    "xây kênh facebook"
   ],
   "image": "assets/skills/reel-facebook-viral.webp"
  },
  {
   "slug": "ke-chuyen-ban-hang",
   "name": "ke-chuyen-ban-hang",
   "title": "Kể Chuyện Bán Hàng: 1 Ý Tưởng, 8 Cách Kể",
   "kind": "skill",
   "groups": [
    "sales"
   ],
   "short": "Đưa một ý tưởng hoặc sản phẩm, nhận 8 góc kể chuyện tiếng Việt hay bài hoàn chỉnh theo góc bạn chọn.",
   "intro": [
    "Bạn có sản phẩm và có chuyện để kể, nhưng viết ra lại thành bảng liệt kê công dụng. Đưa ý tưởng cho skill, bạn nhận 8 góc kể khác nhau, mỗi góc có câu mở đầu, cách triển khai và câu chốt, kèm gợi ý nên chọn góc nào.",
    "Chọn một số, skill viết luôn bài hoàn chỉnh để đăng. Bài giữ một thông điệp, đi từ tình huống cụ thể tới bài học rồi mới nhắc sản phẩm. Phần nào bạn chưa kể thì skill dùng tình huống giả định hoặc đánh dấu chỗ cần bổ sung, không dựng khách hàng hay số liệu."
   ],
   "input": [
    "Chủ đề, trải nghiệm hoặc thông điệp muốn kể",
    "Sản phẩm và người đọc bạn nhắm tới",
    "Góc kể, xưng hô, độ dài nếu đã có ý"
   ],
   "output": [
    "Bảng gợi ý 8 góc kể kèm một góc nên chọn",
    "Một bài hoàn chỉnh theo góc bạn chọn",
    "Hoặc 8 bài hoàn chỉnh, mỗi bài đăng riêng được"
   ],
   "features": [
    {
     "t": "Gợi ý 8 góc kể",
     "d": "Có góc của người bán, của khách, của người ngoài cuộc, nhìn về trước hoặc nhìn tới sau này."
    },
    {
     "t": "Viết ngay góc đã chọn",
     "d": "Bạn nói số hoặc tên góc, skill trả bài hoàn chỉnh, không đưa lại dàn ý."
    },
    {
     "t": "Viết cả 8 bài",
     "d": "Mỗi bài có diễn tiến riêng từ đầu tới cuối, đăng riêng lẻ được và khác hẳn bảy bài còn lại."
    },
    {
     "t": "Nhắc sản phẩm đúng chỗ",
     "d": "Nói rõ sản phẩm gỡ phần nào của khó khăn, chỉ thêm lời kêu gọi khi hợp mục tiêu bài."
    },
    {
     "t": "Sửa theo ý bạn",
     "d": "Đổi xưng hô, độ dài, nền tảng hoặc câu chốt mà vẫn giữ chủ đề và góc kể."
    }
   ],
   "steps": [
    {
     "t": "Đưa ý tưởng",
     "d": "Kể chuyện, sản phẩm và người đọc bằng vài câu. Có chi tiết thật thì đưa vào càng nhiều càng tốt."
    },
    {
     "t": "Chọn góc kể",
     "d": "Đọc 8 gợi ý rồi nhắn số bạn thích. Đã có góc trong đầu thì nói luôn từ đầu."
    },
    {
     "t": "Nhận bài và chỉnh",
     "d": "Đọc bài, thay chi tiết cho đúng trải nghiệm của bạn, yêu cầu sửa độ dài hoặc giọng kể."
    }
   ],
   "need": [
    {
     "t": "Không cần cài thêm phần mềm",
     "d": "Skill chỉ xử lý chữ, chạy ngay trong công cụ AI bạn đang dùng."
    }
   ],
   "setup": [],
   "platforms": [
    "claude",
    "claude-code",
    "codex",
    "antigravity"
   ],
   "platformNote": "",
   "prompts": [
    "Tôi bán nến thơm làm tay, muốn kể chuyện bán hàng về việc nghỉ ngơi sau giờ làm. Đề xuất 8 hướng cho tôi chọn.",
    "Viết bài theo góc của người còn lại: chị khách lần đầu mua máy lọc nước cho mẹ ở quê, xưng em gọi anh chị, khoảng 200 chữ.",
    "Viết cả 8 hướng cho thông điệp “ghi chép chi tiêu mỗi tối 5 phút”, cuối bài mời độc giả thử một bước."
   ],
   "limits": [
    "Skill chỉ viết chữ, không tạo ảnh, không dựng video và không đăng bài hộ.",
    "Chi tiết đời thật phải do bạn cung cấp, càng ít dữ kiện thì bài càng chung chung.",
    "Skill không tự thêm ưu đãi, lời chứng thực hay lời hứa doanh thu nếu bạn chưa đưa thông tin."
   ],
   "audience": [
    "Người bán hàng online viết bài mỗi ngày",
    "Người làm thương hiệu cá nhân",
    "Copywriter cần nhiều góc cho một đề tài",
    "Chủ quán, chủ xưởng muốn kể chuyện nghề"
   ],
   "tags": [
    "kể chuyện bán hàng",
    "storytelling",
    "viết content",
    "bài bán hàng",
    "copywriting"
   ],
   "image": "assets/skills/ke-chuyen-ban-hang.webp"
  }
 ]
};
