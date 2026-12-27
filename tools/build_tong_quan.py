# Sinh tong-quan.html từ ban-trinh-bay.html (giao diện web cũ) và cập nhật nội dung theo đề cương 27.12.
# Chạy từ thư mục gốc repo: python3 tools/build_tong_quan.py
import re
s=open('ban-trinh-bay.html',encoding='utf8').read()
def R(a,b,cnt=1):
    global s
    n=s.count(a); assert n>=1,('missing',a[:80]); s=s.replace(a,b) if cnt==0 else s.replace(a,b,cnt)
R('<title>Thông điệp xanh trong video AI</title>','<title>Tổng quan đề tài (đề cương 27.12)</title>')
# remove QA section (html)
a=s.index('<section class="band dark" id="phan-bien">'); b=s.index('</section>',a)+len('</section>')
s=s[:a]+'''<section class="band dark" id="phan-bien">
 <div class="in">
  <span class="tag">Chuẩn bị bảo vệ</span>
  <h2>Ôn tập và luyện phản biện</h2>
  <p class="lead">Câu hỏi phản biện, flashcard và bài kiểm tra theo từng phần đã chuyển sang mục Ôn tập để luôn cập nhật theo đề cương mới nhất.</p>
  <p><a class="go" href="#/on-tap" target="_top">Mở mục Ôn tập →</a> &nbsp; <a class="go" href="#/on-tap?xem=kiem-tra" target="_top">Làm bài kiểm tra →</a></p>
 </div>
</section>'''+s[b:]
# remove QA JS
a=s.index('/* Q&A */', s.index('const stats=')); b=s.index('/* analysis */')
s=s[:a]+s[b:]
R('<a href="#phan-bien">Câu hỏi phản biện</a>','<a href="#phan-bien">Ôn tập</a>')
R('<a href="#khoang-trong">Khoảng trống</a>','<a href="#tong-quan-nc">Tổng quan NC</a><a href="#khoang-trong">Khoảng trống</a>')
# tags theo đánh số đề cương
for a_,b_ in [('Chương 1 · Bối cảnh thực tiễn','Mục 1.1 · Bối cảnh thực tiễn'),('Chương 1 · Bối cảnh lý luận','Mục 1.2 · Bối cảnh lý luận'),
 ('Chương 1 · Mục tiêu nghiên cứu','Mục 3.1 – 3.3 · Mục tiêu, câu hỏi, phạm vi'),('Chương 2 · Tổng quan nghiên cứu','Mục 2.2 · Khoảng trống nghiên cứu'),
 ('Chương 3 · Các khái niệm','Mục 2.3 · Các khái niệm'),('Chương 3 · Lý thuyết nền tảng','Mục 2.4 · Lý thuyết nền tảng'),
 ('Chương 3 · Mô hình và giả thuyết','Mục 4 · Mô hình và giả thuyết'),('Chương 4 · Phương pháp nghiên cứu','Mục 5.1 · Thiết kế thí nghiệm'),
 ('Chương 4 · Quy trình','Mục 5.1.2 – 5.3 · Quy trình'),('Chương 1 · Ý nghĩa thực tiễn','Mục 1.3.1 · Ý nghĩa thực tiễn'),('Chương 1 · Ý nghĩa khoa học','Mục 1.3.2 · Ý nghĩa khoa học')]:
    R(a_,b_)
