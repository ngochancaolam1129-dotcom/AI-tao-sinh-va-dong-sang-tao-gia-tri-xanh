#!/usr/bin/env python3
"""Tạo lại dữ liệu cho web từ file Word đề cương.

Cách chạy (cần pandoc + python3 có bs4, lxml):
    python3 tools/build_data.py "duong-dan/12.12 - ĐỀ CƯƠNG CHÍNH THỨC.docx"

Script sinh ra:
    data/de-cuong.js   nội dung đề cương, giữ đúng các mục như trong file Word
                       (kèm phần Phụ lục, nếu file Word có)
    data/tai-lieu.js   danh mục tài liệu tham khảo + gợi ý ma trận (từ khóa, nhóm, mức liên quan)
    assets/img/mo-hinh.png, quy-trinh.png  các hình trong file Word (nhận theo chú thích "Hình x.y")

Mã tài liệu (r1, r2...) được giữ nguyên giữa các lần chạy, để ghi chú ma trận trên web không bị lệch.

Phần bạn tự sửa trên web (mức liên quan, link PDF, ghi chú) nằm trong data/ma-tran-ghi-chu.js
nên chạy lại script này KHÔNG làm mất phần đó.
"""
import json, os, re, subprocess, sys, tempfile, shutil, unicodedata
from bs4 import BeautifulSoup

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# ---------- 1. Word -> HTML ----------
docx = sys.argv[1]
tmp = tempfile.mkdtemp()
html_path = os.path.join(tmp, 'd.html')
subprocess.run(['pandoc', docx, '-t', 'html', '--wrap=none', '--extract-media', tmp, '-o', html_path], check=True)
soup = BeautifulSoup(open(html_path, encoding='utf-8').read(), 'lxml')
blocks = [c for c in soup.body.children if getattr(c, 'name', None)]

def htext(el):
    return re.sub(r'\s+', ' ', el.get_text()).strip()

# ---------- Hình trong bài: lấy ảnh đứng ngay trước (hoặc cùng đoạn với) chú thích "Hình x.y" ----------
FIGS = [('mô hình nghiên cứu', 'mo-hinh.png'), ('quy trình nghiên cứu', 'quy-trinh.png')]
os.makedirs(os.path.join(ROOT, 'assets', 'img'), exist_ok=True)

def figure(k):
    """blocks[k] có ảnh -> (html, số đoạn đã dùng làm chú thích phía sau)"""
    el, cap, used = blocks[k], htext(blocks[k]), 0
    if not cap.startswith('Hình') and k + 1 < len(blocks) and htext(blocks[k + 1]).startswith('Hình'):
        cap, used = htext(blocks[k + 1]), 1
    name = next((f for key, f in FIGS if key in cap.lower()), None)
    if not name:
        print('!! hình chưa có tên file:', cap[:80]); return '', used
    src = el.find('img')['src']
    shutil.copy(src if os.path.isabs(src) else os.path.join(tmp, src), os.path.join(ROOT, 'assets', 'img', name))
    return '<figure><img src="assets/img/%s" alt="%s"><figcaption>%s</figcaption></figure>' % (name, cap, cap), used

start = next(k for k, c in enumerate(blocks) if c.name == 'h1' and 'Lý do chọn đề tài' in htext(c))
iref = next(k for k, c in enumerate(blocks) if c.name == 'h1' and 'THAM KHẢO' in htext(c).upper())
iapp = next((k for k, c in enumerate(blocks) if c.name == 'h1' and 'PHỤ LỤC' in htext(c).upper()), len(blocks))

# ---------- 2. Tài liệu tham khảo ----------
def fold(s):
    s = unicodedata.normalize('NFD', s)
    s = ''.join(ch for ch in s if unicodedata.category(ch) != 'Mn')
    return s.replace('đ', 'd').replace('Đ', 'D').lower().replace('’', "'").strip()

