(function () {
  'use strict';
  var KS = window.KS, API = (window.DIA_CHI_LUU || '').trim(), KHOA = 'ks.phien.v1';
  var app = document.getElementById('app');
  var VIDEO = { C1: 'video/v1.mp4', C2: 'video/v2.mp4', C3: 'video/v3.mp4', C4: 'video/v4.mp4' };
  var P_VIDEO = KS.trang.findIndex(function (t) { return t.video; });

  // Phiên đang làm: nhớ trong trình duyệt để tải lại trang vẫn giữ đúng điều kiện và câu trả lời.
  function phienMoi() { return { id: 'p' + maNgauNhien(), trang: 0, tl: {}, dk: null, daXem: false }; }
  function maNgauNhien() {
    var a = new Uint8Array(12); crypto.getRandomValues(a);
    return Array.from(a, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  }
  var p;
  try { p = JSON.parse(localStorage.getItem(KHOA)); } catch (e) { /* trình duyệt chặn lưu trữ */ }
  if (!p || !p.id || !p.tl || !KS.trang[p.trang]) p = phienMoi();
  function luu() { try { localStorage.setItem(KHOA, JSON.stringify(p)); } catch (e) { /* vẫn làm tiếp được */ } }
  function xoaPhien() { try { localStorage.removeItem(KHOA); } catch (e) { /* không sao */ } }

  function el(ten, thuoc, con) {
    var n = document.createElement(ten);
    Object.keys(thuoc || {}).forEach(function (k) {
      if (k === 'text') n.textContent = thuoc[k]; else if (k.slice(0, 2) === 'on') n[k] = thuoc[k]; else n.setAttribute(k, thuoc[k]);
    });
    (con || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function ve(nut, phanTram) {
    app.replaceChildren.apply(app, nut.filter(Boolean));
    document.getElementById('vach').style.width = phanTram + '%';
    document.querySelector('.tien').setAttribute('aria-valuenow', Math.round(phanTram));
    window.scrollTo(0, 0); app.focus({ preventScroll: true });
  }

  function cho(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  async function goi(du) {
    if (!API) {
      await cho(200);
      return { ok: true, dieuKien: 'C' + (1 + Math.floor(Math.random() * 4)) };
    }
    for (var lan = 0; ; lan++) {
      var hen = new AbortController(), dong = setTimeout(function () { hen.abort(); }, 40000);
      try {
        // Không đặt Content-Type JSON: Apps Script không trả lời yêu cầu kiểm tra CORS (preflight).
        var r = await fetch(API, { method: 'POST', body: JSON.stringify(du), signal: hen.signal });
        var kq = await r.json();
        if (kq.ok || kq.het) return kq;
        throw new Error(kq.loi || 'loi');
      } catch (e) {
        if (lan >= 2) throw e;
        await cho(1500 * (lan + 1) + Math.random() * 1000);
      } finally { clearTimeout(dong); }
    }
  }

  function veCau(c) {
    var nhan = c.likert ? KS.likert : c.chon;
    var o = nhan.map(function (t, i) {
      var inp = el('input', { type: 'radio', name: c.ma, value: i + 1, onchange: function () {
        p.tl[c.ma] = i + 1; luu();
        var fs = inp.closest('fieldset'); fs.classList.remove('thieu');
        var b = fs.querySelector('.bao'); if (b) b.remove();
      } });
      if (p.tl[c.ma] === i + 1) inp.checked = true;
      if (c.likert) { inp.setAttribute('aria-label', (i + 1) + ', ' + t); return el('label', { title: t }, [inp, el('span', { text: i + 1 })]); }
      return el('label', { class: 'chon' }, [inp, el('span', { text: t })]);
    });
    return el('fieldset', { id: 'f-' + c.ma }, [el('legend', { text: c.hoi })].concat(c.likert
      ? [el('div', { class: 'muc' }, o), el('div', { class: 'hai' }, [el('span', { text: KS.likert[0] }), el('span', { text: KS.likert[4] })])]
      : [el('div', {}, o)]));
  }

  function veTrang() {
    var t = KS.trang[p.trang];
    if (t.video) return veVideo(t);
    var nut = [p.trang === 0 ? el('h1', { text: KS.tieuDe }) : el('h2', { text: t.phan })];
    (t.moDau || []).forEach(function (x) { nut.push(el('p', { text: x })); });
    if (t.cau.some(function (c) { return c.likert; })) {
      nut.push(el('p', { class: 'chu-thich', text: 'Thang đo: ' + KS.likert.map(function (x, i) { return (i + 1) + ' = ' + x; }).join('; ') + '.' }));
    }
    nut = nut.concat(t.cau.map(veCau));
    var cuoi = p.trang === KS.trang.length - 1;
    // Không quay lại được trang video sau khi đã qua, để ai cũng chỉ xem một lượt trước khi trả lời.
    var lui = p.trang > 0 && p.trang !== P_VIDEO + 1;
    nut.push(el('div', { class: 'nut' }, [
      lui ? el('button', { type: 'button', class: 'phu', text: 'Quay lại', onclick: function () { p.trang--; luu(); veTrang(); } }) : null,
      el('button', { type: 'button', text: cuoi ? 'Gửi câu trả lời' : 'Tiếp tục', onclick: function () { tiep(t, cuoi); } })
    ]));
    ve(nut, p.trang / KS.trang.length * 100);
  }

  function tiep(t, cuoi) {
    var thieu = t.cau.filter(function (c) { return !p.tl[c.ma]; });
    thieu.forEach(function (c) {
      var fs = document.getElementById('f-' + c.ma); fs.classList.add('thieu');
      if (!fs.querySelector('.bao')) fs.appendChild(el('p', { class: 'bao', role: 'alert', text: 'Bạn chọn một đáp án ở câu này nhé.' }));
    });
    if (thieu.length) {
      document.getElementById('f-' + thieu[0].ma).scrollIntoView({ block: 'center' });
      document.querySelector('#f-' + thieu[0].ma + ' input').focus({ preventScroll: true });
      return;
    }
    var loai = t.cau.find(function (c) { return c.diTiep && c.diTiep.indexOf(p.tl[c.ma]) < 0; });
    if (loai) { xoaPhien(); p = phienMoi(); return veThongBao(loai.ma === 'DT' ? KS.khongDongY : KS.dungSom); }
    if (cuoi) return gui();
    p.trang++; luu(); veTrang();
  }

  function veThongBao(chu) { ve([el('h1', { text: 'Cảm ơn bạn' }), el('p', { text: chu })], 100); }
  function veCho(chu) { ve([el('p', { role: 'status', text: chu })], p.trang / KS.trang.length * 100); }
  function veLoi(chu, lamLai) {
    ve([el('h2', { text: 'Chưa kết nối được' }), el('p', { text: chu }),
      el('div', { class: 'nut' }, [el('button', { type: 'button', text: 'Thử lại', onclick: lamLai })])], p.trang / KS.trang.length * 100);
  }

  async function veVideo(t) {
    if (!p.daXem) {
      veCho('Đang chuẩn bị video cho bạn…');
      try {
        var kq = p.dk && !API ? { dieuKien: p.dk } : await goi({ viec: 'phan', id: p.id });
        if (kq.het) { xoaPhien(); p = phienMoi(); return veThongBao(KS.hetCho); }
        if (!VIDEO[kq.dieuKien]) throw new Error('dieu kien');
        p.dk = kq.dieuKien; luu();
      } catch (e) {
        return veLoi('Mạng đang chập chờn. Bạn kiểm tra kết nối rồi bấm “Thử lại” nhé.', function () { veVideo(t); });
      }
    }
    var xaNhat = 0, trangThai = el('p', { class: 'trang-thai', role: 'status', text: p.daXem ? 'Bạn đã xem hết video.' : 'Bấm nút để bắt đầu xem.' });
    var v = el('video', { src: VIDEO[p.dk] + '?v=1', playsinline: '', 'webkit-playsinline': '', preload: 'auto', disablepictureinpicture: '', controlslist: 'nodownload noplaybackrate' });
    var choi = el('button', { type: 'button', class: 'choi', text: p.daXem ? 'Xem lại' : 'Xem video', onclick: function () {
      if (v.error) v.load();
      v.play().catch(function () { trangThai.textContent = 'Video chưa phát được. Bạn bấm lại nút giúp mình nhé.'; });
    } });
    var xacNhan = veCau(t.cau[0]); xacNhan.hidden = !p.daXem;
    var nutTiep = el('button', { type: 'button', text: 'Tiếp tục', onclick: function () { v.pause(); tiep(t, false); } });
    nutTiep.disabled = !p.daXem;

    v.oncontextmenu = function (e) { e.preventDefault(); };
    v.onclick = function () { if (!v.paused) v.pause(); };
    v.onplaying = function () { choi.hidden = true; };
    v.onpause = function () { if (!v.ended) { choi.textContent = 'Xem tiếp'; choi.hidden = false; } };
    v.onratechange = function () { if (v.playbackRate !== 1) v.playbackRate = 1; };
    v.ontimeupdate = function () {
      if (v.seeking) return;
      if (v.currentTime > xaNhat + 1.5) { v.currentTime = xaNhat; return; }   // chặn tua tới
      xaNhat = Math.max(xaNhat, v.currentTime);
      if (!p.daXem && v.duration) trangThai.textContent = 'Còn ' + Math.max(0, Math.ceil(v.duration - v.currentTime)) + ' giây. Nút “Tiếp tục” mở khi video kết thúc.';
    };
    v.onseeking = function () { if (v.currentTime > xaNhat + 1.5) v.currentTime = xaNhat; };
    v.onended = function () {
      if (xaNhat < v.duration - 2) { v.currentTime = xaNhat; choi.textContent = 'Xem tiếp'; choi.hidden = false; return; }
      p.daXem = true; luu();
      trangThai.textContent = 'Bạn đã xem hết video.';
      choi.textContent = 'Xem lại'; choi.hidden = false; xaNhat = Infinity;
      xacNhan.hidden = false; nutTiep.disabled = false;
    };
    v.onerror = function () { choi.textContent = 'Tải lại video'; choi.hidden = false; trangThai.textContent = 'Video chưa tải được. Bạn kiểm tra mạng rồi bấm “Tải lại video” nhé.'; };
    if (p.daXem) xaNhat = Infinity;

    ve([el('h2', { text: t.phan })].concat(t.moDau.map(function (x) { return el('p', { text: x }); }), [
      el('div', { class: 'khung' }, [v, choi]), trangThai, xacNhan, el('div', { class: 'nut' }, [nutTiep])
    ]), p.trang / KS.trang.length * 100);
  }

  async function gui() {
    veCho('Đang gửi câu trả lời…');
    try { await goi({ viec: 'nop', id: p.id, traLoi: p.tl }); }
    catch (e) {
      return veLoi('Câu trả lời chưa gửi được nhưng vẫn còn trên máy của bạn. Bạn kiểm tra mạng rồi bấm “Thử lại” nhé.', gui);
    }
    xoaPhien(); p = phienMoi();
    ve([el('h1', { text: 'Cảm ơn bạn' })].concat(KS.ketThuc.map(function (x) { return el('p', { text: x }); })), 100);
  }

  document.getElementById('thu').hidden = !!API;
  veTrang();
})();
