from pathlib import Path
import json
import re
from bs4 import BeautifulSoup
from reportlab.platypus import SimpleDocTemplate, Spacer, PageBreak
from reportlab.lib.pagesizes import A4
from xml.sax.saxutils import escape
from handout_layout import p, table, body, line, muted

root=Path(__file__).resolve().parents[1]
source=(root/'index.html').read_text(encoding='utf-8')
soup=BeautifulSoup(source,'html.parser')
sections=[]
for section in soup.select('section.lesson'):
 meta=section.select_one('.section-meta').get_text(strip=True)
 match=re.match(r'SECTION (1\.\d+) · (\d+) MIN',meta)
 sid,mins=(match.group(1),int(match.group(2))) if match else (section['id'].removeprefix('s-'),0)
 title=section.h2.get_text(strip=True)
 content=''.join(str(x) for x in section.children if getattr(x,'name',None) and x.name!='h2' and 'section-meta' not in x.get('class',[]))
 sections.append((sid,title,mins,content))
timed = [(sid, title, mins) for sid, title, mins, _ in sections if mins]
minutes = sum(row[2] for row in timed)
if [row[0] for row in timed] != [f'1.{i}' for i in range(1, 12)] or minutes != 240:
 raise ValueError('Expected sections 1.1 through 1.11 totalling 240 minutes')
answers, _ = json.JSONDecoder().raw_decode(source.split("const QUIZ_DATA=", 1)[1].lstrip())
questions=[]
for i,field in enumerate(soup.select('#quiz fieldset')):
 q=re.sub(r'^\d+\.\s*','',field.legend.get_text(strip=True))
 opts=[x.get_text(strip=True) for x in field.select('label.option')]
 questions.append((q,opts,*answers[i]))
data={'sections':sections,'questions':questions}
out=root/'handouts/chapter-01.pdf'
out.parent.mkdir(exist_ok=True)
story=[]
story += [p('PRACTICAL ELECTRONICS  /  CHAPTER 01','kicker'),p('Basic mathematics<br/>and digital logic','title'),p('Student handout · Foundation level · 4 teaching hours'),p('Understand the numbers, signals and logical decisions behind electronic circuits. This companion contains the core theory, worked examples, diagrams, practical tasks, assessment and reference sheet. Use the web edition for interactive activities.'),Spacer(1,12),p('Teaching schedule','h2'),table(['Section','Topic','Minutes'],timed+[('','Total',minutes)]),Spacer(1,12),p('Learning objectives','h3'),p('Convert units and prefixes; rearrange electrical equations; interpret graphs and trigonometry; distinguish analog and digital signals; convert binary values; use logic gates and truth tables; verify basic control circuits.'),p(escape(soup.select_one('#lab-safety').get_text(strip=True)) + ' The assessment may be completed as independent revision.','ref')]
for id,title,mins,html in data['sections']:
 story += [PageBreak(),p(('SECTION '+id+'  /  '+str(mins)+' MIN') if mins else 'CHAPTER RESOURCES','kicker'),p(title,'h2')]+body(html, questions)
def footer(c,d):
 c.setStrokeColor(line);c.line(44,42,A4[0]-44,42);c.setFont('DejaVu',8);c.setFillColor(muted);c.drawString(44,28,'PRACTICAL ELECTRONICS  /  CHAPTER 01');c.drawRightString(A4[0]-44,28,str(d.page))
SimpleDocTemplate(str(out),pagesize=A4,rightMargin=44,leftMargin=44,topMargin=43,bottomMargin=56,title='Practical Electronics – Chapter 1',author='Practical Electronics course').build(story,onFirstPage=footer,onLaterPages=footer)
print(out)
