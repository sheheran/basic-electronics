# Chapter 1 validation | 27 December 2026

**Recommendation — approve Chapter 1 for a supervised classroom pilot.** The focused corrections pass the local checks. Instructor acceptance, publication and starting Chapter 2 remain separate decisions. Nothing has been published.

The [website](index.html) remains the canonical lesson. The [regenerated handout](handouts/chapter-01.pdf) contains 14 A4 pages. Sections 1.1–1.11 retain their original 20, 15, 15, 20, 25, 25, 15, 20, 40, 20 and 25 minutes, totalling 240. Assessment and references remain additional navigation stops. The 14-chapter course allocation remains 50 hours. The light theory panels, dark demonstrations and static offline design are preserved.

## Correction record

| Initial finding | Change and verification |
|---|---|
| Figure 1.5 displayed about 23.9° | SVG legs now measure 160 and 120 units with a 200-unit hypotenuse. The 4, 3 and 5 labels give sin θ = 3/5, cos θ = 4/5 and θ ≈ 36.87°. Inspected p. 6. |
| OR inputs ended short of the body | Leads now meet the curves at x = 68.25 in Figure 1.11 and 72.5 in Figure 1.12. C enters the lower AND input horizontally. Checked AND and NOT outlines, extra XOR arcs and input/output paths including inversion bubbles. The live display takes its symbols from the gallery. Inspected pp. 10–11 and the live XNOR display. |
| Independent equations looked like multiplication | Split the two assignments in §1.10 and exponent rules in §1.2. Reserved the Boolean dot for AND in equations. Used explicit engineering powers, aligned subscripts and updated the equation sheet. The generator retains line breaks. |
| Extreme readings produced an infinite percentage | Validate the decimal string and finite value before calculating. A blank prompts for input, negative readings prompt a polarity check and readings above the nominal 5 V supply prompt a reference check. Only this lab uses the 0–5 V bounds. The converter accepts negative quantities. Added a swapped-resistor exercise and distinguished volts from percentage error on p. 12. |
| Presentation retained button focus | Entry and section changes focus the visible heading. Escape from the measurement field returns to Present. Enlarged classroom text and diagrams and supplied keyboard focus and scroll hints for overflowing content. |
| Reduced motion still allowed a moving marker | The system preference now replaces playback with a 0–40 ms slider and stops an active sweep. The fan keeps its text state without rotation. Normal playback takes 4 s, or 100× slower than the signal. |
| Ubuntu core fonts lacked the oblique face | Documented core and extra packages, virtual environment and font override. A deliberate missing-font check listed all three required files. The generator also checks section order and the 240-minute total. |

## Regression results

Ran [the optional checks](scripts/check_chapter.py) with Python 3.14, Playwright and local Chromium. The [build instructions](README.md) document reproduction. The checks passed with no browser exceptions or console errors.

- **Arithmetic and circuits.** Rechecked 4.7 kΩ = 4700 Ω, 20 mA × 2.2 kΩ = 44 V, ±5% ranges 95–105 Ω and 209–231 Ω, 12 V / 1 kΩ = 12 mA, 0.5² × 10 = 2.5 W, √(1/100) = 0.1 A and the 2 kΩ graph slope. Checked the trigonometric table, radian conversion and sine period. The unloaded 1 kΩ / 2 kΩ divider gives 8 V from 12 V and 10/3 V from 5 V. The series AND and parallel OR switch circuits give about 9.09 mA with a 2 V LED and 330 Ω. Open contacts are intentional.
- **Input cases.** All 16 lab cases passed including blank, whitespace, signed decimal, malformed exponent, non-decimal input, numerical overflow and underflow, negative, 0 V, 5 V and above-supply readings. With the unrounded reference, 3.31 V gives 0.70% and 3.33 V gives 0.10%. The prefix converter rejected a blank and converted −470 nΩ to −0.47 μΩ.
- **Simulations.** Passed all 256 binary values and reset, all 26 distinct gate combinations including both NOT states, active table rows, output lamp and all eight fan states. Checked 24 V / 100 Ω → 240 mA and 5.760 W, and 150 Hz → 6.67 ms. Tested marker movement, pause, preference changes while running, manual endpoint and fan CSS state in both modes.
- **Quiz.** Verified the independent key C B B C C B C D C A. Blank, complete, changed and reset states passed. The printed key agrees.
- **Layout and keyboard.** At 320×640, 390×844, 1366×768 and 1920×1080, study mode and all 13 presentation stops fit the viewport width. One lesson remained visible at a time. Checked Enter, both arrows, Previous, heading focus, field arrow handling, Escape and focus restoration. Wide content can scroll within its own area. Long lessons still scroll vertically.
- **Offline and hosting.** Chromium loaded the local file offline. The local server returned HTTP 200 under /practical-electronics/ and served the exact PDF bytes through the relative link. The project includes .nojekyll. Optional external reading links require connectivity.
- **Handout.** Rebuilt with the declared packages and all three DejaVu Sans faces supplied through DEJAVU_FONT_DIR. Poppler extracted selectable text. Checked the schedule, all 13 figure captions, key equations, error example and TI reference. Inspected renders of all 14 pages. No blank pages, obvious clipping or missing glyphs observed. Superscripts and spacing can flatten during text extraction. The printed version omits interactive controls.

## References

Preserved the previously verified S. Chand 2005 first multicolour edition of B. L. Theraja and A. K. Theraja, *A Textbook of Electrical Technology*, Vol. I. §§1.13–1.14 begin on printed p. 18 and §1.15 on p. 19. §11.2 spans pp. 454–455. §11.4 and §§11.6–11.10 fall within pp. 456–459.

Corrected the earlier report’s TI section number. [SN74HCT00 Rev. F, §5.2, p. 4](https://www.ti.com/lit/ds/symlink/sn74hct00.pdf) specifies a maximum LOW input of 0.8 V and minimum HIGH input of 2 V at a 4.5–5.5 V supply. Figure 1.10 identifies the example device. BIPM and Floyd remain recommended reading with exact pages unverified.

## Remaining limitations

Testing used Chromium and simulated viewports. Other browser engines, physical phones, assistive technology, back-row projector readability, paper printing, hardware labs, four-hour pacing and a live GitHub Pages deployment were not tested. During the pilot, check the smallest labels from the back row and try the divider exercise with an isolated, current-limited supply. Retain the existing architecture pending instructor feedback.
