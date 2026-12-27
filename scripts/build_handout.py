from pathlib import Path
import os
import json, io, re
from bs4 import BeautifulSoup
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether, PageBreak
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from svglib.svglib import svg2rlg
from xml.sax.saxutils import escape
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
font_dir = Path(os.environ.get('DEJAVU_FONT_DIR', '/usr/share/fonts/truetype/dejavu'))
fonts = {'DejaVu':'DejaVuSans.ttf', 'DejaVu-Bold':'DejaVuSans-Bold.ttf',
         'DejaVu-Italic':'DejaVuSans-Oblique.ttf'}
missing = [file for file in fonts.values() if not (font_dir / file).is_file()]
if missing:
 raise SystemExit(f"Missing in {font_dir}: {', '.join(missing)}. See README.md or set DEJAVU_FONT_DIR.")
for name, file in fonts.items():
 pdfmetrics.registerFont(TTFont(name, str(font_dir / file)))
pdfmetrics.registerFontFamily('DejaVu',normal='DejaVu',bold='DejaVu-Bold',italic='DejaVu-Italic',boldItalic='DejaVu-Bold')
ink=colors.HexColor('#14283b'); blue=colors.HexColor('#195f9f'); muted=colors.HexColor('#52677a'); line=colors.HexColor('#dbe4eb'); pale=colors.HexColor('#edf4fa')
styles={
 'title':ParagraphStyle('title',fontName='DejaVu-Bold',fontSize=30,leading=35,textColor=ink,spaceAfter=16),
 'kicker':ParagraphStyle('kicker',fontName='DejaVu-Bold',fontSize=9,leading=12,textColor=blue,spaceAfter=8),
 'h2':ParagraphStyle('h2',fontName='DejaVu-Bold',fontSize=18,leading=23,textColor=ink,spaceAfter=10,keepWithNext=True),
 'h3':ParagraphStyle('h3',fontName='DejaVu-Bold',fontSize=12,leading=15,textColor=ink,spaceBefore=10,spaceAfter=5,keepWithNext=True),
 'body':ParagraphStyle('body',fontName='DejaVu',fontSize=10,leading=14,textColor=ink,spaceAfter=7),
 'eq':ParagraphStyle('eq',fontName='DejaVu-Bold',fontSize=10.5,leading=15,textColor=blue,spaceBefore=4,spaceAfter=4),
 'caption':ParagraphStyle('caption',fontName='DejaVu',fontSize=8.5,leading=11,textColor=muted,alignment=TA_CENTER,spaceAfter=9),
 'ref':ParagraphStyle('ref',fontName='DejaVu',fontSize=8.5,leading=12,textColor=muted,spaceBefore=7,spaceAfter=7),
 'cell':ParagraphStyle('cell',fontName='DejaVu',fontSize=8.6,leading=11,textColor=ink),
 'th':ParagraphStyle('th',fontName='DejaVu-Bold',fontSize=8.6,leading=11,textColor=ink),
}
W=A4[0]-88
story=[]
def p(s,style='body'): return Paragraph(s,styles[style])
def inline(node):
 # Keep supported inline tags and convert entities to text safely
 return ''.join(escape(str(x)) if isinstance(x,str) else '<br/>' if x.name == 'br' else (f'<{x.name}>{inline(x)}</{x.name}>' if x.name in ('b','i','sup','sub','strong','em') else inline(x)) for x in node.children)
def table(head,rows,markup=False):
 n=len(head); widths=[W/n]*n
 if n==2: widths=[W*.32,W*.68]
 if n==3: widths=[W*.22,W*.29,W*.49]
 if head==['Section','Topic','Minutes']: widths=[W*.15,W*.70,W*.15]
 if n==4: widths=[W*.28,W*.18,W*.30,W*.24]
 if n>=7: widths=[W/n]*n
 t=Table([[p(str(x) if markup else escape(str(x)),'th') for x in head]]+[[p(str(x) if markup else escape(str(x)),'cell') for x in row] for row in rows],colWidths=widths,repeatRows=1,hAlign='LEFT');t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),pale),('ROWBACKGROUNDS',(0,1),(-1,-1),[colors.white,colors.HexColor('#f7f9fb')]),('LINEBELOW',(0,0),(-1,0),.8,line),('LINEBELOW',(0,1),(-1,-1),.35,line),('VALIGN',(0,0),(-1,-1),'TOP'),('TOPPADDING',(0,0),(-1,-1),2),('BOTTOMPADDING',(0,0),(-1,-1),2)]));return t
