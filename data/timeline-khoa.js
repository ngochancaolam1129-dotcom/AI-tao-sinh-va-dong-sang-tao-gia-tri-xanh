/* Timeline của Khoa (file "Timeline thực hiện KLTN - 2627", Khoa QHCC – Truyền thông, ĐH Văn Lang).
   Mỗi mục: thang (tháng), viec (nội dung). Thêm tu/den (YYYY-MM-DD) cho mục có ngày cụ thể để web đếm ngược. */
window.KL = window.KL || {};
KL.timelineKhoa = {
  tieuDe: 'Thời gian triển khai học phần Khóa luận tốt nghiệp',
  phamVi: 'Từ tháng 10/2026 đến tháng 5/2027',
  thang: [
    { thang: '2026-10', viec: [
      { viec: 'Khoa thông báo điều kiện, danh sách sinh viên đủ điều kiện đăng ký KLTN và hình thức đăng ký KLTN' },
      { viec: 'Khoa tổ chức tập huấn kiến thức, kỹ năng cho sinh viên về học phần KLTN; phổ biến Quy định ĐATN/KLTN và Quy định AI' } ] },
    { thang: '2026-11', viec: [
      { viec: 'Sinh viên đăng ký KLTN: nộp đề tài và đề cương sơ bộ' },
      { viec: 'Khoa tổ chức xét duyệt đề tài và đề cương KLTN' },
      { viec: 'Khoa công bố danh sách sinh viên được duyệt thực hiện KLTN chính thức' },
      { viec: 'Khoa tổ chức tập huấn phương pháp nghiên cứu (định tính, định lượng), kỹ năng viết báo cáo và xử lý dữ liệu' },
      { viec: 'Sinh viên không được duyệt đăng ký học phần thay thế KLTN theo lịch đăng ký học phần HK262' } ] },
    { thang: '2026-12', viec: [
      { viec: 'Khoa phân công GVHD' },
      { viec: 'Sinh viên hoàn thiện tên đề tài và đề cương chính thức dưới sự hướng dẫn của GVHD' },
      { viec: 'Sinh viên bảo vệ đề cương chính thức', quanTrong: true } ] },
    { thang: '2027-01', viec: [
      { viec: 'Sinh viên thực hiện KLTN theo lịch làm việc với GVHD' },
      { viec: 'Sinh viên nộp báo cáo tiến độ lần 1 (trước kỳ nghỉ Tết Nguyên đán)', quanTrong: true } ] },
    { thang: '2027-02', viec: [
      { viec: 'Sinh viên thu thập, xử lý dữ liệu hoặc triển khai sản phẩm theo đề cương' } ] },
    { thang: '2027-03', viec: [
      { viec: 'Sinh viên nộp báo cáo tiến độ lần 2', quanTrong: true } ] },
    { thang: '2027-04', viec: [
      { viec: 'Sinh viên hoàn thiện KLTN, tự kiểm tra trùng lặp, khai báo sử dụng AI (nếu có) và nộp cho GVHD', tu: '2027-04-02', den: '2027-04-02', quanTrong: true },
      { viec: 'GVHD nhận xét và chấm điểm KLTN', tu: '2027-04-05', den: '2027-04-09' },
      { viec: 'Sinh viên nộp KLTN về Khoa', tu: '2027-04-16', den: '2027-04-16', quanTrong: true },
      { viec: 'Khoa triển khai chấm phản biện độc lập', tu: '2027-04-19', den: '2027-04-25' } ] },
    { thang: '2027-05', viec: [
      { viec: 'Sinh viên hoàn chỉnh KLTN theo góp ý chấm phản biện (nếu có) và nộp về Khoa', tu: '2027-04-28', den: '2027-05-06' },
      { viec: 'Sinh viên nộp KLTN hoàn chỉnh về Khoa', tu: '2027-05-07', den: '2027-05-07', quanTrong: true },
      { viec: 'Bảo vệ chính thức trước Hội đồng chấm bảo vệ (đợt chính)', tu: '2027-05-10', den: '2027-05-21', quanTrong: true },
      { viec: 'Bảo vệ đợt dự phòng cho sinh viên có lý do chính đáng không bảo vệ được theo lịch đợt chính', tu: '2027-05-24', den: '2027-05-28' },
      { viec: 'Trong 01 tuần sau buổi bảo vệ: chỉnh sửa theo kết luận của Hội đồng, nộp bản hoàn chỉnh kèm Phiếu giải trình chỉnh sửa có xác nhận của GVHD' } ] },
    { thang: '2027-06', viec: [
      { viec: 'Công bố điểm chính thức' },
      { viec: 'Khoa giải quyết phúc khảo (đơn nộp trong 01 tuần kể từ ngày công bố điểm bảo vệ tại Hội đồng)' },
      { viec: 'Sinh viên thực hiện hồ sơ nộp lưu chiểu theo hướng dẫn của Khoa' } ] }
  ]
};