refs = []
lang = 'Việt'
for el in blocks[iref + 1:iapp]:
    t = htext(el)
    if not t:
        continue
    if el.find('strong') and len(t) < 40:
        lang = 'Việt' if 'Việt' in t else 'Anh'
        continue
    m = re.match(r'^(.*?)\.?\s*\((\d{4}[a-z]?|n\.d\.)(?:,[^)]*)?\)\.?\s*(.*)$', t)
    if not m:
        print('!! không tách được:', t[:80]); continue
    authors, year, rest = m.group(1).strip(), m.group(2), m.group(3)
    first = authors.split(',')[0].strip()
    # tên tạp chí / nhà xuất bản: phần in nghiêng đầu tiên
    ems = [htext(e) for e in el.find_all('em')]
    title, journal = rest, ''
    if ems:
        e0 = ems[0]
        pos = rest.find(e0)
        if pos > 3:
            title, journal = rest[:pos].strip().rstrip('.'), e0
        else:
            title = e0
            after = rest[pos + len(e0):].strip(' .')
            journal = re.sub(r'https?://\S+', '', after).strip(' .')
    title = re.sub(r'https?://\S+', '', title).strip(' .')
    link = el.find('a')
    url = link['href'] if link and link.get('href') else (re.search(r'https?://\S+', t).group(0) if re.search(r'https?://\S+', t) else '')
    refs.append(dict(id='r%d' % (len(refs) + 1), lang=lang, authors=authors, first=first, year=year,
                     title=re.sub(r"^[\s,]+|[\s,”“]+$", "", title).replace("“", ""), journal=journal, url=url.rstrip('.'), html=el.decode_contents()))

# giữ mã cũ cho tài liệu đã có (khớp theo link/DOI, hoặc theo tác giả đầu + tên bài); tài liệu mới nhận mã mới
def doi(r):
    m = re.search(r'10\.\d{4,}/\S+', r['url'])
    return m.group(0).lower().rstrip('.') if m else (r['url'].rstrip('./') or None)

def tkey(r):
    return (fold(r['authors'].split(',')[0]), re.sub(r'\W+', '', fold(r['title']))[:60])

old_path = os.path.join(ROOT, 'data', 'tai-lieu.js')
if os.path.exists(old_path):
    raw = open(old_path, encoding='utf-8').read()
    old = json.loads(raw[raw.index('KL.taiLieu = ') + len('KL.taiLieu = '):].rstrip().rstrip(';'))
    by_doi = {doi(r): r['id'] for r in old['refs'] if doi(r)}
    by_title = {tkey(r): r['id'] for r in old['refs']}
    # mã đã từng dùng không cấp lại cho tài liệu khác, kể cả khi tài liệu cũ đã bị bỏ
    last = max(old.get('lastId', 0), max(int(r['id'][1:]) for r in old['refs']))
    taken = set()
    for r in refs:
        i = by_doi.get(doi(r)) if doi(r) else None
        i = i or by_title.get(tkey(r))
        if i and i not in taken:
            r['id'] = i
        else:
            last += 1; r['id'] = 'r%d' % last
            print('  tài liệu mới:', r['id'], r['authors'][:50], r['year'])
        taken.add(r['id'])
    for r in old['refs']:
        if r['id'] not in taken:
            print('  đã bỏ:', r['id'], r['authors'][:50], r['year'])
else:
    last = len(refs)

# chỉ mục tra cứu: (họ tác giả đầu, năm) -> ref
idx = {}
for r in refs:
    idx.setdefault((fold(r['first']), r['year']), []).append(r)
    idx.setdefault((fold(r['authors'].rstrip('.')), r['year']), []).append(r)
    if '[@' in r['authors']:  # kênh mạng xã hội: "Tên kênh [@tài khoản]"
        idx.setdefault((fold(r['authors'].split('[@')[0]), r['year']), []).append(r)
# vài cách viết khác nhau giữa trích dẫn và danh mục
ALIAS = {
    'usina-usina-bascones': 'usina-bascones',
    'federal trade commission [ftc]': 'federal trade commission',
    'hair, risher': 'hair',
}

ambiguous = {}