R('Vì vậy niềm tin xanh trở thành','Vì vậy niềm tin vào thông điệp xanh trở thành')
# insert topic section before khoang-trong
topics=open('tools/tong-quan-nhom-chu-de.html',encoding='utf8').read()
R('<section class="band dark" id="khoang-trong">',topics+'\n<section class="band dark" id="khoang-trong">')
R('Kết quả còn phân tán, và còn ba chỗ trống:','Kết quả còn phân tán, và còn ba chỗ trống (mục 2.2):')
# objectives
a=s.index('const obj=['); b=s.index('];',a)+2
s=s[:a]+'''const obj=[
 "Đánh giá sự khác biệt về Niềm tin vào thông điệp xanh của Gen Z tại TP.HCM khi xem video ngắn do AI tạo sinh dùng Khung Lợi ích so với Khung Mất mát.",
 "Kiểm định tác động của Niềm tin vào thông điệp xanh đến Ý định đồng sáng tạo giá trị xanh.",
 "Kiểm định vai trò điều tiết của Sự tiết lộ AI (giữa video và Niềm tin vào thông điệp xanh) và của Bản sắc xanh cá nhân (giữa Niềm tin vào thông điệp xanh và Ý định đồng sáng tạo giá trị xanh).",
 "Đề xuất hàm ý quản trị và khuyến nghị để làm video AI phù hợp, minh bạch, hiệu quả, khuyến khích Gen Z cùng tạo giá trị xanh."
];'''+s[b:]
R('kiểm định tác động tương tác lên niềm tin xanh.','kiểm định tác động tương tác lên niềm tin vào thông điệp xanh.')
# concepts
a=s.index('const cc=['); b=s.index('];',a)+2
s=s[:a]+'''const cc=[
 ["2.3.1","Thông điệp môi trường","Environmental message","#1d8a5a","Nội dung truyền thông về môi trường kết hợp kịch bản, hình ảnh chuyển động và âm thanh tạo ra toàn bộ hoặc chủ yếu bằng AI tạo sinh; xây dựng theo Khung Lợi ích hoặc Khung Mất mát, có hoặc không có nhãn AI. Là yếu tố kích thích (S)."],
 ["2.3.2","Video ngắn do AI tạo sinh","Generative AI short-form video","#ff3d6e","Nội dung 15–60 giây, sản xuất toàn bộ hoặc chủ yếu bằng AI tạo sinh, kết hợp hình ảnh, âm thanh, lời thuyết minh và kịch bản do máy tính tạo ra, đăng trên đa nền tảng."],
 ["2.3.3","Ý định đồng sáng tạo giá trị xanh","Green value co-creation intention","#ffb000","Trạng thái sẵn sàng tâm lý và xu hướng chủ động của Gen Z dành thời gian, công sức để tương tác, chia sẻ, bình luận, lan tỏa hoặc tự tạo nội dung môi trường trên mạng xã hội sau khi xem video AI. Là phản ứng (R)."],
 ["2.3.4","Gen Z","Generation Z","#5ec8f0","Nhóm công chúng trẻ sinh từ 1997 đến 2008 tại TP.HCM, trưởng thành trong môi trường số, thường xuyên dùng TikTok, Facebook Reels, YouTube Shorts (Dimock, 2019)."],
 ["2.3.5","Sự tiết lộ AI","AI Disclosure","#ff3d6e","Công khai sự tham gia của AI tạo sinh trong việc sản xuất video bằng nhãn trực quan như “Nội dung do AI tạo ra”. Hai trạng thái: có tiết lộ và không tiết lộ. Là biến điều tiết (H2)."],
 ["2.3.6","Bản sắc xanh cá nhân","Green Self-Identity","#3e9d6b","Mức độ Gen Z tự nhìn nhận bản thân là người có trách nhiệm với môi trường, khi giá trị sinh thái trở thành một phần nhận thức về bản thân. Là biến điều tiết (H4)."]
];'''+s[b:]
R("$('concepts').innerHTML=cc.map(c=>`<div class=\"card cc\"><h3><span class=\"dot\" style=\"background:${c[2]}\"></span>${c[0]}</h3><span class=\"en\">${c[1]}</span><p style=\"margin:0\">${c[3]}</p></div>`).join('');",
  "$('concepts').innerHTML=cc.map(c=>`<div class=\"card cc\"><div class=\"secn\"><a href=\"#/de-cuong/2?muc=${c[0]}\" target=\"_top\">Mục ${c[0]}</a></div><h3><span class=\"dot\" style=\"background:${c[3]}\"></span>${c[1]}</h3><span class=\"en\">${c[2]}</span><p style=\"margin:0\">${c[4]}</p></div>`).join('');")
