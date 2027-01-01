# Web theo dõi khóa luận — hướng dẫn sửa

Web là trang tĩnh (HTML + JS), không cần cài gì. Mở `index.html` bằng trình duyệt là chạy; GitHub Pages tự cập nhật sau khi đẩy lên nhánh `main`.

## Sửa nội dung ở đâu

| Muốn sửa | File |
|---|---|
| Timeline của Khoa | `data/timeline-khoa.js` |
| Đầu việc, trạng thái, mốc (master plan) | `data/tien-do-ke-hoach.js` (tạo lại từ Excel bằng `tools/build_tien_do.py`) |
| Lý thuyết, khái niệm, giả thuyết, phương pháp | `data/kien-thuc.js` |
| Thang đo, câu hỏi khảo sát, trình tự bảng hỏi, video | `data/thang-do.js` |
| Nội dung đề cương (giữ đúng mục như file Word) + danh mục tài liệu + ma trận gợi ý | `data/de-cuong.js`, `data/tai-lieu.js` (tạo lại từ file Word bằng `tools/build_data.py`) |
| Slide ở trang Tổng quan, khung chương Khóa luận | `data/tong-quan.js` |
| Mức liên quan / nhóm / link PDF / ghi chú cố định cho ma trận | `data/ma-tran-ghi-chu.js` (script không ghi đè file này) |
| Câu hỏi phản biện, trắc nghiệm, thuật ngữ | `data/on-tap.js` |
| Điểm cần rà soát | `data/ra-soat.js` |

Mỗi file là một đoạn `KL.xxx = ...` dạng JSON, sửa trực tiếp bằng Notepad/VS Code (giữ nguyên dấu phẩy, ngoặc kép).

## Cập nhật khi có bản Word / Excel mới

```
python3 tools/build_data.py "27.12 - ĐỀ CƯƠNG CHÍNH THỨC.docx"
python3 tools/build_tien_do.py "THỦ KHOA KHÓA LUẬN.xlsx"
```
Script lấy cả các phụ lục và hai hình có chú thích “Hình 4.1”, “Hình 5.1”. Mã tài liệu (r1, r2…) giữ nguyên qua các bản nên ghi chú ma trận không bị lệch.

Sau khi chạy: đọc lại các file viết tay (`data/kien-thuc.js`, `on-tap.js`, `hoi-dong.js`, `tong-quan.js`, `ra-soat.js`, `thang-do.js`), sửa `tools/build_tong_quan.py` rồi chạy lại nó, và đổi số `?v=` trong `index.html` để trình duyệt tải bản mới.

Cần `pandoc`, `pip install beautifulsoup4 lxml openpyxl`.

## Dữ liệu bấm trên web

Trạng thái việc, checklist, ghi chú ma trận, điểm rà soát đã xử lý, flashcard đã thuộc lưu trong trình duyệt (localStorage) của từng máy. Dùng mục **Tiến độ → Sao lưu** để xuất/nhập file .json khi đổi máy.

## PDF tài liệu

Repo đang công khai, nên đừng đưa PDF bài báo có bản quyền lên đây. Để PDF trên Google Drive rồi dán link vào ô "Link PDF" trong ma trận (hoặc vào `data/ma-tran-ghi-chu.js`, ví dụ `"r10": {"pdf": "https://drive.google.com/...", "doc": true}`).

## Trang cũ

Trang Tổng quan (dạng thuyết trình giống web cũ) nằm ở `tong-quan.html`, được nhúng vào mục Tổng quan của web; nó được sinh lại từ `ban-trinh-bay.html` bằng script `tools/build_tong_quan.py` (sửa chữ trong script đó rồi chạy lại). Bản Quarto (web-khoa-luan.zip) không còn được cập nhật; repo GitHub này là bản gốc.

## Dữ liệu chỉ lưu trên trình duyệt (localStorage, khóa `kl.*`)
- `kh`: kế hoạch đã sửa trên web (thêm/sửa/xóa việc, đổi tuần). Không có thì dùng `data/tien-do-ke-hoach.js`.
- `status`, `check`, `notes`, `mt`, `rs`, `fc`, `kt`, `kts`, `hd`: trạng thái việc, checklist, ghi chú, ghi chú ma trận, rà soát, flashcard, điểm, thống kê kiểm tra, câu hội đồng đã luyện.
- Trang `#/sao-luu` xuất/nhập toàn bộ ra file .json.

## Câu hỏi hội đồng
- `data/hoi-dong.js`: nhóm câu hỏi, gợi ý trả lời lấy từ đề cương (giữ trích dẫn như trong bài); `pb` trỏ tới câu trong `KL.phanBien`.

## Trang khảo sát

Nằm riêng ở `khao-sat/`, không có liên kết từ web này. Nội dung phiếu ở `khao-sat/cau-hoi.js`, video ở `khao-sat/video/` (v1–v4 ứng với C1–C4, chép từ `videos/`; đổi video thì chép lại cả hai nơi). Cách cài phần lưu dữ liệu: `khao-sat/google-sheets/HUONG-DAN.md`.
