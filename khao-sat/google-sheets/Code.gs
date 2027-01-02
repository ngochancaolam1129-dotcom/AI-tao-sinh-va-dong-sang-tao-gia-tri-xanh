/* Phần chạy trong Google Sheets của khảo sát: chia điều kiện và lưu câu trả lời.
   Cách cài: xem HUONG-DAN.md cùng thư mục. */

var TONG = 200;           // đủ tổng số phiếu này thì khảo sát đóng
var IT_NHAT = 40;         // mỗi điều kiện có ít nhất từng này phiếu
var NHIEU_NHAT = 60;      // đủ từng này phiếu thì điều kiện tự đóng
var LECH = 10;            // điều kiện nhiều phiếu nhất không vượt điều kiện ít phiếu nhất quá số này
var GIU_CHO_PHUT = 30;    // người bỏ dở sau từng này phút thì trả chỗ lại
var DIEU_KIEN = ['C1', 'C2', 'C3', 'C4'];
var TEN_DK = { C1: 'Lợi ích, có nhãn AI', C2: 'Lợi ích, không nhãn AI', C3: 'Mất mát, có nhãn AI', C4: 'Mất mát, không nhãn AI' };
var FORM = {              // mỗi phiếu nộp xong được gửi tiếp vào form của đúng điều kiện
  C1: '1qljkNg8DnHTWaGKrarA0dM7ILWeUYt6Nn5LTSPJ0GRY',
  C2: '1loCp-26-Y3cS54SEyzAjlbsUYYQl-FmDmiOzsuIsFkU',
  C3: '13wpB2A5cT5RJJGiP5HMZr6lBmsDLFcca59y_EITVk7M',
  C4: '1idgmroG9RWmqG3xdSeGu5PdgqnFxNOh84Td8OARwm_s'
};
var BAN_CAU_HOI = 2;      // khớp với số ban trong khao-sat.js; tăng cả hai khi đổi nghĩa một câu
var LIKERT = ['Hoàn toàn không đồng ý', 'Không đồng ý', 'Trung lập', 'Đồng ý', 'Hoàn toàn đồng ý'];