# lý thuyết
R('<div><b>O</b>Niềm tin xanh</div>','<div><b>O</b>Niềm tin vào thông điệp xanh</div>')
# model svg
a=s.index('<svg id="msvg"'); b=s.index('</svg>',a)+6
s=s[:a]+'''<svg id="msvg" viewbox="0 0 900 470" role="img" aria-label="Mô hình nghiên cứu với bốn giả thuyết H1 đến H4 (đề cương 27.12)">
     <defs><marker id="m" viewbox="0 0 10 10" refx="9" refy="5" markerwidth="7" markerheight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"></path></marker></defs>
     <rect class="sor" x="10" y="424" width="880" height="36" rx="18"></rect>
     <text class="sorx" x="135" y="447">Kích thích (S)</text><text class="sorx" x="470" y="447">Chủ thể (O)</text><text class="sorx" x="785" y="447">Phản hồi (R)</text>
     <rect class="bx" id="bxA" x="180" y="12" width="250" height="74" rx="12"></rect>
     <text class="tx" x="305" y="44">Sự Tiết Lộ AI</text><text class="sm red" x="305" y="68">Có tiết lộ vs. Không tiết lộ</text>
     <text class="tx" x="135" y="132" style="font-weight:700">Video ngắn</text><text class="tx" x="135" y="152" style="font-weight:700">do AI tạo sinh</text>
     <rect class="bx" id="bxF" x="10" y="165" width="250" height="90" rx="12"></rect>
     <text class="tx" x="135" y="194">Khung Thông Điệp</text><text class="tx" x="135" y="216">Môi Trường</text><text class="sm red" x="135" y="241">Khung Lợi ích vs. Khung Mất mát</text>
     <rect class="bx" id="bxT" x="370" y="170" width="200" height="80" rx="12"></rect>
     <text class="tx" x="470" y="205">Niềm Tin Vào</text><text class="tx" x="470" y="228">Thông Điệp Xanh</text>
     <rect class="bx" id="bxI" x="680" y="165" width="210" height="90" rx="12"></rect>
     <text class="tx" x="785" y="205">Ý Định Đồng Sáng Tạo</text><text class="tx" x="785" y="228">Giá Trị Xanh</text>
     <rect class="bx" id="bxG" x="520" y="330" width="210" height="64" rx="12"></rect>
     <text class="tx" x="625" y="367">Bản Sắc Xanh Cá Nhân</text>
     <g style="color:var(--soft)" id="arrows">
      <line class="ar" id="a1" x1="260" y1="210" x2="366" y2="210" marker-end="url(#m)"></line>
      <line class="ar dash" id="a2" x1="305" y1="86" x2="305" y2="205" marker-end="url(#m)"></line>
      <line class="ar" id="a3" x1="570" y1="210" x2="676" y2="210" marker-end="url(#m)"></line>
      <line class="ar dash" id="a4" x1="625" y1="330" x2="625" y2="215" marker-end="url(#m)"></line>
     </g>
     <text class="hl" id="t1" x="300" y="240">H1(+)</text>
     <text class="hl" id="t2" x="342" y="145">H2(+)</text>
     <text class="hl" id="t3" x="625" y="196">H3(+)</text>
     <text class="hl" id="t4" x="664" y="290">H4(+)</text>
    </svg>'''+s[b:]
