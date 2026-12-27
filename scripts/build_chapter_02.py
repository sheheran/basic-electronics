"""Build only the DC handout, using the same renderer as Chapter 1."""
from pathlib import Path
from bs4 import BeautifulSoup
from reportlab.lib.pagesizes import A4
from reportlab.platypus import PageBreak, SimpleDocTemplate, Spacer
from handout_layout import p, body, table, line, muted, styles

root = Path(__file__).resolve().parents[1]
page = BeautifulSoup((root / 'chapters/02/index.html').read_text(encoding='utf-8'), 'html.parser')
output = root / 'handouts/chapter-02.pdf'
output.parent.mkdir(exist_ok=True)
lessons = page.select('section.lesson')
expected = [5,10,20,10,20,20,15,15,20,25,20,25,15,15,30,35,0,0]
minutes = [int(s['data-minutes']) for s in lessons]
if minutes != expected or sum(minutes) != 300 or [s['id'] for s in lessons[:14]] != [
        f's-2-{n}' for n in range(1,15)]:
    raise ValueError('Chapter 2 schedule mismatch')
schedule = [(f'2.{i}' if i <= 14 else '', s.h2.text, minutes[i-1])
            for i, s in enumerate(lessons[:16],1)]
styles['body'].fontSize = 9.6
styles['body'].leading = 12.2
styles['body'].spaceAfter = 5
styles['eq'].leading = 14
story = [p('PRACTICAL ELECTRONICS  /  CHAPTER 02','kicker'),
         p('Foundations of DC electronics','title'),
         p('5 hours · Prerequisite: Chapter 1, Basic Mathematics and Digital Logic'),
         p('Teaching schedule','h3'),
         table(['Section','Topic','Minutes'],schedule+[('','Total',sum(minutes))]),
         Spacer(1,8),p('Learning outcomes','h3')]
story.extend(body(str(page.select_one('.intro').decode_contents()).split('</h2>')[1]))
story.append(p('Use only supervised, isolated, low-voltage, current-limited training circuits.','ref'))

for lesson in lessons:
    key = lesson['id']
    for figure in lesson.select('figure'):
        heights = {'fig-2': 110, 'fig-0': 155, 'fig-9': 119, 'fig-10': 119,
                   'fig-13': 112, 'fig-14': 119}
        figure['data-print-height'] = str(heights.get(figure['id'], 150))
    if key != 's-2-2':
        story.append(PageBreak())
    else:
        story.append(Spacer(1,20))
    story.extend([p(lesson.select_one('.section-meta').text,'kicker'),p(lesson.h2.text,'h2')])
    for node in lesson.find_all(recursive=False):
        if node.name == 'h2' or 'section-meta' in node.get('class',[]) or node.has_attr('data-web-only'):
            continue
        if node.name == 'h3' and node.text in ('Loaded voltage divider','Worked example B — Two-loop network'):
            story.extend([PageBreak(),p(lesson.select_one('.section-meta').text+'  /  CONTINUED','kicker')])
        story.extend(body(str(node)))
        if 'question' in node.get('class',[]):
            story.append(Spacer(1,18))

story.extend([PageBreak(),p('INSTRUCTOR  /  ASSESSMENT','kicker'),p('Answer key','h2'),
              p('Two marks per question. Award one for the method or principle and one for the complete result with units or explanation.')])
answers = [node.text for node in page.select('.response p[id]')]
if len(answers) != 10:
    raise ValueError('Expected ten assessment answers')
story.append(table(['Q','Answer'], list(enumerate(answers,1))))

def footer(c, doc):
    c.setStrokeColor(line)
    c.line(44,42,A4[0]-44,42)
    c.setFont('DejaVu',8)
    c.setFillColor(muted)
    c.drawString(44,28,'PRACTICAL ELECTRONICS  /  CHAPTER 02')
    c.drawRightString(A4[0]-44,28,str(doc.page))

SimpleDocTemplate(str(output),pagesize=A4,rightMargin=44,leftMargin=44,topMargin=43,
                  bottomMargin=56,title='Practical Electronics – Foundations of DC Electronics',
                  author='Practical Electronics course').build(story,onFirstPage=footer,onLaterPages=footer)
print(output)
