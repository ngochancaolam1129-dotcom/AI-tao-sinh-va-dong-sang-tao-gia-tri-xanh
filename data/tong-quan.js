/* TỔNG QUAN dạng trình chiếu: tóm gọn đề cương 12.12 (bản 13/12).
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
      ['1990 – đầu 2010', 'Tìm hiểu yếu tố tâm lý khi tiếp nhận thông điệp xanh: TPB (Ajzen, 1991), TRA (Fishbein & Ajzen, 1975); so sánh Khung Lợi ích / Mất mát theo Lý thuyết Đóng khung (Entman, 1993) và Lý thuyết Triển vọng (Kahneman & Tversky, 1979).'],
      ['2015 – 2023', 'Mạng xã hội Web 2.0: chuyển sang tương tác và đóng góp chủ động; mở rộng Mô hình S-O-R (Mehrabian & Russell, 1974), S-D Logic (Vargo & Lusch, 2004, 2016) và mô hình DART (Prahalad & Ramaswamy, 2004).'],
      ['2023 – 2026', 'AI tạo sinh và video ngắn: khả năng tạo nội dung trực quan, cá nhân hóa và ảnh hưởng tới Gen Z (Lu, 2026; Duong & Vo, 2025; Usiña-Báscones và cộng sự, 2026); phản ứng khác nhau theo loại thông điệp khi nguồn là AI (Zhou & Yu, 2027).']
    ]
  },

  khoangTrong: {
    sec: '2.2',
    y: 'Ba khoảng trống đề tài lấp vào',
    ds: [
      ['Khung thông điệp trong video ngắn do AI', 'Nghiên cứu về khung Lợi ích / Mất mát chủ yếu với nội dung do con người làm; nghiên cứu AI tạo sinh lại tập trung vào văn bản, hình ảnh tĩnh (Amrollahi và cộng sự, 2026; Hartmann và cộng sự, 2025; Smith & Hutson, 2024).'],
      ['Phương pháp và mô hình', 'Chưa kết hợp khung thông điệp với có / không nhãn AI trong cùng một thí nghiệm, chưa giải thích đủ niềm tin xanh, ý định đồng sáng tạo và vai trò điều tiết của bản sắc xanh cá nhân.'],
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
    moTa: 'Bốn video giống nhau về số liệu nền, bố cục ba phần (mở đầu, thông tin, kêu gọi hành động), giọng đọc AI, phong cách hình ảnh và giao diện; chỉ khác ở hai yếu tố được thao túng. Bản sắc xanh cá nhân được đo, không thao túng.',
    o: { C1: 'Lợi ích + có nhãn AI', C2: 'Lợi ích + không nhãn', C3: 'Mất mát + có nhãn AI', C4: 'Mất mát + không nhãn' }
  },

  quyTrinh: {
    sec: '5.1.2',
    soBo: [
      ['Xây thang đo', 'Kế thừa thang đo quốc tế, dịch ngược (Brislin, 1970), Likert 5 mức (Likert, 1932)'],
      ['Làm 4 video AI', 'Theo quy trình xây kịch bản thí nghiệm (Lelo de Larrea, 2025)'],
      ['Phỏng vấn chuyên gia', '6–8 người, đánh giá giá trị nội dung thang đo và kịch bản'],
      ['Thảo luận nhóm Gen Z', '3 nhóm × 5–7 người, kiểm tra độ dễ hiểu và độ chân thực'],
      ['Khảo sát thử (pilot)', '60–100 người, kiểm tra thao túng và độ tin cậy sơ bộ']
    ],
    chinhThuc: [
      ['≥ 250', 'quan sát hợp lệ (G*Power, two-way ANOVA, f ≈ 0,18–0,20, α = 0,05, 1 − β = 0,80; Cohen, 1988; Faul và cộng sự, 2007)'],
      ['~3 tuần', 'thu thập trực tuyến qua link và mã QR'],
      ['Phi xác suất', 'chọn mẫu thuận tiện, phân ngẫu nhiên vào 4 điều kiện']
    ]
  },

  phanTich: {
    sec: '5.3.6',
    buoc: [
      ['Làm sạch & mô tả', 'Loại phiếu không đạt, skewness/kurtosis, so sánh nhân khẩu học giữa 4 nhóm (Chi-bình phương, ANOVA một yếu tố)', 'SPSS'],
      ['Kiểm tra thao túng', 'Khung: kiểm định t hai mẫu độc lập; nhãn AI: Chi-bình phương (Perdue & Summers, 1986)', 'SPSS'],
      ['Mô hình đo lường', 'Cronbach’s Alpha, CR ≥ 0,70; tải ngoài ≥ 0,70; AVE > 0,50; HTMT < 0,85; VIF toàn phần < 3,3 (Hair và cộng sự, 2022; Henseler và cộng sự, 2015; Kock, 2015)', 'SmartPLS'],
      ['H1, H2', 'Two-way ANOVA (hoặc ANCOVA): H1 = hiệu ứng chính của khung; H2 = tương tác khung × nhãn AI; hiệu chỉnh Bonferroni (Tabachnick và cộng sự, 2019)', 'SPSS'],
      ['H3, H4', 'PLS-SEM, bootstrapping 5.000 mẫu; H4 bằng phương pháp chỉ báo tích; đối chiếu PROCESS (Hayes, 2018)', 'SmartPLS, PROCESS']
    ]
  },

  yNghia: {
    sec: '1.3',
    khoaHoc: [
      'Mở rộng Mô hình S-O-R: kích thích là cách xây dựng thông điệp, được thao túng trong thí nghiệm có kiểm soát (Mehrabian & Russell, 1974).',
      'Mở rộng Lý thuyết Đóng khung sang nội dung do AI tạo ra trên cùng định dạng video ngắn.',
      'Làm rõ vai trò điều tiết của tiết lộ AI, vốn đang cho kết quả trái chiều (Baek và cộng sự, 2026; Schilke & Reimann, 2025).',
      'Dùng Thuyết Bản sắc xã hội (Tajfel & Turner, 1986) giải thích khi nào niềm tin chuyển thành ý định đồng sáng tạo.',
      'Bổ sung bằng chứng thí nghiệm từ một nền kinh tế đang phát triển.'
    ],
    thucTien: [
      ['Người làm truyền thông', 'Chọn Khung Lợi ích hay Mất mát dựa trên bằng chứng thay vì cảm tính; dùng AI như công cụ hỗ trợ có con người kiểm duyệt.'],
      ['Doanh nghiệp, thương hiệu', 'Biết nhãn AI làm tăng hay giảm hiệu quả từng khung để gắn nhãn đúng quy định mà không mất niềm tin.'],
      ['Tổ chức môi trường', 'Chuyển Gen Z từ người xem sang người cùng tạo giá trị; điều chỉnh chiến dịch theo mức bản sắc xanh.'],
      ['Cơ quan quản lý', 'Thêm căn cứ cho quy định công khai nội dung AI và hạn chế tuyên bố môi trường thiếu căn cứ.']
    ]
  }
};

/* KHÓA LUẬN: khung chương để bổ sung dần khi viết khóa luận.
   Đây là khung GỢI Ý (bố cục thường gặp của khóa luận định lượng); khi Khoa có mẫu chính thức thì sửa lại tên chương ở đây.
   tuDeCuong = các mục đề cương có thể phát triển thành chương đó. noiDung = HTML, để '' khi chưa viết. */