def diagram(node):
 s=node.find('svg'); raw=str(s).replace('viewbox=','viewBox=').replace('Arial, sans-serif','DejaVu'); d=svg2rlg(io.BytesIO(raw.encode()));
 if not d:return []
 maxh=180 if 'Seven logic' in raw else 125
 factor=min((W-12)/d.width,maxh/d.height);d.scale(factor,factor);d.width*=factor;d.height*=factor;d.hAlign='CENTER'; cap=node.find('figcaption');return [KeepTogether([d,p(escape(cap.get_text()) if cap else '', 'caption')])]
def body(html):
 soup=BeautifulSoup(html,'html.parser'); out=[]
 for node in soup.find_all(recursive=False):
  if node.has_attr('data-web-only'):continue
  if node.name=='p':out.append(p(inline(node),'ref' if 'ref' in node.get('class',[]) else 'body'))
  elif node.name=='h3':out.append(p(inline(node),'h3'))
  elif node.name=='div' and 'equation' in node.get('class',[]):
   t=Table([[p(inline(node),'eq')]],colWidths=[W]);t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,-1),pale),('LINEBEFORE',(0,0),(0,0),2,blue),('LEFTPADDING',(0,0),(-1,-1),9),('TOPPADDING',(0,0),(-1,-1),2),('BOTTOMPADDING',(0,0),(-1,-1),2)]));out.extend([t,Spacer(1,6)])
  elif node.name=='table':
   rows=[[inline(x) for x in tr.find_all(['th','td'])] for tr in node.find_all('tr')];out.extend([table(rows[0],rows[1:],markup=True),Spacer(1,8)])
  elif node.name=='figure':out.extend(diagram(node))
  elif node.name=='form':
   for i,(q,opts,a,why) in enumerate(data['questions']):out.append(KeepTogether([p(f'<b>{i+1}. {escape(q)}</b>'),p(' &nbsp; | &nbsp; '.join(f'{chr(65+j)}. {escape(x)}' for j,x in enumerate(opts)))]))
 return out
story += [p('PRACTICAL ELECTRONICS  /  CHAPTER 01','kicker'),p('Basic mathematics<br/>and digital logic','title'),p('Student handout · Foundation level · 4 teaching hours'),p('Understand the numbers, signals and logical decisions behind electronic circuits. This companion contains the core theory, worked examples, diagrams, practical tasks, assessment and reference sheet. Use the web edition for interactive activities.'),Spacer(1,12),p('Teaching schedule','h2'),table(['Section','Topic','Minutes'],timed+[('','Total',minutes)]),Spacer(1,12),p('Learning objectives','h3'),p('Convert units and prefixes; rearrange electrical equations; interpret graphs and trigonometry; distinguish analog and digital signals; convert binary values; use logic gates and truth tables; verify basic control circuits.'),p('All practical work uses isolated, current-limited low-voltage supplies. The assessment may be completed as independent revision.','ref')]
for id,title,mins,html in data['sections']:
 story += [PageBreak(),p(('SECTION '+id+'  /  '+str(mins)+' MIN') if mins else 'CHAPTER RESOURCES','kicker'),p(title,'h2')]+body(html)
def footer(c,d):
 c.setStrokeColor(line);c.line(44,42,A4[0]-44,42);c.setFont('DejaVu',8);c.setFillColor(muted);c.drawString(44,28,'PRACTICAL ELECTRONICS  /  CHAPTER 01');c.drawRightString(A4[0]-44,28,str(d.page))
SimpleDocTemplate(str(out),pagesize=A4,rightMargin=44,leftMargin=44,topMargin=43,bottomMargin=56,title='Practical Electronics – Chapter 1',author='Practical Electronics course').build(story,onFirstPage=footer,onLaterPages=footer)
print(out)