def lookup(name, year):
    n = fold(name).strip(' ,.')
    n = ALIAS.get(n, n)
    ini = re.match(r'^((?:[a-z]\. )+)(?=[a-z]{2})', n)  # "H. Zhao và cộng sự": chữ cái đầu của tên để phân biệt
    if ini:
        n = n[ini.end():]
        last_name = re.split(r' & | va |,', n)[0].strip()
        hit = [r for r in idx.get((last_name, year), []) if fold(r['authors']).startswith(last_name + ', ' + ini.group(1).strip())]
        return hit[0] if hit else None
    cands = [n]
    for sep in [' va cong su', ' và cộng sự', ' & ', ' va ', ' và ', ',']:
        if sep in n:
            cands.append(n.split(sep)[0].strip())
    for c in cands:
        c = ALIAS.get(c, c)
        if (c, year) in idx:
            opts = list({id(r): r for r in idx[(c, year)]}.values())
            if ',' in n.split(' va cong su')[0]:  # "Hair, Black và cộng sự": tác giả thứ hai phải khớp
                sec2 = n.split(' va cong su')[0].split(',')[1].strip()
                opts = [r for r in opts if sec2 in fold(r['authors'])]
                if not opts:
                    return None
            if len(opts) == 1:
                return opts[0]
            # nhiều bài cùng tác giả đầu + năm: dựa vào tác giả thứ hai hoặc "và cộng sự"
            m2 = re.split(r' & | va ', n)
            if len(m2) > 1 and 'cong su' not in n:
                sec = m2[1].strip()
                hit = [r for r in opts if sec and sec in fold(r['authors'])]
                if len(hit) == 1:
                    return hit[0]
            if 'cong su' in n:
                hit = [r for r in opts if r['authors'].count(',') >= 4]
                if len(hit) == 1:
                    return hit[0]
                ambiguous.setdefault('%s, %s' % (name.strip(), year), [r['authors'] for r in opts])
            return opts[0]
    # thử bỏ hậu tố a/b
    for c in cands:
        for (k, y), v in idx.items():
            if k == c and y.rstrip('ab') == year.rstrip('ab'):
                return None  # tồn tại tác giả nhưng sai năm -> báo lỗi
    return None

YEAR = r'(?:\d{4}[a-z]?|n\.d\.)'

def parse_piece(piece):
    """'Chen và cộng sự, 2025' -> [(name, year), ...]"""
    piece = piece.strip()
    m = re.match(r'^(.*?),\s*(' + YEAR + r'(?:\s*,\s*' + YEAR + r')*)\s*$', piece)
    if not m:
        return []
    name = m.group(1)
    if re.search(r'\d', name) or len(name) > 90:
        return []
    return [(name, y.strip()) for y in m.group(2).split(',')]

# ---------- 3. Nội dung: cắt theo đề mục, ghép lại theo 4 chương ----------
NUM = re.compile(r'^(\d+(?:\.\d+)*)\.?\s+(.*)$')

def renumber_09_12(n):
    """(không dùng nữa) số mục bản 12.12 cũ (5 phần) -> số mục bản 09.12 (4 chương)"""
    p = n.split('.')
    head = p[0]
    if head == '1':
        if len(p) == 1: return '1.1'
        if p[1] in ('1', '2'): return '1.1.' + '.'.join(p[1:])
        if p[1] == '3': return '1.5' + ('.' + '.'.join(p[2:]) if len(p) > 2 else '')
    if head == '2':
        return n
    if head == '3':
        if len(p) == 1: return '1'
        mp = {'1': '1.2', '2': '1.2.3', '3': '1.3', '4': '1.4'}
        base = mp[p[1]]
        return base + ('.' + '.'.join(p[2:]) if len(p) > 2 else '')
    if head == '4':
        return '3' + n[1:]
    if head == '5':
        return '4' + n[1:]
    return n