KL.khoaLuan = {
  ghiChu: 'Khung chương gợi ý, chưa có nội dung. Khi viết xong chương nào, gửi file Word cho Claude để đưa vào đây.',
  chuong: [
    { so: 1, ten: 'Tổng quan về đề tài', tuDeCuong: ['1', '3'], muc: ['Lý do chọn đề tài', 'Mục tiêu và câu hỏi nghiên cứu', 'Đối tượng và phạm vi nghiên cứu', 'Ý nghĩa của nghiên cứu', 'Bố cục khóa luận'], noiDung: '' },
    { so: 2, ten: 'Cơ sở lý thuyết và mô hình nghiên cứu', tuDeCuong: ['2', '4'], muc: ['Tổng quan tình hình nghiên cứu và khoảng trống', 'Các khái niệm liên quan', 'Lý thuyết nền tảng', 'Mô hình và giả thuyết nghiên cứu'], noiDung: '' },
    { so: 3, ten: 'Phương pháp nghiên cứu', tuDeCuong: ['5'], muc: ['Thiết kế thí nghiệm 2x2 và quy trình', 'Nghiên cứu sơ bộ (thang đo, video, chuyên gia, thảo luận nhóm, pilot)', 'Nghiên cứu chính thức (mẫu, thu thập, phân tích)'], noiDung: '' },
    { so: 4, ten: 'Kết quả nghiên cứu', tuDeCuong: [], muc: ['Mô tả mẫu và kiểm tra cân bằng giữa các nhóm', 'Kiểm tra thao túng', 'Đánh giá mô hình đo lường', 'Kiểm định giả thuyết H1–H4'], noiDung: '' },
    { so: 5, ten: 'Thảo luận, kết luận và hàm ý', tuDeCuong: ['1.3'], muc: ['Thảo luận kết quả', 'Hàm ý lý thuyết và quản trị', 'Hạn chế và hướng nghiên cứu tiếp theo', 'Kết luận'], noiDung: '' }
  ]
};
