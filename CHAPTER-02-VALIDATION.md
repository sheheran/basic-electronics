# Chapter 2 validation — Foundations of DC Electronics

**27 December 2026 · Recommended for instructor review and a supervised pilot.** Local checks passed. No course release, remote deployment or physical lab trial was performed.

[Lesson](chapters/02/index.html) · [Handout](handouts/chapter-02.pdf) · [Regression suite](scripts/check_chapter_02.py) · [Build instructions](chapters/02/README.md)

## Coverage and decisions

Sections 2.1–2.14 retain the supplied order and 5, 10, 20, 10, 20, 20, 15, 15, 20, 25, 20, 25, 15 and 15 minutes respectively. The 235 minutes plus 30 for supervised work and 35 for assessment equal 300. The course remains 50 hours. The web presentation has 18 stops including the lab, assessment, summary and bibliography.

The original sketches became 14 numbered inline SVG figures and a schematic symbol chart. The network reduction flowchart is a text sequence with arrows. The six demonstrations use fixed circuits and algebra. All worked examples remain available without scripting. The assessment has ten open questions with answers revealed individually after nonblank input. Instructors award up to two marks each. There is no automatic grading of free text or collection of student work. Hidden answers are accessible in source.

No numerical discrepancies were found in the supplied examples. The implementation distinguishes approximate results from exact values and gives the measured-current comparison an absolute difference when the prediction is zero. The lab materials specify two 1 kΩ resistors because the loaded divider requires two simultaneously. The 20-mark key is on the final PDF page so it can be withheld.

## Calculation and diagram review

The suite evaluates independent numerical checks. The figures were also inspected visually, including lead continuity, the long positive cell plate, switch states, current directions, reference nodes, shared branches, resistor labels, polarity and intentional gaps. This is a schematic review, not a circuit simulation or electrical certification.

| Sections | Evidence |
|---|---|
| 2.1–2.4 | Figure 2.1 shows opposite directions in the metallic path. Figure 2.2 closes the source-switch-load loop. The chart distinguishes a junction dot from a crossing. Reversing the 12 V and 4 V references gives +8 V and −8 V. 0.5 A for 20 s transfers 10 C. |
| 2.5–2.6 | Figure 2.3 includes all six evenly spaced 1 kΩ points and a continuous line. 24 V / 2.2 kΩ ≈ 10.91 mA. The 12 V, 50 mA design needs 240 Ω and dissipates 0.6 W. A 24 V, 0.75 A device uses 144 Wh in 8 h. Three loads require 1.5 A and 36 W against 48 W nominal. |
| 2.7–2.9 | Figures 2.4–2.6 use the same 12 V source. Series gives 3 kΩ, 4 mA, 4 V and 8 V with 48 mW total. Parallel gives 666.67 Ω and 12 + 6 = 18 mA. The combined network gives 2 kΩ, 6 mA, 6 V at A, 3 mA per branch and 72 mW total. |
| 2.10 | Figures 2.7–2.8 place RL across R2. Output changes from 3 V to 12/7 V with a 1 kΩ load. Unloaded powers are 27 and 9 mW. Output resistance is 750 Ω. A 30 mA current divides into 20 and 10 mA at 20 V. |
| 2.11 | Figures 2.9–2.10 use the stated directions. The missing current is 1.2 A leaving. The second node is 4.5 V with 3.75 + 0.75 = 4.5 mA. |
| 2.12 | Figures 2.11–2.12 show the single and shared loops. Single loop gives 3 mA and +18 − 6 − 12 = 0 V. Independent node analysis gives 7.2 V, mesh currents 4.8 and 1.2 mA, and 3.6 mA downward. The 12 V source delivers 57.6 mW. The resistors absorb 50.4 mW and the 6 V source absorbs 7.2 mW. Mathematical example only. |
| 2.13 | Figure 2.13 shows a break and a shunt as distinct states. With 0.5 Ω internal resistance, the model gives 0.96 A normal, 0 A open and 24 A shorted. A 1.5 A request exceeds a 1 A rating. Never recreate the short. |
| 2.14 | Figure 2.14 includes both conductors. At 2 A, 0.30 Ω loses 0.60 V and 1.20 W, leaving 23.40 V with 2.5% drop. The connector example gives 0.20 Ω and 0.8 W. |

## Practical and assessment checks

