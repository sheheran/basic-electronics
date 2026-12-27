"""Build only the components handout, using the same renderer as Chapter 1."""
from pathlib import Path
from bs4 import BeautifulSoup
from reportlab.lib.pagesizes import A4
from reportlab.platypus import PageBreak, SimpleDocTemplate, Spacer
from handout_layout import p, body, table, line, muted, styles

root = Path(__file__).resolve().parents[1]
page = BeautifulSoup((root / 'chapters/03/index.html').read_text(encoding='utf-8'), 'html.parser')
output = root / 'handouts/chapter-03.pdf'
output.parent.mkdir(exist_ok=True)
lessons = page.select('section.lesson')
expected = [5,20,25,15,25,10,15,25,10,15,10,45,20,0,0]
minutes = [int(s['data-minutes']) for s in lessons]
if minutes != expected or sum(minutes) != 240 or [s['id'] for s in lessons[:12]] != [
        f's-3-{n}' for n in range(1,13)]:
    raise ValueError('Chapter 3 schedule mismatch')
schedule = [(f'3.{i}' if i <= 12 else '', s.h2.text, minutes[i-1])
            for i, s in enumerate(lessons[:13],1)]
styles['body'].fontSize = 9.6
styles['body'].leading = 12.2
styles['body'].spaceAfter = 5
styles['eq'].leading = 14
story = [p('PRACTICAL ELECTRONICS  /  CHAPTER 03','kicker'),
         p('Electronic components and measurement','title'),
         p('4 hours · Prerequisites: Chapters 1 and 2'),
         p('Teaching schedule','h3'),
         table(['Section','Topic','Minutes'],schedule+[('','Total',sum(minutes))]),
         Spacer(1,8),p('Learning outcomes','h3')]
story.extend(body(str(page.select_one('.intro').decode_contents()).split('</h2>')[1]))
story.append(p('Use only supervised, isolated, low-voltage, current-limited training circuits.','ref'))

continuations = {
    's-3-2': 'fig-2',
    's-3-3': 'Charge, energy and time constant',
    's-3-5': 'LED series current limiting',
    's-3-8': 'Measurement accuracy and resolution',
    's-3-12': 'Measurement worksheet',
}
for lesson in lessons:
    key = lesson['id']
    story.append(PageBreak())
    story.extend([p(lesson.select_one('.section-meta').text,'kicker'),p(lesson.h2.text,'h2')])
    for node in lesson.find_all(recursive=False):
        if node.name == 'h2' or 'section-meta' in node.get('class',[]) or node.has_attr('data-web-only'):
            continue
        if key in continuations and (node.get('id') == continuations[key] or
                                    (node.name == 'h3' and node.text == continuations[key])):
            story.extend([PageBreak(),p(lesson.select_one('.section-meta').text+'  /  CONTINUED','kicker')])
        if node.name == 'table' and node.find('th').text == 'Component / quantity':
            from reportlab.platypus import TableStyle
            worksheet = body(str(node))[0]
            worksheet.setStyle(TableStyle([('TOPPADDING',(0,1),(-1,-1),15),
                                           ('BOTTOMPADDING',(0,1),(-1,-1),15)]))
            story.append(worksheet)
        else:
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
    c.drawString(44,28,'PRACTICAL ELECTRONICS  /  CHAPTER 03')
    c.drawRightString(A4[0]-44,28,str(doc.page))

SimpleDocTemplate(str(output),pagesize=A4,rightMargin=44,leftMargin=44,topMargin=43,
                  bottomMargin=56,title='Practical Electronics – Foundations of DC Electronics',
                  author='Practical Electronics course').build(story,onFirstPage=footer,onLaterPages=footer)
print(output)
