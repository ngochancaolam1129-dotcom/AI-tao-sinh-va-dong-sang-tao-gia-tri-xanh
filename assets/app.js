/* Web theo dõi khóa luận — Cao Lâm Ngọc Hân
   Không cần cài đặt: mọi dữ liệu nằm trong thư mục data/, phần bạn bấm/chỉnh trên web lưu trong trình duyệt (localStorage). */
const KL_VER = ((document.currentScript && document.currentScript.src) || '').split('v=')[1] || String(Date.now());
(function () {
'use strict';
const D = window.KL;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fold = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
const TODAY = (() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; })();
const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d || 1); };
const days = d => Math.round((d - TODAY) / 864e5);
const fmtD = s => { const d = parseD(s); return d.getDate().toString().padStart(2, '0') + '/' + (d.getMonth() + 1).toString().padStart(2, '0') + '/' + d.getFullYear(); };
const toast = msg => { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); };

/* ---------- lưu trữ cục bộ ---------- */
const store = {
  get(k, def) { try { const v = localStorage.getItem('kl.' + k); return v ? JSON.parse(v) : def; } catch (e) { return def; } },
  set(k, v) { localStorage.setItem('kl.' + k, JSON.stringify(v)); }
};
const KEYS = ['status', 'check', 'mt', 'rs', 'fc', 'kt', 'kh', 'notes', 'kts', 'hd'];
function exportAll() {
  const o = {}; KEYS.forEach(k => o[k] = store.get(k, null));
  download('khoa-luan-du-lieu-' + new Date().toISOString().slice(0, 10) + '.json', JSON.stringify(o, null, 1), 'application/json');
}
function importAll(file) {
  const r = new FileReader();
  r.onload = () => { try { const o = JSON.parse(r.result); KEYS.forEach(k => { if (o[k] != null) store.set(k, o[k]); }); toast('Đã nhập dữ liệu'); route(); } catch (e) { alert('File không đúng định dạng'); } };
  r.readAsText(file);
}
function download(name, text, type) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain' })); a.download = name; a.click();
}

/* ---------- ghi chú cá nhân cho từng mục ---------- */
const noteBox = (key, title) => { const n = store.get('notes', {})[key]; const v = n ? n.v : '';
  return `<details class="mynote" ${v ? 'open' : ''}><summary>📝 Ghi chú của tôi${v ? '' : ' <span class="soft">(bấm để viết)</span>'}</summary><textarea data-note="${esc(key)}" data-title="${esc(title)}" rows="3" placeholder="Ghi chú riêng cho mục này, tự lưu trên trình duyệt…">${esc(v)}</textarea></details>`; };
document.addEventListener('input', e => {
  const t = e.target; if (!t.matches || !t.matches('textarea[data-note]')) return;
  const n = store.get('notes', {}); const v = t.value;
  if (v.trim()) n[t.dataset.note] = { v, t: t.dataset.title, h: location.hash.replace(/[?&](muc|tim|r)=[^&]*/g, ''), at: new Date().toISOString().slice(0, 10) }; else delete n[t.dataset.note];
  store.set('notes', n); SIDX = null;
});

/* ---------- icon ---------- */
const IC = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  check: 'M4 12l5 5L20 6',
  book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v2h6v-2a6 6 0 0 0-3-11z',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  doc: 'M6 2h9l5 5v15H6zM14 2v6h6M9 13h6M9 17h6',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5',
  menu: 'M4 6h16M4 12h16M4 18h16',
  play: 'M8 5v14l11-7z',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5'
};
const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${IC[n]}"/></svg>`;

/* ---------- trích dẫn: tra cứu tài liệu ---------- */
const REFS = D.taiLieu.refs, REF = Object.fromEntries(REFS.map(r => [r.id, r]));
const MAT = Object.fromEntries(D.taiLieu.matrix.map(m => [m.id, m]));
const refIdx = {};
REFS.forEach(r => {
  const first = fold(r.authors.split(',')[0].trim());
  (refIdx[first + '|' + r.year] = refIdx[first + '|' + r.year] || []).push(r);
  (refIdx[fold(r.authors.replace(/\.$/, '')) + '|' + r.year] = refIdx[fold(r.authors) + '|' + r.year] || []).push(r);
});
function findRef(name, year) {
  let n = fold(name).replace(/[.,\s]+$/, '').replace(/'/g, '’').replace(/ \[.*\]$/, '');
  const ini = n.match(/^((?:[a-z]\. )+)(?=[a-z]{2})/); // "H. Zhao và cộng sự": phân biệt bằng chữ cái đầu của tên
  if (ini) {
    n = n.slice(ini[0].length);
    const ho = n.split(/ & | va |,/)[0].trim();
    return (refIdx[ho + '|' + year] || []).find(r => fold(r.authors).startsWith(ho + ', ' + ini[1].trim())) || null;
  }
  const tries = [n, n.split(' va cong su')[0], n.split(/ & | va /)[0], n.split(',')[0]];
  for (const t of tries) {
    const c = refIdx[t.trim() + '|' + year];
    if (c) {
      if (c.length > 1) {
        const sec = (n.split(/ & | va /)[1] || '').trim();
        const hit = c.find(r => sec && fold(r.authors).includes(sec));
        if (hit) return hit;
        if (n.includes('cong su')) { const h2 = c.find(r => (r.authors.match(/,/g) || []).length >= 4); if (h2) return h2; }
      }
      return c[0];
    }
  }
  return null;
}
/* Bọc trích dẫn trong văn bản tự soạn: (Tác giả, năm; ...) và Tác giả (năm) */
function linkCites(html) {
  if (!html) return '';
  html = html.replace(/\(([^()<>]{4,500}?\d{4}[a-z]?[^()<>]*)\)/g, (all, inner) => {
    const parts = inner.split(';').map(p => {
      const m = p.trim().match(/^(.*?),\s*((?:\d{4}[a-z]?)(?:\s*,\s*\d{4}[a-z]?)*)$/);
      if (!m || /\d/.test(m[1])) return p;
      const ids = m[2].split(',').map(y => findRef(m[1], y.trim())).filter(Boolean).map(r => r.id);
      if (!ids.length) return p;
      const lead = p.match(/^\s*/)[0];
      return lead + `<span class="cite" data-r="${[...new Set(ids)].join(' ')}">${p.trim()}</span>`;
    });
    return '(' + parts.join(';') + ')';
  });
  const segs = html.split(/(<[^>]+>)/);
  let inCite = 0;
  for (let i = 0; i < segs.length; i++) {
    const s = segs[i];
    if (s.startsWith('<')) { if (/^<span class="cite"/.test(s)) inCite++; else if (s === '</span>' && inCite) inCite--; continue; }
    if (inCite) continue;
    segs[i] = s.replace(/(^|[^\p{L}\-])((?:de |Lelo de |van der |Van der |(?:\p{Lu}\. )+)?\p{Lu}[\p{L}'’\-]+(?: \p{Lu}[\p{L}'’\-]+)*(?: và cộng sự| (?:và|&amp;|&) \p{Lu}[\p{L}'’\-]+(?: \p{Lu}[\p{L}'’\-]+)*)?) \((\d{4}[a-z]?(?:, \d{4}[a-z]?)*)\)/gu,
      (all, pre, name, years) => {
        const nm = name.replace('&amp;', '&');
        const ids = years.split(',').map(y => findRef(nm, y.trim()) || findRef(nm.split(' ').slice(1).join(' '), y.trim())).filter(Boolean).map(r => r.id);
        return ids.length ? `${pre}<span class="cite" data-r="${[...new Set(ids)].join(' ')}">${name} (${years})</span>` : all;
      });
  }
  return segs.join('');
}