Use an isolated 5 V training supply limited to 30 mA under instructor supervision. Have the instructor verify wiring, meter inputs and ranges before energizing. Power off before changes. Follow the actual meter manual. The industrial and fault examples are calculations only.

The five lab allocations sum to 30 minutes. Nominal results are 5 mA and 25 mW for 1 kΩ, 1.667 mA with 1.667 V and 3.333 V in series, 5 and 2.5 mA in parallel for 7.5 mA total, and 1.667 V falling to 1.000 V on loading. Maximum nominal supply demand is 7.5 mA. Compare deviations against actual tolerances and meter specifications. Percentage difference uses the magnitude of a nonzero expectation.

The ten questions retain 25 minutes plus 10 for review. Checked the direction explanation and calculations for questions 2–10. Tested blank and whitespace handling, keyboard reveal, hiding and reset for all ten. The PDF key matches the web answers.

## Runtime and print results

- Both Python regression suites passed in Chromium with Playwright and Poppler. No browser exceptions or console errors were observed. All six demonstrations were exercised, including both connections and load states, the three KVL steps, all fault states, negative measured current, zero-voltage comparison and cable loss.
- Tested numeric controls at both bounds, blank input, overflow and out-of-range values. Nonpositive resistance is rejected. The path model accepts 0.01–2 Ω and 0–10 A. Even at both maxima the 24 V model leaves 4 V. Current is specified by the user. The fault model keeps a fixed finite internal resistance.
- Tested 320×640, 390×844, 1366×768 and 1920×1080 with reduced motion. No page-wide horizontal overflow in study mode or across 18 presentation stops. Wide diagrams and tables can scroll locally. Heading focus, navigation, text editing, Escape and focus restoration passed. Demos update without animation.
- The local file ran with Chromium offline. With scripting disabled the 15 static graphics and ten questions remained visible. Under a local repository subpath, the Chapter 1 link opened Chapter 2, the return link resolved and the stylesheet, script and exact handout bytes loaded. Optional manual links require internet.
- The [Chapter 2 builder](scripts/build_chapter_02.py) uses [shared ReportLab helpers](scripts/handout_layout.py) and reads the student HTML. Verified 74 displayed equation blocks, all numbered captions, paragraph text, questions, references and answers. Visually inspected all 21 A4 pages with Poppler, including the symbol chart, equations, lab worksheet on page 17, assessment on 18, summary on 19, references on 20 and instructor key on 21. No visible missing glyphs, broken diagrams, clipped content or blank pages found. Subscript formatting may flatten on text extraction.
- Chapter 1 keeps its root URL and fragment IDs. The only new learner-facing addition there is a link to Chapter 2. A temporary rebuild using the shared renderer matched the pre-implementation Chapter 1 PDF on all 14 rasterized pages at 760 pixels on the long edge. The existing Chapter 1 PDF was retained.

## Reference checks

- R1, Theraja and Theraja, Vol. I, S. Chand, 2005. Cross-checked the local edition, ISBN and printed headings on pp. 2–5, 18–19, 52–55, 176 and 178. The supplied combined-network mapping extends through p. 22. Use printed pages because file offsets vary by extract.
- R2, *Modern Refrigeration and Air Conditioning*, 20th edition. Cross-checked the Chapter 12 review on pp. 287–288, the Chapter 13 outline and the power material on pp. 292–293. The supplied extract only lists §§13.3.1 and 13.3.3–13.3.5 in the contents. No full-section page numbers were inferred.
- R3. Fluke, [87V MAX Digital Multimeter Users Manual](https://media.fluke.com/d6882a66-83b2-4309-9ea7-b10800c2b791_original%20file.pdf#page=19). Continuity Tests (printed p. 13), Resistance Measurements (p. 15) and AC or DC Current Measurements (p. 21). Confirmed the manufacturer’s power-off precautions and series connection for current measurement. Follow the actual trainer meter manual.
- [Chapter 2 teaching material](CHAPTER-02.md) is maintained in version control. The source, lesson and PDF use textbook bibliographies without private access links.

## Remaining checks

Live GitHub Pages deployment, other browser engines, assistive technology, physical phones, projector visibility, paper printing, real trainer measurements and five-hour pacing remain untested. Instructor review should include those relevant to the planned class. No Chapter 3 work was performed.
