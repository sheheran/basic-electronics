"""Run with the same Python, Chromium and Poppler setup as check_chapter.py."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from math import isclose
from pathlib import Path
import re
from shutil import which
from subprocess import check_output
from threading import Thread

from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
LESSON = ROOT / 'chapters/02/index.html'
PDF = ROOT / 'handouts/chapter-02.pdf'
URL = LESSON.as_uri()


def calculations():
    def check(x, y):
        assert isclose(x, y, rel_tol=1e-9, abs_tol=1e-10), (x, y)

    def parallel(a, b):
        return 1 / (1/a + 1/b)

    # Independent evaluations in V, A, ohms and W unless noted.
    check(12 - 4, 8)
    check(4 - 12, -8)
    check(.5 * 20, 10)
    for ma in range(0, 11, 2):
        check(ma / 1000 * 1000, ma)
    check(round(24000/2200, 2), 10.91)
    check(12/.05, 240)
    check(24*.75, 18)
    check(18*8, 144)
    check(144/1000, .144)
    check(.05**2*240, .6)
    check(sum([.8,.4,.3]), 1.5)
    check(24*1.5, 36)
    check(24*2, 48)
    i = 12/3000
    check(i, .004)
    for r, v, power in [(1000,4,.016), (2000,8,.032)]:
        check(i*r, v)
        check(i*i*r, power)
    check(.016+.032, 12*i)
    check(round(parallel(1000,2000),2), 666.67)
    check(12/1000 + 12/2000, .018)
    check(12/(1000 + parallel(2000,2000)), .006)
    check(6/2000, .003)
    check(12*.006, 6*.006 + 2*6*.003)
    check(12*1000/4000, 3)
    check(.003**2*3000, .027)
    check(.003**2*1000, .009)
    check(parallel(3000,1000), 750)
    check(round(12*parallel(1000,1000)/3500,3), 1.714)
    check(.030 * parallel(1000,2000), 20)
    check(20/1000, .02)
    check(20/2000, .01)
    check(2.4+.6-1.8, 1.2)
    va = (12/2000 + 6/2000)/(2/2000+1/1000)
    check(va, 4.5)
    check((12-va)/2000, .00375)
    check((6-va)/2000, .00075)
    check(.00375+.00075, va/1000)
    check(18/6000, .003)
    check(18 - .003*2000 - .003*4000, 0)
    # Mesh solution cross-checked using node voltage, including the absorbing 6 V rail.
    mid = (12+6)/(1+1+.5)
    a, b, c = 12-mid, mid-6, mid/2
    for x,y in zip([mid,a,b,c],[7.2,4.8,1.2,3.6]):
        check(x,y)
    check(a-b,c)
    check(3*a-2*b,12)
    check(-2*a+3*b,-6)
    check(12*a, a*a+b*b+2*c*c+6*b)
    check(12/12.5,.96)
    check(12/.5,24)
    check(.96*12,11.52)
    check(2*(.15+.15),.6)
    check(24-.6,23.4)
    check(2*.6,1.2)
    check(100*.6/24,2.5)
    check(.4/2,.2)
    check(.4*2,.8)
    # Laboratory, including loaded output and the maximum nominal supply demand.
    check(5/1000,.005)
    check(25/1000,.025)
    check(round(5000/3000,3),1.667)
    check(round(5*2/3,3),3.333)
    check(5/2000,.0025)
    check(5/parallel(1000,2000),.0075)
    check(5*parallel(1000,1000)/2500,1)
    # Questions 2 to 10.
    check(12000/1500,8)
    check(24*.5,12)
    check(12*3,36)
    check(9/(100+200),.03)
    check(.03*100,3)
    check(.03*200,6)
    check(parallel(300,600),200)
    check(12/200,.06)
    check(10/(1000+parallel(2000,2000)),.005)
    check(12/3,4)
    check(12*.5/2.5,2.4)
    check(3.5+1-2.8,1.7)
    check(15/3000,.005)
    check(15-5-10,0)
    check(24-2*.4,23.2)
    check(2**2*.4,1.6)


def check_print():
    html = LESSON.read_text(encoding='utf-8')
    assert not any(x in html for x in [r'\frac', '$$'])
    source = (ROOT / 'CHAPTER-02.md').read_text(encoding='utf-8')
    s = BeautifulSoup(html,'html.parser')
    pages = check_output(['pdftotext',str(PDF),'-'],text=True).strip().split('\f')
    assert len(pages)==21 and all(len(x.strip())>350 for x in pages)
    text = ' '.join(' '.join(pages).split())
    for document in (source, html, text):
        assert not re.search(r'libfile_|chatgpt[.]com/library|account_id=|file_id=', document, re.I)
        for citation in ('Continuity Tests (printed p. 13)', 'Resistance Measurements (p. 15)',
                         'AC or DC Current Measurements (p. 21)'):
            assert citation in document, citation
    assert len(s.select('figure svg')) == 15
    assert len(s.select('.equation')) == 74
    assert len(s.select('.demo')) == 6
    assert len(s.select('.question')) == 10
    assert len(s.select('.response p')) == 10
    for i in range(1,15):
        assert f'Figure 2.{i} —' in text
        assert f'SECTION 2.{i} ·' in text
    assert '30 mA' in pages[16] and 'Lab record' in pages[16]
    assert 'Answer key' in pages[-1] and 'Answer key' not in ''.join(pages[:-1])
    for answer in s.select('.response p'):
        assert answer.text in ' '.join(pages[-1].split())
    for node in s.select('section > p:not([data-web-only]), figcaption, section > h3'):
        assert ' '.join(node.text.split()) in text, node.text


def controls(p):
    def result(n):
        return p.inner_text('#result-'+str(n))
    for field in p.locator('.demo input').all():
        initial = field.input_value()
        lo,hi = (field.get_attribute(attr) for attr in ['min','max'])
        for value in ['', '1e309', str(float(lo)-1), str(float(hi)+1)]:
            field.fill(value)
            assert field.get_attribute('aria-invalid') == 'true'
            assert 'finite' in p.inner_text('#'+field.get_attribute('aria-describedby'))
        for value in [lo,hi,initial]:
            field.fill(value)
            assert field.get_attribute('aria-invalid') == 'false'
    for name in ['ohms','upper','lower','load','path']:
        for val in ['0','-1']:
            field = p.locator('#'+name)
            field.fill(val)
            assert field.get_attribute('aria-invalid') == 'true'
        field.fill(field.get_attribute('value'))
    assert '0.1 mA (1%)' in result(5)
    p.fill('#volts','0')
    assert 'undefined at 0 mA' in result(5)
    p.fill('#volts','24')
    p.fill('#ohms','2200')
    assert '10.909 mA' in result(5) and '261.82 mW' in result(5)
    p.fill('#measured','-10')
    assert '20.909 mA' in result(5)
    assert '3000 Ω' in result(8)
    p.select_option('#network',index=1)
    assert all(x in result(8) for x in ['666.67 Ω','18 mA','12 mA','6 mA'])
    assert '27 mW' in result(10) and 'Disconnected' in result(10)
    p.select_option('#loaded',index=1)
    assert 'Vout = 1.7143 V' in result(10) and 'RL: 1.7143 mA, 2.9388 mW' in result(10)
    p.fill('#upper','2')
    assert 'Vout = 2.4 V' in result(10)
    for i,expected in enumerate(['18 V','12 V','0 V']):
        p.select_option('#step',index=i)
        assert expected in result(12)
        assert p.locator('#demo-12 .focus-part').count()==1
    for i,expected in enumerate(['0.96 A','0 A.','24 A']):
        p.select_option('#fault',index=i)
        assert expected in result(13)
        assert p.locator(f'#demo-13 .state{i}.focus-part').count()==1
    assert '23.4 V' in result(14) and '1.2 W' in result(14)
    p.fill('#path','0.4')
    assert '23.2 V' in result(14) and '1.6 W' in result(14)
    for box in p.locator('.response').all():
        field,button,answer = (box.locator(sel) for sel in ['textarea','button','p'])
        field.fill('  ')
        assert button.is_disabled() and answer.is_hidden()
        field.fill('test')
        button.press('Enter')
        assert answer.is_visible()
        button.click()
        assert answer.is_hidden()
    p.click('#clear')
    assert p.locator('textarea:focus').count()==1
    assert p.locator('.response button:disabled').count()==10


def main():
    calculations()
    check_print()
    errors=[]
    handler=partial(SimpleHTTPRequestHandler,directory=str(ROOT.parent))
    with sync_playwright() as pw, ThreadingHTTPServer(('127.0.0.1',0),handler) as server:
        Thread(target=server.serve_forever,daemon=True).start()
        browser=pw.chromium.launch(executable_path=which('chromium') or which('google-chrome'))
        p=browser.new_page(reduced_motion='reduce')
        p.set_default_timeout(4000)
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
        url=f'http://127.0.0.1:{server.server_port}/{ROOT.name}/'
        assert p.goto(url).ok
        p.click('a[href="chapters/02/index.html"]')
        assert p.url == url+'chapters/02/index.html'
        assert p.goto(url+'chapters/02/').ok
        assert p.request.get(p.eval_on_selector('.pdf-link','a=>a.href')).body()==PDF.read_bytes()
        assert p.locator('.demo:visible').count()==6
        assert p.request.get(p.eval_on_selector('.back a','a=>a.href')).ok
        server.shutdown()
        p.context.set_offline(True)
        p.goto(URL)
        controls(p)
        for width,height in [(320,640),(390,844),(1366,768),(1920,1080)]:
            p.set_viewport_size(dict(width=width,height=height))
            p.goto('about:blank')
            p.goto(URL)
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
            p.press('#mode','Enter')
            for i in range(18):
                assert p.inner_text('#page-count')==f'{i+1} / 18'
                assert p.locator('.lesson:visible').count()==1
                assert p.locator('.lesson h2:focus').count()==1
                assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'), (width,i)
                p.keyboard.press('ArrowRight')
            p.keyboard.press('ArrowLeft')
            assert p.inner_text('#page-count')=='17 / 18'
            p.click('#prev')
            p.focus('textarea')
            p.keyboard.press('ArrowLeft')
            assert p.inner_text('#page-count')=='16 / 18'
            p.keyboard.press('Escape')
            assert p.locator('#mode:focus').count()==1
        plain=browser.new_page(java_script_enabled=False,offline=True)
        plain.goto(URL)
        assert plain.locator('figure:visible').count()==15
        assert plain.locator('.question:visible').count()==10
        browser.close()
        assert not errors,errors
    print('Chapter 2 checks passed')


if __name__=='__main__':
    main()