/* popover trích dẫn */
let pop;
function showPop(el) {
  hidePop();
  const ids = el.dataset.r.split(' ');
  pop = document.createElement('div'); pop.className = 'pop';
  pop.innerHTML = ids.map(id => { const r = REF[id]; if (!r) return ''; const m = MAT[id];
    return `<div class="ref">${r.html}<div class="act"><span class="tag ${m.level >= 4 ? 'g' : ''}">Mức liên quan ${mucOf(id)}/5</span><span class="tag">Trích ở ${m.count} chỗ</span><a class="btn sm" href="#/ma-tran?r=${id}">Xem trong ma trận</a></div></div>`; }).join('');
  document.body.appendChild(pop);
  const b = el.getBoundingClientRect(), w = Math.min(440, innerWidth - 20);
  pop.style.left = Math.max(10, Math.min(b.left, innerWidth - w - 10)) + 'px';
  const top = b.bottom + 8; const h = pop.offsetHeight;
  pop.style.top = (top + h > innerHeight - 10 ? Math.max(10, b.top - h - 8) : top) + 'px';
}
function hidePop() { if (pop) { pop.remove(); pop = null; } }
document.addEventListener('click', e => {
  const c = e.target.closest('.cite');
  if (c) { e.preventDefault(); showPop(c); return; }
  if (pop && !e.target.closest('.pop')) hidePop();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') hidePop(); });

/* ---------- tiến độ: trạng thái ---------- */
const STATUSES = ['Chưa bắt đầu', 'Đang thực hiện', 'Chờ kết quả', 'Hoàn thành'];
/* Kế hoạch: bản gốc từ Excel (data/tien-do-ke-hoach.js); khi bạn sửa trên web thì bản sửa lưu ở 'kh' trên trình duyệt */
const KH = () => store.get('kh', null) || D.keHoach;
const saveKH = fn => { const k = JSON.parse(JSON.stringify(KH())); fn(k); k.weeks = D.keHoach.weeks; store.set('kh', k); SIDX = null; };
const allTasks = () => KH().phases.flatMap(p => p.tasks.map(t => ({ ...t, phase: p })));
const statusOf = t => (store.get('status', {})[t.id]) || t.status || 'Chưa bắt đầu';
function setStatus(t, st) { const s = store.get('status', {}); if (st === (t.status || 'Chưa bắt đầu')) delete s[t.id]; else s[t.id] = st; store.set('status', s); }
const kindOf = (t, k) => statusOf(t) === 'Hoàn thành' ? 'xong' : k;
const curWeekIdx = () => { const W = D.keHoach.weeks; const i = W.findIndex(w => parseD(w.start) <= TODAY && TODAY <= parseD(w.end)); return i >= 0 ? i : (parseD(W[0].start) > TODAY ? 0 : W.length - 1); };
const wkLabel = i => { const w = D.keHoach.weeks[i]; const n = weeksOfMonth(w.start.slice(0, 7)).findIndex(x => x.start === w.start) + 1; return `T${+w.start.slice(5, 7)}/${w.start.slice(2, 4)} · W${n} (${+w.start.slice(8)}–${+w.end.slice(8)}/${+w.start.slice(5, 7)})`; };
const rerender = () => { const y = scrollY; route(); scrollTo(0, y); };
/* hộp sửa / thêm việc trong kế hoạch */
function editTask(id, opt = {}) {
  const ph = KH().phases;
  const t = id ? allTasks().find(x => x.id === id) : null;
  const ws = t && t.weeks.length ? t.weeks.map(w => w[0]) : [opt.week != null ? opt.week : curWeekIdx()];
  const a = Math.min(...ws), b = Math.max(...ws);
  const wo = sel => D.keHoach.weeks.map((w, i) => `<option value="${i}" ${i === sel ? 'selected' : ''}>${wkLabel(i)}</option>`).join('');
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<form class="mbox"><h3>${t ? 'Sửa việc ' + esc(t.id) : 'Thêm việc mới'}</h3>
    <label>Giai đoạn<select name="ph">${ph.map(p => `<option value="${esc(p.id)}" ${(t ? t.phase.id : (opt.phase || ph[0].id)) === p.id ? 'selected' : ''}>${esc(p.title)}</option>`).join('')}</select></label>
    <label>Tên việc<input name="name" required value="${esc(t ? t.name : '')}"></label>
    <label>Mô tả<textarea name="desc" rows="2">${esc(t ? t.desc : '')}</textarea></label>
    <div class="two"><label>Từ tuần<select name="a">${wo(a)}</select></label><label>Đến tuần<select name="b">${wo(b)}</select></label></div>
    <label class="chk"><input type="checkbox" name="nw" ${t && !t.weeks.length ? 'checked' : ''}> Không gắn tuần (chỉ hiện trong danh sách việc)</label>
    <label>Trạng thái<select name="st">${STATUSES.map(x => `<option ${(t ? statusOf(t) : 'Chưa bắt đầu') === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
    <div class="row" style="margin-top:14px">${t ? '<button type="button" class="btn danger" data-del>Xóa việc</button>' : ''}<span class="sp"></span><button type="button" class="btn" data-x>Hủy</button><button class="btn pri">Lưu</button></div></form>`;
  document.body.appendChild(m);
  const f = $('form', m); const close = () => m.remove();
  m.onclick = e => { if (e.target === m) close(); };
  $('[data-x]', m).onclick = close;
  f.onkeydown = e => { if (e.key === 'Escape') close(); };
  const del = $('[data-del]', m);
  if (del) del.onclick = () => {
    if (!del.dataset.sure) { del.dataset.sure = 1; del.textContent = 'Bấm lần nữa để xóa'; return; }
    saveKH(k => k.phases.forEach(p => p.tasks = p.tasks.filter(x => x.id !== t.id)));
    const s = store.get('status', {}); delete s[t.id]; store.set('status', s);
    close(); toast('Đã xóa việc'); rerender();
  };
  f.onsubmit = e => {
    e.preventDefault();
    const F = new FormData(f); let A = +F.get('a'), B = +F.get('b'); if (A > B) [A, B] = [B, A];
    const st = F.get('st'); const kd = st === 'Hoàn thành' ? 'xong' : st === 'Chưa bắt đầu' ? 'ke-hoach' : 'dang';
    let saved;
    saveKH(k => {
      let task; const to = k.phases.find(p => p.id === F.get('ph'));
      if (t) {
        const op = k.phases.find(p => p.tasks.some(x => x.id === t.id)); const i = op.tasks.findIndex(x => x.id === t.id); task = op.tasks[i];
        if (op !== to) { op.tasks.splice(i, 1); to.tasks.push(task); }
      } else {
        const used = new Set(k.phases.flatMap(p => p.tasks.map(x => x.id))); let n = to.tasks.length + 1; while (used.has(to.id + '.' + n)) n++;
        task = { id: to.id + '.' + n, name: '', desc: '', status: 'Chưa bắt đầu', marks: [], weeks: [], user: true }; to.tasks.push(task);
      }
      task.name = F.get('name').trim(); task.desc = F.get('desc').trim();
      if (F.get('nw')) task.weeks = [];
      else if (!t || !t.weeks.length || A !== a || B !== b) { task.weeks = []; for (let i = A; i <= B; i++) task.weeks.push([i, kd]); }
      saved = task;
    });
    setStatus(saved, st);
    close(); toast(t ? 'Đã lưu' : 'Đã thêm việc'); rerender();
  };
  $('input[name=name]', m).focus();
}
function progress() {
  const ts = allTasks(); const done = ts.filter(t => statusOf(t) === 'Hoàn thành').length;
  const doing = ts.filter(t => ['Đang thực hiện', 'Chờ kết quả'].includes(statusOf(t))).length;
  return { total: ts.length, done, doing, pct: Math.round(done / ts.length * 100) };
}
/* mốc thời gian gộp: Khoa + master plan */
function milestones() {
  const out = [];
  D.timelineKhoa.thang.forEach(m => m.viec.forEach(v => { if (v.tu) out.push({ from: v.tu, to: v.den || v.tu, text: v.viec, src: 'Khoa', imp: v.quanTrong }); }));
  allTasks().forEach(t => t.marks.forEach(mk => out.push({ from: mk.start, to: mk.end, text: mk.label + ' — ' + t.name, src: 'Kế hoạch của bạn', task: t.id })));
  return out.sort((a, b) => a.from.localeCompare(b.from));
}

/* ---------- mức liên quan (gợi ý + ghi chú của bạn) ---------- */
const mtNotes = () => Object.assign({}, D.maTranGhiChu || {}, store.get('mt', {}));
const mucOf = id => { const n = mtNotes()[id]; return (n && n.muc) || MAT[id].level; };
const nhomOf = id => { const n = mtNotes()[id]; return (n && n.nhom) || MAT[id].group; };

/* ---------- khung trang ---------- */
const NAV = [
  ['', 'Tổng quan', 'home'],
  ['timeline', 'Timeline của Khoa', 'cal'],
  ['tien-do', 'Tiến độ & checklist', 'check'],
  ['#Kiến thức'],
  ['kien-thuc/ly-thuyet', 'Lý thuyết nền', 'bulb'],
  ['kien-thuc/khai-niem', 'Khái niệm', 'layers'],
  ['kien-thuc/phuong-phap', 'Phương pháp nghiên cứu', 'grid'],
  ['#Tài liệu & công cụ'],
  ['ma-tran', 'Ma trận nghiên cứu', 'list'],
  ['thang-do', 'Thang đo & khảo sát', 'doc'],
  ['#Bài làm'],
  ['de-cuong', 'Đề cương (bản 27.12)', 'doc'],
  ['khoa-luan', 'Khóa luận (theo chương)', 'book'],
  ['cham-diem', 'Tỉ trọng & chấm điểm', 'star'],
  ['#Ôn tập'],
  ['on-tap', 'Ôn tập & phản biện', 'star'],
  ['hoi-dong', 'Câu hỏi hội đồng hay hỏi', 'bulb'],
  ['ra-soat', 'Điểm cần rà soát', 'flag'],
  ['#Của tôi'],
  ['ghi-chu', 'Ghi chú của tôi', 'doc'],
  ['sao-luu', 'Sao lưu & chuyển máy', 'layers']
];
function shell() {
  document.body.innerHTML = `
  <aside class="side" id="side">
    <div class="brand"><b>Khóa luận của Hân</b><span>Thông điệp môi trường trong video ngắn do AI tạo sinh × Gen Z TP.HCM</span></div>
    <div class="search">${icon('search')}<input id="q" type="search" placeholder="Tìm trong toàn bộ web…" autocomplete="off"><div id="sres"></div></div>
    <nav class="nav" id="nav"></nav>
    <div class="foot">Dữ liệu bạn nhập được lưu trên trình duyệt này. <a href="#/sao-luu">Sao lưu / chuyển máy</a> · <a href="tong-quan.html" target="_blank">Trang tổng quan riêng</a></div>
  </aside>
  <div class="scrim" id="scrim"></div>
  <div class="main"><div class="top"><button class="iconbtn" id="mbtn" aria-label="Mở menu">${icon('menu')}</button><b>Khóa luận của Hân</b></div><main class="wrap" id="app"></main></div>`;
  $('#mbtn').onclick = () => document.body.classList.toggle('menu');
  $('#scrim').onclick = () => document.body.classList.remove('menu');
  setupSearch();
}
function renderNav(cur) {
  const openIss = D.raSoat.filter(i => !(store.get('rs', {})[i.id])).length;
  $('#nav').innerHTML = NAV.map(n => {
    if (n[0].startsWith('#')) return `<div class="grp">${n[0].slice(1)}</div>`;
    const on = cur === n[0] || (n[0] && cur.startsWith(n[0] + '/')) ;
    const cnt = n[0] === 'ra-soat' && openIss ? `<span class="cnt">${openIss}</span>` : '';
    return `<a href="#/${n[0]}" class="${on ? 'on' : ''}">${icon(n[2])}<span>${n[1]}</span>${cnt}</a>`;
  }).join('');
}
function head(title, sub, crumb) {
  return `<div class="pagehead">${crumb ? `<div class="crumb">${crumb}</div>` : ''}<h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>`;
}
const secPart = s => /^PL/.test(s) ? 'PL' : s.split('.')[0];
const secLink = (s, label) => `<a class="num" href="#/de-cuong/${secPart(s)}?muc=${s}" title="Mở đoạn gốc trong đề cương">${label || (/^PL/.test(s) ? 'Phụ lục ' + s.slice(2) : 'Mục ' + s)}</a>`;
/* các phần của đề cương kèm phụ lục; deCuong.parts chỉ gồm 5 phần chính (dùng cho ôn tập) */
const dcParts = () => D.deCuong.parts.concat(D.deCuong.phuLuc || []);
const secName = s => /^PL/.test(s.num) ? 'Phụ lục ' + s.num.slice(2) : s.num;
const partName = p => p.num === 'PL' ? 'Phụ lục' : 'Phần ' + p.num;
const partHead = p => p.num === 'PL' ? 'Phụ lục' : p.num + '. ' + p.title;

/* ---------- router ---------- */
function route() {
  hidePop();
  document.body.classList.remove('menu', 'present');
  window.onmessage = null;
  const pb = $('.pbar'); if (pb) pb.remove();
  window.onscroll = null;
  const h = location.hash.replace(/^#\/?/, '');
  const [path, qs] = h.split('?');
  const params = new URLSearchParams(qs || '');
  renderNav(path);
  const app = $('#app');
  const views = { '': vHome, 'khoa-luan': vThesis, 'cham-diem': vGrade, 'timeline': vTimeline, 'tien-do': vProgress, 'ma-tran': vMatrix, 'thang-do': vScales, 'on-tap': vStudy, 'ra-soat': vReview, 'hoi-dong': vCouncil, 'ghi-chu': vNotes, 'sao-luu': vBackup };
  if (path.startsWith('kien-thuc')) vKnow(app, path.split('/')[1] || 'ly-thuyet', params);
  else if (path.startsWith('de-cuong')) vOutline(app, path.split('/')[1] || '1', params);
  else if (path.startsWith('noi-dung')) vOutline(app, '1', params);
  else (views[path] || vHome)(app, params);
  if (!params.get('muc') && !params.get('r') && !params.get('q')) window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);

/* =========================================================
   TỔNG QUAN
   ========================================================= */
function modelSVG() {
  // Vẽ lại theo hình mô hình trong đề cương 27.12 (mục 4.1)
  return `<div class="model"><svg viewBox="0 0 1000 540" role="img" aria-label="Mô hình nghiên cứu (đề cương 27.12, mục 4.1)">
  <defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1f7a55"/></marker>
  <marker id="ar2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#c2410c"/></marker>
  <marker id="ar3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6b46c1"/></marker></defs>
  <rect x="200" y="40" width="260" height="76" rx="12" fill="#fff1e8" stroke="#c2410c" stroke-width="1.6"/>
  <text x="330" y="72" text-anchor="middle" font-size="17" font-weight="700" fill="#17251f">Sự Tiết Lộ AI</text>
  <text x="330" y="98" text-anchor="middle" font-size="14.5" font-weight="700" fill="#d9363e">Có tiết lộ vs. Không tiết lộ</text>
  <text x="160" y="172" text-anchor="middle" font-size="15.5" font-weight="700" fill="#17251f">Video ngắn</text>
  <text x="160" y="192" text-anchor="middle" font-size="15.5" font-weight="700" fill="#17251f">do AI tạo sinh</text>
  <rect x="40" y="212" width="240" height="76" rx="12" fill="#e7f4ed" stroke="#1f7a55" stroke-width="1.6"/>
  <text x="160" y="236" text-anchor="middle" font-size="15" font-weight="700" fill="#17251f">Khung Thông Điệp</text>
  <text x="160" y="256" text-anchor="middle" font-size="15" font-weight="700" fill="#17251f">Môi Trường</text>
  <text x="160" y="278" text-anchor="middle" font-size="13.5" font-weight="700" fill="#d9363e">Khung Lợi ích vs. Khung Mất mát</text>
  <rect x="400" y="212" width="216" height="76" rx="12" fill="#fff" stroke="#1f7a55" stroke-width="1.6"/>
  <text x="508" y="244" text-anchor="middle" font-size="15.5" font-weight="700" fill="#145c40">Niềm Tin Vào</text>
  <text x="508" y="266" text-anchor="middle" font-size="15.5" font-weight="700" fill="#145c40">Thông Điệp Xanh</text>
  <rect x="738" y="212" width="222" height="76" rx="12" fill="#fff" stroke="#1f7a55" stroke-width="1.6"/>
  <text x="849" y="244" text-anchor="middle" font-size="15.5" font-weight="700" fill="#145c40">Ý Định Đồng Sáng Tạo</text>
  <text x="849" y="266" text-anchor="middle" font-size="15.5" font-weight="700" fill="#145c40">Giá Trị Xanh</text>
  <line x1="282" y1="250" x2="396" y2="250" stroke="#1f7a55" stroke-width="2.5" marker-end="url(#ar)"/>
  <line x1="618" y1="250" x2="734" y2="250" stroke="#1f7a55" stroke-width="2.5" marker-end="url(#ar)"/>
  <text x="330" y="282" text-anchor="middle" font-size="17" font-weight="800" fill="#1f7a55">H1(+)</text>
  <text x="676" y="232" text-anchor="middle" font-size="17" font-weight="800" fill="#1f7a55">H3(+)</text>
  <line x1="330" y1="118" x2="330" y2="244" stroke="#c2410c" stroke-width="2" stroke-dasharray="3 4" marker-end="url(#ar2)"/>
  <text x="362" y="186" text-anchor="middle" font-size="17" font-weight="800" fill="#c2410c">H2(+)</text>
  <rect x="568" y="396" width="216" height="70" rx="12" fill="#f1ecfb" stroke="#6b46c1" stroke-width="1.6"/>
  <text x="676" y="437" text-anchor="middle" font-size="15.5" font-weight="700" fill="#6b46c1">Bản Sắc Xanh Cá Nhân</text>
  <line x1="676" y1="394" x2="676" y2="256" stroke="#6b46c1" stroke-width="2" stroke-dasharray="3 4" marker-end="url(#ar3)"/>
  <text x="644" y="334" text-anchor="middle" font-size="17" font-weight="800" fill="#6b46c1">H4(+)</text>
  <rect x="40" y="488" width="920" height="36" rx="18" fill="#f6faf8" stroke="#17251f" stroke-width="1.6"/>
  <g font-size="14.5" font-weight="700" fill="#17251f" text-anchor="middle"><text x="160" y="511">Kích thích (S)</text><text x="508" y="511">Chủ thể (O)</text><text x="849" y="511">Phản hồi (R)</text></g>
  </svg></div>`;
}
function vHome(app) {
  // Tổng quan = trang trình bày giống web cũ (tong-quan.html), nhúng vào đây
  const p = progress();
  const nextK = milestones().filter(m => m.src === 'Khoa' && parseD(m.to) >= TODAY)[0];
  const nextMine = milestones().filter(m => m.src !== 'Khoa' && parseD(m.from) >= TODAY)[0];
  const openIss = D.raSoat.filter(i => !(store.get('rs', {})[i.id])).length;
  const cd = m => { const d = days(parseD(m.from)); return d <= 0 ? 'đang diễn ra' : 'còn ' + d + ' ngày'; };
  const ym = TODAY.getFullYear() + '-' + String(TODAY.getMonth() + 1).padStart(2, '0');
  const wk = weeksOfMonth(ym).find(w => parseD(w.start) <= TODAY && TODAY <= parseD(w.end));
  const dl = [];
  D.timelineKhoa.thang.forEach(m => m.viec.filter(v => v.quanTrong).forEach(v => {
    if (v.tu) { if (parseD(v.den || v.tu) >= TODAY) dl.push({ k: v.tu, d: v.tu, den: v.den, text: v.viec }); }
    else if (m.thang >= ym) dl.push({ k: m.thang + '-00', thang: m.thang, text: v.viec });
  }));
  dl.sort((a, b) => a.k.localeCompare(b.k));
  const CL = store.get('check', []) || []; const soon = CL.filter(x => !x.done && x.due && days(parseD(x.due)) <= 7);
  const dlCard = x => { if (x.thang) { const [y, mm] = x.thang.split('-'); return `<div class="dlc"><b class="n">T${+mm}</b><span class="u">trong tháng ${+mm}/${y}</span><div>${esc(x.text)}</div></div>`; }
    const d = days(parseD(x.d)); return `<div class="dlc ${d <= 14 ? 'hot' : ''}"><b class="n">${d <= 0 ? 'Nay' : d}</b><span class="u">${d <= 0 ? 'đang diễn ra' : 'ngày nữa'} · ${fmtD(x.d)}${x.den && x.den !== x.d ? ' – ' + fmtD(x.den) : ''}</span><div>${esc(x.text)}</div></div>`; };
  app.innerHTML = `
  <div class="status">
    <a href="#/tien-do"><b>${p.pct}%</b><span>việc đã xong (${p.done}/${p.total})</span><i class="bar"><i style="width:${p.pct}%"></i></i></a>
    ${nextK ? `<a href="#/timeline"><b>${cd(nextK)}</b><span>Khoa: ${esc(nextK.text)}</span></a>` : ''}
    ${nextMine ? `<a href="#/tien-do"><b>${fmtD(nextMine.from).slice(0, 5)}</b><span>${esc(nextMine.text)}</span></a>` : ''}
    <a href="#/ra-soat"><b style="color:var(--bad)">${openIss}</b><span>điểm cần rà soát</span></a>
  </div>
  <div class="card dlw"><div class="row"><h3 class="mb0">Đếm ngược các mốc quan trọng của Khoa</h3><span class="sp"></span>${wk ? `<a class="tag g" href="#/timeline" style="text-decoration:none;font-size:13.5px">Tuần này: W${wk.w} (${+wk.start.slice(8)}–${+wk.end.slice(8)}/${+ym.slice(5)})</a>` : ''}${soon.length ? `<a class="tag w" href="#/tien-do?xem=check" style="text-decoration:none;font-size:13.5px">${soon.length} việc checklist đến hạn trong 7 ngày</a>` : ''}</div>
    <div class="dlg">${dl.slice(0, 4).map(dlCard).join('') || '<div class="soft">Không còn mốc nào.</div>'}</div></div>
  <div class="row deckbar"><h2 class="mb0">Tổng quan đề tài</h2><span class="soft" style="font-size:13.5px">Tóm gọn đề cương 27.12, trình bày như bản thuyết trình</span><span class="sp"></span><a class="btn" href="tong-quan.html?in=1&v=${KL_VER}" target="_blank" rel="noopener">In / Xuất PDF</a><a class="btn pri" href="tong-quan.html?v=${KL_VER}" target="_blank" rel="noopener">${icon('play')} Mở toàn màn hình</a></div>
  <iframe id="tqf" class="tqframe" src="tong-quan.html?v=${KL_VER}" title="Tổng quan đề tài" loading="eager"></iframe>`;
  const f = $('#tqf');
  window.onmessage = e => {
    if (!e.data || e.source !== f.contentWindow) return;
    if (e.data.klH) f.style.height = e.data.klH + 'px';
    if (e.data.klScroll != null) scrollTo({ top: f.getBoundingClientRect().top + scrollY + e.data.klScroll - 70, behavior: 'smooth' });
  };
}

function videosHTML() {
  return `<div class="vids">${D.videos.map(v => `<figure class="${v.nhan ? 'lab' : ''}"><video controls playsinline preload="metadata" src="${v.file}"></video><figcaption><b>${v.ma}</b>Khung ${v.khung}, ${v.nhan ? 'có nhãn AI' : 'không nhãn'}</figcaption></figure>`).join('')}</div>`;
}

/* =========================================================
   TIMELINE
   ========================================================= */
/* Tuần theo cách chia trong file Excel: W1 = 1–7, W2 = 8–14, W3 = 15–21, W4 = 22 đến cuối tháng */
function weeksOfMonth(ym) {
  const [y, m] = ym.split('-').map(Number);
  const last = new Date(y, m, 0).getDate();
  const iso = d => `${ym}-${String(d).padStart(2, '0')}`;
  return [[1, 7], [8, 14], [15, 21], [22, last]].map((r, i) => ({ w: i + 1, start: iso(r[0]), end: iso(r[1]), label: `W${i + 1} (${r[0]}/${m} – ${r[1]}/${m})` }));
}
function vTimeline(app, params) {
  const mode = params.get('xem') || 'gop';
  const curMonth = TODAY.getFullYear() + '-' + String(TODAY.getMonth() + 1).padStart(2, '0');
  const W = D.keHoach.weeks;
  const tasks = allTasks();
  const edited = !!store.get('kh', null);
  const cdTag = (tu, den) => {
    if (!tu) return '';
    const a = days(parseD(tu)), b = days(parseD(den || tu));
    if (b < 0) return `<span class="cd done">đã qua</span>`;
    if (a <= 0) return `<span class="cd soon">đang diễn ra</span>`;
    return `<span class="cd ${a <= 14 ? 'soon' : ''}">còn ${a} ngày</span>`;
  };
  const KIND = { xong: 'Đã xong', dang: 'Đang làm', 'ke-hoach': 'Kế hoạch', moc: 'Mốc' };
  const month = m => { const [y, mm] = m.split('-'); return `Tháng ${+mm}/${y}`; };
  const khoaLi = v => `<li class="${v.quanTrong ? 'imp' : ''}">${v.tu ? `<span class="when">${v.tu === v.den ? fmtD(v.tu).slice(0, 5) : fmtD(v.tu).slice(0, 5) + ' – ' + fmtD(v.den).slice(0, 5)}:</span> ` : ''}<span class="src">Khoa</span> ${esc(v.viec)}${cdTag(v.tu, v.den)}</li>`;
  const months = D.timelineKhoa.thang.map(x => x.thang);
  W.forEach(w => { const m = w.start.slice(0, 7); if (!months.includes(m)) months.push(m); });
  months.sort();
  app.innerHTML = head('Timeline thực hiện khóa luận', `${D.timelineKhoa.tieuDe} của Khoa Quan hệ công chúng – Truyền thông (${D.timelineKhoa.phamVi}), chia theo tuần: W1 (ngày 1–7), W2 (8–14), W3 (15–21), W4 (22 đến cuối tháng).`) + `
  <div class="row" style="margin-bottom:16px"><div class="seg"><button data-m="gop" class="${mode === 'gop' ? 'on' : ''}">Khoa + kế hoạch của tôi</button><button data-m="khoa" class="${mode === 'khoa' ? 'on' : ''}">Chỉ của Khoa</button></div>
  <span class="legend"><span><i style="background:var(--g)"></i>tuần / tháng hiện tại</span><span><i style="background:#c2410c"></i>việc của Khoa</span><span><i style="background:var(--vio)"></i>việc trong kế hoạch của bạn</span></span><span class="sp"></span>${mode === 'gop' ? `<button class="btn sm pri" id="tladd">+ Thêm việc</button>` : ''}</div>
  ${mode === 'gop' ? `<p class="hint">Bấm tên việc để sửa (đổi tên, đổi tuần, xóa), tick ô vuông để đánh dấu xong, bấm <b>+ thêm việc</b> ở tuần bất kỳ để thêm việc mới. Thay đổi lưu trên trình duyệt này và hiện luôn ở trang Tiến độ, Gantt.${edited ? ' <a href="#/sao-luu">Khôi phục kế hoạch gốc</a>' : ''}</p>` : ''}
  <div class="tl">${months.map(m => {
    const km = (D.timelineKhoa.thang.find(x => x.thang === m) || { viec: [] }).viec;
    const cls = m < curMonth ? 'past' : m === curMonth ? 'now' : '';
    const undated = km.filter(v => !v.tu);
    const weeks = weeksOfMonth(m).map(wk => {
      const idx = W.findIndex(w => w.start === wk.start);
      const kd = km.filter(v => v.tu && v.tu >= wk.start && v.tu <= wk.end);
      const my = mode === 'gop' && idx >= 0 ? tasks.map(t => { const x = t.weeks.find(z => z[0] === idx); return x ? { t, k: x[1] } : null; }).filter(Boolean) : [];
      const marks = mode === 'gop' ? tasks.flatMap(t => t.marks.filter(mk => mk.start === wk.start).map(mk => ({ t, mk }))) : [];
      const now = parseD(wk.start) <= TODAY && TODAY <= parseD(wk.end);
      const add = mode === 'gop' && idx >= 0 ? `<button class="addw" data-w="${idx}" title="Thêm việc vào tuần này">+ thêm việc</button>` : '';
      if (!kd.length && !my.length && !marks.length) return `<div class="wk empty ${now ? 'now' : ''}"><div class="wl">${wk.label}${now ? ' <span class="tag g">tuần này</span>' : ''}</div><div><span class="soft">—</span> ${add}</div></div>`;
      return `<div class="wk ${now ? 'now' : ''}"><div class="wl">${wk.label}${now ? ' <span class="tag g">tuần này</span>' : ''}</div><div><ul>${kd.map(khoaLi).join('')}
        ${marks.map(x => `<li class="imp"><span class="src v">Mốc</span> <b>${esc(x.mk.label)}</b></li>`).join('')}
        ${my.map(x => { const k = kindOf(x.t, x.k); return `<li class="mine ${statusOf(x.t) === 'Hoàn thành' ? 'dn' : ''}" data-t="${esc(x.t.id)}"><input type="checkbox" class="tk" title="Đánh dấu xong" ${statusOf(x.t) === 'Hoàn thành' ? 'checked' : ''}><span class="src v">${esc(x.t.id)}</span> <a class="ed" title="Bấm để sửa">${esc(x.t.name)}</a> <span class="k k-${k}">${KIND[k] || k}</span></li>`; }).join('')}</ul>${add}</div></div>`;
    }).join('');
    return `<div class="m ${cls}"><div class="card"><div class="mh"><b>${month(m)}</b>${cls === 'now' ? '<span class="tag g">Bạn đang ở đây</span>' : ''}</div>
      ${undated.length ? `<div class="wk"><div class="wl">Trong tháng</div><div><ul>${undated.map(khoaLi).join('')}</ul></div></div>` : ''}
      ${weeks}</div></div>`; }).join('')}</div>
  `;
  $$('.seg button', app).forEach(b => b.onclick = () => location.hash = '#/timeline?xem=' + b.dataset.m);
  bindPlanEdit(app);
  const cw = $('.wk.now', app); if (cw && !params.get('r')) setTimeout(() => cw.scrollIntoView({ block: 'center' }), 30);
}
function bindPlanEdit(el) {
  $$('.addw', el).forEach(b => b.onclick = () => editTask(null, { week: +b.dataset.w }));
  $$('[data-addph]', el).forEach(b => b.onclick = () => editTask(null, { phase: b.dataset.addph }));
  $$('.ed', el).forEach(a => a.onclick = e => { e.preventDefault(); editTask(a.closest('[data-t]').dataset.t); });
  $$('.tk', el).forEach(c => c.onchange = () => {
    const t = allTasks().find(x => x.id === c.closest('[data-t]').dataset.t);
    setStatus(t, c.checked ? 'Hoàn thành' : (t.status && t.status !== 'Hoàn thành' ? t.status : 'Đang thực hiện'));
    toast(c.checked ? 'Đã đánh dấu xong' : 'Đã bỏ đánh dấu'); rerender();
  });
  const ta = $('#tladd', el); if (ta) ta.onclick = () => editTask(null, {});
}

/* =========================================================
   TIẾN ĐỘ
   ========================================================= */
const DEFAULT_CHECK = [
  { t: 'Thống nhất phạm vi TP.HCM / Việt Nam trong toàn bài (xem Rà soát)', due: '2026-12-18' },
  { t: 'Thống nhất tên biến trung gian: dùng "Niềm tin vào thông điệp xanh" trong toàn bài', due: '2026-12-18' },
  { t: 'Viết lại H2 cho rõ chiều điều tiết', due: '2026-12-18' },
  { t: 'Chốt nguồn thang đo GMT, GVCI, GSI cho khớp giữa mục 5.2.1 và bảng thang đo', due: '2026-12-20' },
  { t: 'Tìm thang đo gốc cho câu hỏi kiểm tra thao túng Khung thông điệp', due: '2026-12-20' },
  { t: 'Tìm câu hỏi kiểm tra nhận biết nhãn AI', due: '2026-12-20' },
  { t: 'Sửa các trích dẫn lệch năm / thiếu trong danh mục (xem Rà soát)', due: '2026-12-20' },
  { t: 'Gửi đề cương 4 chương cho Thầy Vũ', due: '2026-12-21' }
];
function vProgress(app, params) {
  const tab = params.get('xem') || 'ds';
  const p = progress();
  const st = store.get('status', {});
  app.innerHTML = head('Tiến độ của tôi', 'Sửa, thêm, xóa việc và đổi trạng thái ngay trên web; thay đổi lưu trên trình duyệt này.') + `
  <div class="grid g4">
    <div class="card stat"><div class="n">${p.total}</div><div class="l">tổng số đầu việc</div></div>
    <div class="card stat"><div class="n">${p.done}</div><div class="l">đã hoàn thành</div></div>
    <div class="card stat"><div class="n">${p.doing}</div><div class="l">đang làm / chờ kết quả</div></div>
    <div class="card stat"><div class="n">${p.pct}%</div><div class="l">tỷ lệ hoàn thành</div><div class="bar" style="margin-top:8px"><i style="width:${p.pct}%"></i></div></div>
  </div>
  <div class="tabs mt">${[['ds', 'Danh sách việc'], ['gantt', 'Biểu đồ Gantt'], ['check', 'Checklist của tôi']].map(t => `<a href="#/tien-do?xem=${t[0]}" class="${tab === t[0] || (t[0] === 'sao-luu' && params.has('sao-luu')) ? 'on' : ''}">${t[1]}</a>`).join('')}</div>
  <div id="pv"></div>`;
  const pv = $('#pv');
  if (params.has('sao-luu') || tab === 'sao-luu') { location.replace('#/sao-luu'); return; }
  if (false) {
    pv.innerHTML = `<div class="card"><h3>Sao lưu và chuyển sang máy khác</h3><p>Trạng thái việc, checklist, ghi chú ma trận, điểm rà soát đã xử lý và flashcard đã thuộc đều lưu trong trình duyệt của máy này. Muốn dùng trên máy khác: bấm <b>Xuất</b> ở máy này, rồi <b>Nhập</b> file đó ở máy kia.</p>
      <div class="row"><button class="btn pri" id="ex">Xuất dữ liệu (.json)</button><label class="btn">Nhập dữ liệu<input type="file" id="im" accept=".json" hidden></label><span class="sp"></span><button class="btn" id="rsAll">Xóa hết dữ liệu trên máy này</button></div>
      </div>`;
    $('#ex').onclick = exportAll; $('#im').onchange = e => e.target.files[0] && importAll(e.target.files[0]);
    $('#rsAll').onclick = () => { if (confirm('Xóa toàn bộ dữ liệu đã lưu trên máy này?')) { KEYS.forEach(k => localStorage.removeItem('kl.' + k)); route(); } };
    return;
  }
  if (tab === 'gantt') {
    const W = D.keHoach.weeks;
    const months = []; W.forEach((w, i) => { const m = w.start.slice(0, 7); if (!months.length || months[months.length - 1].m !== m) months.push({ m, n: 1 }); else months[months.length - 1].n++; });
    const todayIdx = W.findIndex(w => parseD(w.start) <= TODAY && TODAY <= parseD(w.end));
    pv.innerHTML = `<div class="legend" style="margin-bottom:10px"><span><i class="k-xong" style="background:#7fd1a6"></i>Đã xong</span><span><i style="background:#f0c94f"></i>Đang làm / chờ KQ</span><span><i style="background:#9fd0ef"></i>Kế hoạch dự kiến</span><span><i style="background:#ff9f66"></i>Mốc nộp & bảo vệ</span><span><i style="background:#fff4f4;border:1px solid #f3c7c7"></i>Tuần hiện tại</span></div>
    <div class="gantt"><table><thead><tr><th style="text-align:left;padding-left:10px">Đầu việc</th>${months.map(m => `<th colspan="${m.n}">T${+m.m.slice(5)}/${m.m.slice(2, 4)}</th>`).join('')}</tr><tr><th></th>${W.map((w, i) => `<th class="wh ${i === todayIdx ? 'today' : ''}" title="${fmtD(w.start)}–${fmtD(w.end)}">W${weeksOfMonth(w.start.slice(0, 7)).findIndex(x => x.start === w.start) + 1}<small>${+w.start.slice(8)}–${+w.end.slice(8)}/${+w.start.slice(5, 7)}</small></th>`).join('')}</tr></thead><tbody>
    ${KH().phases.map(ph => `<tr class="ph"><td class="nm" colspan="${W.length + 1}">${esc(ph.title)}</td></tr>` + ph.tasks.map(t => {
      const map = Object.fromEntries(t.weeks.map(w => [w[0], w[1]]));
      return `<tr data-t="${esc(t.id)}"><td class="nm" title="${esc(t.name)} (bấm để sửa)"><a class="ed">${esc(t.id)} · ${esc(t.name)}</a></td>${W.map((w, i) => `<td class="w ${i === todayIdx ? 'today' : ''}" title="${fmtD(w.start)}–${fmtD(w.end)}">${map[i] ? `<i class="k-${kindOf(t, map[i])}"></i>` : ''}</td>`).join('')}</tr>`; }).join('')).join('')}
    </tbody></table></div><p class="hint">Bấm tên việc để sửa tuần, trạng thái hoặc xóa. Việc đánh dấu xong sẽ tô màu "Đã xong".</p>`;
    bindPlanEdit(pv);
    return;
  }
  if (tab === 'check') {
    let list = store.get('check', null);
    if (!list) { list = DEFAULT_CHECK.map((c, i) => ({ id: 'd' + i, t: c.t, due: c.due, done: false })); store.set('check', list); }
    const draw = () => {
      const L = store.get('check', []);
      const done = L.filter(x => x.done).length;
      pv.innerHTML = `<div class="card"><div class="row"><h3 class="mb0">Checklist cá nhân</h3><span class="soft" style="font-size:13px">bấm chữ để sửa, đổi ngày ở ô hạn, × để xóa</span><span class="tag g">${done}/${L.length} xong</span><span class="sp"></span><select id="flt"><option value="all">Tất cả</option><option value="open">Chưa xong</option><option value="done">Đã xong</option></select></div>
      <form class="row mt" id="add" style="margin-top:12px"><input type="text" id="nt" placeholder="Thêm việc cần làm…" style="flex:1;min-width:200px" required><input type="date" id="nd"><button class="btn pri">Thêm</button></form>
      <div id="cl" style="margin-top:8px"></div>
      </div>`;
      const f = $('#flt'); f.value = store.get('checkFilter', 'all');
      const show = () => {
        const L2 = store.get('check', []).filter(x => f.value === 'all' || (f.value === 'done' ? x.done : !x.done))
          .sort((a, b) => (a.done - b.done) || (a.due || '9').localeCompare(b.due || '9'));
        $('#cl').innerHTML = L2.map(x => { const d = x.due ? days(parseD(x.due)) : null;
          return `<div class="check ${x.done ? 'done' : ''}" data-id="${x.id}"><input type="checkbox" class="cb" ${x.done ? 'checked' : ''}><div class="tx" contenteditable="true" spellcheck="false" title="Bấm để sửa nội dung">${esc(x.t)}</div>${x.due && !x.done && d <= 3 ? `<span class="cd soon">${d < 0 ? 'trễ ' + (-d) + ' ngày' : d === 0 ? 'hôm nay' : 'còn ' + d + ' ngày'}</span>` : ''}<input type="date" class="dd" value="${x.due || ''}" title="Đổi hạn"><button class="x" title="Xóa">×</button></div>`; }).join('') || '<div class="empty">Trống</div>';
        $$('.check', pv).forEach(row => {
          const id = row.dataset.id; const upd = fn => { const L3 = store.get('check', []); const it = L3.find(z => z.id === id); fn(it, L3); store.set('check', L3); };
          $('.cb', row).onchange = e => { upd(it => it.done = e.target.checked); draw(); };
          $('.dd', row).onchange = e => { upd(it => it.due = e.target.value); draw(); };
          $('.x', row).onclick = () => { const L3 = store.get('check', []).filter(z => z.id !== id); store.set('check', L3); draw(); };
          $('.tx', row).onblur = e => upd(it => it.t = e.target.textContent.trim());
        });
      };
      f.onchange = () => { store.set('checkFilter', f.value); show(); };
      $('#add').onsubmit = e => { e.preventDefault(); const L3 = store.get('check', []); L3.push({ id: 'u' + Date.now(), t: $('#nt').value.trim(), due: $('#nd').value, done: false }); store.set('check', L3); draw(); };
      show();
    };
    draw();
    return;
  }
  pv.innerHTML = `<div class="row" style="margin-bottom:12px"><select id="fs"><option value="">Mọi trạng thái</option>${STATUSES.map(s => `<option>${s}</option>`).join('')}</select><span class="soft" style="font-size:13.5px">Bấm nhãn trạng thái để chuyển vòng; bấm <b>✎ sửa</b> để đổi tên, tuần, giai đoạn hoặc xóa; <b>+ Thêm việc</b> ở mỗi giai đoạn.</span><span class="sp"></span>${store.get('kh', null) ? '<a class="btn sm" href="#/sao-luu">Khôi phục kế hoạch gốc</a>' : ''}</div>` +
  KH().phases.map(ph => { const ts = ph.tasks; const dn = ts.filter(t => statusOf(t) === 'Hoàn thành').length;
    return `<div class="phase"><h3>${esc(ph.title)}<span class="tag g">${dn}/${ts.length}</span><span class="sp"></span><button class="btn sm" data-addph="${esc(ph.id)}">+ Thêm việc</button></h3><div class="bar" style="margin-bottom:8px"><i style="width:${ts.length ? dn / ts.length * 100 : 0}%"></i></div><div class="card" style="padding:4px 6px">
    ${ts.map(t => `<div class="task" data-st="${statusOf(t)}" data-t="${esc(t.id)}"><div class="id">${esc(t.id)}</div><div><div class="nm">${esc(t.name)} <a class="ed edi" title="Sửa việc này">✎ sửa</a></div><div class="ds">${esc(t.desc)}</div>${t.marks.length ? `<div class="mk">${t.marks.map(m => `<span class="tag ${parseD(m.end) < TODAY ? '' : 'w'}">${esc(m.label)} · ${fmtD(m.start).slice(0, 5)}–${fmtD(m.end).slice(0, 5)}</span>`).join('')}</div>` : ''}</div>
      <button class="st ${st[t.id] && st[t.id] !== t.status ? 'changed' : ''}" data-id="${t.id}" data-s="${statusOf(t)}" title="Bấm để đổi trạng thái">${statusOf(t)}</button></div>`).join('')}</div></div>`; }).join('');
  bindPlanEdit(pv);
  $$('.st', pv).forEach(b => b.onclick = () => {
    const t = allTasks().find(x => x.id === b.dataset.id);
    setStatus(t, STATUSES[(STATUSES.indexOf(statusOf(t)) + 1) % STATUSES.length]); rerender();
  });
  $('#fs').onchange = e => $$('.task', pv).forEach(r => r.style.display = !e.target.value || r.dataset.st === e.target.value ? '' : 'none');
}

/* =========================================================
   KIẾN THỨC
   ========================================================= */
function vKnow(app, tab, params) {
  const tabs = [['ly-thuyet', 'Lý thuyết nền'], ['khai-niem', 'Khái niệm'], ['phuong-phap', 'Phương pháp nghiên cứu']];
  const intro = {
    'ly-thuyet': 'Ba lý thuyết đứng sau mô hình: S-O-R là khung tổng thể, Đóng khung giải thích phần kích thích, Bản sắc xã hội giải thích biến điều tiết. Mỗi lý thuyết có: gốc gác, thành tố, các nghiên cứu trước đã dùng ra sao, và bài của bạn áp dụng thế nào.',
    'khai-niem': 'Mỗi khái niệm đi theo đúng mạch trong bài: các giai đoạn định nghĩa của nghiên cứu trước → định nghĩa bài kế thừa → vị trí trong mô hình và lý thuyết đi kèm.',
    'phuong-phap': 'Mỗi phương pháp có 3 phần: là gì, dùng thế nào, áp dụng trong bài; kèm các con số cần nhớ.'
  };
  app.innerHTML = head('Kiến thức nền', intro[tab], 'Kiến thức') +
    `<div class="tabs">${tabs.map(t => `<a href="#/kien-thuc/${t[0]}" class="${t[0] === tab ? 'on' : ''}">${t[1]}</a>`).join('')}</div>
    <div class="note" style="margin-bottom:16px">Trích dẫn (gạch chân chấm) giữ đúng như trong đề cương; bấm vào để xem tài liệu đầy đủ. Ô màu xanh dương <b>"Giải thích thêm"</b> là kiến thức chung giúp bạn hiểu, <b>không có trong đề cương</b> — nếu đưa vào bài thì cần tìm nguồn.</div><div id="kv"></div>`;
  const kv = $('#kv');
  const extra = t => t ? `<div class="extra"><b>Giải thích thêm</b>${linkCites(t)}</div>` : '';
  if (tab === 'ly-thuyet') {
    kv.innerHTML = D.lyThuyet.map(t => `<div class="card th-card ${t.id}" id="lt-${t.id}">
      <div class="row"><h2 class="mb0">${t.ten}</h2><span class="tag">${t.en}</span></div>
      <div class="row" style="margin:6px 0 12px"><span class="tag ${t.id === 'framing' ? 'ai' : t.id === 'sit' ? 'v' : 'g'}">${t.vaiTro}</span><span class="soft" style="font-size:13.5px">${linkCites(t.tacGia)}</span><span class="sp"></span>${t.sec.map(s => secLink(s)).join(' ')}</div>
      <p style="font-size:16.5px;font-weight:600;color:var(--g2)">“${t.tomTat}”</p>
      <h4>Lý thuyết nói gì</h4>${t.goc.map(p => `<p>${linkCites(p)}</p>`).join('')}
      <div class="parts">${t.thanhTo.map(x => `<div><b>${x[0]}</b>${linkCites(x[1])}</div>`).join('')}</div>
      <h4 class="mt">Các nghiên cứu trước đã vận dụng</h4><div class="steps2">${t.phatTrien.map(x => `<div><b>${x[0]}</b><span>${linkCites(x[1])}</span></div>`).join('')}</div>
      ${t.hanChe ? `<div class="warnbox"><b>Hạn chế / tranh luận:</b> ${linkCites(t.hanChe)}</div>` : ''}
      <h4 class="mt">Áp dụng trong bài của bạn</h4><div class="map">${t.apDung.map(x => `<div><span class="k">${x[0]}</span><span>${linkCites(x[1])}</span></div>`).join('')}</div>
      ${extra(t.extra)}
      <details class="acc mt"><summary>Tự hỏi – tự trả lời</summary><div class="in"><ul>${t.hoi.map(q => `<li>${q}</li>`).join('')}</ul></div></details>
      ${noteBox('lt:' + t.id, 'Lý thuyết: ' + t.ten)}
    </div>`).join('') + `<h2 class="mt2">Các lý thuyết, mô hình khác được nhắc trong bài</h2><div class="grid g2">${D.lyThuyetLienQuan.map(t => `<div class="card"><h3>${t.ten}</h3><div class="row" style="margin-bottom:6px"><span class="soft" style="font-size:13.5px">${linkCites(t.tacGia)}</span><span class="sp"></span>${t.sec.map(s => secLink(s)).join(' ')}</div><p class="mb0" style="font-size:14.5px">${linkCites(t.noiDung)}</p></div>`).join('')}</div>
    <div class="card mt"><h3>Ba lý thuyết ráp vào mô hình thế nào</h3>${modelSVG()}</div>`;
  } else if (tab === 'khai-niem') {
    const thName = Object.fromEntries(D.lyThuyet.map(t => [t.id, t.ten]));
    kv.innerHTML = `<div class="chips" style="margin-bottom:14px">${D.khaiNiem.map(k => `<a class="btn sm" href="#/kien-thuc/khai-niem?k=${k.id}">${k.ten.split(' (')[0].split(' / ')[0]}</a>`).join('')}</div>` +
      D.khaiNiem.map(k => `<div class="card" id="kn-${k.id}">
      <div class="row"><h2 class="mb0">${k.ten}</h2><span class="tag">${k.en}</span><span class="sp"></span>${secLink(k.sec)}</div>
      <div class="row" style="margin:8px 0 6px"><span class="tag g">Vai trò: ${k.vaiTro}</span><span class="tag b">Đo/thao túng: ${k.ma}</span>${k.lyThuyet.map(l => `<a class="tag v" href="#/kien-thuc/ly-thuyet" style="text-decoration:none">${thName[l]}</a>`).join('')}</div>
      <h4 class="mt" style="margin-top:14px">Các nghiên cứu trước định nghĩa ra sao</h4>
      ${k.giaiDoan.map(g => `<div class="era"><b>${g[0]}</b><div>${linkCites(g[1])}</div></div>`).join('')}
      <div class="def"><b>Định nghĩa đề tài sử dụng</b>${linkCites(k.dinhNghia)}<div class="soft" style="font-size:13px;margin-top:6px">Kế thừa: ${linkCites(k.keThua)}</div></div>
      ${k.canhBao ? `<div class="warnbox"><b>Lưu ý:</b> ${k.canhBao} <a href="#/ra-soat">Xem rà soát</a></div>` : ''}
      ${noteBox('kn:' + k.id, 'Khái niệm: ' + k.ten)}
    </div>`).join('');
    const k = params.get('k'); if (k) setTimeout(() => { const el = $('#kn-' + k); el && el.scrollIntoView({ behavior: 'smooth' }); }, 30);
  } else {
    kv.innerHTML = `<div class="card" style="margin-bottom:16px"><h3>Quy trình tổng thể</h3><div class="row" style="gap:6px;font-size:14px">${['Tổng quan + kế thừa thang đo', 'Làm 4 video dự thảo', 'Phỏng vấn 6–8 chuyên gia', '3 nhóm thảo luận Gen Z', 'Pilot 60–100', 'Thí nghiệm chính thức: thu 490, ≥ 245 hợp lệ', 'Làm sạch + kiểm tra thao túng', 'Mô hình đo lường', 'ANOVA (H1, H2) + PLS-SEM (H3, H4)'].map((s, i) => `<span class="tag ${i < 5 ? 'b' : 'g'}" style="font-size:13px">${i + 1}. ${s}</span>`).join('<span class="soft">→</span>')}</div></div>` +
    D.phuongPhap.map(g => `<h2 class="mt2">${g.nhom}</h2>` + g.items.map(m => `<details class="acc" id="pp-${m.id}"><summary>${m.ten}<span class="tag" style="font-weight:500">${m.en}</span></summary><div class="in">
      <div class="row" style="margin-bottom:8px">${m.so.map(s => `<span class="num">${esc(s)}</span>`).join('')}<span class="sp"></span>${secLink(m.sec)}</div>
      <div class="m3"><div class="a"><h4>Là gì</h4>${linkCites(m.la)}</div><div class="b"><h4>Dùng thế nào</h4>${linkCites(m.cach)}</div><div class="c"><h4>Áp dụng trong bài</h4>${linkCites(m.apDung)}</div></div>
      ${m.hinh ? `<figure class="ppfig"><a href="${m.hinh[0]}" target="_blank" rel="noopener"><img src="${m.hinh[0]}?v=${KL_VER}" alt="${esc(m.hinh[1])}" loading="lazy"></a><figcaption>${esc(m.hinh[1])}</figcaption></figure>` : ''}${extra(m.extra)}${noteBox('pp:' + m.id, 'Phương pháp: ' + m.ten)}</div></details>`).join('')).join('');
  }
}

/* =========================================================
   MA TRẬN NGHIÊN CỨU
   ========================================================= */
const KW = [['tdmt', 'Thông điệp MT / Khung'], ['video', 'Video ngắn do AI'], ['tietlo', 'Sự tiết lộ AI'], ['niemtin', 'Niềm tin vào TĐ xanh'], ['gvci', 'Ý định đồng sáng tạo'], ['gsi', 'Bản sắc xanh'], ['genz', 'Gen Z']];
function vMatrix(app, params) {
  const S = store.get('mtView', { view: 'bang', grp: '', kw: '', lv: '', q: '', sort: 'asc', read: '' });
  const notes = mtNotes();
  app.innerHTML = head('Ma trận nghiên cứu', 'Toàn bộ ' + REFS.length + ' tài liệu trong danh mục tham khảo của đề cương 27.12. Cột từ khóa là các khái niệm của bài. Nhóm chủ đề và mức liên quan (1 = ít nhất, 5 = nhiều nhất) là <b>gợi ý tự động</b> dựa trên tiêu đề bài và chỗ bài được trích; bạn chỉnh lại trực tiếp trong từng dòng.') + `
  <div class="card" style="padding:12px 14px;margin-bottom:12px"><div class="filters mb0" style="margin:0">
    <div class="seg"><button data-v="bang" class="${S.view === 'bang' ? 'on' : ''}">Bảng</button><button data-v="nhom" class="${S.view === 'nhom' ? 'on' : ''}">Theo nhóm chủ đề</button></div>
    <input type="search" id="mq" placeholder="Tìm tác giả, tên bài, tạp chí…" value="${esc(S.q)}" style="flex:1;min-width:180px">
    <select id="mg"><option value="">Mọi nhóm</option>${D.taiLieu.groups.map(g => `<option ${S.grp === g ? 'selected' : ''}>${g}</option>`).join('')}</select>
    <select id="mk"><option value="">Mọi từ khóa</option>${KW.map(k => `<option value="${k[0]}" ${S.kw === k[0] ? 'selected' : ''}>${k[1]}</option>`).join('')}</select>
    <select id="ml"><option value="">Mọi mức</option>${[5, 4, 3, 2, 1].map(l => `<option ${S.lv == l ? 'selected' : ''}>${l}</option>`).join('')}</select>
    <select id="mr"><option value="">Đọc: tất cả</option><option value="1" ${S.read === '1' ? 'selected' : ''}>Đã đọc</option><option value="0" ${S.read === '0' ? 'selected' : ''}>Chưa đọc</option></select>
    <select id="ms"><option value="asc" ${S.sort === 'asc' ? 'selected' : ''}>Ít → nhiều liên quan</option><option value="desc" ${S.sort === 'desc' ? 'selected' : ''}>Nhiều → ít liên quan</option><option value="year" ${S.sort === 'year' ? 'selected' : ''}>Năm mới nhất</option><option value="cite" ${S.sort === 'cite' ? 'selected' : ''}>Được trích nhiều nhất</option></select>
  </div><div class="row" style="margin-top:10px;font-size:13px"><span class="soft" id="mcount"></span><span class="sp"></span>
    <span class="legend"><span><span class="kw s">●</span> từ khóa có trong tên bài</span><span><span class="kw w">○</span> được trích ở mục về khái niệm đó</span></span>
    <button class="btn sm" id="mcsv">Xuất CSV (Excel)</button><button class="btn sm" id="mjs">Xuất ghi chú</button></div></div>
  <div id="mv"></div>
  <details class="acc mt"><summary>Cách gợi ý tự động hoạt động & cách thêm PDF</summary><div class="in" style="font-size:14px">
    <p><b>Từ khóa:</b> ● khi tên bài/tạp chí chứa từ khóa của khái niệm (ví dụ "disclosure", "label" → Sự tiết lộ AI); ○ khi bài được trích trong mục bàn về khái niệm đó (ví dụ trích ở 2.3.6 → Bản sắc xanh).</p>
    <p><b>Mức liên quan:</b> tính từ số từ khóa khớp, số chỗ được trích, có được trích trong phần giả thuyết hay không, và có phải nguồn thang đo / lý thuyết nền hay không; rồi chia thành 5 mức. Tài liệu có trong danh mục nhưng không được trích ở đâu thì là mức 1.</p>
    <p><b>Thêm PDF:</b> dán link Google Drive vào ô "Link PDF" của từng dòng, hoặc bỏ file vào thư mục <code>tai-lieu/</code> trong repo rồi ghi <code>tai-lieu/ten-file.pdf</code>. Lưu ý repo đang công khai: PDF bài báo có bản quyền nên để trên Drive (chế độ riêng tư) thay vì đưa lên repo.</p>
    <p><b>Lưu vĩnh viễn:</b> ghi chú bạn nhập lưu trên máy này. Bấm "Xuất ghi chú" để sao lưu.</p></div></details>`;
  const save = () => store.set('mtView', S);
  const rows = () => {
    const q = fold(S.q);
    let L = REFS.filter(r => {
      const m = MAT[r.id], n = notes[r.id] || {};
      if (S.grp && nhomOf(r.id) !== S.grp) return false;
      if (S.kw && !m.kw[S.kw]) return false;
      if (S.lv && mucOf(r.id) != S.lv) return false;
      if (S.read && (!!n.doc) !== (S.read === '1')) return false;
      if (q && !fold(r.authors + ' ' + r.title + ' ' + r.journal + ' ' + r.year + ' ' + (n.note || '')).includes(q)) return false;
      return true;
    });
    const k = r => mucOf(r.id) * 1000 + MAT[r.id].score;
    if (S.sort === 'asc') L.sort((a, b) => k(a) - k(b));
    else if (S.sort === 'desc') L.sort((a, b) => k(b) - k(a));
    else if (S.sort === 'year') L.sort((a, b) => b.year.localeCompare(a.year));
    else L.sort((a, b) => MAT[b.id].count - MAT[a.id].count);
    return L;
  };
  const lvBar = n => `<span class="lv" title="Mức ${n}/5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;
  const short = r => { const a = r.authors.split(',')[0]; const many = (r.authors.match(/,/g) || []).length >= 3 || r.authors.includes('&') && (r.authors.match(/,/g) || []).length > 2; return a + (many ? ' và cộng sự' : r.authors.includes('&') ? ' & ' + r.authors.split('&')[1].trim().split(',')[0] : '') + ' (' + r.year + ')'; };
  const detail = r => { const m = MAT[r.id], n = notes[r.id] || {};
    return `<div class="box"><div><div class="soft" style="font-size:12.5px;margin-bottom:4px">Tài liệu số ${r.stt} trong danh mục tài liệu tham khảo (${r.lang === 'Việt' ? 'phần tiếng Việt' : 'phần tiếng Anh'})</div><div style="font-size:14px">${r.html}</div>
      ${m.core ? `<div class="tag g" style="margin-top:8px">${m.core}</div>` : ''}
      <div style="margin-top:10px;font-size:13.5px"><b>Được trích ở:</b> ${m.sections.length ? m.sections.map(s => secLink(s, s + ' ' + (D.taiLieu.secTitles[s] || '').slice(0, 40))).join(' ') : '<span class="soft">không được trích trong bài (chỉ có trong danh mục)</span>'}</div></div>
      <div class="grid" style="gap:8px;font-size:14px">
        <label>Mức liên quan của bạn <select data-f="muc"><option value="">Tự động (${m.level})</option>${[1, 2, 3, 4, 5].map(i => `<option ${n.muc == i ? 'selected' : ''}>${i}</option>`).join('')}</select></label>
        <label>Nhóm chủ đề <select data-f="nhom"><option value="">Tự động (${m.group})</option>${D.taiLieu.groups.map(g => `<option ${n.nhom === g ? 'selected' : ''}>${g}</option>`).join('')}</select></label>
        <label>Link PDF <input type="url" data-f="pdf" value="${esc(n.pdf || '')}" placeholder="https://drive.google.com/…" style="width:100%"></label>
        <label><input type="checkbox" data-f="doc" ${n.doc ? 'checked' : ''}> Đã đọc kỹ</label>
        <label>Ghi chú (bối cảnh, mẫu, phát hiện, dùng ở đâu) <textarea data-f="note">${esc(n.note || '')}</textarea></label>
        <div class="row">${r.url ? `<a class="btn sm" href="${esc(r.url)}" target="_blank" rel="noopener">Mở link bài</a>` : ''}${n.pdf ? `<a class="btn sm pri" href="${esc(n.pdf)}" target="_blank" rel="noopener">Mở PDF</a>` : ''}</div>
      </div></div>`; };
  const bindDetail = (box, id) => $$('[data-f]', box).forEach(inp => inp.onchange = () => {
    const all = store.get('mt', {}); const o = all[id] = all[id] || {};
    const f = inp.dataset.f; const v = inp.type === 'checkbox' ? inp.checked : inp.value;
    if (v === '' || v === false) delete o[f]; else o[f] = f === 'muc' ? +v : v;
    store.set('mt', all); Object.assign(notes, mtNotes()); toast('Đã lưu');
  });
  const draw = () => {
    const L = rows(); $('#mcount').textContent = L.length + ' tài liệu';
    const mv = $('#mv');
    if (S.view === 'nhom') {
      mv.innerHTML = D.taiLieu.groups.map(g => { const G = L.filter(r => nhomOf(r.id) === g); if (!G.length) return '';
        return `<details class="acc grpcol" open><summary>${g}<span class="tag g">${G.length}</span></summary><div class="in">${G.map(r => `<div class="refrow">${lvBar(mucOf(r.id))}<div><a href="#/ma-tran?r=${r.id}" style="color:inherit;text-decoration:none"><b>${esc(short(r))}</b> ${esc(r.title)}</a> <span class="soft">· ${esc(r.journal)}</span></div><span>${(notes[r.id] || {}).doc ? '<span class="tag g">đã đọc</span>' : ''}${(notes[r.id] || {}).pdf ? ' <a class="tag b" href="' + esc(notes[r.id].pdf) + '" target="_blank">PDF</a>' : ''}</span></div>`).join('')}</div></details>`; }).join('') || '<div class="empty">Không có tài liệu khớp bộ lọc.</div>';
      return;
    }
    mv.innerHTML = `<div class="tbl"><table class="t mx"><thead><tr><th style="width:62px">Mức</th><th>Tài liệu</th>${KW.map(k => `<th class="k">${k[1]}</th>`).join('')}<th>Nhóm</th><th>Trích</th></tr></thead><tbody>
      ${L.map(r => { const m = MAT[r.id], n = notes[r.id] || {}; return `<tr class="r" data-id="${r.id}" id="row-${r.id}"><td>${lvBar(mucOf(r.id))}</td>
        <td><div class="ti">${esc(r.title)}</div><div class="au">${esc(short(r))} · ${esc(r.journal)} ${n.doc ? '<span class="tag g">đã đọc</span>' : ''}${n.pdf ? ' <span class="tag b">PDF</span>' : ''}</div></td>
        ${KW.map(k => `<td class="k">${m.kw[k[0]] === 2 ? '<span class="kw s">●</span>' : m.kw[k[0]] === 1 ? '<span class="kw w">○</span>' : ''}</td>`).join('')}
        <td style="font-size:12.5px">${esc(nhomOf(r.id))}</td><td style="text-align:center">${m.count}</td></tr>`; }).join('')}
    </tbody></table></div>`;
    $$('tr.r', mv).forEach(tr => tr.onclick = () => toggleRow(tr));
  };
  const toggleRow = tr => {
    const nx = tr.nextElementSibling;
    if (nx && nx.classList.contains('det')) { nx.remove(); tr.classList.remove('open'); return; }
    tr.classList.add('open');
    const d = document.createElement('tr'); d.className = 'det'; d.innerHTML = `<td colspan="${KW.length + 4}">${detail(REF[tr.dataset.id])}</td>`;
    tr.after(d); bindDetail(d, tr.dataset.id);
  };
  $$('.seg button', app).forEach(b => b.onclick = () => { S.view = b.dataset.v; save(); vMatrix(app, params); });
  $('#mq').oninput = e => { S.q = e.target.value; save(); draw(); };
  [['#mg', 'grp'], ['#mk', 'kw'], ['#ml', 'lv'], ['#ms', 'sort'], ['#mr', 'read']].forEach(([s, k]) => $(s).onchange = e => { S[k] = e.target.value; save(); draw(); });
  $('#mcsv').onclick = () => {
    const L = rows(); const q = s => '"' + String(s ?? '').replace(/"/g, '""') + '"';
    const head = ['STT trong danh mục TLTK', 'Mức liên quan', 'Nhóm', 'Năm', 'Tác giả', 'Tên bài', 'Tạp chí/Nguồn', ...KW.map(k => k[1]), 'Số lần trích', 'Được trích ở mục', 'Vai trò', 'Link', 'PDF', 'Đã đọc', 'Ghi chú'];
    const lines = [head.map(q).join(',')].concat(L.map(r => { const m = MAT[r.id], n = notes[r.id] || {};
      return [r.stt, mucOf(r.id), nhomOf(r.id), r.year, r.authors, r.title, r.journal, ...KW.map(k => m.kw[k[0]] === 2 ? 'x' : m.kw[k[0]] === 1 ? '(x)' : ''), m.count, m.sections.join('; '), m.core, r.url, n.pdf || '', n.doc ? 'x' : '', n.note || ''].map(q).join(','); }));
    download('ma-tran-nghien-cuu.csv', '﻿' + lines.join('\n'), 'text/csv');
  };
  $('#mjs').onclick = () => { const t = 'KL.maTranGhiChu = ' + JSON.stringify(store.get('mt', {}), null, 1) + ';'; navigator.clipboard && navigator.clipboard.writeText(t); download('ma-tran-ghi-chu.txt', t); toast('Đã sao chép và tải file ghi chú'); };
  draw();
  const rid = params.get('r');
  if (rid && REF[rid]) {
    S.q = ''; S.grp = ''; S.kw = ''; S.lv = ''; S.read = ''; S.view = 'bang'; save(); $('#mq').value = ''; ['#mg', '#mk', '#ml', '#mr'].forEach(s => $(s).value = ''); draw();
    const tr = $('#row-' + rid); if (tr) { toggleRow(tr); setTimeout(() => tr.scrollIntoView({ block: 'center' }), 30); }
  }
}

/* =========================================================
   THANG ĐO & KHẢO SÁT
   ========================================================= */
function vScales(app, params) {
  let tab = params.get('xem') || 'thang';
  if (tab === 'quy-trinh') tab = 'bang-hoi';
  const KS = D.khaoSat, TD = ma => D.thangDo.find(x => x.ma === ma);
  const nLikert = D.thangDo.reduce((a, s) => a + s.cau.length, 0);
  app.innerHTML = head('Thang đo & bảng khảo sát', `Bảng hỏi gồm ${KS.length} phần, ${D.thangDo.length} thang đo Likert 5 mức (${nLikert} câu) cùng các câu sàng lọc, kiểm tra kỹ thuật, attention check và nhân khẩu học.`) +
    `<div class="tabs">${[['thang', 'Thang đo (bảng)'], ['bang-hoi', 'Bảng hỏi đầy đủ'], ['xem-thu', 'Xem thử như người trả lời'], ['so-sanh', 'So sánh với bản cũ']].map(t => `<a href="#/thang-do?xem=${t[0]}" class="${tab === t[0] ? 'on' : ''}">${t[1]}</a>`).join('')}</div><div id="sv"></div>`;
  const sv = $('#sv');
  const optsTxt = c => (c.luaChon || []).map(o => '○ ' + esc(o)).join('<br>');
  const radios = (name, list, num) => `<div class="lk" style="grid-template-columns:repeat(${Math.min(list.length, 5)},minmax(0,1fr))">${list.map((l, i) => `<label><input type="radio" name="${name}"><span>${num ? (i + 1) + '<br>' : ''}${esc(l)}</span></label>`).join('')}</div>`;
  if (tab === 'thang') {
    let q = 0;
    const rows = D.thangDo.map(s => {
      const n = s.cau.length;
      return s.cau.map((c, i) => `<tr class="${i === 0 ? 'first' : ''}">
        ${i === 0 ? `<td rowspan="${n}" class="lb">${s.loai || s.vaiTro}</td><td rowspan="${n}" class="tn"><b>${esc(s.ten)}</b><div class="en">(${esc(s.en)})</div></td><td rowspan="${n}" class="ng">${s.nguonExcel ? linkCites(s.nguonExcel.replace(/; /g, '<br>')) : '<span class="soft">—</span>'}${s.nguonDeCuong && s.nguonDeCuong !== s.nguonExcel ? `<div class="soft" style="margin-top:6px;font-size:12px">Đề cương ghi: ${linkCites(s.nguonDeCuong)}</div>` : ''}</td>` : ''}
        <td class="ma"><span class="thu-tu">${++q}</span><b>${c.ma}</b></td>
        <td class="en">${esc(c.en || '')}</td><td>${esc(c.vi || '')}</td><td class="ch">${esc(c.cauHoi || '')}${c.kyVong ? `<div class="soft" style="font-size:12.5px;margin-top:4px">Kỳ vọng: ${esc(c.kyVong)}</div>` : ''}</td>
        ${i === 0 ? `<td rowspan="${n}" class="soft">${esc(s.ghiChuThay || '')}</td>` : ''}</tr>`).join('');
    }).join('');
    const notes = D.thangDo.filter(s => s.luuY || s.canLam);
    sv.innerHTML = `<div class="note" style="margin-bottom:12px">Thứ tự trong bảng hỏi: xem video → <b>Phần 3</b>: ${D.thangDo.filter(s => s.phan && s.phan[0] === '3').map(s => `<b>${s.ten}</b>`).join(' → ')} → <b>Phần 4</b>: câu hỏi thao túng → attention check → nhân khẩu học. Số tròn = thứ tự câu Likert. Thang Likert 5 mức: ${D.likert.map((l, i) => (i + 1) + ' = ' + l).join(' · ')} (Likert, 1932).</div>
    <div class="row" style="margin-bottom:12px"><button class="btn" id="cp">Sao chép cả bảng (dán vào Excel/Google Sheets)</button></div>
    <div class="tbl"><table class="t scale"><thead><tr><th>Loại biến</th><th>Tên thang đo (Eng – Vie)</th><th>Nguồn tham khảo</th><th>Mã hóa</th><th>Biến quan sát (Eng)</th><th>Biến quan sát (Vie)</th><th>Câu hỏi khảo sát</th><th>Thầy edit</th></tr></thead><tbody>${rows}</tbody></table></div>
    <div class="card mt"><h3>Mô tả và câu mở đầu của từng thang đo</h3>${D.thangDo.filter(s => s.cauMoDau).map(s => `<div style="margin:10px 0"><b>${s.phan}. ${esc(s.ten)}</b><div class="soft" style="font-size:14px">Mô tả: ${esc(s.moTa)}</div><div style="font-size:14px">Câu mở đầu: “${esc(s.cauMoDau)}”</div></div>`).join('')}</div>
    ${notes.length ? `<div class="card mt"><h3>Ghi chú cần xử lý</h3>${notes.map(s => `<div style="margin:8px 0"><b>${s.ma}</b>: ${s.luuY ? linkCites(s.luuY) : ''} ${s.canLam ? '<b>Cần làm:</b> ' + linkCites(s.canLam) : ''}</div>`).join('')}</div>` : ''}`;
    $('#cp').onclick = () => { const t = ['Loại biến\tTên thang đo\tNguồn\tMã hóa\tBiến quan sát (Eng)\tBiến quan sát (Vie)\tCâu hỏi khảo sát'].concat(D.thangDo.flatMap(s => s.cau.map(c => [s.loai || s.vaiTro, s.ten + ' (' + s.en + ')', s.nguonExcel, c.ma, c.en || '', c.vi || '', c.cauHoi || ''].join('\t')))).join('\n'); navigator.clipboard.writeText(t).then(() => toast('Đã sao chép, dán vào Excel là ra bảng')); };
  } else if (tab === 'bang-hoi') {
    const rowsOf = p => p.thangDo
      ? p.thangDo.map(TD).map(s => (s.cauMoDau ? `<tr><td class="lb" colspan="2">${s.phan}. ${esc(s.ten.toUpperCase())}</td><td colspan="3" class="soft">Mô tả: ${esc(s.moTa)}<br>Câu mở đầu: “${esc(s.cauMoDau)}”</td></tr>` : `<tr><td class="lb" colspan="2">${esc(s.ten)}</td><td colspan="3"></td></tr>`) +
          s.cau.map(c => `<tr><td></td><td class="ma"><b>${c.ma}</b></td><td>${esc(c.cauHoi)}</td><td class="soft">Likert 1–5</td><td class="soft">${c.kyVong ? 'Kỳ vọng: ' + esc(c.kyVong) : ''}</td></tr>`).join('')).join('')
      : p.cau.map(c => `<tr><td>${esc(c.ten || '')}</td><td class="ma"><b>${c.ma}</b></td><td>${esc(c.cauHoi || c.vanBan || '').replace(/\n/g, '<br>')}${c.video ? '<div class="soft">[Chèn video C1 / C2 / C3 / C4]</div>' : ''}</td><td>${optsTxt(c)}</td><td class="soft">${esc(c.dieuKien || '')}</td></tr>`).join('');
    sv.innerHTML = `<div class="tbl"><table class="t scale" style="table-layout:fixed;min-width:1000px"><thead><tr><th style="width:130px">Nội dung</th><th style="width:80px">Mã</th><th>Thang đo / câu hỏi</th><th style="width:210px">Phương án trả lời</th><th style="width:170px">Điều kiện / đáp án</th></tr></thead><tbody>
      ${KS.map(p => `<tr class="first"><td colspan="5" style="background:var(--g0);font-weight:800">${esc(p.phan)}${p.ghiChu ? ` <span class="soft" style="font-weight:400">(${esc(p.ghiChu)})</span>` : ''}</td></tr>${rowsOf(p)}`).join('')}</tbody></table></div>
      <div class="card mt"><h3>Kích thích thí nghiệm: 4 video</h3>${videosHTML()}<p class="soft mt" style="font-size:13.5px">Video minh họa theo kịch bản mới, tài khoản giả định “Góc Xanh Thành Phố” (@gocxanh.thanhpho). Kịch bản từng đoạn: ${secLink('PL3')}</p></div>`;
  } else if (tab === 'xem-thu') {
    const v = D.videos[Math.floor(Math.random() * 4)];
    const one = c => c.vanBan
      ? `<p style="white-space:pre-line">${esc(c.vanBan)}</p>${c.video ? `<div style="max-width:260px"><div class="vids" style="grid-template-columns:1fr"><figure class="${v.nhan ? 'lab' : ''}"><video controls playsinline preload="metadata" src="${v.file}"></video><figcaption><b>${v.ma}</b>Khung ${v.khung}, ${v.nhan ? 'có nhãn AI' : 'không nhãn'}</figcaption></figure></div></div>` : ''}`
      : `<div class="item" style="grid-template-columns:60px minmax(0,1fr)"><div class="c">${c.ma}</div><div>${esc(c.cauHoi)}${radios(c.ma, c.luaChon || D.likert, !c.luaChon)}</div></div>`;
    sv.innerHTML = `<div class="note" style="margin-bottom:14px">Mô phỏng một lượt trả lời: hệ thống chọn ngẫu nhiên 1 trong 4 video (lần này: <b>${v.ma}</b>). Câu trả lời không được lưu.</div>
      <div class="card" style="max-width:760px">${KS.map(p => `<h3 class="mt">${esc(p.phan)}</h3>` + (p.thangDo
        ? p.thangDo.map(TD).map(s => (s.cauMoDau ? `<h4>${s.phan}. ${esc(s.ten)}</h4><p class="soft" style="font-size:14px">${esc(s.moTa)}</p><p><b>${esc(s.cauMoDau)}</b></p>` : '') + s.cau.map(one).join('')).join('')
        : p.cau.map(one).join(''))).join('')}</div>`;
  } else {
    sv.innerHTML = `` +
      D.thangDo.filter(s => s.banCu).map(s => `<div class="card sc"><h3>${s.ma} · ${s.ten}</h3><div class="grid g2">
        <div><h4>Bản mới <span class="tag g">${s.cau.length} câu</span></h4><div class="soft" style="font-size:13px;margin-bottom:6px">Nguồn: ${linkCites(s.nguonExcel)}</div>${s.cau.map(c => `<div class="item"><div class="c">${c.ma}</div><div>${esc(c.cauHoi)}<div class="en">${esc(c.en)}</div></div></div>`).join('')}</div>
        <div><h4>Bản cũ <span class="tag">${s.banCu.cau.length} câu</span></h4><div class="soft" style="font-size:13px;margin-bottom:6px">Tên: ${esc(s.banCu.ten)} · Nguồn: ${linkCites(s.banCu.nguon)}</div>${s.banCu.cau.map(c => `<div class="item"><div class="c">${c.ma}</div><div>${esc(c.cauHoi)}<div class="en">${esc(c.en)}</div></div></div>`).join('')}</div>
      </div></div>`).join('');
  }
}

/* =========================================================
   NỘI DUNG 4 CHƯƠNG
   ========================================================= */
function vOutline(app, n, params) {
  const P = dcParts();
  if (n === 'tat-ca') {
    app.innerHTML = head('Đề cương (toàn bộ)', 'Bản in toàn bộ đề cương. Bấm nút bên dưới, chọn máy in "Lưu dưới dạng PDF" để xuất file PDF.', 'Bài làm') +
      `<div class="row noprint" style="margin-bottom:14px"><button class="btn pri" id="pr">In / Xuất PDF</button><a class="btn" href="#/de-cuong/1">← Về chế độ đọc</a></div>
      <article class="doc">${P.map(p => `<h1 class="parth">${esc(partHead(p))}</h1>${[].concat(p.intro).join('')}${p.sections.map(s => `<h${Math.min(5, s.level)}>${secName(s)}. ${esc(s.title)}</h${Math.min(5, s.level)}>${[].concat(s.html).join('')}`).join('')}`).join('')}</article>`;
    $('#pr').onclick = () => window.print();
    if (params.get('in') === '1') setTimeout(() => window.print(), 600);
    return;
  }
  const part = P.find(p => p.num === n) || P[0];
  const idx = P.indexOf(part);
  const hq = params.get('tim') || '';
  const sid = s => 'm-' + s.replace(/\./g, '-');
  const mark = html => { if (!hq) return html; const re = new RegExp('(' + hq.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'); return html.split(/(<[^>]+>)/).map(x => x.startsWith('<') ? x : x.replace(re, '<mark>$1</mark>')).join(''); };
  const intro = [].concat(part.intro).join('');
  const body = (intro ? mark(intro) : '') + part.sections.map(s => {
    const lv = Math.min(5, s.level);
    const h = [].concat(s.html).join('');
    return `<h${lv} id="${sid(s.num)}">${secName(s)}. ${esc(s.title)}</h${lv}>${mark(h)}${h ? noteBox('dc:' + s.num, 'Đề cương ' + secName(s) + '. ' + s.title) : ''}`;
  }).join('');
  const short = t => t.replace(/, đối tượng và phạm vi nghiên cứu$/, ', phạm vi').replace(/^Cách tiếp cận, phương pháp nghiên cứu$/, 'Phương pháp nghiên cứu');
  app.innerHTML = head('Đề cương', `Giữ nguyên các mục như trong đề cương. Bấm vào trích dẫn (gạch chân chấm) để xem tài liệu.`, 'Bài làm') + `
  <div class="row noprint" style="margin:-6px 0 12px"><button class="btn sm" id="prp">In / Xuất PDF phần này</button><a class="btn sm" href="#/de-cuong/tat-ca">In / Xuất PDF toàn bộ đề cương</a></div>
  <div class="tabs">${P.map(p => `<a href="#/de-cuong/${p.num}" class="${p === part ? 'on' : ''}">${p.num === 'PL' ? 'Phụ lục' : p.num + '. ' + esc(short(p.title))}</a>`).join('')}</div>
  <div class="read"><nav class="toc" id="toc"><div class="row" style="padding:4px 8px 8px"><input type="search" id="cq" placeholder="Tìm trong phần này…" value="${esc(hq)}" style="width:100%"></div>
    ${part.sections.map(s => `<a href="#/de-cuong/${part.num}?muc=${s.num}" data-s="${sid(s.num)}" class="l${s.level}">${s.num.replace('PL', 'PL ')} ${esc(s.title)}</a>`).join('')}</nav>
  <div><article class="doc"><h1 class="parth" id="top">${esc(partHead(part))}</h1>${body}</article>
  <div class="chnav">${idx > 0 ? `<a class="btn" href="#/de-cuong/${P[idx - 1].num}">← ${partName(P[idx - 1])}</a>` : '<span></span>'}${idx < P.length - 1 ? `<a class="btn pri" href="#/de-cuong/${P[idx + 1].num}">${P[idx + 1].num === 'PL' ? 'Phụ lục' : 'Phần ' + P[idx + 1].num + ': ' + esc(short(P[idx + 1].title))} →</a>` : `<a class="btn" href="#/ma-tran">Tài liệu tham khảo →</a>`}</div></div></div>`;
  $('#prp').onclick = () => window.print();
  $('#cq').onchange = e => location.hash = `#/de-cuong/${part.num}` + (e.target.value ? '?tim=' + encodeURIComponent(e.target.value) : '');
  const m = params.get('muc');
  if (m && m !== part.num) setTimeout(() => { const el = document.getElementById(sid(m)); if (el) { el.scrollIntoView({ block: 'start' }); el.style.background = '#fff1a8'; setTimeout(() => el.style.background = '', 1600); } }, 30);
  else if (hq) setTimeout(() => { const mk = $('.doc mark'); mk && mk.scrollIntoView({ block: 'center' }); }, 30);
  const heads = $$('.doc h2,.doc h3,.doc h4,.doc h5'); const links = $$('#toc a');
  const spy = () => { let cur = null; for (const h of heads) if (h.getBoundingClientRect().top < 120) cur = h; links.forEach(a => a.classList.toggle('on', !!cur && a.dataset.s === cur.id)); };
  window.onscroll = spy; spy();
}

function vThesis(app) {
  const K = D.khoaLuan;
  const pt = Object.fromEntries(D.deCuong.parts.map(p => [p.num, p.title]));
  const st = Object.fromEntries(D.deCuong.parts.flatMap(p => p.sections.map(s => [s.num, s.title])));
  const secT = n => st[n] || pt[n] || D.taiLieu.secTitles[n] || '';
  const dc = n => `<a class="num" href="#/de-cuong/${n.split('.')[0]}${n.includes('.') ? '?muc=' + n : ''}" title="${esc(secT(n))}">${n}</a>`;
  app.innerHTML = head('Khóa luận', K.ghiChu, 'Bài làm') + `
  <div class="grid">${K.chuong.map(c => `<div class="card chap">
    <div class="row"><span class="chn">${c.so === 'KL' ? 'Phần cuối' : 'Chương ' + c.so}</span><h2 class="mb0">${esc(c.ten)}</h2><span class="sp"></span><span class="tag ${c.noiDung ? 'g' : 'w'}">${c.noiDung ? 'Đã có nội dung' : 'Chưa viết'}</span></div>
    <p class="soft" style="margin:8px 0 12px">${esc(c.vaiTro)}</p>
    <div class="tbl"><table class="t"><thead><tr><th style="width:60px">Mục</th><th>Nội dung (theo mẫu của Khoa)</th><th style="width:220px">Lấy từ đề cương</th></tr></thead><tbody>
      ${c.muc.map(m => `<tr><td><b>${m[0]}</b></td><td>${esc(m[1])}</td><td>${m[2].length ? m[2].map(dc).join(', ') : '<span class="soft">—</span>'}</td></tr>`).join('')}</tbody></table></div>
    <details class="acc mt" open><summary>Hướng dẫn viết ${c.so === 'KL' ? 'phần Kết luận và kiến nghị' : 'chương ' + c.so}</summary><div class="in"><ul style="margin:0;padding-left:18px">${c.huongDan.map(h => `<li style="margin:5px 0">${esc(h)}</li>`).join('')}</ul></div></details>
    ${c.noiDung ? `<details class="acc mt"><summary>Đọc nội dung chương</summary><div class="in doc">${linkCites(c.noiDung)}</div></details>` : ''}
    ${noteBox('kl:' + c.so, c.so === 'KL' ? 'Kết luận và kiến nghị' : 'Chương ' + c.so + ': ' + c.ten)}
  </div>`).join('')}</div>
  ${K.sau ? `<p class="note mt">${esc(K.sau)}</p>` : ''}`;
}

/* =========================================================
   TỈ TRỌNG & CHẤM ĐIỂM
   ========================================================= */
function vGrade(app) {
  const C = D.chamDiem;
  const col = ['#1f7a55', '#c2410c', '#6b46c1'];
  const pctW = c => Math.max(4, c[1] * 2);
  app.innerHTML = head('Tỉ trọng & chấm điểm', esc(C.gioiThieu), 'Bài làm') + `
  <div class="card gw">
    <h2 class="mb0">Ba thành phần điểm</h2>
    <p class="soft" style="margin:6px 0 14px">Điểm khóa luận = 0,25 × GVHD + 0,25 × Phản biện + 0,5 × trung bình hội đồng.</p>
    <div class="wbar">${C.thanhPhan.map((t, i) => `<i style="flex:${t.w};background:${col[i]}">${t.w}%</i>`).join('')}</div>
    <div class="grid g3 mt">${C.thanhPhan.map((t, i) => `<div class="wcard" style="border-top:4px solid ${col[i]}"><small class="soft">${esc(t.loai)}</small><b>${esc(t.ten)}</b><span class="big" style="color:${col[i]}">${t.w}%</span><span class="soft" style="font-size:13.5px">${esc(t.khi)}</span></div>`).join('')}</div>
    <div class="calc mt"><h3 class="mb0">Tính thử điểm</h3>
      <div class="row" style="gap:14px;flex-wrap:wrap;margin-top:10px">
        <label>GVHD <input id="g-gv" type="number" min="0" max="10" step="0.1" value="8.0" inputmode="decimal"></label>
        <label>Phản biện <input id="g-pb" type="number" min="0" max="10" step="0.1" value="7.5" inputmode="decimal"></label>
        <label>TB hội đồng <input id="g-hd" type="number" min="0" max="10" step="0.1" value="8.2" inputmode="decimal"></label>
        <label style="font-size:14px"><input id="g-bn" type="checkbox"> Có công trình đã công bố (+0,5)</label>
      </div>
      <p class="cres" id="g-res" aria-live="polite"></p>
      <p class="soft" style="font-size:13px;margin:0">Số điền sẵn là ví dụ, dùng để tự ước lượng; điểm chính thức do Khoa công bố.</p></div>
  </div>
  <div class="grid g2 mt">
    <div class="card"><h3>Lưu ý khi tính điểm</h3><ul class="mb0" style="padding-left:18px">${C.luuY.map(x => `<li style="margin:5px 0">${esc(x)}</li>`).join('')}</ul></div>
    <div class="card"><h3>Điều kiện bảo vệ, thuyết trình</h3><ul class="mb0" style="padding-left:18px">${C.baoVe.map(x => `<li style="margin:5px 0">${esc(x)}</li>`).join('')}</ul></div>
  </div>
  <h2 class="mt">Tiêu chí chấm theo từng rubric</h2>
  <p class="note">Mỗi tiêu chí chấm theo thang 10 ở 4 mức: ${C.muc.map(m => `<b>${m[0]}</b> (${m[1]})`).join(', ')}. Bấm vào một tiêu chí để xem mô tả từng mức và gợi ý liên hệ với đề tài của bạn.</p>
  ${C.rubric.map((r, ri) => `<section class="card rub mt"><div class="row"><span class="tag" style="background:${col[ri]};color:#fff">${r.w}% điểm</span><h3 class="mb0">${esc(r.name)}</h3></div><p class="soft" style="font-size:13.5px;margin:6px 0 10px">${esc(r.when)}</p>
    ${r.crit.map(c => `<details class="crit"><summary><span class="cn">${esc(c[0])}</span><span class="cb"><i style="width:${pctW(c)}%;background:${col[ri]}"></i></span><b>${c[1]}%</b></summary>
      <div class="lv">${C.muc.map((m, li) => `<div class="l${li}"><b>${m[0]}</b><small>${m[1]}</small><p>${esc(c[li + 2])}</p></div>`).join('')}</div>
      <div class="lienhe"><b>Với đề tài của bạn:</b> ${esc(c[6][0])} <a href="${c[6][1]}">Mở →</a></div></details>`).join('')}
    <p class="soft" style="font-size:13px;margin:10px 0 0">${esc(r.after)}</p></section>`).join('')}`;
  const calc = () => {
    const g = id => { const v = parseFloat(String($('#' + id).value).replace(',', '.')); return isFinite(v) && v >= 0 && v <= 10 ? v : null; };
    const a = g('g-gv'), b = g('g-pb'), c = g('g-hd'), out = $('#g-res');
    if (a == null || b == null || c == null) { out.textContent = 'Nhập điểm từ 0 đến 10 cho cả ba ô.'; return; }
    let s = 0.25 * a + 0.25 * b + 0.5 * c; if ($('#g-bn').checked) s = Math.min(10, s + 0.5);
    const r = Math.round(s * 10) / 10;
    out.innerHTML = `Điểm khóa luận: <b>${r.toFixed(1).replace('.', ',')}</b>` + (r < 5 ? ' · dưới 5,0: được chỉnh sửa và bảo vệ lại trong 03 tháng' : '');
  };
  $$('.calc input', app).forEach(x => x.oninput = calc); calc();
}

/* =========================================================
   ÔN TẬP
   ========================================================= */
function flashDeck(kind) {
  const cards = [];
  if (!kind || kind === 'kn') D.khaiNiem.forEach(k => cards.push({ id: 'kn-' + k.id, f: k.ten, s: k.en, b: '<b>Định nghĩa bài dùng:</b> ' + linkCites(k.dinhNghia) + '<br><br><b>Vai trò:</b> ' + k.vaiTro + '<br><small>Kế thừa: ' + linkCites(k.keThua) + '</small>', sec: k.sec }));
  if (!kind || kind === 'lt') D.lyThuyet.forEach(t => cards.push({ id: 'lt-' + t.id, f: t.ten, s: t.tacGia.split(';')[0], b: '<b>' + t.tomTat + '</b><br><br>' + t.apDung.map(x => '<b>' + x[0] + ':</b> ' + x[1]).join('<br>'), sec: t.sec[0] }));
  if (!kind || kind === 'gt') D.giaThuyet.forEach(h => cards.push({ id: 'gt-' + h.ma, f: h.ma, s: h.quanHe, b: esc(h.noiDung) + '<br><br><b>Kiểm định:</b> ' + h.kiemDinh, sec: h.sec }));
  if (!kind || kind === 'pp') D.phuongPhap.forEach(g => g.items.forEach(m => cards.push({ id: 'pp-' + m.id, f: m.ten, s: 'Các con số cần nhớ', b: m.so.map(x => '• ' + esc(x)).join('<br>') + '<br><br>' + linkCites(m.apDung), sec: m.sec })));
  if (!kind || kind === 'tn') D.thuatNgu.forEach((t, i) => cards.push({ id: 'tn-' + i, f: t[1], s: 'Thuật ngữ tiếng Anh', b: '<b>' + t[0] + '</b><br>' + linkCites(t[2]), sec: t[3] }));
  return cards;
}
const partsOfQ = q => [...new Set(String(q.muc).split(/[,;–]\s*/).map(x => x.trim()[0]).filter(Boolean))];
/* thống kê đúng/sai theo phần, theo câu */
function recordAns(q, ok) {
  const S = store.get('kts', { p: {}, q: {}, h: [] }); const p = partsOfQ(q)[0]; const qi = D.tracNghiem.indexOf(q);
  S.p[p] = S.p[p] || { n: 0, ok: 0 }; S.p[p].n++; if (ok) S.p[p].ok++;
  S.q[qi] = S.q[qi] || { n: 0, sai: 0 }; S.q[qi].n++; if (!ok) S.q[qi].sai++;
  store.set('kts', S);
}
function statsHTML() {
  const S = store.get('kts', { p: {}, q: {}, h: [] });
  const rows = D.deCuong.parts.map(p => { const x = S.p[p.num]; const r = x && x.n ? x.ok / x.n : null;
    const lv = r == null ? ['', 'Chưa làm'] : r >= .8 ? ['g', 'Vững'] : r >= .6 ? ['w', 'Khá, ôn thêm'] : ['r', 'Cần ôn lại'];
    return `<tr class="${r != null && r < .6 ? 'weak' : ''}"><td><b>Phần ${p.num}</b> · ${esc(p.title)}</td><td>${x ? x.ok + '/' + x.n : '—'}</td><td style="min-width:140px">${r == null ? '' : `<div class="bar"><i style="width:${Math.round(r * 100)}%;background:${r >= .8 ? 'var(--g)' : r >= .6 ? '#d69e2e' : 'var(--bad)'}"></i></div><small>${Math.round(r * 100)}%</small>`}</td><td><span class="tag ${lv[0]}">${lv[1]}</span></td><td><a class="btn sm" href="#/on-tap?xem=kiem-tra&de=${p.num}">Làm bài</a> <a class="btn sm" href="#/de-cuong/${p.num}">Đọc lại</a></td></tr>`; }).join('');
  const hard = Object.entries(S.q).filter(([, v]) => v.sai > 0).sort((a, b) => b[1].sai / b[1].n - a[1].sai / a[1].n || b[1].sai - a[1].sai).slice(0, 5);
  const any = Object.keys(S.p).length;
  return `<div class="card mt"><div class="row"><h3 class="mb0">Thống kê theo từng phần</h3><span class="soft" style="font-size:13px">cộng dồn mọi lần làm bài kiểm tra và luyện trắc nghiệm</span><span class="sp"></span>${any ? '<button class="btn sm" id="kreset">Xóa thống kê</button>' : ''}</div>
    ${any ? `<div class="tbl mt"><table class="t kst"><thead><tr><th>Phần</th><th>Đúng</th><th>Tỉ lệ</th><th>Đánh giá</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>
    ${hard.length ? `<h4 class="mt">Câu bạn hay sai nhất</h4><ol class="hard">${hard.map(([i, v]) => { const q = D.tracNghiem[i]; return q ? `<li>${esc(q.hoi)} <span class="soft">(sai ${v.sai}/${v.n} lần)</span> ${String(q.muc).split(/,\s*/).map(s => secLink(s.trim())).join(' ')}<div class="soft" style="font-size:13.5px">Đáp án: ${esc(q.chon[q.dung])}</div></li>` : ''; }).join('')}</ol>` : ''}
    ${S.h.length ? `<h4 class="mt">Các lần làm gần đây</h4><div class="chips">${S.h.slice(-10).reverse().map(h => `<span class="tag">${h.at} · ${h.de === 'tong' ? 'Tổng hợp' : 'Phần ' + h.de}: ${h.ok}/${h.n}</span>`).join(' ')}</div>` : ''}`
    : '<p class="soft mb0" style="margin-top:8px">Chưa có dữ liệu. Làm một bài kiểm tra để thấy phần nào còn yếu.</p>'}</div>`;
}
function vStudy(app, params) {
  const tab = params.get('xem') || 'phan-bien';
  app.innerHTML = head('Ôn tập', 'Luyện để nắm chắc bài: câu hỏi phản biện, bài kiểm tra theo từng phần và bài tổng hợp, flashcard, trắc nghiệm và thuật ngữ. Nội dung cập nhật theo đề cương 27.12.') +
    `<div class="tabs">${[['phan-bien', 'Câu hỏi phản biện'], ['kiem-tra', 'Bài kiểm tra'], ['flashcard', 'Flashcard'], ['trac-nghiem', 'Luyện trắc nghiệm'], ['thuat-ngu', 'Thuật ngữ Anh – Việt']].map(t => `<a href="#/on-tap?xem=${t[0]}" class="${tab === t[0] ? 'on' : ''}">${t[1]}</a>`).join('')}</div><div id="ov"></div>`;
  const ov = $('#ov');
  if (tab === 'phan-bien') {
    const c = params.get('ch') || '';
    ov.innerHTML = `<div class="row" style="margin-bottom:12px"><div class="seg">${[['', 'Tất cả'], ['1', 'Phần 1'], ['2', 'Phần 2'], ['3', 'Phần 3'], ['4', 'Phần 4'], ['5', 'Phần 5']].map(x => `<button data-c="${x[0]}" class="${c === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div><span class="sp"></span><button class="btn sm" id="oa">Mở tất cả</button></div>
    <p class="note">Thử tự trả lời thành tiếng trước khi mở đáp án. Dòng cam là điểm nên chủ động thừa nhận hoặc bổ sung.</p>
    <div class="qa">${D.phanBien.map((q, i) => ({ q, i })).filter(x => !c || x.q.chuong == c).map(({ q, i }) => `<details><summary><span class="n">${i + 1}</span><span>${esc(q.hoi)}</span><span class="tag">Phần ${q.chuong}</span></summary><div class="a"><p>${linkCites(esc(q.dap).replace(/&amp;/g, '&'))}</p><div class="row">${q.muc.split(/,\s*/).map(s => { const m = s.match(/\d+(\.\d+)+/); return m ? secLink(m[0]) : ''; }).join(' ')}</div>${q.luuY ? `<div class="warnbox">${esc(q.luuY)}</div>` : ''}</div></details>`).join('')}</div>`;
    $$('.seg button', ov).forEach(b => b.onclick = () => location.hash = '#/on-tap?xem=phan-bien' + (b.dataset.c ? '&ch=' + b.dataset.c : ''));
    $('#oa').onclick = () => $$('.qa details', ov).forEach(d => d.open = true);
  } else if (tab === 'flashcard') {
    const kind = params.get('bo') || '';
    const known = store.get('fc', {});
    let deck = flashDeck(kind); const onlyNew = params.get('moi') === '1';
    if (onlyNew) deck = deck.filter(c => !known[c.id]);
    deck.sort(() => Math.random() - .5);
    let i = 0;
    ov.innerHTML = `<div class="row" style="margin-bottom:14px;justify-content:center"><div class="seg">${[['', 'Tất cả'], ['kn', 'Khái niệm'], ['lt', 'Lý thuyết'], ['gt', 'Giả thuyết'], ['pp', 'Phương pháp'], ['tn', 'Thuật ngữ']].map(x => `<button data-k="${x[0]}" class="${kind === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div>
      <label style="font-size:14px"><input type="checkbox" id="onew" ${onlyNew ? 'checked' : ''}> chỉ thẻ chưa thuộc</label></div><div id="fcw"></div>`;
    const draw = () => {
      if (!deck.length) { $('#fcw').innerHTML = '<div class="empty">Bạn đã thuộc hết bộ này 🎉 Bỏ chọn "chỉ thẻ chưa thuộc" để ôn lại.</div>'; return; }
      const c = deck[i % deck.length]; const nKnown = flashDeck(kind).filter(x => known[x.id]).length;
      $('#fcw').innerHTML = `<div class="flash"><div class="soft" style="text-align:center;font-size:13px;margin-bottom:8px">Thẻ ${i % deck.length + 1}/${deck.length} · đã thuộc ${nKnown}/${flashDeck(kind).length} · bấm thẻ để lật</div>
        <div class="fc" id="fc"><div class="side2 front"><b>${esc(c.f)}</b><div class="soft" style="margin-top:6px">${esc(c.s)}</div></div><div class="side2 back">${c.b}<div style="margin-top:auto;padding-top:10px">${secLink(c.sec)}</div></div></div>
        <div class="row" style="justify-content:center;margin-top:14px"><button class="btn" id="fprev">← Trước</button><button class="btn" id="fno">Chưa thuộc</button><button class="btn pri" id="fyes">Đã thuộc ✓</button><button class="btn" id="fnext">Sau →</button></div></div>`;
      $('#fc').onclick = e => { if (!e.target.closest('a,.cite')) $('#fc').classList.toggle('flip'); };
      $('#fprev').onclick = () => { i = (i - 1 + deck.length) % deck.length; draw(); };
      $('#fnext').onclick = () => { i++; draw(); };
      $('#fyes').onclick = () => { known[c.id] = 1; store.set('fc', known); i++; draw(); };
      $('#fno').onclick = () => { delete known[c.id]; store.set('fc', known); i++; draw(); };
    };
    $$('.seg button', ov).forEach(b => b.onclick = () => location.hash = '#/on-tap?xem=flashcard' + (b.dataset.k ? '&bo=' + b.dataset.k : '') + (onlyNew ? '&moi=1' : ''));
    $('#onew').onchange = e => location.hash = '#/on-tap?xem=flashcard' + (kind ? '&bo=' + kind : '') + (e.target.checked ? '&moi=1' : '');
    draw();
  } else if (tab === 'kiem-tra') {
    const de = params.get('de') || '';
    const parts = D.deCuong.parts;
    const partsOf = partsOfQ;
    const pool = p => D.tracNghiem.filter(q => partsOf(q).includes(p));
    const kt = store.get('kt', {});
    const shuffle = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
    const res = k => kt[k] ? `<div class="soft" style="font-size:13px;margin-top:6px">Lần gần nhất: <b>${kt[k].last}</b> · Cao nhất: <b>${kt[k].best}</b></div>` : '<div class="soft" style="font-size:13px;margin-top:6px">Chưa làm</div>';
    if (!de) {
      ov.innerHTML = `<p class="note">Bài kiểm tra lấy câu hỏi từ ngân hàng trắc nghiệm (${D.tracNghiem.length} câu, cập nhật theo đề cương 27.12). Làm hết rồi bấm <b>Nộp bài</b> mới hiện đáp án và giải thích. Điểm lưu trên trình duyệt của bạn.</p>
      <div class="grid g3">${parts.map(p => { const n = pool(p.num).length; return `<a class="card ktc" href="#/on-tap?xem=kiem-tra&de=${p.num}"><div class="tag">Phần ${p.num}</div><h3 style="margin:8px 0 4px">${esc(p.title)}</h3><div class="soft" style="font-size:13.5px">${Math.min(10, n)} câu ngẫu nhiên / ${n} câu trong ngân hàng</div>${res(p.num)}</a>`; }).join('')}
      <a class="card ktc tong" href="#/on-tap?xem=kiem-tra&de=tong"><div class="tag g">Tổng hợp</div><h3 style="margin:8px 0 4px">Bài kiểm tra tổng hợp</h3><div class="soft" style="font-size:13.5px">20 câu trộn đều cả 5 phần</div>${res('tong')}</a></div>${statsHTML()}`;
      const kr = $('#kreset'); if (kr) kr.onclick = () => { if (!kr.dataset.sure) { kr.dataset.sure = 1; kr.textContent = 'Bấm lần nữa để xóa'; return; } localStorage.removeItem('kl.kts'); rerender(); };
      return;
    }
    let Q;
    if (de === 'tong') {
      const used = new Set(); Q = [];
      parts.forEach(p => shuffle(pool(p.num)).filter(q => !used.has(q)).slice(0, 4).forEach(q => { used.add(q); Q.push(q); }));
      shuffle(D.tracNghiem).forEach(q => { if (Q.length < 20 && !used.has(q)) { used.add(q); Q.push(q); } });
      Q = shuffle(Q);
    } else Q = shuffle(pool(de)).slice(0, 10);
    const title = de === 'tong' ? 'Bài kiểm tra tổng hợp' : `Kiểm tra Phần ${de}: ${(parts.find(p => p.num === de) || {}).title || ''}`;
    ov.innerHTML = `<div class="row" style="margin-bottom:12px"><a class="btn sm" href="#/on-tap?xem=kiem-tra">← Chọn bài khác</a><h3 class="mb0" style="margin-left:8px">${esc(title)}</h3><span class="sp"></span><span class="soft" id="kp">0/${Q.length} câu đã chọn</span></div>
    <div class="grid quiz">${Q.map((q, k) => `<div class="card" data-k="${k}"><div style="font-weight:600;margin-bottom:6px">${k + 1}. ${esc(q.hoi)}</div>${q.chon.map((c, j) => `<button class="opt" data-j="${j}">${'ABCD'[j]}. ${esc(c)}</button>`).join('')}<div class="ex" hidden></div></div>`).join('')}</div>
    <div class="row mt" style="justify-content:center" id="nopw"><button class="btn pri" id="nop">Nộp bài</button></div><div id="kq"></div>`;
    const pick = {};
    let done = false;
    $$('.quiz .card', ov).forEach(card => $$('.opt', card).forEach(b => b.onclick = () => {
      if (done) return;
      pick[card.dataset.k] = +b.dataset.j;
      $$('.opt', card).forEach(x => x.classList.toggle('sel', x === b));
      $('#kp').textContent = `${Object.keys(pick).length}/${Q.length} câu đã chọn`;
    }));
    $('#nop').onclick = () => {
      const left = Q.length - Object.keys(pick).length;
      if (left && !confirm(`Còn ${left} câu chưa chọn. Vẫn nộp bài?`)) return;
      done = true; let ok = 0;
      $$('.quiz .card', ov).forEach(card => {
        const q = Q[card.dataset.k]; const j = pick[card.dataset.k];
        if (j === q.dung) ok++;
        recordAns(q, j === q.dung);
        $$('.opt', card).forEach(x => { x.classList.remove('sel'); if (+x.dataset.j === q.dung) x.classList.add('ok'); else if (+x.dataset.j === j) x.classList.add('no'); });
        const ex = $('.ex', card); ex.hidden = false;
        ex.innerHTML = (j === q.dung ? '✅ ' : j == null ? '⚪ Chưa chọn. ' : '❌ ') + linkCites(esc(q.giai).replace(/&amp;/g, '&')) + ' ' + String(q.muc).split(/,\s*/).map(s => secLink(s.trim())).join(' ');
      });
      const pct = Math.round(ok / Q.length * 100);
      const prev = kt[de];
      const better = !prev || ok / Q.length > prev.bestR;
      kt[de] = { last: `${ok}/${Q.length}`, best: better ? `${ok}/${Q.length}` : prev.best, bestR: better ? ok / Q.length : prev.bestR, at: new Date().toISOString().slice(0, 10) };
      store.set('kt', kt);
      const S = store.get('kts', { p: {}, q: {}, h: [] }); S.h.push({ de, ok, n: Q.length, at: new Date().toISOString().slice(0, 10) }); S.h = S.h.slice(-50); store.set('kts', S);
      $('#nopw').style.display = 'none';
      $('#kq').innerHTML = `<div class="card mt" style="text-align:center"><div style="font-size:42px;font-weight:800;color:${pct >= 80 ? 'var(--g)' : pct >= 50 ? '#b7791f' : 'var(--bad)'}">${ok}/${Q.length}</div><div>${pct >= 80 ? 'Rất tốt, bạn nắm chắc phần này.' : pct >= 50 ? 'Khá ổn, xem lại các câu sai bên trên nhé.' : 'Nên đọc lại đề cương phần này rồi làm lại.'}</div>
        <div class="row" style="justify-content:center;margin-top:12px"><a class="btn pri" href="#/on-tap?xem=kiem-tra&de=${de}&r=${Date.now()}">Làm lại (câu mới)</a><a class="btn" href="#/on-tap?xem=kiem-tra">Xem thống kê theo phần</a></div></div>`;
      $('#kq').scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
  } else if (tab === 'trac-nghiem') {
    const Q = D.tracNghiem.map((q, i) => ({ ...q, i })).sort(() => Math.random() - .5);
    let score = 0, answered = 0;
    ov.innerHTML = `<div class="row" style="margin-bottom:12px"><b id="qs">0/${Q.length} câu · 0 đúng</b><span class="sp"></span><a class="btn sm" href="#/on-tap?xem=trac-nghiem&r=${Date.now()}">Làm lại (xáo câu)</a></div>
    <div class="grid quiz">${Q.map((q, k) => `<div class="card" data-k="${k}"><div style="font-weight:600;margin-bottom:6px">${k + 1}. ${esc(q.hoi)}</div>${q.chon.map((c, j) => `<button class="opt" data-j="${j}">${'ABCD'[j]}. ${esc(c)}</button>`).join('')}<div class="ex" hidden style="margin-top:8px;font-size:14px"></div></div>`).join('')}</div>`;
    $$('.quiz .card', ov).forEach(card => {
      const q = Q[card.dataset.k]; let done = false;
      $$('.opt', card).forEach(b => b.onclick = () => {
        if (done) return; done = true; answered++;
        const j = +b.dataset.j; if (j === q.dung) score++;
        recordAns(D.tracNghiem[q.i], j === q.dung);
        $$('.opt', card).forEach(x => { if (+x.dataset.j === q.dung) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
        const ex = $('.ex', card); ex.hidden = false; ex.innerHTML = (j === q.dung ? '✅ ' : '❌ ') + linkCites(esc(q.giai).replace(/&amp;/g, '&')) + ' ' + q.muc.split(/,\s*/).map(s => secLink(s)).join(' ');
        $('#qs').textContent = `${answered}/${Q.length} câu · ${score} đúng`;
      });
    });
  } else {
    ov.innerHTML = `<input type="search" id="tq" placeholder="Lọc thuật ngữ…" style="width:100%;max-width:420px;margin-bottom:12px"><div class="tbl"><table class="t"><thead><tr><th>Tiếng Việt</th><th>Tiếng Anh</th><th>Giải thích ngắn</th><th>Mục</th></tr></thead><tbody id="tb">${D.thuatNgu.map(t => `<tr><td><b>${t[0]}</b></td><td><i>${t[1]}</i></td><td>${linkCites(t[2])}</td><td>${secLink(t[3], t[3])}</td></tr>`).join('')}</tbody></table></div>`;
    $('#tq').oninput = e => { const q = fold(e.target.value); $$('#tb tr').forEach(tr => tr.style.display = fold(tr.textContent).includes(q) ? '' : 'none'); };
  }
}

/* =========================================================
   RÀ SOÁT
   ========================================================= */
function vReview(app) {
  const done = store.get('rs', {});
  const T = D.taiLieu;
  const lvName = { cao: 'Nên sửa trước bảo vệ', vua: 'Nên sửa', thap: 'Cân nhắc' };
  app.innerHTML = head('Điểm cần rà soát', 'Những chỗ chưa nhất quán trong đề cương cần soát lại trước khi nộp.') +
  `<div class="grid">${D.raSoat.map(i => `<div class="card iss ${done[i.id] ? 'done' : ''}"><div class="lvl ${i.muc}"></div><div>
    <div class="row"><h3 class="mb0">${i.tieuDe}</h3><span class="tag ${i.muc === 'cao' ? 'r' : i.muc === 'vua' ? 'w' : ''}">${lvName[i.muc]}</span><span class="tag">${i.nhom}</span><span class="sp"></span><label style="font-size:13.5px"><input type="checkbox" data-id="${i.id}" ${done[i.id] ? 'checked' : ''}> Đã xử lý</label></div>
    <p style="margin-top:8px;font-size:14.5px">${linkCites(i.noiDung)}</p><div class="note"><b>Gợi ý:</b> ${linkCites(i.goiY)}</div>
    ${i.sec.length ? `<div class="row" style="margin-top:8px">${i.sec.map(s => secLink(s)).join(' ')}</div>` : ''}</div></div>`).join('')}</div>
  <h2 class="mt2">Kiểm tra trích dẫn tự động</h2>
  <div class="grid g2">
    <div class="card"><h3>Trích trong bài nhưng không thấy trong danh mục <span class="tag r">${T.missing.length}</span></h3><table class="t"><tbody>${T.missing.map(m => `<tr><td>${esc(m.cite)}</td><td>${m.sections.map(s => secLink(s, s)).join(' ')}</td></tr>`).join('')}</tbody></table></div>
    <div class="card"><h3>Có trong danh mục nhưng không được trích <span class="tag w">${T.uncited.length}</span></h3><p class="soft" style="font-size:13.5px">Theo APA, danh mục chỉ nên có tài liệu được trích. Một số có thể dành cho phần sau (phụ lục, chương 4–5); nếu không thì nên bỏ.</p><ul style="font-size:13.5px;padding-left:18px">${T.uncited.map(id => `<li><a href="#/ma-tran?r=${id}">${esc(REF[id].authors.split(',')[0])} (${REF[id].year})</a> — ${esc(REF[id].title).slice(0, 80)}</li>`).join('')}</ul></div>
  </div>
  ${T.ambiguous.length ? `<div class="card mt"><h3>Trích dẫn có thể chỉ tới 2 tài liệu</h3><ul style="font-size:14px">${T.ambiguous.map(a => `<li><b>${esc(a.cite)}</b>: ${a.refs.map(esc).join(' | ')}</li>`).join('')}</ul></div>` : ''}
  `;
  $$('input[data-id]', app).forEach(c => c.onchange = () => { const d = store.get('rs', {}); if (c.checked) d[c.dataset.id] = 1; else delete d[c.dataset.id]; store.set('rs', d); vReview(app); renderNav('ra-soat'); });
}

/* =========================================================
   CÂU HỎI HỘI ĐỒNG
   ========================================================= */
function vCouncil(app, params) {
  const H = D.hoiDong; const PB = D.phanBien; const done = store.get('hd', {});
  const items = H.flatMap((g, gi) => g.cau.map((c, ci) => 'c' + gi + '-' + ci).concat(g.pb.map(i => 'p' + i)));
  const nd = items.filter(k => done[k]).length;
  const secs = arr => arr.map(s => secLink(s, s)).join(' ');
  const card = (key, hoi, body, tag) => `<div class="card hq ${done[key] ? 'ok' : ''}" id="hq-${key}"><div class="hqh"><label class="hqd" title="Đánh dấu đã luyện"><input type="checkbox" data-hd="${key}" ${done[key] ? 'checked' : ''}></label><b>${esc(hoi)}</b>${tag ? `<span class="tag">${tag}</span>` : ''}</div>
    <details class="acc"><summary>Gợi ý trả lời</summary><div class="in">${body}</div></details>${noteBox('hd:' + key, 'Hội đồng: ' + hoi)}</div>`;
  app.innerHTML = head('Câu hỏi hội đồng hay hỏi', 'Gợi ý trả lời lấy từ nội dung đề cương 27.12, có số mục để mở đoạn gốc. Tự trả lời thành tiếng trước, rồi mới mở gợi ý; luyện xong thì tick ô vuông.', 'Ôn tập') + `
  <div class="card row" style="margin-bottom:14px"><b>Đã luyện ${nd}/${items.length} câu</b><div class="bar" style="flex:1;min-width:120px"><i style="width:${Math.round(nd / items.length * 100)}%"></i></div><button class="btn pri sm" id="rnd">Hỏi ngẫu nhiên 1 câu</button><button class="btn sm" id="oa">Mở tất cả gợi ý</button>${nd ? '<button class="btn sm" id="hreset">Bỏ đánh dấu tất cả</button>' : ''}</div>
  ${H.map((g, gi) => `<h2 class="mt2">${gi + 1}. ${esc(g.nhom)}</h2>
    ${g.cau.map((c, ci) => card('c' + gi + '-' + ci, c.hoi, `<ul>${c.y.map(y => `<li>${linkCites(esc(y).replace(/&amp;/g, '&'))}</li>`).join('')}</ul><div class="row">${secs(c.muc)}</div>${c.luuY ? `<div class="warnbox">${esc(c.luuY)}</div>` : ''}`)).join('')}
    ${g.pb.map(i => { const q = PB[i]; return q ? card('p' + i, q.hoi, `<p>${linkCites(esc(q.dap).replace(/&amp;/g, '&'))}</p><div class="row">${q.muc.split(/,\s*/).map(s => { const m = s.match(/\d+(\.\d+)+/); return m ? secLink(m[0]) : ''; }).join(' ')}</div>${q.luuY ? `<div class="warnbox">${esc(q.luuY)}</div>` : ''}`, 'phản biện') : ''; }).join('')}`).join('')}`;
  $$('[data-hd]', app).forEach(c => c.onchange = () => { const d = store.get('hd', {}); if (c.checked) d[c.dataset.hd] = 1; else delete d[c.dataset.hd]; store.set('hd', d); rerender(); });
  $('#oa').onclick = () => $$('.hq details.acc', app).forEach(d => d.open = true);
  const hr = $('#hreset'); if (hr) hr.onclick = () => { if (!hr.dataset.sure) { hr.dataset.sure = 1; hr.textContent = 'Bấm lần nữa để bỏ'; return; } store.set('hd', {}); rerender(); };
  const go = k => { const el = $('#hq-' + k); if (!el) return; $$('.hq', app).forEach(x => x.classList.remove('pick')); el.classList.add('pick'); $('details.acc', el).open = false; el.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  $('#rnd').onclick = () => { const left = items.filter(k => !store.get('hd', {})[k]); const pool = left.length ? left : items; go(pool[Math.floor(Math.random() * pool.length)]); };
  const q = params.get('q'); if (q) setTimeout(() => { go(q); const el = $('#hq-' + q); if (el) $('details.acc', el).open = true; }, 30);
}

/* =========================================================
   GHI CHÚ CỦA TÔI
   ========================================================= */
function vNotes(app) {
  const N = Object.entries(store.get('notes', {})).sort((a, b) => (b[1].at || '').localeCompare(a[1].at || ''));
  const M = Object.entries(store.get('mt', {})).filter(([id, n]) => n && n.note && REF[id]);
  app.innerHTML = head('Ghi chú của tôi', 'Tất cả ghi chú bạn viết ở các mục (khái niệm, lý thuyết, phương pháp, đề cương, khóa luận, câu hỏi hội đồng, ma trận). Sửa trực tiếp ở đây hoặc ở trang gốc; mọi ghi chú lưu trên trình duyệt này.', 'Của tôi') + `
  <div class="row" style="margin-bottom:14px"><input type="search" id="nq" placeholder="Lọc ghi chú…" style="flex:1;max-width:420px"><span class="sp"></span><button class="btn sm" id="nexp">Tải ghi chú (.txt)</button><a class="btn sm" href="#/sao-luu">Sao lưu toàn bộ</a></div>
  <div id="nl">${N.length || M.length ? '' : '<div class="empty">Chưa có ghi chú nào. Mở một khái niệm, mục đề cương hay câu hỏi hội đồng rồi bấm "📝 Ghi chú của tôi" để viết.</div>'}
  ${N.map(([k, n]) => `<div class="card nitem"><div class="row"><b>${esc(n.t || k)}</b><span class="sp"></span><span class="soft" style="font-size:12.5px">${esc(n.at || '')}</span>${n.h ? `<a class="btn sm" href="${esc(n.h)}">Mở mục</a>` : ''}</div><textarea data-note="${esc(k)}" data-title="${esc(n.t || k)}" rows="3">${esc(n.v)}</textarea></div>`).join('')}
  ${M.length ? `<h2 class="mt2">Ghi chú trong ma trận tài liệu</h2>${M.map(([id, n]) => { const r = REF[id]; return `<div class="card nitem"><div class="row"><b>${esc(r.authors.split(',')[0])} (${esc(r.year)})</b> <span class="soft">${esc(r.title)}</span><span class="sp"></span><a class="btn sm" href="#/ma-tran?r=${id}">Mở</a></div><p class="mb0" style="white-space:pre-wrap">${esc(n.note)}</p></div>`; }).join('')}` : ''}</div>`;
  $('#nq').oninput = e => { const q = fold(e.target.value); $$('.nitem', app).forEach(c => c.style.display = fold(c.textContent + ' ' + ($('textarea', c) || {}).value).includes(q) ? '' : 'none'); };
  $('#nexp').onclick = () => download('ghi-chu-cua-toi.txt', N.map(([k, n]) => `## ${n.t || k} (${n.at || ''})\n${n.v}\n`).join('\n') + M.map(([id, n]) => `## Ma trận: ${REF[id].authors.split(',')[0]} (${REF[id].year}) ${REF[id].title}\n${n.note}\n`).join('\n'));
}

/* =========================================================
   SAO LƯU
   ========================================================= */
function vBackup(app) {
  const has = k => localStorage.getItem('kl.' + k) != null;
  const L = [['kh', 'Kế hoạch đã sửa trên web (thêm, sửa, xóa việc, đổi tuần) ở Timeline, Tiến độ, Gantt'], ['status', 'Trạng thái từng việc (tick xong, đổi trạng thái)'], ['check', 'Checklist cá nhân'], ['notes', 'Ghi chú của tôi ở các mục'], ['mt', 'Ghi chú, nhóm, mức liên quan, link PDF trong ma trận tài liệu'], ['rs', 'Điểm rà soát đã xử lý'], ['fc', 'Flashcard đã thuộc'], ['kt', 'Điểm bài kiểm tra'], ['kts', 'Thống kê đúng sai theo từng phần'], ['hd', 'Câu hỏi hội đồng đã luyện']];
  app.innerHTML = head('Sao lưu & chuyển máy', 'Mọi thứ bạn nhập hoặc bấm trên web chỉ lưu trong trình duyệt của máy này. Xóa lịch sử duyệt web, dùng tab ẩn danh hoặc đổi máy, đổi trình duyệt là không thấy nữa, nên thỉnh thoảng hãy bấm Xuất để giữ một file sao lưu.', 'Của tôi') + `
  <div class="card"><h3>Dữ liệu đang lưu trên trình duyệt này</h3><ul class="bk">${L.map(x => `<li><span class="tag ${has(x[0]) ? 'g' : ''}">${has(x[0]) ? 'có dữ liệu' : 'trống'}</span> ${x[1]}</li>`).join('')}</ul>
    <div class="row mt"><button class="btn pri" id="ex">Xuất dữ liệu (.json)</button><label class="btn">Nhập dữ liệu từ file<input type="file" id="im" accept=".json" hidden></label></div>
    <p class="soft" style="font-size:13.5px;margin:10px 0 0">Chuyển máy: bấm <b>Xuất</b> ở máy cũ, gửi file sang máy mới, mở web rồi bấm <b>Nhập</b>. Nhập sẽ ghi đè dữ liệu cùng loại trên máy mới.</p></div>
  <div class="card mt"><h3>Khôi phục</h3><div class="row"><button class="btn" id="rkh" ${has('kh') ? '' : 'disabled'}>Khôi phục kế hoạch gốc từ file Excel</button><button class="btn danger" id="rsAll">Xóa hết dữ liệu trên máy này</button></div>
    <p class="soft" style="font-size:13.5px;margin:10px 0 0">Khôi phục kế hoạch gốc sẽ bỏ các việc bạn đã thêm, sửa, xóa trên web (trạng thái tick xong vẫn giữ). Nên Xuất dữ liệu trước khi bấm.</p></div>`;
  $('#ex').onclick = exportAll; $('#im').onchange = e => e.target.files[0] && importAll(e.target.files[0]);
  const two = (b, fn) => b.onclick = () => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Bấm lần nữa để xác nhận'; return; } fn(); };
  two($('#rkh'), () => { localStorage.removeItem('kl.kh'); SIDX = null; toast('Đã khôi phục kế hoạch gốc'); route(); });
  two($('#rsAll'), () => { KEYS.concat(['checkFilter', 'mtView']).forEach(k => localStorage.removeItem('kl.' + k)); toast('Đã xóa dữ liệu trên máy này'); route(); });
}

/* =========================================================
   TÌM KIẾM TOÀN CỤC
   ========================================================= */
let SIDX;
function buildIndex() {
  const L = [];
  const strip = h => String(h).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
  dcParts().forEach(p => [{ num: p.num, title: p.title, html: [].concat(p.intro).join('') }].concat(p.sections).forEach(s => L.push({ k: 'Đề cương · ' + partName(p), t: s.num === 'PL' ? 'Phụ lục' : secName(s) + '. ' + s.title, x: strip([].concat(s.html).join('')), h: `#/de-cuong/${p.num}?muc=${s.num}` })));
  D.khaiNiem.forEach(k => L.push({ k: 'Khái niệm', t: k.ten + ' (' + k.en + ')', x: strip(k.dinhNghia + ' ' + k.giaiDoan.map(g => g[1]).join(' ')), h: '#/kien-thuc/khai-niem?k=' + k.id }));
  D.lyThuyet.forEach(t => L.push({ k: 'Lý thuyết', t: t.ten, x: strip(t.en + ' ' + t.tacGia + ' ' + t.goc.join(' ') + t.apDung.map(a => a[1]).join(' ')), h: '#/kien-thuc/ly-thuyet' }));
  D.phuongPhap.forEach(g => g.items.forEach(m => L.push({ k: 'Phương pháp', t: m.ten, x: strip(m.en + ' ' + m.la + ' ' + m.cach + ' ' + m.apDung), h: '#/kien-thuc/phuong-phap' })));
  D.thuatNgu.forEach(t => L.push({ k: 'Thuật ngữ', t: t[0] + ' – ' + t[1], x: t[2], h: '#/on-tap?xem=thuat-ngu' }));
  D.phanBien.forEach(q => L.push({ k: 'Phản biện', t: q.hoi, x: q.dap, h: '#/on-tap?xem=phan-bien' }));
  REFS.forEach(r => L.push({ k: 'Tài liệu', t: r.authors.split(',')[0] + ' (' + r.year + ') ' + r.title, x: r.authors + ' ' + r.journal, h: '#/ma-tran?r=' + r.id }));
  allTasks().forEach(t => L.push({ k: 'Tiến độ', t: t.name, x: t.desc, h: '#/tien-do' }));
  D.thangDo.forEach(s => s.cau.forEach(c => L.push({ k: 'Thang đo · ' + s.ma, t: c.ma + ' ' + c.cauHoi, x: c.en, h: '#/thang-do' })));
  D.khaoSat.forEach(p => (p.cau || []).forEach(c => L.push({ k: 'Bảng hỏi · ' + p.phan, t: c.ma + ' ' + (c.cauHoi || c.ten), x: (c.luaChon || []).join(' / '), h: '#/thang-do?xem=bang-hoi' })));
  D.raSoat.forEach(i => L.push({ k: 'Rà soát', t: i.tieuDe, x: i.noiDung, h: '#/ra-soat' }));
  D.hoiDong.forEach((g, gi) => g.cau.forEach((c, ci) => L.push({ k: 'Hội đồng', t: c.hoi, x: c.y.join(' '), h: '#/hoi-dong?q=c' + gi + '-' + ci })));
  D.khoaLuan.chuong.forEach(c => L.push({ k: 'Khóa luận', t: (c.so === 'KL' ? '' : 'Chương ' + c.so + ': ') + c.ten, x: c.vaiTro + ' ' + c.muc.map(m => m[1]).join(' ') + ' ' + c.huongDan.join(' '), h: '#/khoa-luan' }));
  Object.entries(store.get('notes', {})).forEach(([k, n]) => L.push({ k: 'Ghi chú của tôi', t: n.t || k, x: n.v, h: '#/ghi-chu' }));
  (store.get('check', []) || []).forEach(c => L.push({ k: 'Checklist', t: c.t, x: c.due || '', h: '#/tien-do?xem=check' }));
  L.forEach(o => { o.ft = fold(o.t); o.fx = fold(o.x); });
  return L;
}
function setupSearch() {
  const inp = $('#q'), box = $('#sres');
  let sel = -1;
  const run = () => {
    const q = fold(inp.value.trim()); if (q.length < 2) { box.innerHTML = ''; return; }
    SIDX = buildIndex();
    const words = q.split(/\s+/);
    const hits = SIDX.map(o => { let s = 0; for (const w of words) { if (o.ft.includes(w)) s += 3; else if (o.fx.includes(w)) s += 1; else return null; } return { o, s }; }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 30);
    box.innerHTML = `<div class="sres">${hits.map(({ o }, i) => { let snip = ''; const p = o.fx.indexOf(words[0]); if (p >= 0) snip = '…' + o.x.slice(Math.max(0, p - 40), p + 90) + '…';
      const href = o.h.startsWith('#/de-cuong') ? o.h + '&tim=' + encodeURIComponent(inp.value.trim()) : o.h;
      return `<a href="${href}" class="${i === sel ? 'on' : ''}"><span class="k">${o.k}</span><div>${esc(o.t)}</div>${snip ? `<small>${esc(snip)}</small>` : ''}</a>`; }).join('') || '<div class="empty">Không tìm thấy</div>'}</div>`;
    $$('a', box).forEach(a => a.onclick = () => { box.innerHTML = ''; inp.blur(); });
  };
  inp.oninput = () => { sel = -1; run(); };
  inp.onkeydown = e => { const as = $$('a', box); if (e.key === 'ArrowDown') { sel = Math.min(as.length - 1, sel + 1); run(); e.preventDefault(); } else if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); run(); e.preventDefault(); } else if (e.key === 'Enter' && as[Math.max(0, sel)]) { location.hash = as[Math.max(0, sel)].getAttribute('href'); box.innerHTML = ''; inp.blur(); } else if (e.key === 'Escape') { box.innerHTML = ''; } };
  document.addEventListener('click', e => { if (!e.target.closest('.search')) box.innerHTML = ''; });
  document.addEventListener('keydown', e => { if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName) && !document.activeElement.isContentEditable) { e.preventDefault(); inp.focus(); } });
}

shell();
route();
})();
