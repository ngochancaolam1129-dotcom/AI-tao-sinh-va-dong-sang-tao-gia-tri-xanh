# Cài Google Sheets cho trang khảo sát

Làm một lần, khoảng 5 phút, trên máy tính, bằng tài khoản Google sẽ giữ dữ liệu.

1. Mở <https://sheets.new> để tạo trang tính trống, đặt tên, ví dụ "Dữ liệu khảo sát sơ bộ".
2. Vào **Tiện ích mở rộng → Apps Script**. Xóa hết chữ có sẵn, dán toàn bộ nội dung file `Code.gs`, bấm biểu tượng **Lưu**.
3. Ở thanh trên, bấm vào ô tên hàm (thường đang ghi **doPost**), chọn **caiDat**, rồi bấm **Chạy**. Chạy nhầm doPost vẫn báo hoàn tất nhưng không tạo gì. Google hỏi quyền: chọn tài khoản của bạn. Nếu hiện "Google chưa xác minh ứng dụng này", bấm **Nâng cao → Đi tới … (không an toàn) → Cho phép**. Cảnh báo này hiện vì đoạn mã do chính bạn tạo, chưa qua Google duyệt. Xong thì trang tính có 4 trang: Tong_quan, Du_lieu, Phan_bo, Ma_hoa.
4. Bấm **Triển khai → Tùy chọn triển khai mới**, bấm bánh răng, chọn **Ứng dụng web**:
   - Thực thi bằng tên: **Tôi**
   - Người có quyền truy cập: **Bất kỳ ai** (không chọn "Bất kỳ ai có Tài khoản Google")
5. Bấm **Triển khai**, sao chép **URL ứng dụng web** (kết thúc bằng `/exec`).
6. Dán URL vào giữa hai dấu nháy trong `cau-hinh.js` của kho `thong-diep-moi-truong`, đổi `cau-hinh.js?v=1` thành `?v=2` trong `index.html` của kho đó.

Người làm khảo sát không mở được trang tính của bạn; họ chỉ gửi câu trả lời vào đó. Đừng chia sẻ trang tính công khai.

## Trước khi gửi link thật

Tự làm thử vài phiếu, xem trang **Tong_quan** có tăng số không, rồi vào menu **Khảo sát → Xóa dữ liệu thử** để đếm lại từ 0 (tải lại trang tính nếu chưa thấy menu).

## Câu trả lời vào 4 Google Form

Mỗi phiếu nộp xong được lưu vào Google Sheets trước, rồi gửi tiếp vào form PT_C1–PT_C4 đúng điều kiện. Cột `form` ở trang Phan_bo ghi `da_gui` hoặc lý do lỗi. Nếu có phiếu lỗi, vào menu **Khảo sát → Gửi bù phiếu vào Form**.

- Đừng đổi chữ trong câu hỏi hay đáp án của form khi đang thu: đoạn mã ghép theo đúng chữ. Lỡ đổi thì phiếu vẫn còn trong Google Sheets.
- Đừng gửi link form cho người tham gia: phiếu điền thẳng vào form không được tính vào phần chia đều.
- Mã phiên và số giây làm bài chỉ có trong Google Sheets.
- **Xóa dữ liệu thử** không xóa phiếu trong form; xóa ở tab **Câu trả lời** của từng form.

Cập nhật đoạn mã: dán `Code.gs` mới, lưu, chạy `caiDat` (cho phép thêm quyền Google Biểu mẫu), rồi **Triển khai → Quản lý các tùy chọn triển khai → bút chì → Phiên bản mới → Triển khai**.

## Cách chia

- Người tham gia được chia sau khi qua các câu sàng lọc, ngay trước khi xem video. Người không đạt sàng lọc không chiếm chỗ.
- Mỗi người được bốc ngẫu nhiên vào một trong 4 điều kiện, nên số phiếu chênh nhau tự nhiên. Điều kiện nào nhiều hơn điều kiện ít nhất 10 người thì tạm nghỉ để không lệch quá.
- Khảo sát đóng khi đủ 200 phiếu, mỗi điều kiện từ 40 đến 60 phiếu, để còn dư khi loại phiếu lỗi (sơ bộ cần 30–45 phiếu dùng được mỗi điều kiện). Người bỏ dở được giữ chỗ 30 phút rồi trả chỗ. Ai quay lại nộp trễ vẫn được nhận, nên có thể dư vài phiếu.
- Các số này đếm mọi phiếu đã nộp, kể cả phiếu trả lời sai câu kiểm tra chú ý. Cột "Đúng cả AC1, AC2, AC3" cho biết số phiếu trả lời đúng cả ba câu.
- Khi viết phần phương pháp: "phân bổ ngẫu nhiên có giới hạn độ lệch giữa các nhóm (tối đa 10)".

Đổi các số này: sửa `TONG`, `IT_NHAT`, `NHIEU_NHAT`, `LECH`, `GIU_CHO_PHUT` ở đầu `Code.gs`, lưu, chạy lại `caiDat`, rồi vào **Triển khai → Quản lý các tùy chọn triển khai → biểu tượng bút chì → Phiên bản mới → Triển khai**. Làm cách này thì URL giữ nguyên.

## Đưa vào R hoặc SPSS

Ở trang **Du_lieu**, vào **Tệp → Tải xuống → CSV**. Câu trả lời lưu bằng số; trang **Ma_hoa** ghi ý nghĩa từng số.
