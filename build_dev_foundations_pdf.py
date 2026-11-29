#!/usr/bin/env python3
"""Rebuild docs/claude_developer_answers.pdf (Developer Foundations answer guide) from the current bank. Run from the project root."""
import re
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether
ROOT = Path(__file__).resolve().parent; DOCS = ROOT / 'docs'
src = (ROOT / 'generate_exam_pdfs.py').read_text(encoding='utf-8')
head = src.split("reports=[]")[0].replace("OUT.mkdir(parents=True, exist_ok=True)", "OUT=Path('/tmp/_dev_f_out'); OUT.mkdir(parents=True, exist_ok=True)")
ns = {'__file__': str(ROOT / 'generate_exam_pdfs.py')}; exec(compile(head, 'gen', 'exec'), ns)
S = ns['styles']; stem = 'claude_developer'
bank = ns['extract_bank']((ROOT / 'js' / f'questionBank_{stem}.js').read_text(encoding='utf-8-sig'))
patterns = len({ns['norm']('; '.join(str(q['options'][i]).strip() for i in ns['answer_indices'](q))) for q in bank})
story = [Paragraph('Claude Developer — Correct Answer Guide', S['DocTitleX']),
         Paragraph(f'{len(bank)} questions • Correct answers only • {patterns} unique answer patterns', S['DocSubX'])]
for n, q in enumerate(bank, 1):
    qt, _, _ = ns['clean_question'](q['question'], stem); idx = ns['answer_indices'](q)
    corr = '; '.join(str(q['options'][i]).strip() for i in idx)
    blk = [Paragraph(f'<b>Q{n}.</b> {escape(qt)}', S['QX']), Paragraph(f'<b>Correct answer:</b> {escape(corr)}', S['CorrectX'])]
    ex = ns['concise_support'](q.get('explanation'), corr)
    if ex: blk.append(Paragraph(f'<b>Explanation:</b> {escape(ex)}', S['SupportX']))
    blk.append(Spacer(1, 4)); story.append(KeepTogether(blk))
SimpleDocTemplate(str(DOCS / f'{stem}_answers.pdf'), pagesize=A4, rightMargin=16*mm, leftMargin=16*mm, topMargin=15*mm, bottomMargin=15*mm).build(story)
print(stem, len(bank), 'questions;', patterns, 'unique answers')
