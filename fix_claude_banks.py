#!/usr/bin/env python3
"""Surgical, idempotent audit fixes for the four Claude question banks. Run from the project root.
 1. Remove detected duplicates WITHOUT renumbering (examEngine supports id gaps, so readme id ranges stay valid).
 2. Replace the six generic distractors in CCAR-P 1-50 and CCDV-P 1-60 with scenario-specific ones; clean CCDV-P stems.
 3. Normalise CCDV-P category slugs; fix a casing typo.
 4. Append CCAR-P batch-2 coverage questions (coverage_arch_pro2.py) and CCDV-F score-report questions (coverage_dev_found.py).
Afterwards run build_architect_appendix.py, build_pro_appendix.py and generate_exam_pdfs.py to refresh readmes/PDFs."""
import json, re, collections
from pathlib import Path
import importlib.util
ROOT = Path(__file__).resolve().parent; JS = ROOT / 'js'

def norm(s): return re.sub(r'\s+', ' ', re.sub(r'[^a-z0-9 ]+', ' ', s.lower())).strip()
def optkey(q): return '|'.join(sorted(norm(o) for o in q['options']))
def mod(name):
    sp = importlib.util.spec_from_file_location(name, ROOT / f'{name}.py'); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m

def load(stem):
    p = JS / f'questionBank_{stem}.js'; t = p.read_text(encoding='utf-8')
    s = t.find('[', t.find('const questionBank')); bank, n = json.JSONDecoder().raw_decode(t[s:])
    return p, t, s, n, bank

S = {k: load(k) for k in ['claude_architect', 'claude_architect_professional', 'claude_developer', 'claude_developer_professional']}
bank = {k: v[4] for k, v in S.items()}
log = collections.OrderedDict()

# ---- 1. dedupe (no renumbering) ------------------------------------------------------------------
REMOVE = {'claude_architect': {299: 92, 308: 113, 307: 39, 37: 328, 152: 11, 164: 328, 171: 329, 187: 96, 342: 88},   # paraphrase / option-set twins of 92, 113 and 39
          'claude_developer': {63: 26, 69: 17, 219: 208, 176: 86, 207: 56},               # paraphrase twins of 26 (caching) and 17 (streaming)
          'claude_developer_professional': {65: 'CCAR-F 267', 94: 'CCAR-F 53'}}   # verbatim repeats of Foundations questions
removed = {}
for stem, ids in REMOVE.items():
    before = len(bank[stem]); bank[stem][:] = [q for q in bank[stem] if q['id'] not in ids]; removed[stem] = before - len(bank[stem])
log['removed duplicates'] = removed

# ---- 2/3. MCQ quality: CCAR-P 1-50 ---------------------------------------------------------------
GENERIC = ('Make the entire design autonomous', 'Increase model capacity and assume', 'Solve the symptom locally',
           'Skip instrumentation and accept', 'Retry or repeat the operation without', 'Rely on a prompt-only instruction')
def place(q, wrong):
    a = q['answer']; right = q['options'][a]; opts = list(wrong); opts.insert(a, right); q['options'] = opts

fixed_a = 0
R = mod('mcq_fix_arch_pro').R
for q in bank['claude_architect_professional']:
    if q['id'] in R and any(o.startswith(GENERIC) for o in q['options']):
        wrong, why = R[q['id']]; place(q, wrong); q['explanation'] = why; fixed_a += 1
    q['question'] = q['question'].replace('claude Code', 'Claude Code')
log['CCAR-P generic-distractor questions rewritten'] = fixed_a

fixed_d = 0
RD = mod('mcq_fix_dev_pro').R
OPEN = ['A platform team encounters this situation: ', 'During a production design review, the team observes: ',
        'A delivery team is validating its solution and finds that ', 'In a scenario-based assessment, ',
        'A service owner asks how to handle this case: ']
for q in bank['claude_developer_professional']:
    if q['id'] in RD and any(o.startswith(GENERIC) for o in q['options']):
        clause, wrong, why = RD[q['id']]
        op = next((o for o in OPEN if o in q['question']), OPEN[0])
        q['question'] = f"{op}{clause}. Which implementation decision is most appropriate?"
        place(q, wrong); q['explanation'] = why; fixed_d += 1
    q['category'] = q['category'].replace('security,-safety', 'security-safety').replace('prompt,-context', 'prompt-context')
log['CCDV-P generic-distractor questions rewritten'] = fixed_d

