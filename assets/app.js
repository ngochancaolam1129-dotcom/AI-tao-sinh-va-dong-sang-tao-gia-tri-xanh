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
const KEYS = ['status', 'check', 'mt', 'rs', 'fc', 'kt'];
function exportAll() {
  const o = {}; KEYS.forEach(k => o[k] = store.get(k, null));
  download('khoa-luan-du-lieu-cua-toi.json', JSON.stringify(o, null, 1), 'application/json');
}
function importAll(file) {
  const r = new FileReader();
  r.onload = () => { try { const o = JSON.parse(r.result); KEYS.forEach(k => { if (o[k] != null) store.set(k, o[k]); }); toast('Đã nhập dữ liệu'); route(); } catch (e) { alert('File không đúng định dạng'); } };
  r.readAsText(file);
}
function download(name, text, type) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain' })); a.download = name; a.click();
}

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
  let n = fold(name).replace(/[.,\s]+$/, '');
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
    segs[i] = s.replace(/(^|[^\p{L}\-])((?:de |van der |Van der )?\p{Lu}[\p{L}'’\-]+(?: \p{Lu}[\p{L}'’\-]+)*(?: và cộng sự| (?:và|&amp;|&) \p{Lu}[\p{L}'’\-]+(?: \p{Lu}[\p{L}'’\-]+)*)?) \((\d{4}[a-z]?(?:, \d{4}[a-z]?)*)\)/gu,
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
const allTasks = () => D.keHoach.phases.flatMap(p => p.tasks.map(t => ({ ...t, phase: p })));
const statusOf = t => (store.get('status', {})[t.id]) || t.status || 'Chưa bắt đầu';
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
  ['de-cuong', 'Đề cương (bản 13.12)', 'doc'],
  ['khoa-luan', 'Khóa luận (theo chương)', 'book'],
  ['cham-diem', 'Tỉ trọng & chấm điểm', 'star'],
  ['#Ôn tập'],
  ['on-tap', 'Ôn tập & phản biện', 'star'],
  ['ra-soat', 'Điểm cần rà soát', 'flag']
];
function shell() {
  document.body.innerHTML = `
  <aside class="side" id="side">
    <div class="brand"><b>Khóa luận của Hân</b><span>Thông điệp môi trường trong video ngắn do AI tạo sinh × Gen Z TP.HCM</span></div>
    <div class="search">${icon('search')}<input id="q" type="search" placeholder="Tìm trong toàn bộ web…" autocomplete="off"><div id="sres"></div></div>
    <nav class="nav" id="nav"></nav>
    <div class="foot">Dữ liệu bạn bấm được lưu trên máy này. <a href="#/tien-do?sao-luu">Sao lưu / chuyển máy</a> · <a href="tong-quan.html" target="_blank">Trang tổng quan riêng</a></div>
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
const secLink = (s, label) => `<a class="num" href="#/de-cuong/${s.split('.')[0]}?muc=${s}" title="Mở đoạn gốc trong đề cương">${label || 'Mục ' + s}</a>`;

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
  const views = { '': vHome, 'khoa-luan': vThesis, 'cham-diem': vGrade, 'timeline': vTimeline, 'tien-do': vProgress, 'ma-tran': vMatrix, 'thang-do': vScales, 'on-tap': vStudy, 'ra-soat': vReview };
  if (path.startsWith('kien-thuc')) vKnow(app, path.split('/')[1] || 'ly-thuyet', params);
  else if (path.startsWith('de-cuong')) vOutline(app, path.split('/')[1] || '1', params);
  else if (path.startsWith('noi-dung')) vOutline(app, '1', params);
  else (views[path] || vHome)(app, params);
  if (!params.get('muc') && !params.get('r')) window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);

/* =========================================================
   TỔNG QUAN
   ========================================================= */
function modelSVG() {
  // Vẽ lại theo hình mô hình trong đề cương 13.12 (mục 4.1)
  return `<div class="model"><svg viewBox="0 0 1000 540" role="img" aria-label="Mô hình nghiên cứu (đề cương 13.12, mục 4.1)">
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
  <text x="330" y="282" text-anchor="middle" font-size="17" font-weight="800" fill="#1f7a55">H1</text>
  <text x="676" y="232" text-anchor="middle" font-size="17" font-weight="800" fill="#1f7a55">H3</text>
  <line x1="330" y1="118" x2="330" y2="244" stroke="#c2410c" stroke-width="2" stroke-dasharray="3 4" marker-end="url(#ar2)"/>
  <text x="356" y="186" text-anchor="middle" font-size="17" font-weight="800" fill="#c2410c">H2</text>
  <rect x="568" y="396" width="216" height="70" rx="12" fill="#f1ecfb" stroke="#6b46c1" stroke-width="1.6"/>
  <text x="676" y="437" text-anchor="middle" font-size="15.5" font-weight="700" fill="#6b46c1">Bản Sắc Xanh Cá Nhân</text>
  <line x1="676" y1="394" x2="676" y2="256" stroke="#6b46c1" stroke-width="2" stroke-dasharray="3 4" marker-end="url(#ar3)"/>
  <text x="650" y="334" text-anchor="middle" font-size="17" font-weight="800" fill="#6b46c1">H4</text>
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
  app.innerHTML = `
  <div class="status">
    <a href="#/tien-do"><b>${p.pct}%</b><span>việc đã xong (${p.done}/${p.total})</span><i class="bar"><i style="width:${p.pct}%"></i></i></a>
    ${nextK ? `<a href="#/timeline"><b>${cd(nextK)}</b><span>Khoa: ${esc(nextK.text)}</span></a>` : ''}
    ${nextMine ? `<a href="#/tien-do"><b>${fmtD(nextMine.from).slice(0, 5)}</b><span>${esc(nextMine.text)}</span></a>` : ''}
    <a href="#/ra-soat"><b style="color:var(--bad)">${openIss}</b><span>điểm cần rà soát</span></a>
  </div>
  <div class="row deckbar"><h2 class="mb0">Tổng quan đề tài</h2><span class="soft" style="font-size:13.5px">Tóm gọn đề cương 13.12, trình bày như bản thuyết trình</span><span class="sp"></span><a class="btn pri" href="tong-quan.html?v=${KL_VER}" target="_blank" rel="noopener">${icon('play')} Mở toàn màn hình</a></div>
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
  app.innerHTML = head('Timeline thực hiện khóa luận', `${D.timelineKhoa.tieuDe} của Khoa Quan hệ công chúng – Truyền thông (${D.timelineKhoa.phamVi}), chia theo tuần giống file master plan: W1 (ngày 1–7), W2 (8–14), W3 (15–21), W4 (22 đến cuối tháng).`) + `
  <div class="row" style="margin-bottom:16px"><div class="seg"><button data-m="gop" class="${mode === 'gop' ? 'on' : ''}">Khoa + kế hoạch của tôi</button><button data-m="khoa" class="${mode === 'khoa' ? 'on' : ''}">Chỉ của Khoa</button></div>
  <span class="legend"><span><i style="background:var(--g)"></i>tuần / tháng hiện tại</span><span><i style="background:#c2410c"></i>việc của Khoa</span><span><i style="background:var(--vio)"></i>việc trong master plan</span></span></div>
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
      if (!kd.length && !my.length && !marks.length) return `<div class="wk empty ${now ? 'now' : ''}"><div class="wl">${wk.label}</div><div class="soft">—</div></div>`;
      return `<div class="wk ${now ? 'now' : ''}"><div class="wl">${wk.label}${now ? ' <span class="tag g">tuần này</span>' : ''}</div><div><ul>${kd.map(khoaLi).join('')}
        ${marks.map(x => `<li class="imp"><span class="src v">Mốc</span> <b>${esc(x.mk.label)}</b></li>`).join('')}
        ${my.map(x => `<li><span class="src v">${x.t.id}</span> ${esc(x.t.name)} <span class="k k-${x.k}">${KIND[x.k] || x.k}</span></li>`).join('')}</ul></div></div>`;
    }).join('');
    return `<div class="m ${cls}"><div class="card"><div class="mh"><b>${month(m)}</b>${cls === 'now' ? '<span class="tag g">Bạn đang ở đây</span>' : ''}</div>
      ${undated.length ? `<div class="wk"><div class="wl">Trong tháng</div><div><ul>${undated.map(khoaLi).join('')}</ul></div></div>` : ''}
      ${weeks}</div></div>`; }).join('')}</div>
  <p class="note mt">Nguồn: file "Timeline thực hiện KLTN – 2627" của Khoa và sheet MASTER PLAN trong file Excel. Việc nào của Khoa không ghi ngày cụ thể thì nằm ở dòng "Trong tháng". Muốn sửa: <code>data/timeline-khoa.js</code>, <code>data/tien-do-ke-hoach.js</code>.</p>`;
  $$('.seg button', app).forEach(b => b.onclick = () => location.hash = '#/timeline?xem=' + b.dataset.m);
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
  app.innerHTML = head('Tiến độ của tôi', 'Lấy từ file master plan (THỦ KHOA KHÓA LUẬN.xlsx). Bấm vào nhãn trạng thái để đổi; thay đổi được lưu trên máy này (đường viền tím = khác với file Excel).') + `
  <div class="grid g4">
    <div class="card stat"><div class="n">${p.total}</div><div class="l">tổng số đầu việc</div></div>
    <div class="card stat"><div class="n">${p.done}</div><div class="l">đã hoàn thành</div></div>
    <div class="card stat"><div class="n">${p.doing}</div><div class="l">đang làm / chờ kết quả</div></div>
    <div class="card stat"><div class="n">${p.pct}%</div><div class="l">tỷ lệ hoàn thành</div><div class="bar" style="margin-top:8px"><i style="width:${p.pct}%"></i></div></div>
  </div>
  <div class="tabs mt">${[['ds', 'Danh sách việc'], ['gantt', 'Biểu đồ Gantt'], ['check', 'Checklist của tôi'], ['sao-luu', 'Sao lưu']].map(t => `<a href="#/tien-do?xem=${t[0]}" class="${tab === t[0] || (t[0] === 'sao-luu' && params.has('sao-luu')) ? 'on' : ''}">${t[1]}</a>`).join('')}</div>
  <div id="pv"></div>`;
  const pv = $('#pv');
  if (params.has('sao-luu') || tab === 'sao-luu') {
    pv.innerHTML = `<div class="card"><h3>Sao lưu và chuyển sang máy khác</h3><p>Trạng thái việc, checklist, ghi chú ma trận, điểm rà soát đã xử lý và flashcard đã thuộc đều lưu trong trình duyệt của máy này. Muốn dùng trên máy khác: bấm <b>Xuất</b> ở máy này, rồi <b>Nhập</b> file đó ở máy kia.</p>
      <div class="row"><button class="btn pri" id="ex">Xuất dữ liệu (.json)</button><label class="btn">Nhập dữ liệu<input type="file" id="im" accept=".json" hidden></label><span class="sp"></span><button class="btn" id="rsAll">Xóa hết dữ liệu trên máy này</button></div>
      <p class="note mt">Muốn trạng thái mới trở thành mặc định cho mọi máy, gửi file xuất cho Claude để cập nhật vào data/.</p></div>`;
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
    ${D.keHoach.phases.map(ph => `<tr class="ph"><td class="nm" colspan="${W.length + 1}">${esc(ph.title)}</td></tr>` + ph.tasks.map(t => {
      const map = Object.fromEntries(t.weeks.map(w => [w[0], w[1]]));
      return `<tr><td class="nm" title="${esc(t.name)}">${t.id} · ${esc(t.name)}</td>${W.map((w, i) => `<td class="w ${i === todayIdx ? 'today' : ''}" title="${fmtD(w.start)}–${fmtD(w.end)}">${map[i] ? `<i class="k-${map[i]}"></i>` : ''}</td>`).join('')}</tr>`; }).join('')).join('')}
    </tbody></table></div><p class="note mt">Màu ô lấy đúng theo màu tô trong file Excel. Việc nào trong Excel không tô màu thì Gantt để trống.</p>`;
    return;
  }
  if (tab === 'check') {
    let list = store.get('check', null);
    if (!list) { list = DEFAULT_CHECK.map((c, i) => ({ id: 'd' + i, t: c.t, due: c.due, done: false })); store.set('check', list); }
    const draw = () => {
      const L = store.get('check', []);
      const done = L.filter(x => x.done).length;
      pv.innerHTML = `<div class="card"><div class="row"><h3 class="mb0">Checklist cá nhân</h3><span class="tag g">${done}/${L.length} xong</span><span class="sp"></span><select id="flt"><option value="all">Tất cả</option><option value="open">Chưa xong</option><option value="done">Đã xong</option></select></div>
      <form class="row mt" id="add" style="margin-top:12px"><input type="text" id="nt" placeholder="Thêm việc cần làm…" style="flex:1;min-width:200px" required><input type="date" id="nd"><button class="btn pri">Thêm</button></form>
      <div id="cl" style="margin-top:8px"></div>
      <p class="note mt">Gợi ý ban đầu lấy từ mục Điểm cần rà soát và phần thang đo còn thiếu. Bạn xóa/sửa thoải mái.</p></div>`;
      const f = $('#flt'); f.value = store.get('checkFilter', 'all');
      const show = () => {
        const L2 = store.get('check', []).filter(x => f.value === 'all' || (f.value === 'done' ? x.done : !x.done))
          .sort((a, b) => (a.done - b.done) || (a.due || '9').localeCompare(b.due || '9'));
        $('#cl').innerHTML = L2.map(x => { const d = x.due ? days(parseD(x.due)) : null;
          return `<div class="check ${x.done ? 'done' : ''}" data-id="${x.id}"><input type="checkbox" ${x.done ? 'checked' : ''}><div class="tx" contenteditable="true" spellcheck="false">${esc(x.t)}</div>${x.due ? `<span class="cd ${x.done ? 'done' : d < 0 ? 'soon' : d <= 3 ? 'soon' : ''}">${fmtD(x.due).slice(0, 5)}${!x.done ? (d < 0 ? ' · trễ ' + (-d) + ' ngày' : d === 0 ? ' · hôm nay' : '') : ''}</span>` : ''}<button class="x" title="Xóa">×</button></div>`; }).join('') || '<div class="empty">Trống</div>';
        $$('.check', pv).forEach(row => {
          const id = row.dataset.id; const upd = fn => { const L3 = store.get('check', []); const it = L3.find(z => z.id === id); fn(it, L3); store.set('check', L3); };
          $('input', row).onchange = e => { upd(it => it.done = e.target.checked); draw(); };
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
  pv.innerHTML = `<div class="row" style="margin-bottom:12px"><select id="fs"><option value="">Mọi trạng thái</option>${STATUSES.map(s => `<option>${s}</option>`).join('')}</select><span class="soft" style="font-size:13.5px">Mẹo: bấm vào nhãn trạng thái để chuyển vòng Chưa bắt đầu → Đang thực hiện → Chờ kết quả → Hoàn thành.</span></div>` +
  D.keHoach.phases.map(ph => { const ts = ph.tasks; const dn = ts.filter(t => statusOf(t) === 'Hoàn thành').length;
    return `<div class="phase"><h3>${esc(ph.title)}<span class="tag g">${dn}/${ts.length}</span></h3><div class="bar" style="margin-bottom:8px"><i style="width:${dn / ts.length * 100}%"></i></div><div class="card" style="padding:4px 6px">
    ${ts.map(t => `<div class="task" data-st="${statusOf(t)}"><div class="id">${t.id}</div><div><div class="nm">${esc(t.name)}</div><div class="ds">${esc(t.desc)}</div>${t.marks.length ? `<div class="mk">${t.marks.map(m => `<span class="tag ${parseD(m.end) < TODAY ? '' : 'w'}">${esc(m.label)} · ${fmtD(m.start).slice(0, 5)}–${fmtD(m.end).slice(0, 5)}</span>`).join('')}</div>` : ''}</div>
      <button class="st ${st[t.id] && st[t.id] !== t.status ? 'changed' : ''}" data-id="${t.id}" data-s="${statusOf(t)}" title="Trong Excel: ${esc(t.status)}">${statusOf(t)}</button></div>`).join('')}</div></div>`; }).join('');
  $$('.st', pv).forEach(b => b.onclick = () => {
    const s = store.get('status', {}); const t = allTasks().find(x => x.id === b.dataset.id);
    const next = STATUSES[(STATUSES.indexOf(statusOf(t)) + 1) % STATUSES.length];
    if (next === t.status) delete s[t.id]; else s[t.id] = next;
    store.set('status', s); const y = scrollY; route(); scrollTo(0, y);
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
    </div>`).join('');
    const k = params.get('k'); if (k) setTimeout(() => { const el = $('#kn-' + k); el && el.scrollIntoView({ behavior: 'smooth' }); }, 30);
  } else {
    kv.innerHTML = `<div class="card" style="margin-bottom:16px"><h3>Quy trình tổng thể</h3><div class="row" style="gap:6px;font-size:14px">${['Tổng quan + kế thừa thang đo', 'Làm 4 video dự thảo', 'Phỏng vấn 6–8 chuyên gia', '3 nhóm thảo luận Gen Z', 'Pilot 60–100', 'Thí nghiệm chính thức ≥ 250', 'Làm sạch + kiểm tra thao túng', 'Mô hình đo lường', 'ANOVA (H1, H2) + PLS-SEM (H3, H4)'].map((s, i) => `<span class="tag ${i < 5 ? 'b' : 'g'}" style="font-size:13px">${i + 1}. ${s}</span>`).join('<span class="soft">→</span>')}</div></div>` +
    D.phuongPhap.map(g => `<h2 class="mt2">${g.nhom}</h2>` + g.items.map(m => `<details class="acc" id="pp-${m.id}"><summary>${m.ten}<span class="tag" style="font-weight:500">${m.en}</span></summary><div class="in">
      <div class="row" style="margin-bottom:8px">${m.so.map(s => `<span class="num">${esc(s)}</span>`).join('')}<span class="sp"></span>${secLink(m.sec)}</div>
      <div class="m3"><div class="a"><h4>Là gì</h4>${linkCites(m.la)}</div><div class="b"><h4>Dùng thế nào</h4>${linkCites(m.cach)}</div><div class="c"><h4>Áp dụng trong bài</h4>${linkCites(m.apDung)}</div></div>
      ${extra(m.extra)}</div></details>`).join('')).join('');
  }
}

/* =========================================================
   MA TRẬN NGHIÊN CỨU
   ========================================================= */
const KW = [['tdmt', 'Thông điệp MT / Khung'], ['video', 'Video ngắn do AI'], ['tietlo', 'Sự tiết lộ AI'], ['niemtin', 'Niềm tin vào TĐ xanh'], ['gvci', 'Ý định đồng sáng tạo'], ['gsi', 'Bản sắc xanh'], ['genz', 'Gen Z']];
function vMatrix(app, params) {
  const S = store.get('mtView', { view: 'bang', grp: '', kw: '', lv: '', q: '', sort: 'asc', read: '' });
  const notes = mtNotes();
  app.innerHTML = head('Ma trận nghiên cứu', 'Toàn bộ ' + REFS.length + ' tài liệu trong danh mục tham khảo của đề cương 13.12. Cột từ khóa là các khái niệm của bài. Nhóm chủ đề và mức liên quan (1 = ít nhất, 5 = nhiều nhất) là <b>gợi ý tự động</b> dựa trên tiêu đề bài và chỗ bài được trích; bạn chỉnh lại trực tiếp trong từng dòng.') + `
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
    <p><b>Lưu vĩnh viễn:</b> ghi chú bạn nhập lưu trên máy này. Bấm "Xuất ghi chú" rồi gửi cho Claude (hoặc dán vào <code>data/ma-tran-ghi-chu.js</code>) để thành mặc định.</p></div></details>`;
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
    return `<div class="box"><div><div class="soft" style="font-size:12.5px;margin-bottom:4px">Tài liệu số ${r.id.slice(1)} trong danh mục tài liệu tham khảo (${r.lang === 'Việt' ? 'phần tiếng Việt' : 'phần tiếng Anh'})</div><div style="font-size:14px">${r.html}</div>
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
      return [r.id.slice(1), mucOf(r.id), nhomOf(r.id), r.year, r.authors, r.title, r.journal, ...KW.map(k => m.kw[k[0]] === 2 ? 'x' : m.kw[k[0]] === 1 ? '(x)' : ''), m.count, m.sections.join('; '), m.core, r.url, n.pdf || '', n.doc ? 'x' : '', n.note || ''].map(q).join(','); }));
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
  const tab = params.get('xem') || 'thang';
  app.innerHTML = head('Thang đo & bảng khảo sát', 'Thang đo lấy từ sheet THANG ĐO trong file master plan; quy trình khảo sát theo mục 5.3.5. Phần còn thiếu được đánh dấu <span class="tag w">CẦN BỔ SUNG</span>. Muốn sửa câu chữ: sửa file <code>data/thang-do.js</code> hoặc nhắn Claude.') +
    `<div class="tabs">${[['thang', 'Thang đo (bảng)'], ['xem-thu', 'Xem thử như người trả lời'], ['quy-trinh', 'Trình tự bảng hỏi'], ['so-sanh', 'So sánh với bản cũ']].map(t => `<a href="#/thang-do?xem=${t[0]}" class="${tab === t[0] ? 'on' : ''}">${t[1]}</a>`).join('')}</div><div id="sv"></div>`;
  const sv = $('#sv');
  const badge = s => s.trangThai === 'todo' ? '<span class="tag w">CẦN BỔ SUNG</span>' : '<span class="tag g">Đã có câu hỏi</span>';
  if (tab === 'thang') {
    const LOAI = { GMT: 'BIẾN TRUNG GIAN', GSI: 'BIẾN ĐIỀU TIẾT 2', GVCI: 'BIẾN PHỤ THUỘC', 'MC-KHUNG': 'KIỂM TRA THAO TÚNG', 'MC-AI': 'KIỂM TRA THAO TÚNG', 'DG-VIDEO': 'ĐÁNH GIÁ VIDEO' };
    let q = 0;
    const rows = D.thangDo.map(s => {
      const n = s.cau.length;
      return s.cau.map((c, i) => `<tr class="${c.todo ? 'todo' : c.nhap ? 'nhap' : ''} ${i === 0 ? 'first' : ''}">
        ${i === 0 ? `<td rowspan="${n}" class="lb">${LOAI[s.ma] || s.vaiTro}</td><td rowspan="${n}" class="tn"><b>${esc(s.ten)}</b><div class="en">(${esc(s.en)})</div>${s.trangThai === 'todo' ? '<span class="tag w">CẦN BỔ SUNG</span>' : ''}</td><td rowspan="${n}" class="ng">${linkCites((s.nguonExcel || '').replace(/; /g, '<br>'))}${s.nguonDeCuong && s.nguonDeCuong !== s.nguonExcel ? `<div class="soft" style="margin-top:6px;font-size:12px">Đề cương ghi: ${linkCites(s.nguonDeCuong)}</div>` : ''}</td>` : ''}
        <td class="ma">${c.todo ? '' : `<span class="thu-tu">${++q}</span>`}<b>${c.ma}</b></td>
        <td class="en">${esc(c.en || '')}</td><td>${esc(c.vi || '')}</td><td class="ch">${c.nhap ? '<span class="tag w">NHÁP</span> ' : ''}${esc(c.cauHoi || '')}</td>
        ${i === 0 ? `<td rowspan="${n}" class="soft">${esc(s.ghiChuThay || '')}</td>` : ''}</tr>`).join('');
    }).join('');
    const notes = D.thangDo.filter(s => s.luuY || s.canLam);
    sv.innerHTML = `<div class="note" style="margin-bottom:12px">Bảng trình bày giống sheet <b>THANG ĐO</b> trong file Excel, sắp theo đúng trình tự bảng hỏi ở ${secLink('5.3.5', 'mục 5.3.5')}: xem video → <b>Niềm tin vào thông điệp xanh</b> → <b>Bản sắc xanh cá nhân</b> → <b>Ý định đồng sáng tạo giá trị xanh</b> → <b>kiểm tra thao túng và đánh giá video</b> → nhân khẩu học. Số tròn = thứ tự câu trong bảng hỏi. Thang Likert 5 mức: ${D.likert.map((l, i) => (i + 1) + ' = ' + l).join(' · ')} (Likert, 1932).</div>
    <div class="row" style="margin-bottom:12px"><button class="btn" id="cp">Sao chép cả bảng (dán vào Excel/Google Sheets)</button></div>
    <div class="tbl"><table class="t scale"><thead><tr><th>Loại biến</th><th>Tên thang đo (Eng – Vie)</th><th>Nguồn tham khảo</th><th>Mã hóa</th><th>Biến quan sát (Eng)</th><th>Biến quan sát (Vie)</th><th>Câu hỏi khảo sát</th><th>Thầy edit</th></tr></thead><tbody>${rows}</tbody></table></div>
    ${notes.length ? `<div class="card mt"><h3>Ghi chú cần xử lý</h3>${notes.map(s => `<div style="margin:8px 0"><b>${s.ma}</b>: ${s.luuY ? linkCites(s.luuY) : ''} ${s.canLam ? '<b>Cần làm:</b> ' + linkCites(s.canLam) : ''}</div>`).join('')}</div>` : ''}`;
    $('#cp').onclick = () => { const t = ['Loại biến\tTên thang đo\tNguồn\tMã hóa\tBiến quan sát (Eng)\tBiến quan sát (Vie)\tCâu hỏi khảo sát'].concat(D.thangDo.flatMap(s => s.cau.map(c => [LOAI[s.ma] || s.vaiTro, s.ten + ' (' + s.en + ')', s.nguonExcel, c.ma, c.en || '', c.vi || '', c.cauHoi || ''].join('\t')))).join('\n'); navigator.clipboard.writeText(t).then(() => toast('Đã sao chép, dán vào Excel là ra bảng')); };
  } else if (tab === 'xem-thu') {
    const v = D.videos[Math.floor(Math.random() * 4)];
    sv.innerHTML = `<div class="note" style="margin-bottom:14px">Mô phỏng một lượt trả lời: hệ thống chọn ngẫu nhiên 1 trong 4 video (lần này: <b>${v.ma}</b>). Câu trả lời không được lưu.</div>
      <div class="card" style="max-width:760px"><h3>Xem video</h3><div style="max-width:260px">${`<div class="vids" style="grid-template-columns:1fr"><figure class="${v.nhan ? 'lab' : ''}"><video controls playsinline preload="metadata" src="${v.file}"></video><figcaption><b>${v.ma}</b>Khung ${v.khung}, ${v.nhan ? 'có nhãn AI' : 'không nhãn'}</figcaption></figure></div>`}</div>
      ${['GMT', 'GSI', 'GVCI', 'MC-KHUNG', 'MC-AI', 'DG-VIDEO'].map(ma => { const s = D.thangDo.find(x => x.ma === ma);
        return `<h3 class="mt">${s.ten} ${s.trangThai === 'todo' ? '<span class="tag w">CẦN BỔ SUNG</span>' : ''}</h3>` + s.cau.map(c => `<div class="item ${c.todo ? 'todo' : c.nhap ? 'nhap' : ''}" style="grid-template-columns:60px minmax(0,1fr)"><div class="c">${c.ma}</div><div>${esc(c.cauHoi)}${c.todo ? '' : s.dangCau === 'lua-chon' ? `<div class="lk" style="grid-template-columns:repeat(3,minmax(0,1fr))">${s.luaChon.map(o => `<label><input type="radio" name="${c.ma}"><span>${o}</span></label>`).join('')}</div>` : `<div class="lk">${D.likert.map((l, i) => `<label><input type="radio" name="${c.ma}"><span>${i + 1}<br>${l}</span></label>`).join('')}</div>`}</div></div>`).join(''); }).join('')}</div>`;
  } else if (tab === 'quy-trinh') {
    sv.innerHTML = `<div class="flow">${D.bangHoi.map(b => `<div><div><b>${b.buoc}</b><div class="soft" style="font-size:14px">${linkCites(b.moTa)}</div>${b.cau ? `<ul>${b.cau.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}</div><span class="tag ${b.trangThai === 'ok' ? 'g' : b.trangThai === 'nhap' ? 'b' : 'w'}">${b.trangThai === 'ok' ? 'Đã có' : b.trangThai === 'nhap' ? 'Nháp' : 'Cần bổ sung'}</span></div>`).join('')}</div>
      <div class="card mt"><h3>Kích thích thí nghiệm: 4 video</h3>${videosHTML()}<p class="soft mt" style="font-size:13.5px">Bản minh họa dựng bằng code; giọng đọc tổng hợp miễn phí. Tài khoản @songxanhmoingay là giả định.</p></div>`;
  } else {
    sv.innerHTML = `<p class="note">Bản cũ = sheet THANG ĐO trong file MA TRẬN NGHIÊN CỨU.xlsx (tên đề tài cũ "... tại Việt Nam"). Bản mới = file master plan. So sánh để chốt phiên bản và nguồn.</p>` +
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
  const P = D.deCuong.parts;
  const part = P.find(p => p.num === n) || P[0];
  const idx = P.indexOf(part);
  const hq = params.get('tim') || '';
  const sid = s => 'm-' + s.replace(/\./g, '-');
  const mark = html => { if (!hq) return html; const re = new RegExp('(' + hq.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'); return html.split(/(<[^>]+>)/).map(x => x.startsWith('<') ? x : x.replace(re, '<mark>$1</mark>')).join(''); };
  const intro = [].concat(part.intro).join('');
  const body = (intro ? mark(intro) : '') + part.sections.map(s => {
    const lv = Math.min(5, s.level);
    return `<h${lv} id="${sid(s.num)}">${s.num}. ${esc(s.title)}</h${lv}>${mark([].concat(s.html).join(''))}`;
  }).join('');
  const short = t => t.replace(/, đối tượng và phạm vi nghiên cứu$/, ', phạm vi').replace(/^Cách tiếp cận, phương pháp nghiên cứu$/, 'Phương pháp nghiên cứu');
  app.innerHTML = head('Đề cương', `Nội dung file <b>${esc(D.deCuong.source)}</b>, giữ nguyên các mục như trong file Word. Bấm vào trích dẫn (gạch chân chấm) để xem tài liệu.`, 'Bài làm') + `
  <div class="tabs">${P.map(p => `<a href="#/de-cuong/${p.num}" class="${p === part ? 'on' : ''}">${p.num}. ${esc(short(p.title))}</a>`).join('')}</div>
  <div class="read"><nav class="toc" id="toc"><div class="row" style="padding:4px 8px 8px"><input type="search" id="cq" placeholder="Tìm trong phần này…" value="${esc(hq)}" style="width:100%"></div>
    ${part.sections.map(s => `<a href="#/de-cuong/${part.num}?muc=${s.num}" data-s="${sid(s.num)}" class="l${s.level}">${s.num} ${esc(s.title)}</a>`).join('')}</nav>
  <div><article class="doc"><h1 class="parth" id="top">${part.num}. ${esc(part.title)}</h1>${body}</article>
  <div class="chnav">${idx > 0 ? `<a class="btn" href="#/de-cuong/${P[idx - 1].num}">← Phần ${P[idx - 1].num}</a>` : '<span></span>'}${idx < P.length - 1 ? `<a class="btn pri" href="#/de-cuong/${P[idx + 1].num}">Phần ${P[idx + 1].num}: ${esc(short(P[idx + 1].title))} →</a>` : `<a class="btn" href="#/ma-tran">Tài liệu tham khảo →</a>`}</div></div></div>`;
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
    <div class="row"><span class="chn">Chương ${c.so}</span><h2 class="mb0">${esc(c.ten)}</h2><span class="sp"></span><span class="tag ${c.noiDung ? 'g' : 'w'}">${c.noiDung ? 'Đã có nội dung' : 'Chưa viết'}</span></div>
    <p class="soft" style="margin:8px 0 12px">${esc(c.vaiTro)}</p>
    <div class="tbl"><table class="t"><thead><tr><th style="width:60px">Mục</th><th>Nội dung (theo mẫu của Khoa)</th><th style="width:220px">Lấy từ đề cương</th></tr></thead><tbody>
      ${c.muc.map(m => `<tr><td><b>${m[0]}</b></td><td>${esc(m[1])}</td><td>${m[2].map(dc).join(', ')}</td></tr>`).join('')}</tbody></table></div>
    <details class="acc mt" open><summary>Hướng dẫn viết chương ${c.so}</summary><div class="in"><ul style="margin:0;padding-left:18px">${c.huongDan.map(h => `<li style="margin:5px 0">${esc(h)}</li>`).join('')}</ul></div></details>
    ${c.noiDung ? `<details class="acc mt"><summary>Đọc nội dung chương</summary><div class="in doc">${linkCites(c.noiDung)}</div></details>` : ''}
  </div>`).join('')}</div>
  <p class="note mt">${esc(K.sau)} Nguồn hướng dẫn: file "Phổ biến thực hiện khóa luận tốt nghiệp K29" của Khoa. Tên và mục của chương sửa trong <code>data/tong-quan.js</code>.</p>`;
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
    <p class="soft" style="font-size:13px;margin:10px 0 0">${esc(r.after)}</p></section>`).join('')}
  <p class="note mt"><b>Nguồn.</b> ${esc(C.nguonFile)} ${esc(C.nguonMoTa)} Dòng "Với đề tài của bạn" là gợi ý thêm, không phải quy định của Khoa.</p>`;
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
function vStudy(app, params) {
  const tab = params.get('xem') || 'phan-bien';
  app.innerHTML = head('Ôn tập', 'Luyện để nắm chắc bài: câu hỏi phản biện, bài kiểm tra theo từng phần và bài tổng hợp, flashcard, trắc nghiệm và thuật ngữ. Nội dung cập nhật theo đề cương 13.12.') +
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
    const partsOf = q => [...new Set(String(q.muc).split(/[,;–]\s*/).map(x => x.trim()[0]).filter(Boolean))];
    const pool = p => D.tracNghiem.filter(q => partsOf(q).includes(p));
    const kt = store.get('kt', {});
    const shuffle = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
    const res = k => kt[k] ? `<div class="soft" style="font-size:13px;margin-top:6px">Lần gần nhất: <b>${kt[k].last}</b> · Cao nhất: <b>${kt[k].best}</b></div>` : '<div class="soft" style="font-size:13px;margin-top:6px">Chưa làm</div>';
    if (!de) {
      ov.innerHTML = `<p class="note">Bài kiểm tra lấy câu hỏi từ ngân hàng trắc nghiệm (${D.tracNghiem.length} câu, cập nhật theo đề cương 13.12). Làm hết rồi bấm <b>Nộp bài</b> mới hiện đáp án và giải thích. Điểm lưu trên trình duyệt của bạn.</p>
      <div class="grid g3">${parts.map(p => { const n = pool(p.num).length; return `<a class="card ktc" href="#/on-tap?xem=kiem-tra&de=${p.num}"><div class="tag">Phần ${p.num}</div><h3 style="margin:8px 0 4px">${esc(p.title)}</h3><div class="soft" style="font-size:13.5px">${Math.min(10, n)} câu ngẫu nhiên / ${n} câu trong ngân hàng</div>${res(p.num)}</a>`; }).join('')}
      <a class="card ktc tong" href="#/on-tap?xem=kiem-tra&de=tong"><div class="tag g">Tổng hợp</div><h3 style="margin:8px 0 4px">Bài kiểm tra tổng hợp</h3><div class="soft" style="font-size:13.5px">20 câu trộn đều cả 5 phần</div>${res('tong')}</a></div>`;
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
        $$('.opt', card).forEach(x => { x.classList.remove('sel'); if (+x.dataset.j === q.dung) x.classList.add('ok'); else if (+x.dataset.j === j) x.classList.add('no'); });
        const ex = $('.ex', card); ex.hidden = false;
        ex.innerHTML = (j === q.dung ? '✅ ' : j == null ? '⚪ Chưa chọn. ' : '❌ ') + linkCites(esc(q.giai).replace(/&amp;/g, '&')) + ' ' + String(q.muc).split(/,\s*/).map(s => secLink(s.trim())).join(' ');
      });
      const pct = Math.round(ok / Q.length * 100);
      const prev = kt[de];
      const better = !prev || ok / Q.length > prev.bestR;
      kt[de] = { last: `${ok}/${Q.length}`, best: better ? `${ok}/${Q.length}` : prev.best, bestR: better ? ok / Q.length : prev.bestR, at: new Date().toISOString().slice(0, 10) };
      store.set('kt', kt);
      $('#nopw').style.display = 'none';
      $('#kq').innerHTML = `<div class="card mt" style="text-align:center"><div style="font-size:42px;font-weight:800;color:${pct >= 80 ? 'var(--g)' : pct >= 50 ? '#b7791f' : 'var(--bad)'}">${ok}/${Q.length}</div><div>${pct >= 80 ? 'Rất tốt, bạn nắm chắc phần này.' : pct >= 50 ? 'Khá ổn, xem lại các câu sai bên trên nhé.' : 'Nên đọc lại đề cương phần này rồi làm lại.'}</div>
        <div class="row" style="justify-content:center;margin-top:12px"><a class="btn pri" href="#/on-tap?xem=kiem-tra&de=${de}&r=${Date.now()}">Làm lại (câu mới)</a><a class="btn" href="#/on-tap?xem=kiem-tra">Chọn bài khác</a></div></div>`;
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
  app.innerHTML = head('Điểm cần rà soát', 'Những chỗ chưa nhất quán Claude phát hiện khi đọc đề cương 13.12 và các file Excel. Phần trích dẫn bên dưới được kiểm tra tự động bằng cách so từng trích dẫn trong bài với danh mục tài liệu tham khảo.') +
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
  <p class="note mt">Công cụ tự động có thể bỏ sót các kiểu viết đặc biệt (ví dụ tên tổ chức viết tắt). Hãy xem đây là danh sách để soát lại, không phải kết luận cuối cùng.</p>`;
  $$('input[data-id]', app).forEach(c => c.onchange = () => { const d = store.get('rs', {}); if (c.checked) d[c.dataset.id] = 1; else delete d[c.dataset.id]; store.set('rs', d); vReview(app); renderNav('ra-soat'); });
}

