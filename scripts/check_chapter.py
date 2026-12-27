"""Optional Chromium regression checks. Run with Python and Playwright, see README."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread
from subprocess import check_output
import re

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
URL = (ROOT / "index.html").as_uri()


def check_demos(page):
    field = page.locator("#lab-voltage")
    for raw, message, invalid in [
        ("", "Enter", False), ("  ", "Enter", False),
        ("-3.31", "polarity", True), ("abc", "finite", True),
        ("1e", "finite", True), ("0x4", "finite", True),
        ("NaN", "finite", True), ("1e309", "finite", True),
        ("1e-400", "finite", True), ("1e308", "Above", True),
        ("5.01", "Above", True), ("0", "100.00%", False),
        ("5", "50.00%", False), ("3.31", "0.70%", False),
        ("+3.33", "0.10%", False), (" 3e0 ", "10.00%", False),
    ]:
        field.fill(raw)
        assert message in page.inner_text("#lab-error"), raw
        assert field.get_attribute("aria-invalid") == str(invalid).lower(), raw
    assert field.get_attribute("aria-describedby") == "lab-error"
    page.fill("#convert-value", "")
    assert "valid number" in page.inner_text("#convert-result")
    page.select_option("#convert-from", "-9")
    page.select_option("#convert-to", "-6")
    page.fill("#convert-value", "-470")
    assert page.inner_text("#convert-result").startswith("-0.47 μ")
    for selector in ["#ohm-v", "#wave-freq", "#wave-amp"]:
        page.press(selector, "End")
    page.press("#ohm-r", "Home")
    assert "240.00 mA" in page.inner_text("#ohm-result")
    assert "5.760 W" in page.inner_text("#ohm-result")
    assert "6.67 ms" in page.inner_text("#wave-result")

    # Exercise buttons in the document, comparing against independent truth vectors.
    page.evaluate("""() => {
      const get = id => document.getElementById(id);
      function set(button, state) {
        if (button.getAttribute('aria-pressed') !== String(Boolean(state))) button.click();
      }
      function check(ok, name) { if (!ok) throw Error(name); }
      const truth = {AND:'0001', OR:'0111', NOT:'10', NAND:'1110',
                     NOR:'1000', XOR:'0110', XNOR:'1001'};
      for (const [gate, answers] of Object.entries(truth)) {
        get('gate-select').value = gate;
        get('gate-select').dispatchEvent(new Event('change'));
        check(get('gate-picture').textContent.includes(gate), gate);
        check(get('gate-b').disabled === (gate === 'NOT'), gate);
        for (const [i, y] of [...answers].entries()) {
          set(get('gate-a'), gate === 'NOT' ? i : i >> 1);
          if (gate !== 'NOT') set(get('gate-b'), i % 2);
          check(get('gate-result').textContent === 'Y = ' + y &&
                document.querySelector('#gate-table .active td:last-child').textContent === y &&
                get('gate-lamp').classList.contains('on') === (y === '1'), gate + i);
        }
      }
      for (let i=0; i<8; i++) {
        [...'abc'].forEach((c,j) => set(get('fan-'+c), i >> (2-j) & 1));
        check(get('fan-blades').classList.contains('running') === ('00010101'[i] === '1'), 'fan '+i);
      }
      const bits = document.querySelectorAll('[data-bit]');
      for (let i=0; i<256; i++) {
        bits.forEach((button,j) => set(button, i >> (7-j) & 1));
        check(get('binary-result').textContent === i.toString(2).padStart(8,'0')+'₂ = '+i+'₁₀', 'bits '+i);
      }
      get('binary-reset').click();
      check(get('binary-result').textContent === '00000000₂ = 0₁₀', 'reset');
      const quiz = get('quiz');
      function score(expected) {
        quiz.requestSubmit();
        check(get('quiz-score').textContent === expected, expected);
      }
      score('0/10 · 0/10 answered');
      [2,1,1,2,2,1,2,3,2,0].forEach((value,i) => quiz.elements['q'+i].value=value);
      score('10/10 · 10/10 answered');
      quiz.elements.q0.value = 0;
      score('9/10 · 10/10 answered');
      quiz.reset();
      check(!get('quiz-score').textContent, 'score reset');
    }""")


def check_motion(page):
    assert page.is_hidden("#wave-play")
    assert page.eval_on_selector("#fan-blades", "e=>getComputedStyle(e).animationName") == "none"
    page.press("#marker-time", "End")
    assert page.get_attribute("#wave-dot", "cx") == "520"
    page.emulate_media(reduced_motion="no-preference")
    page.wait_for_selector("#marker-time", state="hidden")
    assert page.eval_on_selector("#fan-blades", "e=>getComputedStyle(e).animationName") == "spin"
    page.click("#wave-play")
    page.wait_for_function("Number(document.getElementById('wave-dot').getAttribute('cx')) > 45")
    page.click("#wave-play")
    x = page.get_attribute("#wave-dot", "cx")
    page.evaluate("new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true))))")
    assert page.get_attribute("#wave-dot", "cx") == x
    page.click("#wave-play")
    page.emulate_media(reduced_motion="reduce")
    page.wait_for_selector("#marker-time")
    assert page.get_attribute("#wave-play", "aria-pressed") == "false"


def check_navigation(page, width, height):
    page.set_viewport_size(dict(width=width, height=height))
    page.goto("about:blank")
    page.goto(URL)
    fits = "document.documentElement.scrollWidth <= innerWidth"
    assert page.evaluate(fits)
    assert page.evaluate("""[...document.querySelectorAll('.lesson > table, #s-1-9 figure')]
        .every(e => e.scrollWidth <= e.clientWidth+1 || e.tabIndex === 0)""")
    page.press("#mode", "Enter")
    for i in range(13):
        assert page.inner_text("#page-count") == f"{i+1} / 13"
        assert page.locator(".lesson:visible").count() == 1
        assert page.locator(".lesson h2:focus").count() == 1
        assert page.evaluate(fits), (width, i)
        page.keyboard.press("ArrowRight")
    page.keyboard.press("ArrowLeft")
    assert page.inner_text("#page-count") == "12 / 13"
    page.click("#prev")
    assert page.locator("#s-1-11 h2:focus").count()
    page.focus("#lab-voltage")
    page.keyboard.press("ArrowLeft")
    assert page.inner_text("#page-count") == "11 / 13"
    page.keyboard.press("Escape")
    assert page.locator("#mode:focus").count()
    assert page.locator(".lesson:visible").count() == 13


def check_handout(page):
    if not which("pdftotext"):
        print("Skipping PDF text checks because pdftotext is unavailable")
        return
    pdf = ROOT / "handouts/chapter-01.pdf"
    text = check_output(["pdftotext", str(pdf), "-"], text=True)
    pages = [part for part in text.split("\f") if part.strip()]
    assert len(pages) == 14
    safety = page.inner_text("#lab-safety")
    for term in ("instructor supervision", "isolated", "low-voltage", "current-limited"):
        assert term in safety
    for sheet in (pages[0], pages[11]):
        assert safety in " ".join(sheet.split())
    schedule = page.locator(".lesson .section-meta").all_text_contents()[:11]
    for lesson, meta in zip(pages[1:12], schedule):
        assert meta.replace(" · ", " / ") in lesson
    assert len(re.findall(r"Figure 1[.]\d+ —", text)) == 13
    assert "36.87°" in pages[5] and "3/5" in pages[5]
    assert "X=A+B\nY=X·C" in pages[10].replace(" ", "")
    assert "Absolute percentage error" in pages[11] and "0.70%" in pages[11]
    assert "SN74HCT00" in pages[-1] and "§5.2" in pages[-1]


def main():
    errors = []
    handler = partial(SimpleHTTPRequestHandler, directory=str(ROOT.parent))
    with sync_playwright() as pw, ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=which("chromium") or which("google-chrome"))
        page = browser.new_page(reduced_motion="reduce")
        page.set_default_timeout(5000)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        assert page.goto(f"http://127.0.0.1:{server.server_port}/{ROOT.name}/").ok
        pdf = page.request.get(page.eval_on_selector(".pdf-link", "a=>a.href"))
        assert pdf.ok and pdf.body() == (ROOT / "handouts/chapter-01.pdf").read_bytes()
        server.shutdown()
        page.context.set_offline(True)
        page.goto(URL)
        check_handout(page)
        check_demos(page)
        check_motion(page)
        for size in [(320, 640), (390, 844), (1366, 768), (1920, 1080)]:
            check_navigation(page, *size)
        browser.close()
        assert not errors, errors
    print("Chapter 1 checks passed")


if __name__ == "__main__":
    main()
