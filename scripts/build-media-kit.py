#!/usr/bin/env python3
"""Файли для сторінки «Матеріали для медіа»: Word, PDF і архів для кожної мови.

Тексти беруться з src/data/media-kit.json. Запускати вручну після зміни текстів або фото:
    pip install python-docx && CHROME=/шлях/до/chrome python3 scripts/build-media-kit.py
PDF друкує Chrome або Chromium.
"""
import datetime, html, json, os, subprocess, tempfile, zipfile
from pathlib import Path
from docx import Document
from docx.shared import Pt, RGBColor

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/files/media'
PRESS = ROOT / 'public/images/press'
PHOTOS = ['yurii-kamelchuk-portrait.jpg', 'kamelchuk-portrait-square.jpg', 'kamelchuk-portrait-wide.jpg']
NAME = {'uk': 'Юрій Камельчук', 'en': 'Yuriy Kamelchuk'}
TITLE = {
    'short': {'uk': 'Коротка біографія', 'en': 'Short biography'},
    'medium': {'uk': 'Біографія', 'en': 'Biography'},
    'full': {'uk': 'Повне резюме', 'en': 'Full CV'},
}
CAPTIONS = {'uk': 'Як підписати', 'en': 'How to caption'}
kit = json.loads((ROOT / 'src/data/media-kit.json').read_text(encoding='utf-8'))
OUT.mkdir(parents=True, exist_ok=True)
# Однакова дата в архіві й документах, щоб повторний запуск не міняв файли без потреби.
STAMP = (2026, 12, 30, 12, 0, 0)


def docx(path, lang, size, body):
    d = Document()
    d.styles['Normal'].font.name = 'Arial'
    d.styles['Normal'].font.size = Pt(11)
    p = d.core_properties
    p.author, p.title, p.language = NAME[lang], f'{NAME[lang]}. {TITLE[size][lang]}', lang
    p.comments = ''
    p.created = p.modified = datetime.datetime(*STAMP)
    for text, pt in ((NAME[lang], 20), (TITLE[size][lang], 13)):
        r = d.add_paragraph().add_run(text)
        r.bold, r.font.size, r.font.color.rgb = True, Pt(pt), RGBColor(0x23, 0x25, 0x2B)
    if size == 'full':
        for head, lines in body:
            q = d.add_paragraph()
            q.paragraph_format.space_before, q.paragraph_format.space_after = Pt(8), Pt(2)
            q.paragraph_format.keep_with_next = True
            r = q.add_run(head)
            r.bold, r.font.color.rgb = True, RGBColor(0x00, 0x75, 0x6B)
            for line in lines:
                d.add_paragraph(line).paragraph_format.space_after = Pt(2)
    else:
        for line in body:
            d.add_paragraph(line)
    d.add_paragraph('kamelchuk.org')
    d.save(path)


def page(lang, size, body):
    e = html.escape
    if size == 'full':
        inner = '<table>' + ''.join(f'<tr><th>{e(h)}</th><td>{"".join(f"<p>{e(x)}</p>" for x in ls)}</td></tr>' for h, ls in body) + '</table>'
    else:
        inner = ''.join(f'<p>{e(x)}</p>' for x in body)
    return f'''<!doctype html><html lang="{lang}"><meta charset="utf-8"><title>{NAME[lang]}. {TITLE[size][lang]}</title>
<style>@page{{size:A4;margin:20mm}}body{{font:11pt/1.5 Arial,"Liberation Sans",sans-serif;color:#23252b;margin:0}}h1{{font-size:22pt;margin:0}}h2{{font-size:13pt;color:#00756b;margin:2pt 0 12pt}}
p{{margin:0 0 9pt}}th{{text-align:left;vertical-align:top;width:120pt;color:#00756b;padding:6pt 12pt 0 0}}td{{padding-top:6pt}}td p{{margin-bottom:4pt}}tr{{break-inside:avoid}}footer{{margin-top:18pt;color:#5f636d}}</style>
<h1>{NAME[lang]}</h1><h2>{TITLE[size][lang]}</h2>{inner}<footer>kamelchuk.org</footer></html>'''


def pdf(path, markup):
    with tempfile.TemporaryDirectory() as tmp:
        src = Path(tmp) / 'page.html'
        src.write_text(markup, encoding='utf-8')
        subprocess.run([os.environ.get('CHROME', 'google-chrome'), '--headless', '--no-sandbox', '--disable-gpu',
                        '--no-pdf-header-footer', f'--print-to-pdf={path}', src.as_uri()], check=True, capture_output=True)


for lang in ('uk', 'en'):
    files = []
    for size in ('short', 'medium', 'full'):
        body, stem = kit['bio'][size][lang], f'kamelchuk-bio-{size}-{lang}'
        docx(OUT / f'{stem}.docx', lang, size, body)
        pdf(OUT / f'{stem}.pdf', page(lang, size, body))
        files += [OUT / f'{stem}.docx', OUT / f'{stem}.pdf']
    captions = CAPTIONS[lang] + '\n\n' + '\n\n'.join(f"{c[lang]['when']}:\n{c[lang]['text']}" for c in kit['captions']) + '\n'
    with zipfile.ZipFile(OUT / f'kamelchuk-media-kit-{lang}.zip', 'w', zipfile.ZIP_DEFLATED) as z:
        def add(name, data):
            info = zipfile.ZipInfo(name, STAMP)
            info.compress_type, info.external_attr = zipfile.ZIP_DEFLATED, 0o644 << 16
            z.writestr(info, data)
        add(f'captions-{lang}.txt', '\ufeff' + captions)
        for f in files:
            add(f.name, f.read_bytes())
        for name in PHOTOS:
            add(f'photos/{name}', (PRESS / name).read_bytes())
