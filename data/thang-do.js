/* =====================================================================
   THANG ĐO & BẢNG KHẢO SÁT  (dễ sửa: mỗi câu là một dòng { ma, en, vi, cauHoi })
   - Nguồn chính: sheet "THANG ĐO" trong file THỦ KHOA KHÓA LUẬN.xlsx (bản TP.HCM).
   - "banCu": phiên bản trong file MA TRẬN NGHIÊN CỨU.xlsx (tên đề tài cũ "Việt Nam") để so sánh.
   - trangThai: 'ok' (đã có câu hỏi) | 'todo' (còn thiếu, cần bổ sung) | 'nhap' (gợi ý nháp).
   - ghiChuThay: chỗ ghi góp ý của Thầy (cột "THẦY EDIT" trong Excel, hiện đang trống).
   Thêm câu: chép một dòng { ... }, đổi mã và nội dung.
   ===================================================================== */
window.KL = window.KL || {};

KL.likert = ['Hoàn toàn không đồng ý', 'Không đồng ý', 'Trung lập', 'Đồng ý', 'Hoàn toàn đồng ý'];

KL.thangDo = [
  {
    ma: 'GMT', ten: 'Niềm tin vào thông điệp xanh', en: 'Green Message Trust', vaiTro: 'Biến trung gian (O)', trangThai: 'ok',
    nguonExcel: 'Israfilzade (2026); Chen (2010); Chen & Chang (2013)',
    nguonDeCuong: 'Chen (2010); Chen & Chang (2012)',
    ghiChuThay: '',
    cau: [
      { ma: 'GMT1', en: 'I trust the environmental claims made by this brand.', vi: 'Tôi tin tưởng các tuyên bố về môi trường mà thương hiệu này đưa ra.', cauHoi: 'Tôi tin tưởng những điều mà thông điệp môi trường trong video này khẳng định.' },
      { ma: 'GMT2', en: 'This brand appears genuinely committed to environmental sustainability.', vi: 'Thương hiệu này có vẻ thực sự cam kết với sự bền vững về môi trường.', cauHoi: 'Thông điệp môi trường trong video này thể hiện một cam kết bảo vệ môi trường thực sự.' },
      { ma: 'GMT3', en: 'I believe the environmental information provided in this advertisement.', vi: 'Tôi tin vào thông tin môi trường được cung cấp trong quảng cáo này.', cauHoi: 'Tôi tin vào các thông tin môi trường mà thông điệp trong video này cung cấp.' },
      { ma: 'GMT4', en: 'The brand seems honest about its environmental impact.', vi: 'Thương hiệu có vẻ trung thực về tác động môi trường của mình.', cauHoi: 'Thông điệp môi trường trong video này có vẻ trung thực.' }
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
    ma: 'GSI', ten: 'Bản sắc xanh cá nhân', en: 'Green Self-Identity', vaiTro: 'Biến điều tiết 2 (O → R)', trangThai: 'ok',
    nguonExcel: 'Van der Werff và cộng sự (2013b); Whitmarsh & O\'Neill (2010); Becerra và cộng sự (2023)',
    nguonDeCuong: 'Whitmarsh & O\'Neill (2010); Barbarossa và cộng sự (2015); Neves & Oliveira (2021); Ma và cộng sự (2026)',
    ghiChuThay: '',
    cau: [
      { ma: 'GSI1', en: 'Acting environmentally friendly is an important part of who I am.', vi: 'Hành động thân thiện với môi trường là một phần quan trọng trong con người tôi.', cauHoi: 'Hành động thân thiện với môi trường là một phần quan trọng trong con người tôi.' },
      { ma: 'GSI2', en: 'I am the type of person who acts environmentally friendly.', vi: 'Tôi là kiểu người hành động thân thiện với môi trường.', cauHoi: 'Tôi là kiểu người hành động thân thiện với môi trường.' },
      { ma: 'GSI3', en: 'I see myself as an environmentally friendly person.', vi: 'Tôi xem bản thân mình là một người thân thiện với môi trường.', cauHoi: 'Tôi xem bản thân là một người thân thiện với môi trường.' },
      { ma: 'GSI4', en: 'I think of myself as an environmentally friendly consumer.', vi: 'Tôi nghĩ về bản thân như một người tiêu dùng thân thiện với môi trường.', cauHoi: 'Tôi nghĩ mình là một người tiêu dùng thân thiện với môi trường.' },
      { ma: 'GSI5', en: 'I think of myself as someone who is very concerned with environmental issues.', vi: 'Tôi nghĩ bản thân là người rất quan tâm đến các vấn đề môi trường.', cauHoi: 'Tôi nghĩ mình là người quan tâm đến các vấn đề môi trường.' }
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
    ma: 'GVCI', ten: 'Ý định đồng sáng tạo giá trị xanh', en: 'Green Value Co-Creation Intention', vaiTro: 'Biến phụ thuộc (R)', trangThai: 'ok',
    nguonExcel: 'Yi & Gong (2013); Zhang và cộng sự (2025); Lu (2026)',
    nguonDeCuong: 'Yi & Gong (2013); de Leeuw và cộng sự (2015); Zhang và cộng sự (2025)',
    ghiChuThay: '',
    luuY: 'Cột tiếng Anh trong Excel đang là câu gốc của Yi & Gong (2013) (về "XYZ và nhân viên"), còn câu khảo sát đã được viết lại cho bối cảnh video. Khi dịch ngược (Brislin, 1970) nên có thêm bản tiếng Anh đã điều chỉnh.',
    cau: [
      { ma: 'GVCI1', en: 'I recommended XYZ and the employee to others.', vi: 'Tôi đã giới thiệu XYZ và nhân viên cho người khác.', cauHoi: 'Sau khi xem video này, tôi dự định chia sẻ video lên trang mạng xã hội của mình để giới thiệu thông điệp môi trường đến người khác.' },
      { ma: 'GVCI2', en: 'If I have a useful idea on how to improve service, I let the employee know.', vi: 'Nếu tôi có ý tưởng hữu ích về cách cải thiện dịch vụ, tôi sẽ cho nhân viên biết.', cauHoi: 'Sau khi xem video này, tôi dự định để lại bình luận góp ý để thông điệp môi trường trong video được hoàn thiện hơn.' },
      { ma: 'GVCI3', en: 'I encouraged friends and relatives to use XYZ.', vi: 'Tôi đã khuyến khích bạn bè và người thân sử dụng XYZ.', cauHoi: 'Sau khi xem video này, tôi dự định khuyến khích bạn bè và người thân hưởng ứng hành động bảo vệ môi trường được đề cập trong video.' },
      { ma: 'GVCI4', en: 'I said positive things about XYZ and the employee to others.', vi: 'Tôi đã nói những điều tích cực về XYZ và nhân viên với người khác.', cauHoi: 'Sau khi xem video này, tôi dự định tự tạo nội dung trên mạng xã hội để nói những điều tích cực về hành động bảo vệ môi trường được đề cập trong video.' },
      { ma: 'GVCI5', en: 'I give advice to other customers.', vi: 'Tôi đưa ra lời khuyên cho những khách hàng khác.', cauHoi: 'Sau khi xem video này, tôi dự định đưa ra lời khuyên về cách thực hiện hành động bảo vệ môi trường được đề cập trong video cho những người khác trên các hội nhóm mạng xã hội.' }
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

  /* ---------- 2 BIẾN THÍ NGHIỆM: CÒN THIẾU CÂU HỎI ---------- */
  {
    ma: 'MC-KHUNG', ten: 'Kiểm tra thao túng: Khung thông điệp', en: 'Manipulation check – message frame', vaiTro: 'Biến thí nghiệm 1 (S): Lợi ích / Mất mát', trangThai: 'todo',
    nguonExcel: '(chưa có)',
    nguonDeCuong: 'Perdue & Summers (1986); Lelo de Larrea (2025) — mục 5.2.1, 5.2.5, 5.3.6',
    ghiChuThay: '',
    canLam: 'Tìm thang đo gốc (tiếng Anh) cho câu hỏi kiểm tra khung, dịch ngược như các thang đo khác. Theo đề cương: người xem Khung Mất mát phải chấm "nhấn mạnh hậu quả tiêu cực" cao hơn, người xem Khung Lợi ích chấm "nhấn mạnh kết quả tích cực" cao hơn; kiểm định bằng t-test hai mẫu độc lập.',
    cau: [
      { ma: 'MCF1', en: '', vi: '', cauHoi: '[GỢI Ý NHÁP, lấy ý từ mục 5.2.5] Video này nhấn mạnh những kết quả tích cực có được khi hành động bảo vệ môi trường.', nhap: true },
      { ma: 'MCF2', en: '', vi: '', cauHoi: '[GỢI Ý NHÁP, lấy ý từ mục 5.2.5] Video này nhấn mạnh những hậu quả tiêu cực nếu không hành động bảo vệ môi trường.', nhap: true },
      { ma: 'MCF3', en: '', vi: '', cauHoi: '[TODO] Câu hỏi thứ ba (nếu thang đo gốc có)', todo: true }
    ]
  },
  {
    ma: 'MC-AI', ten: 'Kiểm tra thao túng: Sự tiết lộ AI', en: 'Manipulation check – AI disclosure', vaiTro: 'Biến thí nghiệm 2 (S): có / không nhãn AI', trangThai: 'todo',
    nguonExcel: '(chưa có)',
    nguonDeCuong: 'Perdue & Summers (1986); Lelo de Larrea (2025) — mục 5.2.5, 5.3.6',
    ghiChuThay: '',
    canLam: 'Theo đề cương, thao túng đạt khi người tham gia nhận biết đúng video có hay không có nhãn "Nội dung do AI tạo ra"; kiểm định bằng Chi-bình phương nên câu hỏi dạng lựa chọn (Có / Không / Không nhớ), không phải Likert. Cần tìm câu hỏi gốc trong tài liệu về nhãn AI mà bài đã trích.',
    dangCau: 'lua-chon',
    luaChon: ['Có', 'Không', 'Tôi không nhớ'],
    cau: [
      { ma: 'MCA1', en: '', vi: '', cauHoi: '[GỢI Ý NHÁP] Video bạn vừa xem có hiển thị dòng chữ "Nội dung do AI tạo ra" không?', nhap: true },
      { ma: 'MCA2', en: '', vi: '', cauHoi: '[TODO] Câu hỏi bổ sung về mức độ nhận thấy video được tạo bằng AI (nếu dùng)', todo: true }
    ]
  },
  {
    ma: 'DG-VIDEO', ten: 'Đánh giá kịch bản / video', en: 'Scenario realism & comprehension', vaiTro: 'Kiểm soát chất lượng kích thích', trangThai: 'todo',
    nguonExcel: '(chưa có)',
    nguonDeCuong: 'Perdue & Summers (1986); Lelo de Larrea (2025) — mục 5.2.1, 5.2.5',
    ghiChuThay: '',
    canLam: 'Đề cương nêu đánh giá độ chân thực, mức độ dễ hiểu và độ đáng tin của kịch bản; điểm trung bình của cả 4 video phải cao hơn trung điểm thang đo. Cần câu hỏi gốc có nguồn.',
    cau: [
      { ma: 'DGV1', en: '', vi: '', cauHoi: '[TODO] Độ dễ hiểu của video', todo: true },
      { ma: 'DGV2', en: '', vi: '', cauHoi: '[TODO] Độ chân thực của video', todo: true },
      { ma: 'DGV3', en: '', vi: '', cauHoi: '[TODO] Độ đáng tin của tình huống', todo: true }
    ]
  }
];

/* Các phần khác của bảng hỏi (theo trình tự ở mục 5.3.5). Câu nào là nháp thì ghi rõ. */
KL.bangHoi = [
  { buoc: 'Giới thiệu và đồng thuận', moTa: 'Mục đích nghiên cứu, tự nguyện, quyền dừng bất cứ lúc nào, bảo mật, "không có câu trả lời đúng hay sai" (mục 5.3.5).', trangThai: 'todo' },
  { buoc: 'Câu hỏi sàng lọc', moTa: 'Ba điều kiện ở mục 5.3.2.', trangThai: 'nhap',
    cau: ['[NHÁP] Bạn sinh năm nào? (chỉ nhận 1997–2008, đã đủ 18 tuổi)',
          '[NHÁP] Hiện bạn có sinh sống tại TP. Hồ Chí Minh không?',
          '[NHÁP] Bạn có thường xuyên dùng ít nhất một trong các mạng xã hội: TikTok, Facebook, Instagram, YouTube?',
          '[NHÁP] Bạn đã từng xem, theo dõi hoặc tương tác với nội dung về môi trường / lối sống xanh trên mạng xã hội chưa?',
          '[NHÁP] Bạn đã từng tham gia thảo luận nhóm hoặc khảo sát thử của nghiên cứu này chưa? (loại nếu có)'] },
  { buoc: 'Phân ngẫu nhiên và xem video', moTa: 'Mỗi người xem đúng 1 trong 4 video C1–C4; phải xem hết mới sang câu tiếp theo.', trangThai: 'ok' },
  { buoc: 'Niềm tin vào thông điệp xanh', moTa: 'GMT1–GMT4 (Likert 5 mức).', ma: 'GMT', trangThai: 'ok' },
  { buoc: 'Bản sắc xanh cá nhân', moTa: 'GSI1–GSI5 (Likert 5 mức).', ma: 'GSI', trangThai: 'ok' },
  { buoc: 'Ý định đồng sáng tạo giá trị xanh', moTa: 'GVCI1–GVCI5 (Likert 5 mức).', ma: 'GVCI', trangThai: 'ok' },
  { buoc: 'Câu kiểm tra mức độ chú ý (xen giữa các câu GMT, GSI, GVCI)', moTa: 'Attention check được xen vào giữa các câu thang đo; hệ thống ghi thêm thời gian hoàn thành để loại phiếu trả lời quá nhanh (mục 5.3.5).', trangThai: 'todo', cau: ['[TODO] Ví dụ dạng câu: "Với câu này, vui lòng chọn Đồng ý". Cần chốt cách đặt câu và vị trí xen.'] },
  { buoc: 'Kiểm tra thao túng và đánh giá video', moTa: 'Đặt ngay sau phần đo Niềm tin vào thông điệp xanh, Bản sắc xanh cá nhân và Ý định đồng sáng tạo: không đặt ngay sau video (tránh để người trả lời đoán ra mục đích, Hauser và cộng sự, 2018) và không để cuối bảng hỏi (người trả lời có thể quên video). Câu kiểm tra thao túng dùng ở cả khảo sát thử nghiệm và nghiên cứu chính thức (Hauser và cộng sự, 2018; Kane & Barabas, 2019) (mục 5.2.5, 5.3.5).', ma: 'MC-KHUNG MC-AI DG-VIDEO', trangThai: 'todo' },
  { buoc: 'Thông tin nhân khẩu học', moTa: 'Ít nhất các biến dùng để theo dõi cơ cấu mẫu và kiểm tra cân bằng nhóm: giới tính, năm sinh, nghề nghiệp, khu vực sinh sống (mục 5.3.3, 5.3.6).', trangThai: 'todo' },
  { buoc: 'Giải thích sau thí nghiệm (debrief)', moTa: 'Cho biết tổ chức, tài khoản là giả định và video do AI tạo ra (Saunders và cộng sự, 2019).', trangThai: 'todo' }
];

/* 4 video minh họa đang có trong thư mục videos/ */
KL.videos = [
  { ma: 'C1', khung: 'Lợi ích', nhan: true, file: 'videos/c1-loi-ich-co-nhan-ai.mp4?v=2' },
  { ma: 'C2', khung: 'Lợi ích', nhan: false, file: 'videos/c2-loi-ich-khong-nhan.mp4?v=2' },
  { ma: 'C3', khung: 'Mất mát', nhan: true, file: 'videos/c3-mat-mat-co-nhan-ai.mp4?v=2' },
  { ma: 'C4', khung: 'Mất mát', nhan: false, file: 'videos/c4-mat-mat-khong-nhan.mp4?v=2' }
];