var CAU_HOI = [
  ['DT', 'Bạn có đồng ý tham gia khảo sát không?', ['Tôi đồng ý', 'Tôi không đồng ý']],
  ['S1', 'Bạn hiện bao nhiêu tuổi?', ['Dưới 18 tuổi', '18–21 tuổi', '22–25 tuổi', '26–29 tuổi', 'Trên 29 tuổi']],
  ['S2', 'Nơi sinh sống hiện tại của bạn?', ['TP.HCM', 'Khác']],
  ['S3', 'Bạn có thường xuyên sử dụng ít nhất một nền tảng mạng xã hội (TikTok, Facebook, Instagram, YouTube…) không?', ['Có', 'Không']],
  ['S4', 'Bạn đã từng xem, theo dõi hoặc tương tác với nội dung về môi trường hoặc lối sống xanh trên mạng xã hội chưa?', ['Đã từng', 'Chưa từng']],
  ['V0', 'Xác nhận đã xem video', ['Đã xem']],
  ['MC_F1', 'Thông điệp trong video này nhấn mạnh những kết quả tích cực đạt được khi giảm sử dụng đồ nhựa dùng một lần.', LIKERT],
  ['MC_F2', 'Hình ảnh trong video này cho thấy kênh rạch và đường phố của thành phố sạch sẽ, thông thoáng.', LIKERT],
  ['MC_AI1', 'Khi xem video này, tôi nhận thấy có hiển thị nội dung do AI tạo ra.', LIKERT],
  ['MC_AI2', 'Video này minh bạch với người xem về cách nội dung được tạo ra.', LIKERT],
  ['VD1', 'Video vừa xem dễ theo dõi và dễ hiểu.', LIKERT],
  ['VD2', 'Video vừa xem giống với những video ngắn về môi trường mà tôi thường thấy trên mạng xã hội.', LIKERT],
  ['AC1', 'Video có nhắc đến việc mang theo những vật dụng nào?', ['Bình nước và túi riêng', 'Hộp cơm và đũa riêng', 'Áo mưa và khẩu trang', 'Tôi không nhớ']],
  ['AC2', 'Tài khoản đăng video có tên là gì?', ['Góc Xanh Thành Phố', 'Sống Xanh Mỗi Ngày', 'Xanh Sài Gòn', 'Tôi không nhớ']],
  ['AC3', 'Ở cuối video, người xem được kêu gọi làm gì?', ['Chia sẻ mẹo giảm rác thải nhựa ở phần bình luận', 'Đăng ký tham gia buổi nhặt rác', 'Quyên góp cho quỹ môi trường', 'Tôi không nhớ']],
  ['D1', 'Giới tính của bạn là?', ['Nam', 'Nữ']],
  ['D2', 'Trình độ học vấn cao nhất bạn đã hoàn thành hoặc đang theo học?', ['Trung học phổ thông', 'Trung cấp/ Cao đẳng', 'Đại học', 'Sau đại học']],
  ['D3', 'Công việc hiện tại của bạn là?', ['Đi học', 'Đi làm', 'Vừa học vừa làm', 'Khác']],
  ['D4', 'Trung bình mỗi ngày bạn dùng mạng xã hội bao lâu?', ['Dưới 1 giờ', 'Từ 1 đến dưới 3 giờ', 'Từ 3 đến dưới 5 giờ', 'Từ 5 giờ trở lên']],
  ['D5', 'Bạn có thường xem video do AI tạo ra trên mạng xã hội không?', ['Không bao giờ', 'Hiếm khi', 'Thỉnh thoảng', 'Thường xuyên', 'Rất thường xuyên']],
  ['D6', 'Nhìn chung, thái độ của bạn với nội dung do AI tạo ra là?', ['Rất tiêu cực', 'Tiêu cực', 'Trung lập', 'Tích cực', 'Rất tích cực']]
];

/* ---------- Trang khảo sát gọi vào đây ---------- */

function doPost(e) {
  var khoa = LockService.getScriptLock(), kq;
  try {
    khoa.waitLock(25000);   // mỗi lúc chỉ xử lý một người, nên hai người bấm cùng lúc không bị đếm trùng
    var yc = JSON.parse(e.postData.contents);
    if (!/^p[0-9a-f]{24}$/.test(yc.id || '')) throw new Error('Mã phiên không hợp lệ');
    kq = yc.viec === 'phan' ? phanDieuKien_(yc.id) : yc.viec === 'nop' ? nopPhieu_(yc.id, yc.traLoi || {}, yc.ban) : { loi: 'Yêu cầu lạ' };
    SpreadsheetApp.flush();
  } catch (loi) {
    return json_({ loi: String(loi.message || loi) });
  } finally {
    khoa.releaseLock();
  }
  // Phiếu đã nằm trong Google Sheets. Gửi vào form sau khi mở khóa để người khác không phải đợi.
  if (kq.guiForm) kq = { ok: true, form: guiVaoForm_(kq.guiForm) };
  return json_(kq);
}

function doGet() { return json_({ ok: true, trangThai: 'Đang chạy', phienBan: 5 }); }

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* Trang Phan_bo: id | điều kiện | lúc phân | trạng thái | lúc nộp | form */
function docPhanBo_() {
  var s = trang_('Phan_bo'), n = s.getLastRow() - 1;
  return n > 0 ? s.getRange(2, 1, n, 5).getValues() : [];
}