sections = []
cur = None
skip = 0
for k, el in enumerate(blocks[start:iref], start):
    if skip:
        skip -= 1; continue
    if el.name in ('h1', 'h2', 'h3', 'h4', 'h5'):
        t = htext(el)
        m = NUM.match(t)
        if not m:
            continue
        orig, title = m.group(1), m.group(2)
        cur = dict(orig=orig, num=orig, title=title, level=orig.count('.') + 1, html=[], text=[])
        sections.append(cur)
    elif cur is not None:
        h = el.decode() if el.name != 'p' else '<p>' + el.decode_contents() + '</p>'
        if el.find('img'):
            h, skip = figure(k)
        cur['html'].append(h)
        cur['text'].append(htext(el))
for s in sections:
    s['part'] = s['num'].split('.')[0]

def sortkey(s):
    return [int(x) for x in s['num'].split('.')]

body_sections = list(sections)
body_sections.sort(key=sortkey)

# ---------- 4. Trích dẫn trong bài ----------
missing = {}
cites_by_ref = {}
SECTION_KW = {
    '2.3.1': ['tdmt'], '2.3.2': ['video'], '2.3.3': ['gvci'], '2.3.4': ['genz'], '2.3.5': ['tietlo'], '2.3.6': ['gsi'],
    '2.1.1.1': ['video', 'tietlo'], '2.1.1.2': ['niemtin'], '2.1.1.3': ['gvci', 'gsi'], '2.1.2.1': ['video'],
    '2.1.2.2': ['tdmt', 'genz'], '4.2.1': ['tdmt', 'niemtin'], '4.2.2': ['tietlo', 'niemtin'],
    '4.2.3': ['niemtin', 'gvci'], '4.2.4': ['gsi', 'gvci'],
}

def wrap_citations(html, secnum):
    html = html.replace('&amp;', '\u0001')
    res = _wrap(html, secnum)
    return res.replace('\u0001', '&amp;')

def _wrap(html, secnum):
    def repl_paren(m):
        inner = m.group(1)
        if not re.search(r'\d{4}', inner):
            return m.group(0)
        out = []
        for piece in inner.split(';'):
            pairs = parse_piece(piece.replace('\u0001', '&'))
            ids = []
            for name, y in pairs:
                r = lookup(name, y)
                if r:
                    ids.append(r['id']); cites_by_ref.setdefault(r['id'], []).append(secnum)
                else:
                    missing.setdefault('%s, %s' % (name.strip(), y), set()).add(secnum)
            if ids:
                lead = piece[:len(piece) - len(piece.lstrip())]
                out.append(lead + '<span class="cite" data-r="%s">%s</span>' % (' '.join(dict.fromkeys(ids)), piece.strip()))
            else:
                out.append(piece)
        return '(' + ';'.join(out) + ')'
    html = re.sub(r'\(([^()<>]{4,600})\)', repl_paren, html)
    # trích dẫn dạng tường thuật: "Chen và Chang (2012)", "Whitmarsh và O'Neill (2010)"
    def repl_narr(m):
        name, years = m.group(1).replace('\u0001', '&'), m.group(2)
        ids = []
        for y in [x.strip() for x in years.split(',')]:
            nm = name.replace(' và cộng sự', ' và cộng sự')
            r = lookup(nm, y)
            if r is None and ' và ' in nm and 'cộng sự' not in nm:
                r = lookup(nm.split(' và ')[0], y)
            if r is None and ' ' in nm.split(' và ')[0]:
                r = lookup(nm.split(' ', 1)[1], y)
            if r:
                ids.append(r['id']); cites_by_ref.setdefault(r['id'], []).append(secnum)
        if not ids:
            return m.group(0)
        return '<span class="cite" data-r="%s">%s (%s)</span>' % (' '.join(dict.fromkeys(ids)), name, years)
    UP = '[' + ''.join(ch for ch in map(chr, range(65, 0x1EFA)) if ch.isupper() and ch.isalpha()).replace('\\', '') + ']'
    NAME = r"(?:(?:de |van der |Van der )?" + UP + r"[\w'’\-]+(?: (?:de|der|van|Van|von|" + UP + r"[\w'’\-]+))*)"
    pat = r'(?<![\w\-])(' + NAME + r'(?: và cộng sự| (?:và|&|\u0001) ' + NAME + r')?) \((' + YEAR + r'(?:, ' + YEAR + r')*)\)'
    parts = re.split(r'(<[^>]+>)', html)
    for i, p in enumerate(parts):
        if p.startswith('<'):
            continue
        parts[i] = re.sub(pat, repl_narr, p)
    # tránh bọc 2 lần: narrative chỉ chạy trên phần text ngoài thẻ, span đã tạo ở bước trước nằm trong thẻ nên an toàn
    return ''.join(parts)