R('Theo Hình 3.1 của đề cương (tác giả đề xuất).','')
# hypotheses
a=s.index('const H={'); b=s.index('};',a)+2
s=s[:a]+'''const H={
 H1:{a:['a1'],b:['bxF','bxT'],s:"Video ngắn do AI tạo sinh về thông điệp môi trường sử dụng Khung Lợi ích tạo ra mức độ Niềm tin vào thông điệp xanh của Gen Z tại TP.HCM cao hơn so với video sử dụng Khung Mất mát.",k:"Kiểm định: hiệu ứng chính của Khung thông điệp trong Two-way ANOVA (hoặc ANCOVA nếu có biến kiểm soát). Mục 4.2.1."},
 H2:{a:['a2','a1'],b:['bxA','bxF','bxT'],s:"Sự tiết lộ AI điều tiết tích cực mối quan hệ giữa khung thông điệp môi trường và Niềm tin vào thông điệp xanh của Gen Z tại TP.HCM, theo hướng khi video ngắn do AI tạo sinh có nhãn tiết lộ AI thì Niềm tin vào thông điệp xanh cao hơn so với khi không có nhãn, ở cả Khung Lợi ích và Khung Mất mát.",k:"Kiểm định: hiệu ứng chính của nhãn AI và hiệu ứng đơn giản của nhãn trong từng khung; ủng hộ khi C1 cao hơn C2 và C3 cao hơn C4. Hiệu chỉnh Bonferroni, báo cáo partial eta squared và tương tác Khung × Nhãn. Mục 4.2.2, 5.3.6."},
 H3:{a:['a3'],b:['bxT','bxI'],s:"Niềm tin vào thông điệp xanh có tác động tích cực đến Ý định đồng sáng tạo giá trị xanh của Gen Z trên mạng xã hội tại TP.HCM.",k:"Kiểm định: PLS-SEM trên SmartPLS, bootstrapping 5.000 mẫu lặp. Mục 4.2.3."},
 H4:{a:['a4','a3'],b:['bxG','bxT','bxI'],s:"Bản sắc xanh cá nhân điều tiết tích cực mối quan hệ giữa Niềm tin vào thông điệp xanh và Ý định đồng sáng tạo giá trị xanh của Gen Z tại TP.HCM.",k:"Kiểm định: biến tương tác bằng phương pháp chỉ báo tích trong PLS-SEM, ước lượng lại bằng PROCESS (Hayes, 2018) để kiểm tra độ vững. Mục 4.2.4."}
};'''+s[b:]
# quy trình
R('Kiểm tra thao túng, chất lượng video, Cronbach’s Alpha ≥ 0,70, tương quan biến – tổng ≥ 0,30, EFA nếu đủ mẫu.',
  'Kiểm tra thao túng (để chỉnh video trước khi chạy mẫu lớn), chất lượng video, Cronbach’s Alpha ≥ 0,70, tương quan biến – tổng ≥ 0,30, EFA nếu đủ mẫu.')
R('<span>Niềm tin xanh, Bản sắc xanh, Ý định đồng sáng tạo</span><em>→</em><span>Kiểm tra thao túng, đánh giá video</span>',
  '<span>Niềm tin vào thông điệp xanh</span><em>→</em><span>Bản sắc xanh cá nhân</span><em>→</em><span>Ý định đồng sáng tạo giá trị xanh</span><em>→</em><span class="k">Kiểm tra thao túng, đánh giá video</span>')
R('Có câu kiểm tra mức độ chú ý, ghi thời gian hoàn thành, kiểm tra sai lệch phương pháp chung bằng VIF toàn phần.',
  'Câu kiểm tra thao túng dùng ở <b>cả khảo sát thử nghiệm và nghiên cứu chính thức</b>: ở pilot để kiểm tra 4 video tạo đúng khác biệt (Hauser và cộng sự, 2018), ở nghiên cứu chính thức để xác nhận thao túng trên toàn mẫu và nhận diện người không chú ý (Kane &amp; Barabas, 2019). Câu này đặt ngay sau phần đo các biến chính, không đặt ngay sau video và không để cuối bảng hỏi. Có câu kiểm tra mức độ chú ý xen giữa các câu thang đo, ghi thời gian hoàn thành, kiểm tra sai lệch phương pháp chung bằng VIF toàn phần.')