function phanDieuKien_(id) {
  var s = trang_('Phan_bo'), dong = docPhanBo_(), bayGio = new Date(), han = bayGio.getTime() - GIU_CHO_PHUT * 60000;
  var dem = {}, viTri = -1;
  DIEU_KIEN.forEach(function (c) { dem[c] = 0; });
  dong.forEach(function (d, i) {
    if (d[0] === id) { viTri = i; return; }
    if (d[3] === 'xong' || new Date(d[2]).getTime() > han) dem[d[1]]++;
  });
  if (viTri >= 0) {                       // tải lại trang: giữ nguyên điều kiện cũ
    var cu = dong[viTri];
    if (cu[3] !== 'xong') {
      if (chonDuoc_(dem).indexOf(cu[1]) < 0) return { het: true };
      s.getRange(viTri + 2, 3).setValue(bayGio);
    }
    return { ok: true, dieuKien: cu[1] };
  }
  var ung = chonDuoc_(dem);
  if (!ung.length) return { het: true };
  var dk = ung[Math.floor(Math.random() * ung.length)];
  s.appendRow([id, dk, bayGio, 'dang_lam', '']);
  return { ok: true, dieuKien: dk };
}

/* Những điều kiện còn được bốc. Bốc ngẫu nhiên nên số phiếu chênh nhau tự nhiên, chỉ chặn khi lệch nhiều. */
function chonDuoc_(dem) {
  var so = DIEU_KIEN.map(function (c) { return dem[c]; });
  var it = Math.min.apply(null, so), tong = so.reduce(function (a, b) { return a + b; }, 0);
  return DIEU_KIEN.filter(function (c) {
    return tong >= TONG ? dem[c] < IT_NHAT : dem[c] < NHIEU_NHAT && dem[c] < it + LECH;
  });
}

function nopPhieu_(id, tl, ban) {
  // Trang mở từ trước khi đổi câu AC3 gửi đáp án của câu cũ: không nhận để khỏi lẫn.
  if (ban !== BAN_CAU_HOI) return { loi: 'Trang khảo sát đã đổi, cần tải lại trang' };
  var dong = docPhanBo_(), i = dong.findIndex(function (d) { return d[0] === id; });
  if (i < 0) return { loi: 'Không tìm thấy phiên' };
  if (dong[i][3] === 'xong') return { ok: true };   // gửi lại do mạng chập chờn: không ghi trùng
  var ma = CAU_HOI.map(function (c) {
    var x = tl[c[0]];
    if (typeof x !== 'number' || x % 1 !== 0 || x < 1 || x > c[2].length) throw new Error('Thiếu câu ' + c[0]);
    return x;
  });
  var dk = dong[i][1], luc = new Date(dong[i][2]), xong = new Date();
  var hang = [id, dk, dk === 'C1' || dk === 'C2' ? 1 : 0, dk === 'C1' || dk === 'C3' ? 1 : 0, luc, xong, Math.round((xong - luc) / 1000)];
  // Lần trước có thể đã ghi phiếu nhưng dừng trước khi đánh dấu xong.
  var d = trang_('Du_lieu'), n = d.getLastRow() - 1;
  var daGhi = n > 0 && d.getRange(2, 1, n, 1).getValues().some(function (r) { return r[0] === id; });
  if (!daGhi) d.appendRow(hang.concat(ma));
  trang_('Phan_bo').getRange(i + 2, 4, 1, 2).setValues([['xong', xong]]);
  return { ok: true, guiForm: { id: id, dk: dk, ma: ma } };
}

/* ---------- Gửi phiếu vào Google Form ---------- */

function gon_(t) { return String(t).replace(/\s+/g, ' ').trim(); }