for s in body_sections:
    s['html'] = wrap_citations('\n'.join(s['html']), s['num'])

# ---------- Phụ lục ----------
phu_luc = []
for el in blocks[iapp + 1:]:
    m = re.match(r'^Phụ lục (\d+)\.?\s+(.*)$', htext(el)) if el.name in ('h1', 'h2') else None
    if m:
        phu_luc.append(dict(num='PL' + m.group(1), title=m.group(2), level=2, html=[]))
    elif phu_luc and (htext(el) or el.find('img')):
        for t in el.find_all('table') + ([el] if el.name == 'table' else []):
            t.attrs = {}
        for c in el.find_all('colgroup'):
            c.decompose()
        for t in el.find_all(['td', 'th', 'tr']):
            t.attrs = {k: v for k, v in t.attrs.items() if k in ('colspan', 'rowspan')}
        h = str(el)
        phu_luc[-1]['html'].append('<div class="tbl">' + h + '</div>' if el.name == 'table' else h)
for s in phu_luc:
    s['html'] = wrap_citations('\n'.join(s['html']), s['num'])

# ---------- 5. Gợi ý ma trận ----------
TITLE_KW = {
    'tdmt': r'fram|gain|loss|message|environmental (?:communication|advert|claim)|green advert|thông điệp|quảng cáo xanh|climate|prospect',
    'video': r'video|tiktok|short-form|reels|generative|ai-generated|aigc|artificial intelligence|\bai\b|chatgpt|virtual influencer|trí tuệ nhân tạo|tạo bởi trí tuệ|do ai',
    'tietlo': r'disclos|label|transparen|tiết lộ|minh bạch|source|authentic',
    'niemtin': r'trust|greenwash|credib|skeptic|niềm tin|tẩy xanh|tin cậy',
    'gvci': r'co-creat|cocreat|value creation|citizenship|participation|engagement|đồng sáng tạo',
    'gsi': r'identity|self-identity|bản sắc',
    'genz': r'gen ?z|generation|young|youth|millennial|thế hệ|giới trẻ',
}
KW_ORDER = ['tdmt', 'video', 'tietlo', 'niemtin', 'gvci', 'gsi', 'genz']
CORE = {  # nguồn thang đo / lý thuyết nền chính được nêu trong bài
    ('mehrabian', '1974'): 'Lý thuyết nền S-O-R', ('entman', '1993'): 'Lý thuyết Đóng khung',
    ('kahneman', '1979'): 'Thuyết Triển vọng (gốc của khung Lợi ích/Mất mát)', ('tajfel', '1979'): 'Thuyết Bản sắc xã hội',
    ('tajfel', '1986'): 'Thuyết Bản sắc xã hội', ('stryker', '2000'): 'Thuyết Bản sắc',
    ('chen', '2010'): 'Nguồn thang đo Niềm tin xanh', ('chen', '2012'): 'Nguồn thang đo Niềm tin xanh',
    ('chen', '2013'): 'Nguồn thang đo Niềm tin xanh (file thang đo)', ('israfilzade', '2026'): 'Nguồn thang đo Niềm tin xanh (file thang đo)',
    ('yi', '2013'): 'Nguồn thang đo Ý định đồng sáng tạo', ('de leeuw', '2015'): 'Nguồn thang đo Ý định đồng sáng tạo',
    ('zhang', '2025'): 'Nguồn thang đo Ý định đồng sáng tạo', ('lu', '2026'): 'Nguồn thang đo Ý định đồng sáng tạo (file thang đo)',
    ('whitmarsh', '2010'): 'Nguồn thang đo Bản sắc xanh', ('barbarossa', '2015'): 'Nguồn thang đo Bản sắc xanh',
    ('neves', '2021'): 'Nguồn thang đo Bản sắc xanh', ('ma', '2026'): 'Nguồn thang đo Bản sắc xanh',
    ('van der werff', '2013b'): 'Nguồn thang đo Bản sắc xanh (file thang đo)', ('becerra', '2023'): 'Nguồn thang đo Bản sắc xanh (file thang đo)',
    ('perdue', '1986'): 'Nguồn câu hỏi kiểm tra thao túng', ('lelo de larrea', '2025'): 'Quy trình xây kịch bản thí nghiệm',
    ('do', '2026a'): 'Thí nghiệm 2x2 Lợi ích/Mất mát tại Việt Nam (đối chiếu cỡ mẫu)',
    ('li', '2025'): 'Thiết kế gần nhất: đóng khung + tiết lộ danh tính AI',
}
GROUPS = ['Lý thuyết nền', 'AI tạo sinh & sự tiết lộ AI', 'Đóng khung thông điệp môi trường', 'Niềm tin xanh & tẩy xanh',
          'Đồng sáng tạo giá trị xanh', 'Bản sắc xanh cá nhân', 'Gen Z, video ngắn & mạng xã hội',
          'Phương pháp & phân tích dữ liệu', 'Bối cảnh, số liệu & báo cáo']