/* =========================================================
   TÌM KIẾM TOÀN CỤC
   ========================================================= */
let SIDX;
function buildIndex() {
  const L = [];
  const strip = h => String(h).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
  D.deCuong.parts.forEach(p => [{ num: p.num, title: p.title, html: [].concat(p.intro).join('') }].concat(p.sections).forEach(s => L.push({ k: 'Đề cương · Phần ' + p.num, t: s.num + '. ' + s.title, x: strip([].concat(s.html).join('')), h: `#/de-cuong/${p.num}?muc=${s.num}` })));
  D.khaiNiem.forEach(k => L.push({ k: 'Khái niệm', t: k.ten + ' (' + k.en + ')', x: strip(k.dinhNghia + ' ' + k.giaiDoan.map(g => g[1]).join(' ')), h: '#/kien-thuc/khai-niem?k=' + k.id }));
  D.lyThuyet.forEach(t => L.push({ k: 'Lý thuyết', t: t.ten, x: strip(t.en + ' ' + t.tacGia + ' ' + t.goc.join(' ') + t.apDung.map(a => a[1]).join(' ')), h: '#/kien-thuc/ly-thuyet' }));
  D.phuongPhap.forEach(g => g.items.forEach(m => L.push({ k: 'Phương pháp', t: m.ten, x: strip(m.en + ' ' + m.la + ' ' + m.cach + ' ' + m.apDung), h: '#/kien-thuc/phuong-phap' })));
  D.thuatNgu.forEach(t => L.push({ k: 'Thuật ngữ', t: t[0] + ' – ' + t[1], x: t[2], h: '#/on-tap?xem=thuat-ngu' }));
  D.phanBien.forEach(q => L.push({ k: 'Phản biện', t: q.hoi, x: q.dap, h: '#/on-tap?xem=phan-bien' }));
  REFS.forEach(r => L.push({ k: 'Tài liệu', t: r.authors.split(',')[0] + ' (' + r.year + ') ' + r.title, x: r.authors + ' ' + r.journal, h: '#/ma-tran?r=' + r.id }));
  allTasks().forEach(t => L.push({ k: 'Tiến độ', t: t.name, x: t.desc, h: '#/tien-do' }));
  D.thangDo.forEach(s => s.cau.forEach(c => L.push({ k: 'Thang đo · ' + s.ma, t: c.ma + ' ' + c.cauHoi, x: c.en, h: '#/thang-do' })));
  D.raSoat.forEach(i => L.push({ k: 'Rà soát', t: i.tieuDe, x: i.noiDung, h: '#/ra-soat' }));
  L.forEach(o => { o.ft = fold(o.t); o.fx = fold(o.x); });
  return L;
}
function setupSearch() {
  const inp = $('#q'), box = $('#sres');
  let sel = -1;
  const run = () => {
    const q = fold(inp.value.trim()); if (q.length < 2) { box.innerHTML = ''; return; }
    SIDX = SIDX || buildIndex();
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
