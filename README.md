# Practical Electronics

A lightweight, website-first teaching resource for technicians and installers. Chapter 1 covers the approved 11 sections of Basic Mathematics and Digital Logic (240 teaching minutes). The 50-hour course will grow chapter by chapter.

All practical activities require instructor supervision and isolated, low-voltage, current-limited training circuits.

## Repository plan

The [approved curriculum and teaching method](AGENTS.md) cover 14 chapters and 50 hours. Chapter 1 remains the entry point. [Chapter 2](chapters/02/index.html) covers Foundations of DC Electronics in five hours. Open its [handout](handouts/chapter-02.pdf) or [validation report](CHAPTER-02-VALIDATION.md).

[Chapter 3 — Electronic Components and Measurement](chapters/03/index.html) covers 12 sections in four hours, including a 45-minute supervised lab and 20 minutes for assessment and discussion. Students can decode resistors, explore RC timing, size an LED resistor, check multimeter connections and read an oscilloscope. With reduced motion enabled, move the RC time slider manually.

The [handout](handouts/chapter-03.pdf) includes the worksheet on page 18 and assessment on page 19. For independent work, print pages 1–21 and retain the answer key on page 22. See the [teaching source](CHAPTER-03.md) and [validation report](CHAPTER-03-VALIDATION.md). Keep the entire directory tree together offline, including `assets/` for Chapters 2 and 3.

| Purpose | Existing or proposed location |
|---|---|
| Chapter 1 | Keep `index.html`, its section fragments, `handouts/chapter-01.pdf` and [validation report](CHAPTER-01-VALIDATION.md) in place. |
| Later approved lessons | Use `chapters/NN/index.html` with two-digit chapter numbers and local assets beside the lesson. |
| Shared components | Follow the [asset conventions](assets/README.md) for reusable CSS, scripts and diagrams. |
| Printable handouts | Generate `handouts/chapter-NN.pdf` from each approved HTML source. |
| Source verification | Maintain the [reference register](references/README.md) and cite the checked edition in the lesson. |
| Review evidence | Use the [validation directory](validation/README.md) for new chapter reports. |
| Maintenance | Keep existing scripts callable for Chapter 1. All three handout builders reuse the layout helpers in `scripts/handout_layout.py`. |

### Migration risks

- Moving the root page, renaming the repository or changing section IDs can break bookmarks. Retain the current root and fragments. Add links only when destinations exist. Link explicitly to HTML files so navigation works offline.
- Nested chapters will need paths such as `../../handouts/chapter-02.pdf`. Keep the folder hierarchy intact for offline distribution. Check direct file access and a repository subpath before publishing.
- Chapter 1 scripts assume its schedule, quiz, section IDs, footer and print layout. Reusing them unchanged could overwrite its PDF or validate the wrong chapter. Keep chapter inputs and outputs separate and rerun all suites after renderer changes.
- Extracting styles, navigation or diagrams too early could change the classroom layout or omit SVGs from print. Compare affected lessons and rendered handouts after each extraction. Keep Chapter 1 available as a standalone lesson.

## Start locally

Open `index.html` in a browser, or serve the folder using Python:

```bash
python3 -m http.server 8000
```

Visit `http://localhost:8000`. No Node.js, npm, CDN, API, account or build step is needed. The lesson, diagrams and simulations work offline. The PDF is included in `handouts/`.

## Chapter 1 teaching modes

- Study mode: scroll or select a section in the chapter navigation.
- Present mode: one lesson section at a time, with Previous/Next controls. Arrow keys work when focus is not on a control. Focus moves to the lesson heading. Escape returns to study mode and focuses Present. Sections may scroll vertically. Focus a wide table or diagram to scroll it with the arrow keys.
- Reduced motion: the fan still reports its state and a time slider replaces automatic marker movement. Changing the system preference stops playback.
- Measurement: use a decimal point. The divider expects 0–5 V relative to 0 V. Negative readings prompt a polarity check. The general prefix converter accepts signed quantities.
- Dark demonstration panels: prefix conversion, Ohm's Law, sine waveform, binary bits, seven logic gates, cooling fan command and measurement error.
- Assessment: ten questions with instant feedback. Results are local to the page and are not collected.

## Publish with GitHub Pages

Keep the sanitized teaching material for [Chapter 2](CHAPTER-02.md) and [Chapter 3](CHAPTER-03.md) in version control with the website and handout. Use public bibliographic citations. Keep textbook files, credentials and private access links out of the repository.

1. Create a repository, for example `practical-electronics`.
2. Upload only the public course files from this folder (not an extra enclosing folder) to the repository root.
3. In Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`, and save.
4. Open the published URL shown by GitHub.

The `.nojekyll` file is included. All resource paths are relative so a project site can run below a repository-name URL. Do not upload copyrighted textbook PDFs or scans. The included teaching diagrams are original illustrations.

## Work with Codex

Open this repository in Codex. `AGENTS.md` describes the agreed curriculum, constraints and verification requirements. `index.html` is the source of truth for Chapter 1. The PDF is a static companion, not a separate interactive application.

## Build the handout

Only maintainers need Python and the fonts. From the project root on Ubuntu, install the prerequisites once, then create a virtual environment. Poppler provides the optional verification tools.

```bash
sudo apt update
sudo apt install python3 python3-venv fonts-dejavu-core fonts-dejavu-extra poppler-utils
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r scripts/requirements.txt
python scripts/build_handout.py
python scripts/build_chapter_02.py
python scripts/build_chapter_03.py
```

The generator expects `DejaVuSans.ttf`, `DejaVuSans-Bold.ttf` and `DejaVuSans-Oblique.ttf` together in `/usr/share/fonts/truetype/dejavu`. On other systems install the DejaVu Sans family and run `export DEJAVU_FONT_DIR="/path/to/directory/with/all/three/fonts"` before building. The generator lists missing files. Keep the fonts outside this repository.

For later builds reactivate the environment and run `python scripts/build_handout.py`. This overwrites `handouts/chapter-01.pdf`. Check page count with `pdfinfo handouts/chapter-01.pdf` and inspect every page, especially symbols, line breaks, equations and table edges.

## Optional regression tests

Use the activated environment. Playwright is a development tool only. The script looks for Chromium or Google Chrome on PATH. If neither is available, run `python -m playwright install chromium` once after installing Playwright.

```bash
python -m pip install playwright
python scripts/check_chapter.py
python scripts/check_chapter_02.py
python scripts/check_chapter_03.py
```

Chapters 2 and 3 require Poppler for PDF assertions. Each builder writes its own numbered PDF. See the [Chapter 2 maintenance notes](chapters/02/README.md).

The checks use a temporary loopback server to exercise a repository subpath, then open the lesson as a local file with Chromium offline. They exercise the demos, quiz, four viewport sizes, focus, motion preferences and error messages. PDF text checks run when `pdftotext` is installed. Do a separate visual review before approval.

## Scope

Simplified educational models only. No SPICE solver, backend, user accounts, analytics or live mains exercises. Printed textbook references are provided in the lesson; BIPM and Floyd page numbers remain unverified. Figure 1.10 cites the verified TI device thresholds. This is not an accredited electrical qualification.