R('<p style="margin:0">Số liệu và trích dẫn lấy từ đề cương chính thức 4 chương. Trang mang tính trình bày, không thay thế bản đề cương.</p>','')
R(' Giọng đọc là giọng tổng hợp miễn phí (Piper, bộ giọng VIVOS); video thật sẽ dùng giọng đọc AI chất lượng cao hơn.','')
# script tổng quan + auto height cho iframe
s=s.replace('/* analysis */', open('tools/tong-quan-nhom-chu-de.js',encoding='utf8').read()+'\n/* analysis */',1)
extra_css='''<style>
.tq{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:16px;margin-top:20px}
.tqc{border-top:5px solid var(--leaf,#1d8a5a)}.tqc.trong{border-top-color:var(--ai,#ff3d6e)}
.tqh{display:flex;gap:12px;align-items:flex-start}.tqh .ico{font-size:28px;line-height:1;flex:0 0 36px;width:36px}
.tqs{font-size:13px;font-weight:700;color:#5b6b64;letter-spacing:.3px}.tqs a{color:inherit}
.tqc h3{margin:2px 0 8px;font-size:18px}.tqc ul{margin:0;padding-left:18px;font-size:15px}.tqc li{margin:6px 0}
.tqk{margin-top:10px;padding:10px 12px;border-radius:10px;background:#f6faf8;font-size:14.5px}
.tq-sw{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.tq-sw button{border:1px solid #cfe0d7;background:#fff;border-radius:999px;padding:7px 14px;font:inherit;font-size:14px;cursor:pointer}
.tq-sw button[aria-pressed=true]{background:#0c4634;color:#fff;border-color:#0c4634}
.secn{font-size:12.5px;font-weight:700;margin-bottom:4px}.secn a{color:#5b6b64}
#msvg .sm.red{fill:#d9363e;font-weight:700}
a.go{display:inline-block;background:#ffd23f;color:#0f1f19;font-weight:800;padding:10px 18px;border-radius:999px;text-decoration:none;margin:6px 6px 0 0}
@media print{
 @page{size:A4;margin:12mm}
 *{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important;animation:none!important;transition:none!important}
 nav,video,.tq-sw,a.go{display:none!important}
 .band{break-inside:auto;padding-top:18px!important;padding-bottom:18px!important}
 .card,.tqc,figure,svg,table{break-inside:avoid}
 h2,h3{break-after:avoid}
}
</style>
<script>(function(){function send(){try{parent.postMessage({klH:document.documentElement.scrollHeight},'*')}catch(e){}}addEventListener('load',send);if(/[?&]in=1/.test(location.search))addEventListener('load',function(){setTimeout(function(){window.print()},700)});addEventListener('resize',send);new ResizeObserver(send).observe(document.documentElement);
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a||a.target==='_top')return;var el=document.querySelector(a.getAttribute('href'));if(el&&parent!==window){e.preventDefault();parent.postMessage({klScroll:el.getBoundingClientRect().top+scrollY},'*')}});})();</script>
</head>'''
s=s.replace('</head>',extra_css,1)
# Bảng hỏi theo sheet THANG ĐO & CÂU HỎI (17.12)
R('Bản minh họa dựng bằng code để hội đồng hình dung các điều kiện, không phải video thí nghiệm chính thức. Tài khoản @songxanhmoingay là giả định; số liệu rác nhựa ra biển theo Jambeck và cộng sự (2015).',
  'Bốn video minh họa giúp hội đồng hình dung các điều kiện thí nghiệm; tài khoản “Góc Xanh Thành Phố” (@gocxanh.thanhpho) là giả định.')
s=s.replace('.mp4?v=2','.mp4?v=3')
R('@songxanhmoingay</div>','@gocxanh.thanhpho</div>')
R('<div class="cta">Mang túi vải khi đi chợ</div>','<div class="cta">Mang bình nước và túi riêng</div>')
R('<span>Niềm tin vào thông điệp xanh</span><em>→</em><span>Bản sắc xanh cá nhân</span><em>→</em><span>Ý định đồng sáng tạo giá trị xanh</span><em>→</em><span class="k">Kiểm tra thao túng, đánh giá video</span><em>→</em><span>Nhân khẩu học</span><em>→</em><span>Giải thích tính giả định</span>',
  '<span>Kiểm tra kỹ thuật</span><em>→</em><span>Niềm tin vào thông điệp xanh</span><em>→</em><span>Ý định đồng sáng tạo giá trị xanh</span><em>→</em><span>Bản sắc xanh cá nhân</span><em>→</em><span class="k">Câu hỏi thao túng</span><em>→</em><span>Attention check</span><em>→</em><span>Nhân khẩu học</span><em>→</em><span>Lời cảm ơn</span>')
