/* TỔNG QUAN dạng trình chiếu: tóm gọn đề cương 27.12.
   Mọi số liệu và trích dẫn lấy từ đề cương; "sec" = mục trong file Word để bấm xem đoạn gốc.
   Muốn sửa chữ trên slide: sửa file này. Thứ tự slide = thứ tự trong mảng. */
window.KL = window.KL || {};
KL.tongQuan = {
  tieuDe: 'Thông điệp môi trường trong video ngắn do AI tạo sinh thúc đẩy ý định đồng sáng tạo giá trị xanh của Gen Z tại Thành phố Hồ Chí Minh',
  sinhVien: 'Cao Lâm Ngọc Hân',
  gvhd: 'ThS. Trần Ngọc Anh Vũ',
  donVi: 'Khoa Quan hệ công chúng – Truyền thông · Trường Đại học Văn Lang',
  cauHoiMo: 'Cùng một video về môi trường, nói theo kiểu "được gì" hay "mất gì", có gắn nhãn "Nội dung do AI tạo ra" hay không, liệu có khiến Gen Z tin hơn và muốn chia sẻ, bình luận, tự làm nội dung xanh hơn không?',

  boiCanh: {
    sec: '1.1',
    y: 'Video ngắn và AI tạo sinh đang lên ngôi, nhưng niềm tin chưa theo kịp',
    so: [
      { n: '58%', t: 'tổng thời lượng dùng mạng xã hội toàn cầu dành cho video ngắn', nguon: '(DataReportal, 2025)' },
      { n: '60% / 46%', t: 'thường xuyên dùng AI, nhưng chỉ 46% sẵn sàng tin tưởng AI (hơn 48.000 người, 47 quốc gia)', nguon: '(Gillespie và cộng sự, 2025)' },
      { n: '53,3%', t: 'tuyên bố môi trường được khảo sát ở châu Âu mơ hồ, gây hiểu lầm hoặc thiếu căn cứ', nguon: '(European Commission, 2023)' },
      { n: '73%', t: 'Gen Z Việt Nam thấy vấn đề môi trường quan trọng, nhưng ít sẵn sàng tái chế hay trả giá cao hơn', nguon: '(Decision Lab, 2022)' },
      { n: '86%', t: 'người 18–24 tuổi ở Việt Nam đã dùng ít nhất một nền tảng AI trong 3 tháng gần nhất', nguon: '(Decision Lab, 2025)' },
      { n: '01/3/2026', t: 'Luật Trí tuệ nhân tạo (Luật số 134/2025/QH15) có hiệu lực: video do AI tạo ra phải có dấu hiệu nhận diện', nguon: '(Quốc hội nước Cộng hòa xã hội chủ nghĩa Việt Nam, 2025)' }
    ],
    ketLuan: 'Sự hoài nghi với nội dung AI cộng hưởng với tẩy xanh khiến niềm tin trở thành điều kiện then chốt để thông điệp môi trường chuyển thành sự tham gia thực chất của người trẻ.'
  },

  luanDiem: {
    sec: '1.2',
    y: 'Hướng nghiên cứu đi từ "người nhận tin" sang "người cùng tạo giá trị"',
    giaiDoan: [
      ['1990 – đầu 2010', 'Tìm hiểu yếu tố tâm lý khi tiếp nhận thông điệp xanh: TPB (Ajzen, 1991), TRA (Fishbein & Ajzen, 1975); so sánh Khung Lợi ích / Mất mát theo Thuyết Đóng khung (Entman, 1993) và Thuyết Triển vọng (Kahneman & Tversky, 1979).'],
      ['2015 – 2023', 'Mạng xã hội Web 2.0: chuyển sang tương tác và đóng góp chủ động; mở rộng Mô hình S-O-R (Mehrabian & Russell, 1974), S-D Logic (Vargo & Lusch, 2004, 2016) và mô hình DART (Prahalad & Ramaswamy, 2004).'],
      ['2023 – 2026', 'AI tạo sinh và video ngắn: khả năng tạo nội dung trực quan, cá nhân hóa và ảnh hưởng tới Gen Z (Lu, 2026; Duong & Vo, 2025; Usiña-Báscones và cộng sự, 2026); phản ứng khác nhau theo loại thông điệp khi nguồn là AI (Zhou & Yu, 2027).']
    ]
  },

  khoangTrong: {
    sec: '2.2',
    y: 'Ba khoảng trống đề tài lấp vào',
    ds: [
      ['Khung thông điệp trong video ngắn do AI', 'Nghiên cứu về khung Lợi ích / Mất mát chủ yếu với nội dung do con người làm; nghiên cứu AI tạo sinh lại tập trung vào văn bản, hình ảnh tĩnh (Amrollahi và cộng sự, 2026; Hartmann và cộng sự, 2025; Smith & Hutson, 2024).'],
      ['Phương pháp nghiên cứu', 'Phần lớn nghiên cứu về quảng cáo AI dựa trên khảo sát tại một thời điểm, khó xác định nhân quả (Babu và cộng sự, 2026; Jung và cộng sự, 2025); thí nghiệm thì thường thao túng riêng khung hoặc nhãn AI (Baek và cộng sự, 2026; Schilke & Reimann, 2025). Thí nghiệm giữa các nhóm dùng video ngắn hoàn chỉnh, chỉ thay đổi khung và nhãn AI, còn ít trong truyền thông môi trường.'],
      ['Bối cảnh Việt Nam', 'Phần lớn công trình về nhãn AI và quảng cáo xanh làm ngoài Việt Nam, trong khi phản ứng của công chúng có thể khác theo văn hóa.']
    ]
  },

  mucTieu: {
    sec: '3.1',
    chung: 'Nghiên cứu tác động của video ngắn do AI tạo sinh về thông điệp môi trường đến Ý định đồng sáng tạo giá trị xanh của Gen Z tại TP.HCM, từ đó đề xuất giải pháp cho doanh nghiệp, thương hiệu xanh và tổ chức môi trường.',
    cauHoi: [
      'Khung Lợi ích và Khung Mất mát tạo khác biệt thế nào về niềm tin của Gen Z?',
      'Niềm tin tác động thế nào đến Ý định đồng sáng tạo giá trị xanh?',
      'Sự tiết lộ AI và Bản sắc xanh cá nhân điều tiết các mối quan hệ trên ra sao?',
      'Có thể rút ra hàm ý quản trị, khuyến nghị thực tiễn gì?'
    ],
    phamVi: [['Thời gian', '10/2026 – 04/2027'], ['Không gian', 'TP.HCM'], ['Khách thể', 'Gen Z sinh 1997–2008, đang sống tại TP.HCM, dùng mạng xã hội'], ['Phương pháp', 'Thí nghiệm định lượng 2x2 giữa các nhóm']]
  },

  thietKe: {
    sec: '5.1.1',
    y: 'Thí nghiệm 2x2 giữa các nhóm: mỗi người chỉ xem một video',
    moTa: 'Bốn video giống nhau về số liệu nền, cấu trúc năm đoạn trong 30 giây, giọng đọc AI, phong cách hình ảnh và giao diện; chỉ khác ở hai yếu tố được thao túng. Bản sắc xanh cá nhân được đo, không thao túng.',
    o: { C1: 'Lợi ích + có nhãn AI', C2: 'Lợi ích + không nhãn', C3: 'Mất mát + có nhãn AI', C4: 'Mất mát + không nhãn' }
  },

  quyTrinh: {
    sec: '5.1.2',
    soBo: [
      ['Xây thang đo', 'Kế thừa thang đo quốc tế, dịch ngược (Brislin, 1970), Likert 5 mức (Likert, 1932)'],
      ['Làm 4 video AI', 'Theo quy trình xây kịch bản thí nghiệm (Lelo de Larrea, 2025)'],
      ['Phỏng vấn chuyên gia', '6–8 người, đánh giá từng câu (giữ, sửa, bỏ) và bốn kịch bản'],
      ['Thảo luận nhóm Gen Z', '3 nhóm × 5–7 người, kiểm tra độ dễ hiểu và độ chân thực'],
      ['Khảo sát thử (pilot)', '60–100 người, kiểm tra thao túng và độ tin cậy sơ bộ']
    ],
    chinhThuc: [
      ['≥ 245', 'quan sát hợp lệ (G*Power, two-way ANOVA, f = 0,18, α = 0,05, 1 − β = 0,80; Cohen, 1988; Faul và cộng sự, 2007); dự kiến thu 490 phiếu'],
      ['~3 tuần', 'thu thập trực tuyến qua link và mã QR'],
      ['Phi xác suất', 'chọn mẫu thuận tiện, phân ngẫu nhiên vào 4 điều kiện']
    ]
  },

  phanTich: {
    sec: '5.3.6',
    buoc: [
      ['Làm sạch & mô tả', 'Loại phiếu không đạt, skewness/kurtosis, so sánh nhân khẩu học giữa 4 nhóm (Chi-bình phương, ANOVA một yếu tố)', 'SPSS'],
      ['Kiểm tra thao túng', 'Khung (MC_F1–F2) và nhãn AI (MC_AI1–AI2): kiểm định t hai mẫu độc lập; câu AC3 về nhãn AI: Chi-bình phương (Perdue & Summers, 1986)', 'SPSS'],
      ['Mô hình đo lường', 'Cronbach’s Alpha, CR ≥ 0,70; tải ngoài ≥ 0,70; AVE > 0,50; HTMT < 0,85; VIF toàn phần < 3,3 (Hair và cộng sự, 2022; Henseler và cộng sự, 2015; Kock, 2015)', 'SmartPLS'],
      ['H1, H2', 'Two-way ANOVA (hoặc ANCOVA): H1 = hiệu ứng chính của khung; H2 = hiệu ứng chính của nhãn AI và hiệu ứng đơn giản trong từng khung; hiệu chỉnh Bonferroni (Tabachnick và cộng sự, 2019)', 'SPSS'],
      ['H3, H4', 'PLS-SEM, bootstrapping 5.000 mẫu; H4 bằng phương pháp chỉ báo tích; đối chiếu PROCESS (Hayes, 2018)', 'SmartPLS, PROCESS']
    ]
  },

  yNghia: {
    sec: '1.3',
    khoaHoc: [
      'Mở rộng Mô hình S-O-R: kích thích là cách xây dựng thông điệp, được thao túng trong thí nghiệm có kiểm soát (Mehrabian & Russell, 1974).',
      'Mở rộng Thuyết Đóng khung sang nội dung do AI tạo ra trên cùng định dạng video ngắn.',
      'Làm rõ vai trò điều tiết của tiết lộ AI, vốn đang cho kết quả trái chiều (Baek và cộng sự, 2026; Schilke & Reimann, 2025).',
      'Dùng Thuyết Bản sắc xã hội (Tajfel & Turner, 1986) giải thích khi nào niềm tin chuyển thành ý định đồng sáng tạo.',
      'Bổ sung bằng chứng thí nghiệm từ một nền kinh tế đang phát triển.'
    ],
    thucTien: [
      ['Người làm truyền thông', 'Chọn Khung Lợi ích hay Mất mát dựa trên bằng chứng thay vì cảm tính; dùng AI như công cụ hỗ trợ có con người kiểm duyệt.'],
      ['Doanh nghiệp, thương hiệu', 'Biết nhãn AI làm tăng hay giảm niềm tin ở từng khung để gắn nhãn đúng quy định mà không mất niềm tin.'],
      ['Tổ chức môi trường', 'Chuyển Gen Z từ người xem sang người cùng tạo giá trị; điều chỉnh chiến dịch theo mức bản sắc xanh.'],
      ['Cơ quan quản lý', 'Thêm căn cứ cho quy định công khai nội dung AI và hạn chế tuyên bố môi trường thiếu căn cứ.']
    ]
  }
};