THEORY = r'mehrabian|entman|kahneman|tajfel|stryker|goffman|friestad|vargo|prahalad|donovan|eroglu|jacoby|scheufele|woodworth|bagozzi|ashforth|mannheim|howe|twenge|prensky|gronroos|sparks|cook|levin'

def seckey(x):  # mục phụ lục (PL1...) xếp sau các mục 1–5
    return [99, int(x[2:])] if x.startswith('PL') else [int(i) for i in x.split('.')]

matrix = []
for r in refs:
    secs = cites_by_ref.get(r['id'], [])
    tl = fold(r['title'] + ' ' + r['journal'])
    kw = {}
    for k in KW_ORDER:
        if re.search(TITLE_KW[k], tl):
            kw[k] = 2
    for s in secs:
        for k in SECTION_KW.get(s, []):
            kw.setdefault(k, 1)
    key = (fold(r['first']), r['year'])
    core = CORE.get(key, '')
    chs = [s.split('.')[0] for s in secs]
    only_method = secs and all(c == '5' for c in chs)
    if re.search(THEORY, fold(r['first'])) and (r['year'][:4] < '2005'):
        grp = 'Lý thuyết nền'
    elif core.startswith('Lý thuyết') or core.startswith('Thuyết'):
        grp = 'Lý thuyết nền'
    elif only_method or (secs and chs.count('5') / len(chs) >= .6 and not kw):
        grp = 'Phương pháp & phân tích dữ liệu'
    elif not r['journal'] or re.search(r'report|báo cáo|news|vnexpress|tuổi trẻ|thanh niên|datareportal|statista|decision lab|nielseniq|bộ |diễn đàn', fold(r['authors'] + ' ' + r['title'] + ' ' + r['journal'])) and not any(v == 2 for v in kw.values()):
        grp = 'Bối cảnh, số liệu & báo cáo'
    else:
        strong = [k for k in KW_ORDER if kw.get(k) == 2] or [k for k in KW_ORDER if kw.get(k)]
        pick = {'tietlo': 1, 'video': 1, 'tdmt': 2, 'niemtin': 3, 'gvci': 4, 'gsi': 5, 'genz': 6}
        order = ['tietlo', 'video', 'tdmt', 'niemtin', 'gvci', 'gsi', 'genz']
        # ưu tiên khái niệm "chuyên biệt" hơn
        pref = ['tietlo', 'tdmt', 'niemtin', 'gvci', 'gsi', 'video', 'genz']
        g = next((k for k in pref if k in strong), None)
        grp = GROUPS[pick[g]] if g else ('Phương pháp & phân tích dữ liệu' if chs and chs.count('5') >= len(chs) / 2 else 'Bối cảnh, số liệu & báo cáo')
    nstrong = sum(1 for v in kw.values() if v == 2)
    score = nstrong * 1.2 + sum(1 for v in kw.values() if v == 1) * 0.4 + min(len(secs), 10) * 0.35 \
        + (2.5 if core else 0) + (1 if any(s.startswith('4.2') for s in secs) else 0) \
        + (1 if kw.get('video') == 2 and (kw.get('tdmt') == 2 or kw.get('niemtin') == 2 or kw.get('gvci') == 2) else 0)
    matrix.append(dict(id=r['id'], score=round(score, 2), kw=kw, group=grp, core=core,
                       sections=sorted(set(secs), key=seckey), count=len(secs)))

