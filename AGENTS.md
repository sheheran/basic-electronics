# Codex project instructions

## Objective
Develop a practical, 50-hour electronics course for technicians/installers, using an offline-capable static website and a printable PDF handout for each chapter. Chapter 1 is the approved starting point. Do not create later chapter teaching material until the user approves its content.

## Design and implementation
- Prefer plain HTML, CSS, JavaScript and SVG. No framework, bundler, backend or external CDN unless explicitly justified and approved.
- Keep the website-first study layout, light theory panels, dark oscilloscope-style demonstrations and optional section-by-section presentation mode.
- Keep simulations simple, responsive and deterministic. Use controls, live calculated outputs, clearly labelled axes, original vector diagrams, and restrained animations. Respect reduced-motion settings.
- Keep navigation and keyboard interaction accessible. Use relative paths and ensure the site works on GitHub Pages under a repository subpath.
- Chapter 1's canonical source is `index.html`; regenerate its handout with `scripts/build_handout.py` after content changes. Keep the PDF readable, with selectable text and diagrams. Do not commit font files or textbook scans.

## Curriculum (50 hours total)
1. Basic Mathematics and Digital Logic — 4h
2. Foundations of DC Electronics — 5h
3. Electronic Components and Measurement — 4h
4. Material Properties and Circuit Protection — 3h
5. Transistors, MOSFETs and Switching Circuits — 5h
6. Signals, Waveforms and Advanced Measurement — 3h
7. AC Theory and Power Systems — 3h
8. Power Electronics and Operational Amplifiers — 4h
9. Electromagnetics, Transformers and Motors — 3h
10. Electrical Safety, Standards and Compliance — 2h (reinforced throughout)
11. Low-Power and High-Power PCB Design — 3h
12. Fault Diagnosis and Signal-Based Troubleshooting — 3h
13. Final Project — 7h (monostable multivibrator or low-voltage MOSFET motor gate driver)
14. Introduction to PID and AI in Industry — 1h

## Content rules
Preserve the approved section numbers and teaching times. Explain why concepts matter, then equations, units, assumptions, diagrams, worked examples, practical exercises, faults and assessment. Primary electrical theory reference: Theraja & Theraja, *A Textbook of Electrical Technology*, Vol. I, S. Chand, 2005. Cite exact printed pages only when verified; mark other references as recommended or unverified. Use original diagrams, not reproduced textbook figures. No claim of NVQ accreditation. All student labs must be isolated, low-voltage and current-limited; no live mains work.

## Verification
Before reporting completion, verify equations, diagrams, all truth-table combinations, quiz scoring, input validation, keyboard navigation, mobile width and reduced-motion behavior. Check browser console errors. Regenerate and visually inspect the PDF for missing glyphs, clipping, blank pages and broken equations. Report limitations and untested deployment steps. Do not publish, push or modify a remote repository without explicit permission.

## Reusable lesson conventions
- Use one canonical SVG for each gate in the lesson and reuse its geometry in demonstrations. Calculate lead intersections with the actual curves, including inversion bubbles. Check endpoints, labels and intentional open switches at high zoom in both formats. Draw quantitative triangles and axes to scale.
- Use × for explicit numeric multiplication and · for Boolean AND. Separate independent equations with line breaks or connecting words. Keep subscripts, superscripts and line breaks in the PDF. Give engineering exponents in multiples of three and attach SI prefixes to units.
- Validate the raw input before conversion. Distinguish blank, malformed, non-finite, out-of-range and physically unexpected values. Apply sign rules per measurement and reference direction. Preserve signed quantities where meaningful. Explain polarity errors. Use unrounded values internally, specify units, divide percentage errors by the absolute reference and handle a zero reference separately.
- Move presentation focus to the visible heading on entry and navigation. Return focus on exit. Preserve native keys on controls and scrollable content. Make overflow discoverable and keyboard accessible. Announce validation feedback and provide a text equivalent for state changes.
- Respect reduced motion in CSS and JavaScript, including changes during playback. Cancel animation frames and retain an equivalent manual control. State the playback time scale.
- Derive schedule totals from section metadata and validate against the approved chapter. Check all font faces before building. Never distribute fonts or scans. Keep web-only controls out of the handout.
- Run the chapter regression script described in README.md after changes. Check the local file offline and a repository subpath, four viewport sizes, focus, motion, complete truth vectors, quiz and PDF text. Inspect rendered pages separately. Record the test environment and remaining physical or deployment checks in the chapter report.
