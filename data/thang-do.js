/* =====================================================================
   THANG ĐO & BẢNG KHẢO SÁT  (dễ sửa: mỗi câu là một dòng { ma, en, vi, cauHoi })
   - KL.thangDo: các thang đo Likert 5 mức, sắp theo đúng thứ tự trong bảng hỏi.
   - KL.khaoSat: toàn bộ bảng hỏi theo từng phần (trang mở đầu → kết thúc).
   - "banCu": phiên bản cũ (tên đề tài "Việt Nam") để so sánh.
   - ghiChuThay: chỗ ghi góp ý của Thầy.
   Thêm câu: chép một dòng { ... }, đổi mã và nội dung.
   ===================================================================== */
window.KL = window.KL || {};

KL.likert = ['Hoàn toàn không đồng ý', 'Không đồng ý', 'Trung lập', 'Đồng ý', 'Hoàn toàn đồng ý'];

KL.thangDo = [
  {
    ma: 'GMT', ten: 'Niềm tin vào thông điệp xanh', en: 'Green Message Trust', vaiTro: 'Biến trung gian (O)', loai: 'BIẾN TRUNG GIAN', phan: '3.1', trangThai: 'ok',
    nguonExcel: "Israfilzade (2026); Chen (2010); Chen & Chang (2013)",
    nguonDeCuong: "Chen (2010); Chen & Chang (2012)",
    moTa: "Phần này tìm hiểu cảm nhận của bạn về mức độ đáng tin của thông điệp môi trường trong video vừa xem.",
    cauMoDau: "Dựa trên video vừa xem, bạn vui lòng cho biết mức độ đồng ý của mình với các phát biểu sau?",
    ghiChuThay: '',
    cau: [
      {"ma": "GMT1", "en": "I trust the environmental claims made by this brand.", "vi": "Tôi tin tưởng các tuyên bố về môi trường mà thương hiệu này đưa ra.", "cauHoi": "Tôi tin tưởng những điều mà thông điệp môi trường trong video này đưa ra."},
      {"ma": "GMT2", "en": "This brand appears genuinely committed to environmental sustainability.", "vi": "Thương hiệu này có vẻ thực sự cam kết với sự bền vững về môi trường.", "cauHoi": "Thông điệp môi trường trong video này thể hiện một cam kết bảo vệ môi trường thực sự."},
      {"ma": "GMT3", "en": "I believe the environmental information provided in this advertisement.", "vi": "Tôi tin vào thông tin môi trường được cung cấp trong quảng cáo này.", "cauHoi": "Tôi tin vào các thông tin môi trường mà thông điệp trong video này cung cấp."},
      {"ma": "GMT4", "en": "The brand seems honest about its environmental impact.", "vi": "Thương hiệu có vẻ trung thực về tác động môi trường của mình.", "cauHoi": "Thông điệp môi trường trong video này có vẻ trung thực."}
    ],
    banCu: {
      ten: 'Niềm tin xanh (Green Trust)', nguon: 'Chen & Chang (2012); Israfilzade (2026)',
      cau: [
        { ma: 'GMT1', en: 'I trust the environmental claims presented in this advertisement.', cauHoi: 'Tôi tin tưởng vào tính xác thực của thông điệp môi trường trong quảng cáo AI tạo sinh này.' },
        { ma: 'GMT2', en: 'The environmental message delivered by the brand in this ad appears honest.', cauHoi: 'Thông điệp môi trường được truyền tải trong quảng cáo AI tạo sinh này là trung thực.' },
        { ma: 'GMT3', en: 'I believe the environmental information provided in this advertisement is reliable.', cauHoi: 'Tôi tin rằng các thông tin trong thông điệp môi trường của quảng cáo AI tạo sinh này là đáng tin cậy.' },
        { ma: 'GMT4', en: 'The brand demonstrates genuine commitment to environmental protection through this ad.', cauHoi: 'Thông điệp trong quảng cáo AI tạo sinh này thể hiện sự chân thành đối với các cam kết bảo vệ môi trường.' }
      ]
    }
  },
  {
    ma: 'GVCI', ten: 'Ý định đồng sáng tạo giá trị xanh', en: 'Green Value Co-Creation Intention', vaiTro: 'Biến phụ thuộc (R)', loai: 'BIẾN PHỤ THUỘC', phan: '3.2', trangThai: 'ok',
    nguonExcel: "Yi & Gong (2013); Zhang và cộng sự (2025); Lu (2026)",
    nguonDeCuong: "Yi & Gong (2013); de Leeuw và cộng sự (2015); Zhang và cộng sự (2025)",
    moTa: "Phần này tìm hiểu những việc bạn dự định hoặc không dự định làm liên quan đến thông điệp môi trường sau khi xem video.",
    cauMoDau: "Hãy nghĩ về những việc bạn có thể làm trên mạng xã hội và với người xung quanh trong thời gian tới. Bạn đồng ý ở mức nào với các phát biểu sau?",
    ghiChuThay: '',
    luuY: 'Cột tiếng Anh là câu gốc của Yi & Gong (2013) (về "XYZ và nhân viên"), còn câu khảo sát đã được viết lại cho bối cảnh video giảm đồ nhựa dùng một lần. Khi dịch ngược (Brislin, 1970) nên có thêm bản tiếng Anh đã điều chỉnh.',
    cau: [
      {"ma": "GVCI1", "en": "I recommended XYZ and the employee to others.", "vi": "Tôi đã giới thiệu XYZ và nhân viên cho người khác.", "cauHoi": "Sau khi xem video này, tôi dự định chia sẻ video lên trang mạng xã hội của mình để giới thiệu thông điệp môi trường đến người khác."},
      {"ma": "GVCI2", "en": "If I have a useful idea on how to improve service, I let the employee know.", "vi": "Nếu tôi có ý tưởng hữu ích về cách cải thiện dịch vụ, tôi sẽ cho nhân viên biết.", "cauHoi": "Sau khi xem video này, tôi dự định để lại bình luận góp ý để thông điệp môi trường trong video được hoàn thiện hơn."},
      {"ma": "GVCI3", "en": "I encouraged friends and relatives to use XYZ.", "vi": "Tôi đã khuyến khích bạn bè và người thân sử dụng XYZ.", "cauHoi": "Sau khi xem video này, tôi dự định khuyến khích bạn bè và người thân hưởng ứng việc giảm sử dụng đồ nhựa dùng một lần."},
      {"ma": "GVCI4", "en": "I said positive things about XYZ and the employee to others.", "vi": "Tôi đã nói những điều tích cực về XYZ và nhân viên với người khác.", "cauHoi": "Sau khi xem video này, tôi dự định tự tạo nội dung trên mạng xã hội để nói những điều tích cực về việc giảm sử dụng đồ nhựa dùng một lần."},
      {"ma": "GVCI5", "en": "I give advice to other customers.", "vi": "Tôi đưa ra lời khuyên cho những khách hàng khác.", "cauHoi": "Sau khi xem video này, tôi dự định đưa ra lời khuyên về cách giảm sử dụng đồ nhựa dùng một lần cho những người khác trên các hội nhóm mạng xã hội."}
    ],
    banCu: {
      ten: 'Ý định đồng sáng tạo giá trị xanh', nguon: 'Yi & Gong (2013); Wijayanto và cộng sự (2026)',
      cau: [
        { ma: 'GVCI1', en: 'I intend to actively participate in the green campaign promoted in this advertisement on social media.', cauHoi: 'Tôi dự định tích cực tham gia vào hoạt động/chiến dịch xanh được phát động từ thông điệp môi trường trong quảng cáo AI tạo sinh này trên mạng xã hội.' },
        { ma: 'GVCI2', en: 'I intend to share this advertisement on my social media page to spread the environmental message.', cauHoi: 'Tôi dự định sẽ chia sẻ bài đăng quảng cáo chứa thông điệp môi trường này lên trang cá nhân hoặc hội nhóm để lan tỏa giá trị xanh.' },
        { ma: 'GVCI3', en: 'I intend to leave constructive comments or feedback regarding the environmental message under this post.', cauHoi: 'Tôi dự định sẽ để lại các bình luận, phản hồi hoặc góp ý có tính xây dựng dưới bài đăng chứa thông điệp môi trường này.' },
        { ma: 'GVCI4', en: 'I am willing to create my own digital content (posts, images, stories) to support this brand\'s green campaign.', cauHoi: 'Tôi sẵn lòng tự tạo các nội dung số (bài viết, hình ảnh, video/story) để hưởng ứng thông điệp môi trường này trên mạng xã hội.' },
        { ma: 'GVCI5', en: 'I intend to tag or invite my friends to join this green initiative on social media.', cauHoi: 'Tôi dự định sẽ gắn thẻ (tag) hoặc kêu gọi bạn bè cùng tham gia đóng góp ý kiến cho thông điệp môi trường này trên mạng xã hội.' }
      ]
    }
  },
  {
    ma: 'GSI', ten: 'Bản sắc xanh cá nhân', en: 'Green Self-Identity', vaiTro: 'Biến điều tiết 2 (O → R)', loai: 'BIẾN ĐIỀU TIẾT 2', phan: '3.3', trangThai: 'ok',
    nguonExcel: "Van der Werff và cộng sự (2013b); Whitmarsh & O'Neill (2010); Becerra và cộng sự (2023)",
    nguonDeCuong: "Whitmarsh & O'Neill (2010); Barbarossa và cộng sự (2015); Neves & Oliveira (2021); Ma và cộng sự (2026)",
    moTa: "Phần này tìm hiểu cách bạn nhìn nhận bản thân nói chung, không liên quan đến video vừa xem.",
    cauMoDau: "Hãy nghĩ về bản thân bạn trong cuộc sống hằng ngày. Bạn đồng ý ở mức nào với các phát biểu sau?",
    ghiChuThay: '',
    cau: [
      {"ma": "GSI1", "en": "Acting environmentally friendly is an important part of who I am.", "vi": "Hành động thân thiện với môi trường là một phần quan trọng trong con người tôi.", "cauHoi": "Hành động thân thiện với môi trường là một phần quan trọng trong con người tôi."},
      {"ma": "GSI2", "en": "I am the type of person who acts environmentally friendly.", "vi": "Tôi là kiểu người hành động thân thiện với môi trường.", "cauHoi": "Tôi là kiểu người hành động thân thiện với môi trường."},
      {"ma": "GSI3", "en": "I see myself as an environmentally friendly person.", "vi": "Tôi xem bản thân mình là một người thân thiện với môi trường.", "cauHoi": "Tôi xem bản thân là một người thân thiện với môi trường."},
      {"ma": "GSI4", "en": "I think of myself as an environmentally friendly consumer.", "vi": "Tôi nghĩ về bản thân như một người tiêu dùng thân thiện với môi trường.", "cauHoi": "Tôi nghĩ mình là một người tiêu dùng thân thiện với môi trường."},
      {"ma": "GSI5", "en": "I think of myself as someone who is very concerned with environmental issues.", "vi": "Tôi nghĩ bản thân là người rất quan tâm đến các vấn đề môi trường.", "cauHoi": "Tôi nghĩ mình là người quan tâm đến các vấn đề môi trường."}
    ],
    banCu: {
      ten: 'Bản sắc xanh cá nhân', nguon: 'Whitmarsh & O\'Neill (2010); Neves & Oliveira (2021)',
      cau: [
        { ma: 'GSI1', en: 'Acting environmentally friendly is an important part of who I am.', cauHoi: 'Hành động thân thiện với môi trường là một phần quan trọng trong con người tôi.' },
        { ma: 'GSI2', en: 'I am the type of person who acts environmentally friendly.', cauHoi: 'Tôi là kiểu người hành động thân thiện với môi trường.' },
        { ma: 'GSI3', en: 'I see myself as an environmentally friendly person.', cauHoi: 'Tôi xem bản thân là một người thân thiện với môi trường.' },
        { ma: 'GSI4', en: 'I think of myself as a \'green\' consumer.', cauHoi: 'Tôi nghĩ mình là một người tiêu dùng thân thiện với môi trường.' }
      ]
    }
  },
  {
    ma: 'MC-KHUNG', ten: 'Kiểm tra thao túng: Khung thông điệp', en: 'Manipulation check – message frame', vaiTro: 'Biến thí nghiệm 1 (S): Lợi ích / Mất mát', loai: 'KIỂM TRA THAO TÚNG', phan: '4', trangThai: 'ok',
    nguonExcel: '', nguonDeCuong: 'Perdue & Summers (1986); Lelo de Larrea (2025)',
    ghiChuThay: '',
    cau: [
      {"ma": "MC_F1", "en": "", "vi": "", "cauHoi": "Thông điệp trong video này nhấn mạnh những kết quả tích cực đạt được khi giảm sử dụng đồ nhựa dùng một lần.", "kyVong": "C1, C2 cao hơn C3, C4"},
      {"ma": "MC_F2", "en": "", "vi": "", "cauHoi": "Hình ảnh trong video này cho thấy kênh rạch và đường phố của thành phố sạch sẽ, thông thoáng.", "kyVong": "C1, C2 cao hơn C3, C4"}
    ]
  },
  {
    ma: 'MC-AI', ten: 'Kiểm tra thao túng: Sự tiết lộ AI', en: 'Manipulation check – AI disclosure', vaiTro: 'Biến thí nghiệm 2 (S): có / không nhãn AI', loai: 'KIỂM TRA THAO TÚNG', phan: '4', trangThai: 'ok',
    nguonExcel: '', nguonDeCuong: 'Perdue & Summers (1986); Lelo de Larrea (2025)',
    ghiChuThay: '',
    cau: [
      {"ma": "MC_AI1", "en": "", "vi": "", "cauHoi": "Khi xem video này, tôi nhận thấy có hiển thị nội dung do AI tạo ra.", "kyVong": "C1, C3 cao hơn C2, C4"},
      {"ma": "MC_AI2", "en": "", "vi": "", "cauHoi": "Video này minh bạch với người xem về cách nội dung được tạo ra.", "kyVong": "C1, C3 cao hơn C2, C4"}
    ]
  }
];