/* Ghép từng câu với câu cùng tên trong form. Báo lỗi nếu form thiếu câu hoặc khác đáp án. */
function ghepForm_(dk) {
  var form = FormApp.openById(FORM[dk]), theoTen = {};
  form.getItems().forEach(function (it) { theoTen[gon_(it.getTitle())] = it; });
  var cau = CAU_HOI.map(function (c) {
    var it = theoTen[gon_(c[1])];
    if (!it) throw new Error('Form ' + dk + ' không có câu: ' + c[1]);
    if (it.getType() === FormApp.ItemType.SCALE) {
      var thang = it.asScaleItem();
      if (thang.getLowerBound() !== 1 || thang.getUpperBound() !== c[2].length) throw new Error('Form ' + dk + ' khác thang đo ở câu: ' + c[1]);
      return function (so) { return thang.createResponse(so); };
    }
    if (it.getType() !== FormApp.ItemType.MULTIPLE_CHOICE) throw new Error('Form ' + dk + ' khác kiểu câu hỏi: ' + c[1]);
    var tn = it.asMultipleChoiceItem(), chon = tn.getChoices().map(function (x) { return x.getValue(); });
    var nhan = c[2].map(function (t) {
      var v = chon.filter(function (x) { return gon_(x) === gon_(t); })[0];
      if (v === undefined) throw new Error('Form ' + dk + ' không có đáp án "' + t + '" ở câu: ' + c[1]);
      return v;
    });
    return function (so) { return tn.createResponse(nhan[so - 1]); };
  });
  return { form: form, cau: cau };
}

/* Trả về true nếu form đã nhận. Kết quả ghi ở cột form của trang Phan_bo. */
function guiVaoForm_(p) {
  var ket = 'da_gui';
  try {
    var g = ghepForm_(p.dk), tl = g.form.createResponse();
    g.cau.forEach(function (tao, i) { tl.withItemResponse(tao(p.ma[i])); });
    tl.submit();
  } catch (loi) { ket = 'loi: ' + (loi.message || loi); }
  var i = docPhanBo_().findIndex(function (d) { return d[0] === p.id; });
  if (i >= 0) trang_('Phan_bo').getRange(i + 2, 6).setValue(ket);
  return ket === 'da_gui';
}

/* Menu: gửi lại những phiếu đã nộp mà form chưa nhận. */
function guiBuVaoForm() {
  var s = trang_('Phan_bo'), n = s.getLastRow() - 1, d = trang_('Du_lieu'), m = d.getLastRow() - 1;
  var phieu = {}, duoc = 0, hong = 0, bayGio = new Date().getTime();
  if (m > 0) d.getRange(2, 1, m, 7 + CAU_HOI.length).getValues().forEach(function (r) { phieu[r[0]] = r; });
  if (n > 0) s.getRange(2, 1, n, 6).getValues().forEach(function (r) {
    // Bỏ qua phiếu vừa nộp dưới 3 phút vì có thể đang được gửi.
    if (r[3] !== 'xong' || r[5] === 'da_gui' || !phieu[r[0]] || bayGio - new Date(r[4]).getTime() < 180000) return;
    if (guiVaoForm_({ id: r[0], dk: r[1], ma: phieu[r[0]].slice(7) })) duoc++; else hong++;
  });
  SpreadsheetApp.getUi().alert('Gửi bù xong: ' + duoc + ' phiếu đã vào form, ' + hong + ' phiếu lỗi (xem cột form ở trang Phan_bo).');
}

/* ---------- Menu và cài đặt ---------- */

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Khảo sát')
    .addItem('Gửi bù phiếu vào Form', 'guiBuVaoForm')
    .addItem('Xóa dữ liệu thử', 'xoaDuLieuThu').addToUi();
}

function trang_(ten) {
  var s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ten);
  if (!s) throw new Error('Chưa chạy hàm caiDat');
  return s;
}

