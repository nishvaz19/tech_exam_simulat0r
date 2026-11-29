#!/usr/bin/env python3
"""Append the CCDV-P score-report coverage questions (coverage_dev_pro.Q) to the Developer Professional bank. Idempotent."""
import json, re, collections
from pathlib import Path
import coverage_dev_pro as m
path = Path('js/questionBank_claude_developer_professional.js')
t = path.read_text(encoding='utf-8')
s = t.find('[', t.find('const questionBank'))
bank, n = json.JSONDecoder().raw_decode(t[s:])
if any(x[3] in {q['question'] for q in bank} for x in m.Q):
    print('already present; nothing to add'); raise SystemExit
norm = lambda x: re.sub(r'\s+', ' ', re.sub(r'[^a-z0-9 ]+', ' ', x.lower())).strip()
have = {'|'.join(sorted(norm(o) for o in q['options'])) for q in bank}
base = len(bank); new = []; cyc = [1, 3, 0, 2]; dom = collections.OrderedDict()
for i, (d, cat, diff, q, right, wrong, expl) in enumerate(m.Q):
    assert len(wrong) == 3
    p = cyc[i % 4] if (i // 4) % 2 == 0 else cyc[(i + 2) % 4]
    opts = wrong[:]; opts.insert(p, right)
    assert '|'.join(sorted(norm(o) for o in opts)) not in have
    nid = base + 1 + i
    new.append({"id": nid, "difficulty": diff, "category": cat, "question": q, "options": opts, "answer": p, "explanation": expl})
    dom.setdefault(d, []).append(nid)
bank += new
out = t[:s] + json.dumps(bank, indent=2, ensure_ascii=False) + t[s + n:]
out = re.sub(r'\d+ professional-level practice MCQs', f'{len(bank)} professional-level practice MCQs', out, count=1)
path.write_text(out, encoding='utf-8')
print(base, '->', len(bank), {k: (v[0], v[-1]) for k, v in dom.items()}, dict(collections.Counter(q['answer'] for q in new)))