/* KHÓA LUẬN: khung chương để bổ sung dần khi viết khóa luận.
   Đây là khung GỢI Ý (bố cục thường gặp của khóa luận định lượng); khi Khoa có mẫu chính thức thì sửa lại tên chương ở đây.
   tuDeCuong = các mục đề cương có thể phát triển thành chương đó. noiDung = HTML, để '' khi chưa viết. */
KL.khoaLuan = {
  ghiChu: 'Khóa luận gồm 5 chương và phần Kết luận & kiến nghị theo hướng dẫn viết KLTN của Khoa. Mỗi mục ghi rõ lấy từ phần nào của đề cương. Chương 5 và Kết luận viết sau khi có dữ liệu thí nghiệm.',
  sau: '',
  chuong: [
    { so: 1, ten: 'Mở đầu', vaiTro: 'Vì sao phải nghiên cứu? Đặt nền móng, thuyết phục người đọc về tính cần thiết, mục tiêu và giá trị của nghiên cứu.',
      muc: [
        ['1.1', 'Lý do chọn đề tài', ['1.1', '1.2']],
        ['1.2', 'Mục tiêu nghiên cứu (1.2.1 Mục tiêu chung, 1.2.2 Mục tiêu cụ thể, 1.2.3 Câu hỏi nghiên cứu)', ['3.1', '3.2']],
        ['1.3', 'Đối tượng và phạm vi nghiên cứu (1.3.1 Đối tượng, 1.3.2 Phạm vi)', ['3.3']],
        ['1.4', 'Nội dung nghiên cứu', ['3.4']],
        ['1.5', 'Ý nghĩa khoa học và thực tiễn (1.5.1 Khoa học, 1.5.2 Thực tiễn)', ['1.3']]
      ],
      huongDan: [
        'Lý do chọn đề tài dựng trên 3 lớp: bối cảnh thực tiễn (số liệu, báo cáo mới của cơ quan nhà nước, ngành, tổ chức quốc tế), bối cảnh lý luận (xu hướng và kết quả nghiên cứu chính), khoảng trống sơ bộ (chỉ nêu điểm thiếu, để tranh luận dài cho Chương 2).',
        'Bắt buộc có trích dẫn (Tác giả, Năm), ưu tiên tài liệu 5 năm gần đây; không viết cảm tính; dẫn dắt từ rộng đến hẹp, từ chung đến cụ thể.',
        'Mỗi mục tiêu cụ thể đi với đúng một câu hỏi nghiên cứu, cùng thứ tự (đề cương đang có 4 mục tiêu, 4 câu hỏi).',
        'Khách thể và không gian (Gen Z tại TP.HCM) phải có lập luận kèm trích dẫn, không chỉ liệt kê.',
        'Lưu ý chuyển số mục: phần 1 và 3 của đề cương gộp lại thành Chương 1; ý nghĩa (1.3 trong đề cương) chuyển xuống 1.5.'
      ] },
    { so: 2, ten: 'Tổng quan nghiên cứu', vaiTro: 'Khoa học đã nghiên cứu vấn đề này như thế nào, còn điểm nào chưa rõ?',
      muc: [
        ['2.1', 'Tổng quan các công trình nghiên cứu (2.1.1 Trong nước, 2.1.2 Nước ngoài)', ['2.1.2', '2.1.1']],
        ['2.2', 'Khoảng trống nghiên cứu', ['2.2']]
      ],
      huongDan: [
        'Tổng hợp theo nhóm chủ đề xoay quanh đề tài (đề cương đã có 5 nhóm: 3 ngoài nước, 2 trong nước), nêu hướng tiếp cận, kết quả chính và tranh luận còn tồn tại; không tóm tắt từng bài một.',
        'Theo mẫu của Khoa, 2.1.1 là trong nước và 2.1.2 là nước ngoài, ngược với thứ tự trong đề cương hiện tại. Nên hỏi lại Thầy trước khi đổi.',
        'Dùng ma trận nghiên cứu (tác giả, từ khóa, tên đề tài, năm, không gian, đối tượng, phương pháp, biến…) để tổng hợp; mục Ma trận trên web có thể xuất CSV làm nền.',
        'Khoảng trống phải được biện luận có căn cứ và gọi đúng loại (bằng chứng, kiến thức, thực tiễn, phương pháp, thực nghiệm, lý thuyết, quần thể), làm tiền đề cho mô hình ở Chương 3.'
      ] },
    { so: 3, ten: 'Cơ sở lý thuyết', vaiTro: 'Khái niệm, khung lý thuyết và mô hình của đề tài.',
      muc: [
        ['3.1', 'Các khái niệm liên quan đến đề tài', ['2.3']],
        ['3.2', 'Lý thuyết nền tảng', ['2.4']],
        ['3.3', 'Mô hình nghiên cứu và giả thuyết nghiên cứu', ['4.1', '4.2']]
      ],
      huongDan: [
        'Khái niệm: trình bày nhiều góc nhìn của các tác giả, nối bằng từ chuyển ("Ngoài ra…", "Bên cạnh đó…", "Dưới góc nhìn khác…", "Kết lại…"), rồi đúc kết khái niệm dùng trong đề tài.',
        'Lý thuyết nền: 1–2 lý thuyết, viết theo 3 bước: giới thiệu (tên, tác giả, năm, phiên bản dùng), minh chứng 2–4 nghiên cứu đã kiểm nghiệm, biện luận liên quan đến đề tài.',
        'Mỗi giả thuyết viết 3 bước: lý thuyết → bằng chứng nghiên cứu trước → phát biểu giả thuyết có chiều (tích cực / tiêu cực). Số giả thuyết bằng số mũi tên trong mô hình (đề cương: 4 mũi tên, H1–H4).',
        'Mọi biến trong mô hình phải có khái niệm ở 3.1 và thang đo ở Chương 4. Lưu ý: "Niềm tin vào thông điệp xanh" là biến trong mô hình nhưng mục 2.3 của đề cương chưa có khái niệm riêng (xem Rà soát).',
        'Logic xuyên suốt: Khái niệm (3.1) → Lý thuyết (3.2) → Mô hình, giả thuyết (3.3) → Thang đo, bảng hỏi (Chương 4).'
      ] },
    { so: 4, ten: 'Phương pháp nghiên cứu', vaiTro: 'Thiết kế, quy trình, công cụ đo, chọn mẫu, thu thập và xử lý dữ liệu.',
      muc: [
        ['4.1', 'Thiết kế nghiên cứu (4.1.1 Phương pháp nghiên cứu, 4.1.2 Quy trình nghiên cứu)', ['5.1']],
        ['4.2', 'Phương pháp chọn mẫu (4.2.1 Cách thức, 4.2.2 Kích cỡ mẫu, 4.2.3 Nguồn cung ứng mẫu)', ['5.3.2', '5.3.3', '5.3.4']],
        ['4.3', 'Phương pháp thu thập dữ liệu (thang đo, bảng hỏi, nghiên cứu sơ bộ)', ['5.2', '5.3.5']],
        ['4.4', 'Phương pháp xử lý dữ liệu', ['5.3.6']]
      ],
      huongDan: [
        'Mỗi quyết định (phương pháp, cách chọn mẫu, cỡ mẫu, kỹ thuật phân tích) đều phải có trích dẫn khoa học và khớp với mục tiêu, lý thuyết ở Chương 1–3.',
        'Lộ trình: chọn cách tiếp cận (diễn dịch → định lượng) → quy trình (nền tảng → sơ bộ → chính thức) → thang đo và bảng hỏi → chọn mẫu và cỡ mẫu.',
        'Thang đo kế thừa phải qua sơ bộ định tính (chuyên gia, thảo luận nhóm) và định lượng (pilot). Bảng thang đo trình bày 4 cột: Mã hóa | Thang đo hiệu chỉnh | Thang đo gốc | Nguồn.',
        'Mục chọn mẫu trả lời đủ 4 nội dung: phương pháp chọn mẫu; tiêu chí, mô tả mẫu; cỡ mẫu và lý giải (có căn cứ, không cảm tính); cách tiếp cận mẫu. Phần hạn chế ghi rõ giới hạn tính đại diện.',
        'Đề cương hiện xếp theo giai đoạn (sơ bộ 5.2, chính thức 5.3); khi viết khóa luận cần sắp lại theo mẫu 4.1–4.4 của Khoa như cột bên cạnh.'
      ] },
    { so: 5, ten: 'Kết quả và thảo luận', vaiTro: 'Kết quả trả lời từng câu hỏi nghiên cứu; thảo luận giải thích vì sao, dựa trên lý thuyết và nghiên cứu trước.',
      muc: [
        ['5.1', 'Kết quả nghiên cứu (mô tả mẫu, độ tin cậy thang đo, kiểm tra thao túng, kiểm định giả thuyết)', ['5.3.6', '4.2']],
        ['5.2', 'Thảo luận kết quả', ['4.2', '2.4']]
      ],
      huongDan: [
        'Phần kết quả chỉ trình bày, chưa bình luận. Với nghiên cứu định lượng: mô tả mẫu (nhân khẩu học) → độ tin cậy thang đo (Cronbach\'s Alpha) → EFA, CFA (mô hình đo lường) → hồi quy / SEM, bảng kết quả kiểm định giả thuyết.',
        'Với thiết kế thực nghiệm của bài: trình bày thêm kết quả kiểm tra thao túng và so sánh giữa 4 nhóm video theo đúng các bước phân tích đã nêu ở mục 5.3.6 của đề cương.',
        'Thảo luận đi theo 4 bước cho từng câu hỏi / giả thuyết: nhắc lại phát hiện chính → so sánh với nghiên cứu trước (tương đồng, khác biệt) → giải thích bằng lý thuyết nền và bối cảnh đề tài → rút ra ý nghĩa làm cơ sở cho kiến nghị.',
        'Câu mẫu của Khoa: "Kết quả cho thấy H1 được chấp nhận (β = 0,32; p < 0,05), tương đồng với Tác giả A (năm). Điều này có thể giải thích bởi [lý thuyết nền]…"',
        'Câu hỏi nghiên cứu ở Chương 1 phải được trả lời ở Chương 5; câu hỏi nào chưa được trả lời là bài bị trừ điểm theo rubric.'
      ] },
    { so: 'KL', ten: 'Kết luận và kiến nghị', vaiTro: 'Khép lại lập luận: trả lời mục tiêu, đề xuất từ kết quả và nói rõ giới hạn.',
      muc: [
        ['1', 'Kết luận (tóm tắt kết quả theo từng mục tiêu, câu hỏi; đóng góp lý thuyết và thực tiễn)', ['3.1', '3.2', '1.3']],
        ['2', 'Kiến nghị', ['1.3']],
        ['3', 'Hạn chế và hướng nghiên cứu tiếp theo', []]
      ],
      huongDan: [
        'Kết luận: tóm tắt kết quả theo từng mục tiêu, câu hỏi nghiên cứu; nêu đóng góp về lý thuyết và thực tiễn; không lặp lại bảng số liệu.',
        'Kiến nghị: giải pháp xuất phát trực tiếp từ kết quả, ưu tiên yếu tố tác động mạnh nhất; nêu rõ đối tượng áp dụng, cách làm, nguồn lực, giới hạn và tính khả thi.',
        'Hạn chế: mẫu (cỡ mẫu, chọn mẫu phi xác suất, địa bàn), đo lường và thiết kế, bối cảnh nghiên cứu; mỗi hạn chế gợi một hướng nghiên cứu tiếp theo.',
        'Liền mạch với các chương trước: Mục tiêu (Chương 1) → Lý thuyết (Chương 3) → Kết quả (Chương 5) → Kết luận → Kiến nghị, cùng một vấn đề và cùng hệ khái niệm. Giải pháp không có căn cứ từ kết quả thì không đưa vào.'
      ] }
  ]
};

