"""Run with the Chapter 2 Playwright environment and Poppler."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from itertools import product
from math import exp, isclose, pi, sin
from pathlib import Path
import re
from shutil import which
from subprocess import check_output
from threading import Thread

from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
LESSON = ROOT / 'chapters/03/index.html'
PDF = ROOT / 'handouts/chapter-03.pdf'
URL = LESSON.as_uri()


def calculations():
    def check(actual, expected):
        assert isclose(actual, expected, abs_tol=1e-10), (actual, expected)

    check(1000 * .95, 950)
    check(1000 * 1.05, 1050)
    check(12 / 1000, .012)
    check(12**2 / 1000, .144)
    check(.5 * .1, .05)
    check(.5**2 * .1, .025)
    for digits, exponent, expected in [(10,4,100), (47,3,47)]:
        check(digits * 10**exponent / 1000, expected)  # pF to nF
    c = 100e-6
    check(2*c, 200e-6)
    check(1/(1/c+1/c), 50e-6)
    check(c*5, .0005)
    check(c*25/2, .00125)
    check(10000*c, 1)
    check(5/10000, .0005)
    for n, up, down in [(0,0,5),(1,3.16,1.84),(3,4.75,.25),(5,4.97,.03)]:
        check(round(5*(1-exp(-n)),2),up)
        check(round(5*exp(-n),2),down)
    check(.01*.2**2/2, .0002)
    check(1/.01, 100)
    check(.2*.5**2, .05)
    check((5-2)/.01, 300)
    check(round(3000/330,2), 9.09)
    check(round(9000/330,1), 27.3)
    iz = (12-5.1)/1000
    check(iz, .0069)
    check(iz*5.1, .03519)
    check(round(iz**2*1000,4), .0476)
    check(iz-.002, .0049)
    check(5*.6, 3)
    check(.005*4.98+2*.01, .0449)
    lower = 1/(1+1/10)
    check(round(lower,4), .9091)
    check(round(5*lower/(1+lower),3), 2.381)
    assert 950 < 1030-10 < 1030+10 < 1050
    check(2-2,0)
    check(3*2,6)
    check(1/(4*.0005),500)
    for r, i, v in [(1000,.005,5),(100,.02,2)]:
        check(min(5/r,.02), i)
        check(i*r,v)
        assert v*i < .25
    # Additional assessment cases, including the alternative LED resistor.
    check(c*100/2,.005)
    check(47e-6*100000,4.7)
    check(round(100*(1-exp(-1)),1),63.2)
    check(.02*.5**2/2,.0025)
    check(round(3000/470,2),6.38)
    check(round(9000/470,2),19.15)
    check(4*.5,2)
    check(1/(5*.0002),1000)


def print_and_source():
    html = LESSON.read_text(encoding='utf-8')
    src = (ROOT / 'CHAPTER-03.md').read_text(encoding='utf-8')
    lesson = BeautifulSoup(html,'html.parser')
    pages = check_output(['pdftotext',str(PDF),'-'],text=True).strip().split('\f')
    assert len(pages)==22 and all(len(page)>450 for page in pages)
    text = ' '.join(' '.join(pages).split())
    for document in [src,html,text]:
        assert not re.search(r'chatgpt[.]com/library|libfile_|file_id=|account_id=',document,re.I)
    assert not re.search(r'\$\$|\\frac|FIGURE:|<pre>',html)
    assert [a['href'] for a in lesson.select('#references a')] == re.findall(r'https://\S+',src)
    sections = lesson.select('section.lesson')
    minutes = [int(s['data-minutes']) for s in sections]
    assert minutes==[5,20,25,15,25,10,15,25,10,15,10,45,20,0,0] and sum(minutes)==240
    stations = lesson.select('#s-3-12 table')[0].select('tbody tr')
    assert sum(int(row.select('td')[-1].text) for row in stations[:-1])==45
    assert len(lesson.select('.demo'))==5
    assert len(lesson.select('.equation'))==28
    assert len(lesson.select('figure svg[role="img"][aria-label]'))==15
    for n in range(1,16):
        assert f'Figure 3.{n} —' in text
    for n in range(1,13):
        assert f'SECTION 3.{n} ·' in text
    assert 'Measurement worksheet' in pages[17] and '20 mA' in pages[16]
    assert 'Answer key' in pages[-1] and 'Answer key' not in ''.join(pages[:-1])
    for node in lesson.select('.response p'):
        assert node.text in ' '.join(pages[-1].split()), node.text
    def compact(s):
        return ''.join(s.split()).replace('µ','μ')
    for node in lesson.select('section > p:not([data-web-only]), figcaption, section h3, .equation, td, th'):
        assert compact(node.text) in compact(text), node.text
    # Confirm the static scope scales and time base independently of the live view.
    waveform = lesson.select('#fig-14 path')[21]['d']
    points = re.findall(r'[ML]([\d.]+) ([\d.]+)',waveform)
    assert len(points)==201
    for x,y in points:
        expected = 194 - 1.5*39*sin(2*pi*(float(x)-75)/(4*39))
        assert abs(float(y)-expected)<.01


def check_demos(p):
    def result(i):
        return p.inner_text(f'#result-{i}')
    for field in p.locator('.demo input[type=number][required]').all():
        default = field.input_value()
        lo,hi = (field.get_attribute(k) for k in ['min','max'])
        for bad in ['', '0', '-1', '1e309', str(float(hi)+1)]:
            field.fill(bad)
            assert field.get_attribute('aria-invalid')=='true'
            assert 'finite' in p.inner_text('#'+field.get_attribute('aria-describedby'))
        for value in [lo,hi,default]:
            field.fill(value)
            assert field.get_attribute('aria-invalid')=='false'
    assert '950 Ω to 1,050 Ω' in result(1)
    assert p.locator('#d1 option').count()==9 and p.locator('#tol option').count()==8
    assert p.locator('#factor option').count()==12
    p.select_option('#bands','5')
    assert '990 Ω to 1,010 Ω' in result(1)
    p.select_option('#factor','Silver')
    assert '1 Ω ±1%' in result(1)
    p.select_option('#factor','Gold')
    assert '10 Ω ±1%' in result(1)
    for id in ['d1','d2','d3','factor','tol']:
        p.eval_on_selector('#'+id,"e=>{e.selectedIndex=-1;e.dispatchEvent(new Event('input',{bubbles:true}))}")
        assert 'valid colour' in result(1)
        p.select_option('#'+id,index=0)
    for mark,value in zip(['103','472','1001','4R7','R100'],[10000,4700,1000,4.7,.1]):
        p.select_option('#smd',mark)
        for guess,expected in [('', 'positive'),('1','Try'),(str(value),'Correct')]:
            p.fill('#smd-value',guess)
            p.click('#smd-check')
            assert expected in p.inner_text('#smd-status')
    assert p.is_hidden('#play')
    for phase in ['Charge','Discharge']:
        p.select_option('#phase',phase)
        for n in [0,1,3,5]:
            p.eval_on_selector('#elapsed',"(e,n)=>{e.value=n;e.dispatchEvent(new Event('input'))}",n)
            v = 5*exp(-n)
            if phase=='Charge':
                v = 5-v
            assert f'{v:.3f} V' in result(2)
            assert abs(float(p.get_attribute('#cursor','cy')) - (204-36*v)) < 1e-6
    p.fill('#r','100')
    p.fill('#c','47')
    assert '4.7 s' in result(2) and '23.5 s' in result(2)
    p.click('#restart')
    assert '5.000 V' in result(2)
    p.emulate_media(reduced_motion='no-preference')
    p.click('#play')
    p.wait_for_function("document.getElementById('elapsed').valueAsNumber>0.02")
    p.click('#play')
    pause = result(2)
    p.evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))')
    assert result(2)==pause
    p.click('#play')
    p.emulate_media(reduced_motion='reduce')
    p.wait_for_selector('#play',state='hidden')
    assert p.inner_text('#play')=='Play'
    assert '300 Ω' in result(3) and '9.09091 mA' in result(3) and '27.2727 mW' in result(3)
    p.fill('#series','470')
    assert '6.38298 mA' in result(3) and '19.1489 mW' in result(3)
    for v in ['2','1']:
        p.fill('#vs',v)
        assert 'No forward conduction' in result(3) and '0 mW' in result(3)
    for mode,link in product(range(3),repeat=2):
        p.select_option('#function',index=mode)
        p.select_option('#connection',index=link)
        p.click('#measure')
        assert p.inner_text('#lcd') == (['5.00 V','5.00 mA','1.000 kΩ'][mode] if mode==link else 'BLOCKED')
        if (mode,link)==(1,0):
            assert 'short' in result(4) and 'off' in result(4)
    assert '3 div' in result(5) and '4 div' in result(5)
    # Sample every point on each of the 72 plotted traces against the independent scale model.
    p.evaluate("""() => {
      const choose = (id,i) => {
        const el = document.getElementById(id);
        el.selectedIndex=i;
        el.dispatchEvent(new Event('input',{bubbles:true}));
      };
      [1,10].forEach((probe,a)=>{
        choose('probe',a);
        [0.1,0.2,0.5,1,2,5].forEach((v,b)=>{
          choose('vertical',b);
          [0.25,0.5,1].forEach((ms,c)=>{
            choose('horizontal',c);
            [1,-1].forEach((sign,d)=>{
              choose('trigger',d);
              const points = document.querySelector('#scope-screen polyline').points;
              if(points.length!==801) throw Error('trace length');
              for(let i=0;i<801;i++){
                const {x,y} = points.getItem(i);
                const angle = 2*Math.PI*500*(x-40)/40*ms/1000;
                const measured = (180-y)/40*v*probe;
                if(Math.abs(measured-sign*3*Math.sin(angle))>0.0001) throw Error('scope calibration');
              }
              const clipped = document.querySelector('#result-5').innerText.includes('clipped');
              if(clipped !== (4*v*probe < 3)) throw Error('clipping message');
            });
          });
        });
      });
    }""")


def main():
    calculations()
    print_and_source()
    errors=[]
    handler=partial(SimpleHTTPRequestHandler,directory=str(ROOT.parent))
    with sync_playwright() as pw, ThreadingHTTPServer(('127.0.0.1',0),handler) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        browser=pw.chromium.launch(executable_path=which('chromium') or which('google-chrome'))
        p=browser.new_page(reduced_motion='reduce')
        p.set_default_timeout(5000)
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
        url=f'http://127.0.0.1:{server.server_port}/{ROOT.name}/'
        assert p.goto(url).ok
        p.click('a[href="chapters/03/index.html"]')
        assert p.url==url+'chapters/03/index.html'
        p.click('.back a[href="../02/index.html"]')
        p.click('.back a[href="../03/index.html"]')
        assert p.goto(url+'chapters/03/').ok
        assert p.request.get(p.eval_on_selector('.pdf-link','a=>a.href')).body()==PDF.read_bytes()
        assert p.locator('.demo:visible').count()==5
        server.shutdown()
        p.context.set_offline(True)
        p.goto(URL)
        check_demos(p)
        for box in p.locator('.response').all():
            field,button,answer = (box.locator(sel) for sel in ['textarea','button','p'])
            field.fill(' ')
            assert button.is_disabled() and answer.is_hidden()
            field.fill('test')
            button.press('Enter')
            assert answer.is_visible()
            button.click()
            assert answer.is_hidden()
        p.click('#clear')
        assert p.locator('.response button:disabled').count()==10
        for width,height in [(320,640),(390,844),(1366,768),(1920,1080)]:
            p.set_viewport_size(dict(width=width,height=height))
            p.goto('about:blank')
            p.goto(URL)
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
            assert p.evaluate("[...document.querySelectorAll('.screen')].every(e=>e.scrollWidth<=e.clientWidth+1)")
            p.press('#mode','Enter')
            for i in range(15):
                assert p.inner_text('#page-count')==f'{i+1} / 15'
                assert p.locator('.lesson:visible').count()==1
                assert p.locator('.lesson h2:focus').count()==1
                assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'), (width,i)
                p.keyboard.press('ArrowRight')
            p.keyboard.press('ArrowLeft')
            p.click('#prev')
            p.focus('textarea')
            p.keyboard.press('ArrowLeft')
            assert p.inner_text('#page-count')=='13 / 15'
            p.keyboard.press('Escape')
            assert p.locator('#mode:focus').count()==1
        plain=browser.new_page(java_script_enabled=False,offline=True)
        plain.goto(URL)
        assert plain.locator('figure:visible').count()==15
        assert plain.locator('.question:visible').count()==10
        browser.close()
        assert not errors,errors
    print('Chapter 3 checks passed')


if __name__=='__main__':
    main()