R('Ba điều kiện sàng lọc: sinh 1997–2008 và đủ 18 tuổi; thường xuyên dùng ít nhất một mạng xã hội (TikTok, Facebook, Instagram, YouTube); từng tiếp xúc nội dung môi trường hoặc lối sống xanh trên mạng. Người đã dự thảo luận nhóm hoặc pilot bị loại.',
  'Năm câu sàng lọc (S1–S5): 18–29 tuổi; đang sống tại TP.HCM; thường xuyên dùng ít nhất một mạng xã hội (TikTok, Facebook, Instagram, YouTube); từng xem hoặc tương tác với nội dung môi trường, lối sống xanh; từng tiếp xúc nội dung AI trên mạng xã hội.')
R('Có câu kiểm tra mức độ chú ý xen giữa các câu thang đo,','Ba câu kiểm tra mức độ chú ý (AC1–AC3: vật dụng được nhắc đến, tên tài khoản, nhãn AI) đặt sau câu hỏi thao túng;')
R('["Kiểm tra thao túng","Kiểm định t (khung), Chi-bình phương (nhãn AI)","So sánh thêm độ dễ hiểu, chân thực, chất lượng video"]',
  '["Kiểm tra thao túng","Kiểm định t (MC_F1–F2 theo khung, MC_AI1–AI2 theo nhãn), Chi-bình phương (câu AC3 về nhãn AI)","C1, C2 cao hơn C3, C4 ở câu khung; C1, C3 cao hơn C2, C4 ở câu nhãn AI"]')
# Mô tả 4 video theo đúng video thật và sheet KỊCH BẢN (17.12)
R('Bấm vào từng video để xem. Cả bốn cùng chủ đề túi nhựa dùng một lần, cùng số liệu, bố cục ba phần, giọng đọc và giao diện. Khung Lợi ích dùng lời và nhạc nền vui tươi, Khung Mất mát dùng lời và nhạc nền trầm, cảnh báo; nhãn “Nội dung do AI tạo ra” chỉ có ở C1 và C3. Nhớ bật tiếng để nghe giọng đọc.',
  'Bấm vào từng video để xem (nhớ bật tiếng). Cả bốn video dài 30 giây, khổ dọc 9:16, cùng chủ đề giảm đồ nhựa dùng một lần (ly nhựa, ống hút, túi nilon), cùng nhân vật, giọng đọc AI, nhạc nền nhẹ không lời, giao diện và lượt tương tác. Mỗi video có năm đoạn: mở đầu (0–4s), bối cảnh và số liệu nền “~80 tấn rác nhựa và túi nilon mỗi ngày” ở TP.HCM (4–10s), hai đoạn đóng khung (10–25s) và lời kêu gọi chia sẻ mẹo giảm nhựa (25–30s). Hai khung chỉ khác nhau ở đoạn 10–25s: Khung Lợi ích nói “Bớt 1 ly/ngày” sẽ giảm 365 món rác thải nhựa mỗi năm, kênh rạch sạch hơn, bớt ngập; Khung Mất mát nói “Thêm 1 ly/ngày” sẽ thêm 365 món rác thải nhựa, kênh rạch bẩn hơn, ngập nặng hơn. Nhãn “Nội dung do AI tạo ra” dưới tên tài khoản (hiện suốt video) và dòng “Video này được tạo bằng công cụ AI.” trong chú thích chỉ có ở C1 và C3.')