/* Chạy một lần khi cài. Chạy lại cũng không mất dữ liệu đã có. */
function caiDat() {
  var f = SpreadsheetApp.getActiveSpreadsheet();
  function tao(ten, tieuDe) {
    var s = f.getSheetByName(ten) || f.insertSheet(ten);
    s.getRange(1, 1, 1, tieuDe.length).setValues([tieuDe]).setFontWeight('bold').setBackground('#e7f4ed');
    s.setFrozenRows(1);
    return s;
  }
  var tq = tao('Tong_quan', ['Điều kiện', 'Nội dung video', 'Đã nộp', 'Mục tiêu', 'Đúng cả AC1, AC2, AC3', 'Đang làm hoặc bỏ dở', 'Đã vào Form']);
  tao('Du_lieu', ['id', 'dieu_kien', 'khung_loi_ich', 'nhan_AI', 'bat_dau_xem', 'luc_nop', 'so_giay'].concat(CAU_HOI.map(function (c) { return c[0]; })));
  tao('Phan_bo', ['id', 'dieu_kien', 'luc_phan', 'trang_thai', 'luc_nop', 'form']);
  var mh = tao('Ma_hoa', ['Mã', 'Câu hỏi', 'Ý nghĩa các số']);

  var cot1 = cotChu_(8 + viTriCau_('AC1')), cot2 = cotChu_(8 + viTriCau_('AC2')), cot3 = cotChu_(8 + viTriCau_('AC3'));
  // Ngăn cách bằng dấu chấm phẩy: trang tính đặt vùng Việt Nam không nhận dấu phẩy trong công thức.
  tq.getRange(2, 1, 4, 7).setValues(DIEU_KIEN.map(function (c, i) {
    var o = 'A' + (i + 2);
    return [c, TEN_DK[c], '=COUNTIF(Du_lieu!B:B;' + o + ')', IT_NHAT + '–' + NHIEU_NHAT,
      '=COUNTIFS(Du_lieu!B:B;' + o + ';Du_lieu!' + cot1 + ':' + cot1 + ';1;Du_lieu!' + cot2 + ':' + cot2 + ';1;Du_lieu!' + cot3 + ':' + cot3 + ';1)',
      '=COUNTIFS(Phan_bo!B:B;' + o + ';Phan_bo!D:D;"dang_lam")',
      '=COUNTIFS(Phan_bo!B:B;' + o + ';Phan_bo!F:F;"da_gui")'];
  }));
  tq.getRange(6, 1, 1, 7).setValues([['Tổng', '', '=SUM(C2:C5)', TONG, '=SUM(E2:E5)', '=SUM(F2:F5)', '=SUM(G2:G5)']]).setFontWeight('bold');
  tq.autoResizeColumns(1, 7);

  var giaiThich = [
    ['dieu_kien', 'Điều kiện thí nghiệm', DIEU_KIEN.map(function (c) { return c + ' = ' + TEN_DK[c]; }).join('; ')],
    ['khung_loi_ich', 'Khung thông điệp', '1 = Lợi ích; 0 = Mất mát'],
    ['nhan_AI', 'Nhãn AI', '1 = có nhãn; 0 = không nhãn'],
    ['so_giay', 'Số giây từ lúc được chia video đến lúc nộp', '']
  ].concat(CAU_HOI.map(function (c) { return [c[0], c[1], c[2].map(function (t, i) { return (i + 1) + ' = ' + t; }).join('; ')]; }));
  mh.getRange(2, 1, giaiThich.length, 3).setValues(giaiThich);
  f.setActiveSheet(tq);
  DIEU_KIEN.forEach(function (c) {        // dừng với thông báo rõ nếu form nào chưa khớp
    if (!ghepForm_(c).form.isAcceptingResponses()) throw new Error('Form ' + c + ' đang tắt nhận câu trả lời');
  });
}

function viTriCau_(ma) { return CAU_HOI.findIndex(function (c) { return c[0] === ma; }); }
function cotChu_(n) { var s = ''; while (n > 0) { var r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = (n - 1 - r) / 26; } return s; }

/* Dùng sau khi thử xong, trước khi gửi link cho người tham gia. */
function xoaDuLieuThu() {
  var ui = SpreadsheetApp.getUi();
  if (ui.alert('Xóa toàn bộ phiếu đã thu?', 'Mọi dòng trong Du_lieu và Phan_bo sẽ bị xóa để đếm lại từ 0. Phiếu thử trong 4 Google Form phải tự xóa ở từng form. Chỉ dùng trước khi khảo sát thật.', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  ['Du_lieu', 'Phan_bo'].forEach(function (t) {
    var s = trang_(t), n = s.getLastRow() - 1;
    if (n > 0) s.getRange(2, 1, n, s.getLastColumn()).clearContent();
  });
}