# ---- 4. coverage additions -------------------------------------------------------------------------
allq = {norm(q['question']) for b in bank.values() for q in b}
allo = {optkey(q) for b in bank.values() for q in b}
def append(stem, rows, cyc, with_key=True):
    b = bank[stem]; nid = max(q['id'] for q in b) + 1; added = []; byk = collections.OrderedDict()
    for i, row in enumerate(rows):
        key, cat, diff, qt, right, wrong, expl = row
        if norm(qt) in allq: continue
        assert len(wrong) == 3
        pos = cyc[i % 4] if (i // 4) % 2 == 0 else cyc[(i + 1) % 4]
        opts = list(wrong); opts.insert(pos, right)
        nq = {"id": nid, "difficulty": diff, "category": cat, "question": qt, "options": opts, "answer": pos, "explanation": expl}
        assert optkey(nq) not in allo, qt
        b.append(nq); allq.add(norm(qt)); allo.add(optkey(nq)); byk.setdefault(key, []).append(nid); nid += 1
    return byk

ARCH_KEYS = append('claude_architect_professional', mod('coverage_arch_pro2').Q, [2, 0, 3, 1])
DEV_KEYS = append('claude_developer', mod('coverage_dev_found').Q, [1, 3, 0, 2])
ARCHF_KEYS = append('claude_architect', mod('coverage_arch_found').Q, [3, 1, 0, 2])
DEVP_KEYS = append('claude_developer_professional', mod('coverage_dev_pro_guide').Q, [2, 0, 3, 1])
log['CCDV-P exam-guide ids by domain'] = {k: (v[0], v[-1]) for k, v in DEVP_KEYS.items()}
json.dump({'devp': DEVP_KEYS}, open('/tmp/claude_devp_ids.json', 'w'))
log['CCAR-F exam-guide questions added'] = [(k, v) for k, v in ARCHF_KEYS.items()]
log['CCAR-P batch-2 ids by objective key'] = {k: (v[0], v[-1]) for k, v in ARCH_KEYS.items()}
log['CCDV-F score-report ids by objective key'] = {k: (v[0], v[-1]) for k, v in DEV_KEYS.items()}
json.dump({'arch': ARCH_KEYS, 'dev': DEV_KEYS}, open('/tmp/claude_new_ids.json', 'w'))

# ---- 5. length-matched distractors for the new questions, replacing the first-draft short ones -------
P = mod('mcq_polish_new')
OLD208 = 'What does the context window limit?'
for q in bank['claude_developer']:
    if q['question'] == OLD208:       # near-duplicate of CCDV-F 55; swap for a distinct LLM-fundamentals question
        q['question'] = 'Without a search tool, why might Claude answer incorrectly about news from last week?'
        q['options'][q['answer']] = 'Its knowledge comes from training data with a cutoff date, so recent events need search results or supplied context'
        q['explanation'] = 'Model knowledge stops at its training cutoff. Provide current information through tools or context rather than expecting the model to know it.'
polished = 0
for stem, tbl in (('claude_architect_professional', P.ARCH), ('claude_developer', P.DEV)):
    for q in bank[stem]:
        if q['id'] in tbl and not isinstance(q['answer'], list):
            corr = (P.CORR_ARCH if stem == 'claude_architect_professional' else P.CORR_DEV).get(q['id'])
            if corr: q['options'][q['answer']] = corr
            right = q['options'][q['answer']]; w = list(tbl[q['id']]); w.insert(q['answer'], right)
            if q['options'] != w: q['options'] = w
            polished += 1
for q in bank['claude_developer_professional']:
    c = P.CORR_DEVP.get(q['id'])
    if c and not isinstance(q['answer'], list): q['options'][q['answer']] = c
    wr = P.WRONG_DEVP.get(q['id'])
    if wr and not isinstance(q['answer'], list):
        w = list(wr); w.insert(q['answer'], q['options'][q['answer']]); q['options'] = w
log['new questions with length-matched distractors'] = polished

# ---- write banks, fix headers and hots lists -------------------------------------------------------
for stem, (p, t, s, n, _) in S.items():
    b = bank[stem]
    out = t[:s] + json.dumps(b, indent=2, ensure_ascii=False) + t[s + n:]
    out = re.sub(r'\d+ professional-level practice MCQs', f'{len(b)} professional-level practice MCQs', out, count=1)
    out = re.sub(r'// \d+-question bank\.', f'// {len(b)}-question bank.', out, count=1)
    for rid in REMOVE.get(stem, {}):                      # drop removed ids from any hotsQuestions list
        out = re.sub(rf'\n\s*{rid},? *//[^\n]*', '', out) if 'hotsQuestions' in out else out
    p.write_text(out, encoding='utf-8')
    print(stem, '->', len(b), 'questions')
for k, v in log.items(): print(k, ':', v)