# chia mức 1–5 theo phân vị điểm
sc = sorted(m['score'] for m in matrix)
def q(p): return sc[min(len(sc) - 1, int(p * len(sc)))]
cut = [q(.2), q(.45), q(.7), q(.88)]
for m in matrix:
    m['level'] = 1 + sum(m['score'] > c for c in cut)
    if m['core']:
        m['level'] = max(m['level'], 4)
    if m['count'] == 0:
        m['level'] = 1

cited_ids = set(cites_by_ref)
uncited = [r['id'] for r in refs if r['id'] not in cited_ids]

# ---------- 6. Ghi file ----------
secmeta = {s['num']: s['title'] for s in body_sections}
parts = []
for s in body_sections:
    if s['level'] == 1:
        parts.append(dict(num=s['num'], title=s['title'], intro=s['html'], sections=[]))
    elif parts:
        parts[-1]['sections'].append(dict(num=s['num'], title=s['title'], level=s['level'], html=s['html']))
out = dict(parts=parts)
if phu_luc:
    out['phuLuc'] = dict(num='PL', title='Phụ lục', intro='', sections=phu_luc)
os.makedirs(os.path.join(ROOT, 'data'), exist_ok=True)
with open(os.path.join(ROOT, 'data', 'de-cuong.js'), 'w', encoding='utf-8') as f:
    f.write('// TỰ SINH bởi tools/build_data.py từ file Word — đừng sửa tay, hãy sửa Word rồi chạy lại script.\n')
    f.write('window.KL = window.KL || {};\nKL.deCuong = ' + json.dumps(out, ensure_ascii=False) + ';\n')
for k, r in enumerate(refs, 1):
    r.pop('first', None)
    r['stt'] = k  # số thứ tự trong danh mục hiện tại (mã id thì giữ nguyên qua các bản)
with open(os.path.join(ROOT, 'data', 'tai-lieu.js'), 'w', encoding='utf-8') as f:
    f.write('// TỰ SINH bởi tools/build_data.py — danh mục tài liệu tham khảo của đề cương và gợi ý ma trận.\n')
    f.write('// Muốn sửa mức liên quan / link PDF / ghi chú: sửa file data/ma-tran-ghi-chu.js (không bị ghi đè).\n')
    f.write('window.KL = window.KL || {};\nKL.taiLieu = ' + json.dumps(dict(refs=refs, lastId=last, matrix=matrix, groups=GROUPS,
            secTitles=secmeta, uncited=uncited,
            ambiguous=[dict(cite=k, refs=v) for k, v in ambiguous.items()],
            missing=sorted([dict(cite=k, sections=sorted(v)) for k, v in missing.items()], key=lambda x: x['cite'])),
            ensure_ascii=False) + ';\n')
print('mơ hồ:', ambiguous)
print('refs', len(refs), 'sections', len(body_sections), 'cited refs', len(cited_ids), 'uncited', len(uncited), 'missing', len(missing))
for k in sorted(missing): print('  thiếu:', k, sorted(missing[k]))
for i in uncited: print('  chưa trích:', next(r['authors'][:50] + ' ' + r['year'] for r in refs if r['id'] == i))