R('<div class="rail"><div><i></i>12,4K</div><div><i></i>860</div><div><i></i>Chia sẻ</div></div>','<div class="rail"><div><i></i>12,4K</div><div><i></i>386</div><div><i></i>1.205</div></div>')
R(' g:["Mỗi chiếc túi vải bạn mang theo giúp biển xanh trở lại","Ít túi nhựa hơn, biển sạch hơn, cá về nhiều hơn."],',' g:["Bớt 1 ly/ngày = giảm 365 món rác thải nhựa/năm","Kênh rạch sạch hơn - Bớt ngập hơn"],')
R(' l:["Mỗi chiếc túi nhựa bạn bỏ đi đang làm biển chết dần","Không đổi thói quen, biển sẽ ngập rác nhựa."]',' l:["Thêm 1 ly/ngày = thêm 365 món rác thải nhựa/năm","Kênh rạch bẩn hơn - Ngập nặng hơn"]')
R('Minh họa do trang này vẽ, không phải video thí nghiệm. Chủ đề rác thải nhựa dùng một lần mới là dự kiến, tài khoản là giả định.','Hình do trang này vẽ, chữ lấy từ đoạn đóng khung của bốn video minh họa; tài khoản là giả định.')
# Đề cương 27.12: cỡ mẫu, H2, khoảng trống 2, chuyên gia, video
R('<h3>Lý thuyết Đóng khung</h3>','<h3>Thuyết Đóng khung</h3>')
R('Nhãn AI cũng được xem là một dấu hiệu đóng khung về nguồn gốc nội dung.','Nhãn AI được xem là một dạng <b>đóng khung về tính minh bạch</b>: gắn nhãn là làm nổi bật thông tin về nguồn gốc, không gắn nhãn là lược bỏ thông tin đó.')
R('cấu trúc ba phần (mở đầu, thông tin, kêu gọi hành động)','cấu trúc năm đoạn')
R('Video 15–60 giây, khung dọc,','Video dài 30 giây, khung dọc 9:16,')
R('Chủ đề dự kiến: rác thải nhựa dùng một lần, chốt sau góp ý chuyên gia.','30 giây, năm đoạn; chủ đề giảm đồ nhựa dùng một lần, chỉnh lại sau góp ý chuyên gia và Gen Z.')
R('45–60 phút, chấm phù hợp 1–4, tính chỉ số giá trị nội dung.','45–60 phút; với từng câu chọn giữ nguyên, chỉnh sửa hoặc loại bỏ, kèm lý do; nhận xét bốn video.')
R('Kiểm tra thao túng (để chỉnh video trước khi chạy mẫu lớn), chất lượng video,','Kiểm tra thao túng (để chỉnh video trước khi chạy mẫu lớn), tỷ lệ xem trọn và nghe rõ, câu hỏi mở về video,')
R('<div><b>≥ 250</b>quan sát hợp lệ, khoảng 60–63 người mỗi điều kiện</div>','<div><b>≥ 245</b>quan sát hợp lệ, khoảng 61–62 người mỗi điều kiện (G*Power 3.1, two-way ANOVA, f = 0,18, α = 0,05, công suất 0,80)</div>')
R('<div><b>0,81–0,88</b>công suất thống kê (G*Power, two-way ANOVA, f = 0,18–0,20, α = 0,05)</div>','<div><b>490</b>phiếu dự kiến thu (245 × 2) để bù phiếu bị loại, khoảng 122–123 người mỗi điều kiện</div>')
R('Bộ NN&MT, 2025','Trung Hiếu, 2025')
R('biết nhãn AI làm tăng hay giảm hiệu quả từng khung để','biết nhãn AI làm tăng hay giảm niềm tin ở từng khung để')
a=s.index(' ["2","Về phương pháp"'); b=s.index('\n',a)
s=s[:a]+' ["2","Về phương pháp","Phần lớn nghiên cứu về quảng cáo AI dùng khảo sát tại một thời điểm nên khó xác định nhân quả (Babu và cộng sự, 2026; Jung và cộng sự, 2025). Thí nghiệm thì thường thao túng riêng khung hoặc riêng nhãn AI (Baek và cộng sự, 2026; Schilke & Reimann, 2025). Thí nghiệm giữa các nhóm dùng video ngắn hoàn chỉnh, chỉ thay đổi khung và nhãn AI, vẫn còn ít."],'+s[b:]
R('sai câu chú ý, quá nhanh, trùng lặp;','không nghe rõ âm thanh, sai câu chú ý, quá nhanh, trùng lặp;')
R('["H1, H2","Two-way ANOVA / ANCOVA","Levene, simple effects, Bonferroni, partial η²"]','["H1, H2","Two-way ANOVA / ANCOVA","H1: hiệu ứng chính của khung. H2: hiệu ứng chính của nhãn và so sánh C1–C2, C3–C4. Levene, Bonferroni, partial η²"]')
open('tong-quan.html','w',encoding='utf8').write(s)
print('ok',len(s))
s=open('tong-quan.html',encoding='utf8').read()
s=s.replace('href="#/','href="index.html#/')
open('tong-quan.html','w',encoding='utf8').write(s)
