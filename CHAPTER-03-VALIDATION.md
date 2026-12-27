# Chapter 3 — Electronic Components and Measurement

Reviewed 27 December 2026 against the [approved material](CHAPTER-03.md). The [lesson](chapters/03/index.html) and [22-page handout](handouts/chapter-03.pdf) are ready for instructor review and a supervised pilot. Classroom acceptance remains open.

## Coverage and timing

Sections 3.1–3.12 run for 5, 20, 25, 15, 25, 10, 15, 25, 10, 15, 10 and 45 minutes respectively. These total 220 minutes. Independent assessment takes 15 minutes and discussion takes 5, bringing the chapter to 240 minutes. The equation sheet and references have no extra time allocation.

The five lab stations share 45 minutes (9 + 10 + 10 + 6 + 10). Use an instructor-supervised isolated 5 V DC trainer limited to 20 mA for the powered exercises. Check equipment, ratings, capacitor polarity and discharge before use. The unsafe meter connection is illustrated in software only. The 12 V Zener and 2 A clamp examples are calculations, outside the student trainer exercise.

## Regression results

All three scripts passed locally with Python, Playwright Chromium and Poppler. See the [setup instructions](README.md#build-the-handout).

| Script | Result |
|---|---|
| [Chapter 1](scripts/check_chapter.py) | Passed existing calculation, logic, interaction, layout, navigation and PDF checks. Root entry retained. |
| [Chapter 2](scripts/check_chapter_02.py) | Passed after moving common styles, navigation and assessment behaviour to shared assets. DC activities remain local. |
| [Chapter 3](scripts/check_chapter_03.py) | Passed schedule, numerical, diagram, interaction, keyboard, responsive, offline, HTTP and PDF assertions. |

Tested Chromium at 320 × 640, 390 × 844, 1366 × 768 and 1920 × 1080. Reviewed mobile displays and adjusted both plot areas to fit narrow screens. Checked focus and presentation movement across 15 stops, control keys, reduced motion, answer reveal and reset. Checked static figures with JavaScript disabled. Offline file access and HTTP under a repository subpath worked, including relative navigation and the PDF. External reference destinations require a connection.

## Calculations

Independent numerical checks used SI units before display rounding.

| Topic | Results |
|---|---|
| Resistors | 1 kΩ at ±5% spans 950–1050 Ω and at ±1% spans 990–1010 Ω. The 1030 ±10 Ω reading fits the first interval. At 12 V, 1 kΩ draws 12 mA and dissipates 144 mW. A 0.1 Ω shunt at 0.5 A drops 50 mV and dissipates 25 mW. |
| Capacitors | 104 and 473 give 100 nF and 47 nF. Two 100 µF parts give 200 µF in parallel and 50 µF in series. One at 5 V stores 500 µC and 1.25 mJ. |
| RC | 10 kΩ × 100 µF gives 1 s and initial current magnitude 0.5 mA. Charge/discharge voltages at 0, 1, 3 and 5 time constants are 0/5, 3.16/1.84, 4.75/0.25 and 4.97/0.03 V. |
| Inductors | Energy 0.2 mJ, current slope 100 A/s and winding loss 0.05 W for the respective examples. |
| LED and Zener | LED target 300 Ω. Selecting 330 Ω gives 9.09 mA and 27.3 mW in the resistor. The nominal Zener case gives 6.9 mA, 35.19 mW in the diode and 47.61 mW in the resistor. A 2 mA load leaves 4.9 mA. |
| Measurement | Unloaded wiper 3 V. DMM error bound ±0.0449 V. The loaded lower leg is 0.9091 MΩ and the reading is 2.381 V. Ideal clamp readings are 2 A around one wire and zero around the pair. |
| Instruments | Three divisions at 2 V/div give 6 Vpp. Four at 0.5 ms/div give 2 ms and 500 Hz. Supply cases give 5 V at 5 mA and 2 V at 20 mA. |
| Assessment | Additional cases give 5 mJ, 4.7 s and 63.2% charge, 2.5 mJ, 6.38 mA and 19.15 mW with 470 Ω, and 2 Vpp at 1 ms or 1 kHz. |

## Five demonstrations and technical drawings

- Resistor decoder — checked band inputs, tolerance and SMD practice codes 103, 472, 1001, 4R7 and R100.
- RC — checked both exponential curves at the times above, playback, pause and manual operation with reduced motion.
- LED — compared selected resistance with the target, checked invalid inputs and insufficient forward voltage.
- Multimeter — checked all nine mode and connection combinations, including blocking current measurement across a source.
- Oscilloscope — checked 801 trace samples per setting across 72 combinations of vertical scale, timebase, probe and trigger slope. The source is a fixed ideal waveform.

Reviewed 15 labelled SVG figures and printed counterparts. Checked symbol terminals, bands, capacitor polarity, RC path, diode direction, reverse Zener connection, relay COM/NC/NO states, wiper position, parallel voltage and series current paths, clamp routing, scope divisions and supply transition. The diode curves are qualitative. The diagrams teach principles and cannot establish a real device pinout.

## Handout and file checks

Built from the HTML with [the chapter builder](scripts/build_chapter_03.py) and shared layout. Compared extracted text with lesson paragraphs, 28 equation blocks, tables, captions and assessment answers. Reviewed rendered pages for clipping, symbols, diagrams and table boundaries. Pages 17–21 contain the practical, worksheet, questions, summary and references. Withhold page 22 for independent assessment. Temporary rebuilds of Chapters 1 and 2 matched the existing 14 and 21 rendered pages respectively at 750 pixels on the long side.

Scanned changed and new files, including PDF text, metadata, objects and decoded streams. Long identifier matches were public reference URLs. No private Library links, credentials, workstation paths, PDF attachments or launch actions were detected. Local loopback addresses support development and tests.

## Reference checks

Use the [student bibliography](chapters/03/index.html#references) and [instrument register](references/README.md#chapter-3-instruments) with the source links.

- R1 — Theraja and Theraja, Volume I, first multicolour edition (2005). Checked printed pp. 4–5, 18 and 52, §§5.1–5.2, 5.11–5.12, 5.15, 5.17–5.18 on pp. 214, 225–226, 233–234, 238–239 and §§7.9–7.10 with examples on pp. 304–307.
- R2 — Modern Refrigeration and Air Conditioning, 20th edition, Chapter 12 review, printed pp. 287–288. Supplementary context only.
- R3 — updated the legacy link to [Vishay’s colour card](https://www.vishay.com/docs/49617/_color_code_card_draloric_resistors_vmn_ms6212_1501.pdf). The [SMD guide](https://www.vishay.com/docs/20020/smdmark.pdf) was indexed by the manufacturer but direct PDF retrieval failed. Recheck availability before distributing the external reading list.
- R4–R6 — checked Murata DC bias, Coilcraft saturation versus RMS ratings, Nexperia 1N4148 limits and test conditions, and Vishay BZX55 data. Illustrative nominal drops vary with operating conditions.
- R7–R10 — checked Fluke 87V MAX printed pp. 18 and 21–22, Fluke 355 printed p. 5 and related measurement guides, Tektronix controls and probe grounding, and Keysight CV/CC guidance.

## Remaining checks

Confirm the actual trainer, relay, LCR meter, fused meter ranges and scope grounding against local equipment documentation before practical use. No hardware trial, timed class, projector, paper print, physical phone, screen-reader, other browser engine or live GitHub Pages deployment was tested. Keep instructor approval pending those classroom checks.
