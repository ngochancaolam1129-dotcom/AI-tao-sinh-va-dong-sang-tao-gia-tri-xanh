/* TỈ TRỌNG & CHẤM ĐIỂM KHÓA LUẬN
   - Tỉ trọng, tiêu chí, % từng tiêu chí, lưu ý: lấy từ file Phổ biến thực hiện KLTN K29 của Khoa.
   - Mô tả 4 mức của từng tiêu chí (Tốt/Khá/Trung bình/Yếu): lấy từ web NCTT Learning Hub của ThS. Trần Ngọc Anh Vũ.
   - Mỗi tiêu chí: [tên, %, mô tả Tốt, Khá, Trung bình, Yếu, [gợi ý liên hệ đề tài, link trong web]]. */
window.KL = window.KL || {};
KL.chamDiem = {
 "nguonFile": "File \"Phổ biến thực hiện khóa luận tốt nghiệp K29\" của Khoa (mục Hình thức đánh giá & tiêu chí chấm điểm, Lộ trình thực hiện, Quy định sử dụng AI).",
 "nguonMoTa": "Mô tả 4 mức (Tốt, Khá, Trung bình, Yếu) của từng tiêu chí lấy từ web \"NCTT Learning Hub\" (mục Tỉ trọng & chấm điểm) của ThS. Trần Ngọc Anh Vũ, tổng hợp từ đề cương chi tiết học phần Khóa luận tốt nghiệp. File phổ biến K29 bạn gửi chỉ có tên tiêu chí và tỉ trọng, chưa có mô tả từng mức.",
 "gioiThieu": "Điểm học phần thang 10, làm tròn 1 chữ số thập phân, là trung bình có trọng số của điểm GVHD, điểm phản biện độc lập và điểm trung bình các thành viên hội đồng.",
 "thanhPhan": [
  {
   "ma": "GVHD",
   "ten": "Đánh giá của GVHD (Rubric 1)",
   "w": 25,
   "loai": "Quá trình",
   "khi": "Trong quá trình thực hiện; GVHD chấm sau khi sinh viên hoàn thành bản thảo và kiểm tra trùng lặp, AI (dự kiến 05 – 09/4/2027)."
  },
  {
   "ma": "PB",
   "ten": "Đánh giá của phản biện độc lập (Rubric 2)",
   "w": 25,
   "loai": "Bảo vệ khóa luận",
   "khi": "Trước ngày bảo vệ ít nhất 01 tuần (dự kiến 19 – 25/4/2027)."
  },
  {
   "ma": "HD",
   "ten": "Đánh giá của hội đồng chấm bảo vệ (Rubric 3)",
   "w": 50,
   "loai": "Bảo vệ khóa luận",
   "khi": "Buổi bảo vệ (đợt chính 10 – 21/5/2027)."
  }
 ],
 "luuY": [
  "Thành viên hội đồng chấm lệch nhau từ 2,0 điểm trở lên: Chủ tịch hội đồng đối thoại và quyết định điểm cuối cùng.",
  "Khóa luận dưới 5,0 điểm: được chỉnh sửa và bảo vệ lại trong 03 tháng; điểm GVHD, phản biện được bảo lưu.",
  "Cộng 0,5 điểm cho công trình khoa học đã công bố trước ngày bảo vệ tại Hội đồng.",
  "Liêm chính học thuật và đạo đức nghiên cứu chiếm 20% điểm GVHD; vi phạm liêm chính học thuật là không đủ điều kiện bảo vệ (Điều 18, QĐ 1526)."
 ],
 "baoVe": [
  "Trình bày không quá 15 phút.",
  "Trùng lặp dưới 35% (tiếng Việt), dưới 30% (tiếng Anh); mỗi tiểu nguồn dưới 5%.",
  "Khai báo AI (Mẫu 02/AI) khớp nhật ký hội thoại; sinh viên không giải thích được nội dung đã nộp thì hội đồng lập phiếu Mẫu 04/AI.",
  "Nộp bản chỉnh sửa kèm Phiếu giải trình 01 tuần sau bảo vệ."
 ],
 "muc": [
  [
   "Tốt",
   "8,0–10"
  ],
  [
   "Khá",
   "6,5–dưới 8,0"
  ],
  [
   "Trung bình",
   "5,0–dưới 6,5"
  ],
  [
   "Yếu",
   "dưới 5,0"
  ]
 ],
 "rubric": [
  {
   "id": "r1",
   "name": "Rubric 1 · Giảng viên hướng dẫn",
   "w": 25,
   "when": "Trong quá trình thực hiện; GVHD chấm sau khi sinh viên hoàn thành bản thảo và kiểm tra trùng lặp, AI.",
   "crit": [
    [
     "Tự chủ, quản lý tiến độ, tiếp thu góp ý",
     20,
     "Hoàn thành đúng hạn tất cả các mốc (đề cương, báo cáo tiến độ, bản thảo); gặp GVHD đủ số lần theo lịch; tự lập kế hoạch công việc giữa các buổi; xử lý đầy đủ góp ý ở buổi kế tiếp.",
     "Trễ không quá 01 mốc và đã khắc phục ở mốc sau; gặp GVHD đủ số lần; xử lý phần lớn góp ý.",
     "Trễ 02 mốc hoặc cần GVHD nhắc lịch; gặp GVHD đủ số lần tối thiểu; xử lý góp ý chưa đầy đủ.",
     "Trễ từ 03 mốc hoặc không gặp GVHD đủ số lần tối thiểu; không xử lý góp ý.",
     [
      "Theo dõi mốc ở Timeline và Tiến độ; ghi góp ý của Thầy vào checklist.",
      "#/tien-do?xem=check"
     ]
    ],
    [
     "Xác lập vấn đề và khung nghiên cứu",
     20,
     "Vấn đề nghiên cứu có căn cứ thực tiễn và học thuật; câu hỏi, mục tiêu cụ thể, nhất quán với vấn đề; khung nghiên cứu xuất phát từ tổng quan tài liệu; đề cương được thông qua không phải chỉnh sửa lớn.",
     "Vấn đề và câu hỏi nghiên cứu rõ; khung nghiên cứu có căn cứ nhưng liên kết với tổng quan chưa chặt; đề cương phải chỉnh sửa một số điểm.",
     "Vấn đề có nhưng căn cứ còn chung; câu hỏi, mục tiêu chưa nhất quán hoàn toàn; đề cương phải chỉnh sửa nhiều điểm mới được thông qua.",
     "Không xác định được vấn đề hoặc câu hỏi nghiên cứu; không có khung nghiên cứu.",
     [
      "Đề cương phần 1 (lý do), 3 (mục tiêu, câu hỏi) và mô hình ở phần 4.",
      "#/de-cuong/3"
     ]
    ],
    [
     "Triển khai thu thập, xử lý dữ liệu",
     30,
     "Công cụ được thiết kế theo khung nghiên cứu và thử nghiệm trước khi dùng; thu thập đủ dữ liệu theo kế hoạch mẫu; lưu đầy đủ dữ liệu gốc, tệp xử lý; xử lý đúng kỹ thuật.",
     "Công cụ thiết kế theo khung nghiên cứu nhưng chưa thử nghiệm; dữ liệu đủ để trả lời câu hỏi nghiên cứu; có dữ liệu gốc; xử lý đúng kỹ thuật cơ bản.",
     "Công cụ chỉ bao quát một phần khung nghiên cứu; dữ liệu thiếu so với kế hoạch nhưng vẫn phân tích được; lưu dữ liệu gốc chưa đầy đủ.",
     "Không có công cụ phù hợp hoặc không có dữ liệu gốc; dữ liệu không đủ để trả lời câu hỏi nghiên cứu.",
     [
      "Bảng hỏi, 4 video và pilot (mục 5.2–5.3); nhớ lưu dữ liệu gốc và file xử lý.",
      "#/thang-do"
     ]
    ],
    [
     "Liêm chính học thuật và đạo đức nghiên cứu",
     20,
     "Trích dẫn đầy đủ, đúng quy cách; khai báo AI đầy đủ, trung thực, nhật ký hội thoại khớp với khai báo; có minh chứng đồng thuận của người tham gia; dữ liệu cá nhân được bảo mật.",
     "Còn một số lỗi quy cách trích dẫn nhưng không sai nguồn; khai báo AI đầy đủ; có minh chứng đồng thuận.",
     "Một số đoạn thiếu trích dẫn phải bổ sung; khai báo AI chưa đầy đủ nhưng bổ sung được; minh chứng đồng thuận chưa đầy đủ.",
     "Thiếu trích dẫn ở nhiều nội dung; không khai báo AI hoặc khai báo không trung thực; không có minh chứng đồng thuận.",
     [
      "Trích dẫn khớp danh mục (xem Rà soát), khai báo AI Mẫu 02/AI kèm nhật ký, minh chứng đồng thuận của đáp viên.",
      "#/ra-soat"
     ]
    ],
    [
     "Lập luận, xử lý vấn đề phát sinh",
     10,
     "Tự phát hiện vấn đề phát sinh (mẫu, dữ liệu, kết quả trái kỳ vọng); đề xuất phương án xử lý có lập luận và bảo vệ được lựa chọn khi trao đổi với GVHD.",
     "Nhận ra vấn đề phát sinh; đề xuất phương án xử lý khi được GVHD gợi ý; lập luận có căn cứ.",
     "Cần GVHD chỉ ra vấn đề và phương án xử lý; lập luận còn thiếu căn cứ.",
     "Không xử lý được vấn đề phát sinh dù đã được hướng dẫn.",
     [
      "Chuẩn bị phương án khi thao túng không đạt ở pilot hoặc kết quả trái kỳ vọng.",
      "#/kien-thuc/phuong-phap"
     ]
    ]
   ],
   "after": "Kết luận của GVHD: đủ hoặc không đủ điều kiện bảo vệ (đạt về nội dung, hình thức; không vi phạm liêm chính học thuật; mức trùng lặp trong ngưỡng quy định)."
  },
  {
   "id": "r2",
   "name": "Rubric 2 · Phản biện độc lập",
   "w": 25,
   "when": "Trước ngày bảo vệ ít nhất 01 tuần, chấm trên bản khóa luận đã nộp.",
   "crit": [
    [
     "Vấn đề, tổng quan, cơ sở lý luận, khung nghiên cứu",
     25,
     "Tính cấp thiết được chứng minh bằng dữ liệu thực tiễn và tài liệu; tổng quan có hệ thống các nghiên cứu trong và ngoài nước, chỉ ra khoảng trống cụ thể; khung nghiên cứu suy ra từ cơ sở lý thuyết.",
     "Tính cấp thiết có căn cứ; tổng quan đủ nguồn trong và ngoài nước nhưng chủ yếu liệt kê; khoảng trống được nêu; khung nghiên cứu có căn cứ.",
     "Tính cấp thiết nêu chung; tổng quan ít nguồn, thiếu nguồn nước ngoài hoặc nguồn cập nhật; khoảng trống chưa rõ; khung nghiên cứu liên kết yếu với lý thuyết.",
     "Không chứng minh được tính cấp thiết; không có tổng quan hoặc nguồn không phù hợp; không có khung nghiên cứu.",
     [
      "Tổng quan theo 5 nhóm chủ đề, khoảng trống 2.2, khái niệm 2.3, lý thuyết 2.4.",
      "#/de-cuong/2"
     ]
    ],
    [
     "Thiết kế và triển khai phương pháp nghiên cứu",
     20,
     "Phương pháp được lập luận lựa chọn và phù hợp với từng câu hỏi nghiên cứu; mẫu được mô tả đủ (đối tượng, cách chọn, cỡ mẫu); công cụ được thử nghiệm hoặc kiểm định; quy trình xử lý, phân tích mô tả đủ để lặp lại; kỹ thuật phân tích đúng.",
     "Phương pháp phù hợp với câu hỏi nghiên cứu; mẫu và công cụ được mô tả nhưng công cụ chưa thử nghiệm; quy trình thiếu chi tiết nhưng không ảnh hưởng kết quả; kỹ thuật phân tích đúng.",
     "Phương pháp chỉ đáp ứng một phần câu hỏi nghiên cứu; mô tả mẫu hoặc công cụ còn thiếu; có lỗi kỹ thuật phân tích nhưng không làm sai kết luận.",
     "Phương pháp không phù hợp với câu hỏi nghiên cứu; không mô tả mẫu, công cụ hoặc không có dữ liệu gốc; lỗi phân tích làm sai kết luận.",
     [
      "Thí nghiệm 2x2, chọn mẫu, cỡ mẫu 250, pilot (phần 5).",
      "#/de-cuong/5"
     ]
    ],
    [
     "Đánh giá giải pháp, phương án truyền thông từ kết quả",
     25,
     "Kết quả trả lời đủ các câu hỏi nghiên cứu; đánh giá giải pháp, phương án dựa trên dữ liệu, có tiêu chí đánh giá nêu rõ và so sánh với nghiên cứu trước.",
     "Kết quả trả lời đủ các câu hỏi nghiên cứu; đánh giá dựa trên dữ liệu nhưng ít so sánh với nghiên cứu trước.",
     "Kết quả trả lời một phần câu hỏi nghiên cứu; đánh giá chủ yếu mô tả, ít gắn với dữ liệu.",
     "Kết quả không trả lời câu hỏi nghiên cứu; đánh giá không dựa trên dữ liệu.",
     [
      "Viết ở Chương 5: trả lời đủ 4 câu hỏi nghiên cứu, so sánh với nghiên cứu trước.",
      "#/khoa-luan"
     ]
    ],
    [
     "Đề xuất giải pháp cải tiến",
     15,
     "Giải pháp xuất phát trực tiếp từ kết quả nghiên cứu; nêu rõ đối tượng áp dụng, cách thực hiện, nguồn lực và giới hạn; khả thi trong bối cảnh thực tiễn.",
     "Giải pháp gắn với kết quả nghiên cứu; nêu cách thực hiện nhưng thiếu nguồn lực hoặc giới hạn.",
     "Giải pháp chỉ gắn một phần với kết quả; còn chung, khó áp dụng.",
     "Giải pháp không xuất phát từ kết quả nghiên cứu hoặc không có đề xuất.",
     [
      "Hàm ý quản trị (mục tiêu cụ thể thứ tư), xuất phát từ kết quả H1–H4.",
      "#/khoa-luan"
     ]
    ],
    [
     "Văn bản học thuật",
     10,
     "Cấu trúc đúng Phụ lục 1 Quyết định số 1526/QĐ-ĐHVL-ĐT; lập luận mạch lạc giữa các chương; văn phong học thuật; bảng, hình có nguồn và được diễn giải; hầu như không có lỗi chính tả, định dạng.",
     "Cấu trúc đúng quy định; lập luận mạch lạc; còn một số lỗi chính tả, định dạng nhỏ.",
     "Cấu trúc đúng quy định nhưng liên kết giữa các chương yếu; nhiều lỗi chính tả, định dạng.",
     "Không đúng cấu trúc quy định; lập luận rời rạc; lỗi trình bày làm khó đọc.",
     [
      "Cấu trúc theo mẫu 4 chương của Khoa + Chương 5 và Kết luận.",
      "#/khoa-luan"
     ]
    ],
    [
     "Trích dẫn và tài liệu tham khảo",
     5,
     "Mọi nguồn được trích dẫn theo một chuẩn thống nhất; danh mục tài liệu tham khảo khớp với trích dẫn trong bài.",
     "Trích dẫn đầy đủ; còn vài lỗi quy cách.",
     "Một số nội dung thiếu trích dẫn; danh mục không khớp hoàn toàn với trích dẫn.",
     "Nhiều nội dung thiếu trích dẫn; danh mục tài liệu tham khảo không đáng tin cậy.",
     [
      "Mục Rà soát tự liệt kê trích dẫn thiếu trong danh mục và tài liệu không được trích; danh sách link cần sửa.",
      "#/ra-soat"
     ]
    ]
   ],
   "after": "Phản biện gửi kèm câu hỏi phản biện cho buổi bảo vệ."
  },
  {
   "id": "r3",
   "name": "Rubric 3 · Thành viên hội đồng",
   "w": 50,
   "when": "Tại buổi bảo vệ; điểm hội đồng là trung bình điểm các thành viên.",
   "crit": [
    [
     "Vấn đề và khung nghiên cứu",
     10,
     "Trình bày rõ vấn đề, câu hỏi và khung nghiên cứu; nêu được khoảng trống mà đề tài giải quyết.",
     "Vấn đề, câu hỏi, khung nghiên cứu rõ; khoảng trống nêu chưa cụ thể.",
     "Nêu được vấn đề nhưng câu hỏi hoặc khung nghiên cứu chưa rõ.",
     "Không làm rõ được vấn đề và câu hỏi nghiên cứu.",
     [
      "Luyện phần mở đầu và mô hình ở mục Tổng quan.",
      "#/"
     ]
    ],
    [
     "Phương pháp nghiên cứu",
     10,
     "Giải thích được lý do chọn phương pháp, cách chọn mẫu, công cụ và kỹ thuật phân tích; phương pháp phù hợp câu hỏi nghiên cứu.",
     "Phương pháp phù hợp; giải thích được phần lớn các lựa chọn.",
     "Phương pháp phù hợp một phần; giải thích lựa chọn còn thiếu.",
     "Phương pháp không phù hợp hoặc không giải thích được.",
     [
      "Ôn câu hỏi phản biện Phần 5.",
      "#/on-tap?xem=phan-bien&ch=5"
     ]
    ],
    [
     "Đánh giá giải pháp, phương án từ kết quả",
     20,
     "Kết quả trả lời đủ câu hỏi nghiên cứu; đánh giá giải pháp, phương án dựa trên dữ liệu, có tiêu chí và so sánh; có giá trị cho thực tiễn ngành.",
     "Kết quả trả lời đủ câu hỏi nghiên cứu; đánh giá dựa trên dữ liệu.",
     "Kết quả trả lời một phần câu hỏi nghiên cứu; đánh giá chủ yếu mô tả.",
     "Kết quả không trả lời câu hỏi nghiên cứu.",
     [
      "Viết ở Chương 5 sau khi có dữ liệu.",
      "#/khoa-luan"
     ]
    ],
    [
     "Đề xuất giải pháp cải tiến",
     20,
     "Giải pháp xuất phát từ kết quả, cụ thể, khả thi; nêu rõ điều kiện và giới hạn áp dụng.",
     "Giải pháp gắn với kết quả, khả thi nhưng chưa nêu điều kiện áp dụng.",
     "Giải pháp chung, chỉ gắn một phần với kết quả.",
     "Không có giải pháp hoặc giải pháp không gắn với kết quả.",
     [
      "Hàm ý quản trị (mục tiêu cụ thể thứ tư), xuất phát từ kết quả H1–H4.",
      "#/khoa-luan"
     ]
    ],
    [
     "Thuyết trình",
     20,
     "Trình bày đủ vấn đề, phương pháp, kết quả, đề xuất trong thời gian quy định (không quá 15 phút); cấu trúc mạch lạc; slide hỗ trợ đúng trọng tâm, không đọc slide.",
     "Trình bày đủ nội dung chính trong thời gian quy định; còn phụ thuộc slide ở một số phần.",
     "Thiếu một nội dung chính hoặc vượt thời gian; phụ thuộc nhiều vào slide.",
     "Trình bày rời rạc, không truyền tải được kết quả nghiên cứu.",
     [
      "Không quá 15 phút; mục Tổng quan có thể dùng làm khung slide.",
      "#/"
     ]
    ],
    [
     "Trả lời chất vấn, bảo vệ quan điểm",
     20,
     "Trả lời đúng trọng tâm các câu hỏi, kể cả câu hỏi xác minh về nội dung đã nộp; lập luận bằng dữ liệu và lý thuyết; giải thích được hạn chế của nghiên cứu.",
     "Trả lời được phần lớn câu hỏi; lập luận có căn cứ; giải thích được nội dung đã nộp.",
     "Trả lời được một phần câu hỏi; lập luận thiếu căn cứ; giải thích nội dung đã nộp còn lúng túng.",
     "Không trả lời được câu hỏi trọng tâm hoặc không giải thích được nội dung đã nộp.",
     [
      "Luyện câu hỏi phản biện và làm bài kiểm tra tổng hợp; hội đồng hỏi cả câu xác minh nội dung đã nộp.",
      "#/on-tap?xem=kiem-tra"
     ]
    ]
   ],
   "after": "Sinh viên không giải thích được nội dung đã nộp: hội đồng lập phiếu ghi nhận dấu hiệu vi phạm theo Mẫu 04/AI (Quyết định số 983/QĐ-ĐHVL-ĐT)."
  }
 ]
};
