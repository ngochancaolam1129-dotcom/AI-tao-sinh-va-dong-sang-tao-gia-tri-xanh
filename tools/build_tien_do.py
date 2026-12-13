#!/usr/bin/env python3
"""Sinh data/tien-do-ke-hoach.js từ file Excel master plan (sheet MASTER PLAN KHÓA LUẬN).
Chạy: python3 tools/build_tien_do.py "THỦ KHOA KHÓA LUẬN.xlsx"
"""
import json, os, re, sys, openpyxl
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
wb = openpyxl.load_workbook(sys.argv[1], data_only=True)
ws = wb.worksheets[0]
weeks = []
for col in range(5, ws.max_column + 1):
    v = ws.cell(8, col).value
    if v:
        m = re.search(r'\((\d+)/(\d+)-(\d+)/(\d+)\)', str(v))
        d1, m1, d2, m2 = map(int, m.groups())
        y = 2026 if m1 >= 10 else 2027
        weeks.append(dict(col=col, start='%d-%02d-%02d' % (y, m1, d1), end='%d-%02d-%02d' % (y, m2, d2)))
phases, cur = [], None
for r in range(9, ws.max_row + 1):
    a, b, c, d = (ws.cell(r, i).value for i in range(1, 5))
    if a is None and b is None:
        continue
    if b and (c is None and d is None):
        cur = dict(id=str(a), title=str(b).strip(), tasks=[])
        phases.append(cur); continue
    marks, span = [], []
    KIND = {'ABF1C9': 'xong', 'EBD94F': 'dang', 'C0E9F9': 'ke-hoach', 'FFB784': 'moc'}
    for wi, w in enumerate(weeks):
        f = ws.cell(r, w['col']).fill
        rgb = (f.fgColor.rgb or '')[-6:] if f is not None and f.fill_type else ''
        if isinstance(rgb, str) and rgb.upper() in KIND:
            span.append([wi, KIND[rgb.upper()]])
    for w in weeks:
        v = ws.cell(r, w['col']).value
        if v:
            marks.append(dict(label=str(v).strip(), start=w['start'], end=w['end']))
    cur['tasks'].append(dict(id=str(a), name=str(b).strip(), desc=str(c or '').strip(), status=str(d or '').strip(), marks=marks, weeks=span))
out = dict(weeks=[dict(start=w['start'], end=w['end']) for w in weeks], title=ws['E1'].value, source=os.path.basename(sys.argv[1]), phases=phases)
with open(os.path.join(ROOT, 'data', 'tien-do-ke-hoach.js'), 'w', encoding='utf-8') as f:
    f.write('// Sinh từ file master plan (tools/build_tien_do.py). Trạng thái bạn bấm trên web được lưu riêng trong trình duyệt.\n')
    f.write('window.KL = window.KL || {};\nKL.keHoach = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
print(sum(len(p['tasks']) for p in phases), 'tasks')