/* Toàn bộ bảng hỏi theo từng phần, đúng thứ tự người trả lời gặp.
   - vanBan: đoạn chữ hiển thị (không phải câu hỏi); luaChon: các phương án; dieuKien: điều kiện đi tiếp / đáp án đúng.
   - thangDo: phần này dùng các thang đo Likert ở KL.thangDo (theo mã). */
KL.khaoSat = [
  {"phan": "TRANG MỞ ĐẦU", "cau": [{"ma": "GT", "ten": "Giới thiệu", "vanBan": "Chào bạn, mình là sinh viên ngành Truyền thông Đa phương tiện, Trường Đại học Văn Lang, đang thực hiện khóa luận tốt nghiệp về cách người trẻ cảm nhận các video ngắn trên mạng xã hội.\nBạn sẽ xem một video khoảng 30 giây, sau đó trả lời một số câu hỏi theo cảm nhận của mình. Khảo sát mất khoảng 8–10 phút và không có câu trả lời đúng hay sai về cảm nhận. Việc tham gia là tự nguyện, bạn có thể dừng bất kỳ lúc nào. Phiếu không thu thập họ tên, dữ liệu chỉ được phân tích tổng hợp và dùng cho mục đích nghiên cứu.\nKhi chọn “Tôi đồng ý”, bạn xác nhận đã đọc thông tin trên và tự nguyện tham gia."}, {"ma": "DT", "ten": "Đồng thuận", "cauHoi": "Bạn có đồng ý tham gia khảo sát không?", "luaChon": ["Tôi đồng ý", "Tôi không đồng ý"], "dieuKien": "Không đồng ý → kết thúc khảo sát"}]},
  {"phan": "PHẦN 1. CÂU HỎI SÀNG LỌC", "cau": [{"ma": "S1", "ten": "Độ tuổi", "cauHoi": "Bạn hiện bao nhiêu tuổi?", "luaChon": ["Dưới 18 tuổi", "18–21 tuổi", "22–25 tuổi", "26–29 tuổi", "Trên 29 tuổi"], "dieuKien": "Đi tiếp khi: 18–29 tuổi"}, {"ma": "S2", "ten": "Nơi sinh sống", "cauHoi": "Nơi sinh sống hiện tại của bạn?", "luaChon": ["TP.HCM", "Khác"], "dieuKien": "Đi tiếp khi: TP.HCM"}, {"ma": "S3", "ten": "Sử dụng mạng xã hội", "cauHoi": "Bạn có thường xuyên sử dụng ít nhất một nền tảng mạng xã hội (TikTok, Facebook, Instagram, YouTube…) không?", "luaChon": ["Có", "Không"], "dieuKien": "Đi tiếp khi: Có"}, {"ma": "S4", "ten": "Tiếp xúc nội dung xanh", "cauHoi": "Bạn đã từng xem, theo dõi hoặc tương tác với nội dung về môi trường hoặc lối sống xanh trên mạng xã hội chưa?", "luaChon": ["Đã từng", "Chưa từng"], "dieuKien": "Đi tiếp khi: Đã từng"}, {"ma": "S5", "ten": "Tiếp xúc nội dung AI", "cauHoi": "Bạn đã từng tiếp xúc với các nội dung AI trên mạng xã hội bao giờ chưa?", "luaChon": ["Đã từng", "Chưa từng"], "dieuKien": "Đi tiếp khi: Đã từng"}]},
  {"phan": "PHẦN 2. XEM VIDEO", "ghiChu": "Mỗi người chỉ xem một trong bốn video C1–C4.", "cau": [{"ma": "HD", "ten": "Hướng dẫn xem video", "vanBan": "Bạn sắp xem một video ngắn được trình bày như trên mạng xã hội. Vui lòng bật âm thanh và xem hết video, như khi bạn đang lướt mạng xã hội bình thường. Xem xong, bạn bấm “Tiếp tục”.", "video": true}, {"ma": "V0", "ten": "Kiểm tra kỹ thuật", "cauHoi": "Bạn có xem được toàn bộ video và nghe rõ âm thanh không?", "luaChon": ["Xem trọn và nghe rõ", "Xem trọn nhưng âm thanh không rõ", "Không xem trọn"], "dieuKien": "Không xem trọn → xem lại hoặc kết thúc"}]},
  {"phan": "PHẦN 3. BA THANG ĐO: NIỀM TIN → Ý ĐỊNH → BẢN SẮC", "thangDo": ["GMT", "GVCI", "GSI"]},
  {"phan": "PHẦN 4. CÂU HỎI THAO TÚNG", "thangDo": ["MC-KHUNG", "MC-AI"]},
  {"phan": "PHẦN 5. CÂU HỎI ATTENTION", "cau": [{"ma": "AC1", "ten": "Hành động được nhắc đến", "cauHoi": "Video có nhắc đến việc mang theo những vật dụng nào?", "luaChon": ["Bình nước và túi riêng", "Hộp cơm và đũa riêng", "Áo mưa và khẩu trang", "Tôi không nhớ"], "dieuKien": "Đáp án đúng: Bình nước và túi riêng"}, {"ma": "AC2", "ten": "Tài khoản đăng video", "cauHoi": "Tài khoản đăng video có tên là gì?", "luaChon": ["Góc Xanh Thành Phố", "Sống Xanh Mỗi Ngày", "Xanh Sài Gòn", "Tôi không nhớ"], "dieuKien": "Đáp án đúng: Góc Xanh Thành Phố"}, {"ma": "AC3", "ten": "Nhãn AI trong video", "cauHoi": "Trong video bạn vừa xem, có xuất hiện dòng thông báo cho biết nội dung do AI tạo ra không?", "luaChon": ["Có", "Không", "Tôi không nhớ"], "dieuKien": "Đáp án đúng: C1, C3: Có; C2, C4: Không"}]},
  {"phan": "PHẦN 6. NHÂN KHẨU HỌC", "ghiChu": "Độ tuổi lấy từ câu S1.", "cau": [{"ma": "D1", "ten": "Giới tính", "cauHoi": "Giới tính của bạn là?", "luaChon": ["Nam", "Nữ"]}, {"ma": "D2", "ten": "Trình độ học vấn", "cauHoi": "Trình độ học vấn cao nhất bạn đã hoàn thành hoặc đang theo học?", "luaChon": ["Trung học phổ thông", "Trung cấp/ Cao đẳng", "Đại học", "Sau đại học"]}, {"ma": "D3", "ten": "Công việc", "cauHoi": "Công việc hiện tại của bạn là?", "luaChon": ["Đi học", "Đi làm", "Vừa học vừa làm", "Khác"]}, {"ma": "D4", "ten": "Thời gian dùng mạng xã hội", "cauHoi": "Trung bình mỗi ngày bạn dùng mạng xã hội bao lâu?", "luaChon": ["Dưới 1 giờ", "Từ 1 đến dưới 3 giờ", "Từ 3 đến dưới 5 giờ", "Từ 5 giờ trở lên"]}, {"ma": "D5", "ten": "Mức độ xem video AI", "cauHoi": "Bạn có thường xem video do AI tạo ra trên mạng xã hội không?", "luaChon": ["Không bao giờ", "Hiếm khi", "Thỉnh thoảng", "Thường xuyên", "Rất thường xuyên"]}, {"ma": "D6", "ten": "Thái độ với nội dung AI", "cauHoi": "Nhìn chung, thái độ của bạn với nội dung do AI tạo ra là?", "luaChon": ["Rất tiêu cực", "Tiêu cực", "Trung lập", "Tích cực", "Rất tích cực"]}]},
  {"phan": "KẾT THÚC", "cau": [{"ma": "KT", "ten": "Lời cảm ơn", "vanBan": "Khảo sát đã kết thúc. Cảm ơn bạn đã dành thời gian tham gia và chia sẻ cảm nhận của mình!\n\nThông tin về video bạn vừa xem: Tài khoản “Góc Xanh Thành Phố” (@gocxanh.thanhpho) trong video là tài khoản giả định, được tạo riêng cho nghiên cứu này và không phải một tổ chức có thật. Video được tạo bằng công cụ AI, kể cả hình ảnh nhân vật và giọng đọc. Các lượt thích, bình luận và chia sẻ hiển thị trong video cũng là số liệu mô phỏng. Nếu có thắc mắc về nghiên cứu, bạn có thể liên hệ người thực hiện khảo sát."}]}
];

/* 4 video minh họa đang có trong thư mục videos/ */
KL.videos = [
  { ma: 'C1', khung: 'Lợi ích', nhan: true, file: 'videos/c1-loi-ich-co-nhan-ai.mp4?v=3' },
  { ma: 'C2', khung: 'Lợi ích', nhan: false, file: 'videos/c2-loi-ich-khong-nhan.mp4?v=3' },
  { ma: 'C3', khung: 'Mất mát', nhan: true, file: 'videos/c3-mat-mat-co-nhan-ai.mp4?v=3' },
  { ma: 'C4', khung: 'Mất mát', nhan: false, file: 'videos/c4-mat-mat-khong-nhan.mp4?v=3' }
];
