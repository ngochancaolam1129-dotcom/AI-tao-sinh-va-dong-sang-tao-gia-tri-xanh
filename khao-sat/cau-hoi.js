/* Nội dung phiếu, chép nguyên văn từ 4 Google Form PT_C1–PT_C4 (bốn phiếu giống hệt nhau, chỉ khác video).
   Mã câu (S1, MC_F1…) là tên cột trong Google Sheets. Đáp án được lưu bằng số thứ tự: đáp án đầu tiên = 1.
   Nếu thêm, bớt hoặc đổi câu hỏi: sửa cả danh sách CAU_HOI trong google-sheets/Code.gs.
   - diTiep: các đáp án (số thứ tự) được làm tiếp; chọn đáp án khác thì khảo sát dừng. */
window.KS = {
  tieuDe: 'NGHIÊN CỨU VỀ THÔNG ĐIỆP MÔI TRƯỜNG VÀ ĐỒNG SÁNG TẠO GIÁ TRỊ XANH',
  likert: ['Hoàn toàn không đồng ý', 'Không đồng ý', 'Trung lập', 'Đồng ý', 'Hoàn toàn đồng ý'],
  trang: [
    {
      moDau: [
        'Chào bạn, mình là sinh viên ngành Truyền thông Đa phương tiện, Trường Đại học Văn Lang, đang thực hiện khóa luận tốt nghiệp về cách người trẻ cảm nhận các video ngắn về thông điệp môi trường trên mạng xã hội.',
        'Bạn sẽ xem một video khoảng 30 giây, sau đó trả lời một số câu hỏi theo cảm nhận của mình. Khảo sát mất khoảng 3-5 phút và không có câu trả lời đúng hay sai về cảm nhận. Việc tham gia là tự nguyện, bạn có thể dừng bất kỳ lúc nào. Phiếu không thu thập họ tên, dữ liệu chỉ được phân tích tổng hợp và dùng cho mục đích nghiên cứu.',
        'Khi chọn “Tôi đồng ý”, bạn xác nhận đã đọc thông tin trên và tự nguyện tham gia.'
      ],
      cau: [{ ma: 'DT', hoi: 'Bạn có đồng ý tham gia khảo sát không?', chon: ['Tôi đồng ý', 'Tôi không đồng ý'], diTiep: [1] }]
    },
    { phan: 'Phần 1. Thông tin chung', cau: [{ ma: 'S1', hoi: 'Bạn hiện bao nhiêu tuổi?', chon: ['Dưới 18 tuổi', '18–21 tuổi', '22–25 tuổi', '26–29 tuổi', 'Trên 29 tuổi'], diTiep: [2, 3, 4] }] },
    { phan: 'Phần 1. Thông tin chung', cau: [{ ma: 'S2', hoi: 'Nơi sinh sống hiện tại của bạn?', chon: ['TP.HCM', 'Khác'], diTiep: [1] }] },
    { phan: 'Phần 1. Thông tin chung', cau: [{ ma: 'S3', hoi: 'Bạn có thường xuyên sử dụng ít nhất một nền tảng mạng xã hội (TikTok, Facebook, Instagram, YouTube…) không?', chon: ['Có', 'Không'], diTiep: [1] }] },
    { phan: 'Phần 1. Thông tin chung', cau: [{ ma: 'S4', hoi: 'Bạn đã từng xem, theo dõi hoặc tương tác với nội dung về môi trường hoặc lối sống xanh trên mạng xã hội chưa?', chon: ['Đã từng', 'Chưa từng'], diTiep: [1] }] },
    {
      phan: 'Phần 2. Xem video', video: true,
      moDau: ['Bạn sắp xem một video ngắn được trình bày như trên mạng xã hội. Vui lòng bật âm thanh và xem hết video, như khi bạn đang lướt mạng xã hội bình thường. Xem xong, bạn bấm “Tiếp tục”.'],
      cau: [{ ma: 'V0', hoi: 'Xác nhận đã xem video', chon: ['Đã xem'] }]
    },
    {
      phan: 'Phần 3. Cảm nhận về video',
      moDau: ['Dựa trên nội dung video vừa xem, bạn vui lòng cho biết mức độ đồng ý với các phát biểu sau về nội dung trong video.'],
      cau: [
        { ma: 'MC_F1', hoi: 'Thông điệp trong video này nhấn mạnh những kết quả tích cực đạt được khi giảm sử dụng đồ nhựa dùng một lần.', likert: true },
        { ma: 'MC_F2', hoi: 'Hình ảnh trong video này cho thấy kênh rạch và đường phố của thành phố sạch sẽ, thông thoáng.', likert: true },
        { ma: 'MC_AI1', hoi: 'Khi xem video này, tôi nhận thấy có hiển thị nội dung do AI tạo ra.', likert: true },
        { ma: 'MC_AI2', hoi: 'Video này minh bạch với người xem về cách nội dung được tạo ra.', likert: true }
      ]
    },
    {
      phan: 'Phần 3. Cảm nhận về video',
      moDau: ['Dựa trên nội dung video vừa xem, bạn vui lòng cho biết mức độ đồng ý với những phát biểu dưới đây.'],
      cau: [
        { ma: 'VD1', hoi: 'Video vừa xem dễ theo dõi và dễ hiểu.', likert: true },
        { ma: 'VD2', hoi: 'Video vừa xem giống với những video ngắn về môi trường mà tôi thường thấy trên mạng xã hội.', likert: true }
      ]
    },
    {
      phan: 'Phần 4. Nội dung video',
      cau: [
        { ma: 'AC1', hoi: 'Video có nhắc đến việc mang theo những vật dụng nào?', chon: ['Bình nước và túi riêng', 'Hộp cơm và đũa riêng', 'Áo mưa và khẩu trang', 'Tôi không nhớ'] },
        { ma: 'AC2', hoi: 'Tài khoản đăng video có tên là gì?', chon: ['Góc Xanh Thành Phố', 'Sống Xanh Mỗi Ngày', 'Xanh Sài Gòn', 'Tôi không nhớ'] },
        { ma: 'AC3', hoi: 'Trong video bạn vừa xem, có xuất hiện dòng thông báo cho biết nội dung do AI tạo ra không?', chon: ['Có', 'Không', 'Tôi không nhớ'] }
      ]
    },
    {
      phan: 'Phần 5. Thông tin cá nhân',
      cau: [
        { ma: 'D1', hoi: 'Giới tính của bạn là?', chon: ['Nam', 'Nữ'] },
        { ma: 'D2', hoi: 'Trình độ học vấn cao nhất bạn đã hoàn thành hoặc đang theo học?', chon: ['Trung học phổ thông', 'Trung cấp/ Cao đẳng', 'Đại học', 'Sau đại học'] },
        { ma: 'D3', hoi: 'Công việc hiện tại của bạn là?', chon: ['Đi học', 'Đi làm', 'Vừa học vừa làm', 'Khác'] },
        { ma: 'D4', hoi: 'Trung bình mỗi ngày bạn dùng mạng xã hội bao lâu?', chon: ['Dưới 1 giờ', 'Từ 1 đến dưới 3 giờ', 'Từ 3 đến dưới 5 giờ', 'Từ 5 giờ trở lên'] },
        { ma: 'D5', hoi: 'Bạn có thường xem video do AI tạo ra trên mạng xã hội không?', chon: ['Không bao giờ', 'Hiếm khi', 'Thỉnh thoảng', 'Thường xuyên', 'Rất thường xuyên'] },
        { ma: 'D6', hoi: 'Nhìn chung, thái độ của bạn với nội dung do AI tạo ra là?', chon: ['Rất tiêu cực', 'Tiêu cực', 'Trung lập', 'Tích cực', 'Rất tích cực'] }
      ]
    }
  ],
  ketThuc: [
    'Khảo sát đã kết thúc. Cảm ơn bạn đã dành thời gian tham gia và chia sẻ cảm nhận của mình!',
    'Thông tin về video bạn vừa xem: Tài khoản “Góc Xanh Thành Phố” (@gocxanh.thanhpho) trong video là tài khoản giả định, được tạo riêng cho nghiên cứu này và không phải một tổ chức có thật. Video được tạo bằng công cụ AI, kể cả hình ảnh nhân vật và giọng đọc. Các lượt thích, bình luận và chia sẻ hiển thị trong video cũng là số liệu mô phỏng. Nếu có thắc mắc về nghiên cứu, bạn có thể liên hệ người thực hiện khảo sát.'
  ],
  dungSom: 'Cảm ơn bạn đã quan tâm! Khảo sát này cần một nhóm người tham gia cụ thể nên phần của bạn dừng ở đây.',
  khongDongY: 'Bạn đã chọn không tham gia. Cảm ơn bạn đã dành thời gian!',
  hetCho: 'Hiện khảo sát đã đủ người tham gia. Cảm ơn bạn rất nhiều! Nếu vẫn muốn tham gia, bạn thử mở lại sau khoảng 30 phút nhé, có thể sẽ có chỗ trống.'
};
