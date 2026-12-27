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
Preserve the approved section numbers and teaching times. Explain why concepts matter, then equations, units, assumptions, diagrams, worked examples, practical exercises, faults and assessment. Primary electrical theory reference: Theraja & Theraja, *A Textbook of Electrical Technology*, Vol. I, S. Chand, 2005. Cite exact printed pages only when verified; mark other references as recommended or unverified. Use original diagrams, not reproduced textbook figures. No claim of NVQ accreditation. All practical activities require instructor supervision and isolated, low-voltage, current-limited training circuits. No live mains work.

## Permanent teaching methodology

Use the approved curriculum above for chapter order and time. The user must supply approved material before lesson authoring. A reserved directory or title does not grant approval. Preserve approved numbering, order and minutes. Apply the following across the chapter without imposing new timed sections.

1. **Learning outcomes.** State what technicians and installers will be able to calculate, identify, measure or diagnose. Map each outcome to observable evidence.
2. **Fundamental theory.** Introduce the practical need, define terms and physical quantities, then explain the governing principle, assumptions and limits.
3. **Technical diagrams.** Use original, readable schematics with standard symbols, component labels, values, reference nodes and polarity. Distinguish junctions from crossings. Verify connectivity against the intended circuit and equations.
4. **Equations.** Define each symbol, unit, valid range and reference direction. Explain important rearrangements and invalid cases.
5. **Worked examples.** Show known values, conversions, substitution, intermediate reasoning, rounded answer with units and a plausibility check.
6. **Interactive demonstrations.** Ask for a prediction before changing one or two controls. Show the result and explain it. Prefer direct calculations or truth tables. Include an equivalent static example in print.
7. **Industrial applications.** Connect the principle to a realistic installation, measurement or troubleshooting decision. Separate field context from permitted training work.
8. **Practical exercises.** Put the supervision and circuit restrictions before the procedure in both formats. Specify equipment, supply and current limits, power-off checks, instructor checks, expected readings, tolerances, fault observations and shutdown. Flag missing safety details before releasing an activity.
9. **Assessment.** Check each outcome through relevant calculations, interpretation or observed tasks. Provide answers, explanations and clear marking criteria. Verify scoring, feedback and reset.
10. **Summary.** Restate key decisions, equations, units, frequent mistakes and completion criteria. Keep the handout aligned with the lesson.
11. **Verified references.** Follow the [reference register](references/README.md). Verify each claim against the identified edition or revision before giving exact printed pages. Mark unavailable references and unverified pages. Never infer a citation from another chapter.

## Repository conventions

Follow the [repository plan](README.md#repository-plan). Keep existing Chapter 1 URLs, IDs and build commands stable. Use two-digit chapter identifiers in new paths. Share only tested components with a demonstrated second use. Keep the full learner experience available from local files without a server. Do not expose unfinished chapters in navigation. Record checks using the [validation guidance](validation/README.md).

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

## Source and release checks for every chapter

- Keep the sanitized `CHAPTER-NN.md` teaching material in version control alongside the lesson, handout and validation report. Preserve textbook titles, editions, section identifiers and verified printed page references when removing access links. Keep extract page indices distinct from printed pages.
- Remove private library, account, signed and session URLs and file identifiers from all distributable material. Never stage textbook files, credentials, private keys, tokens or workstation-specific paths. Use relative repository paths and configurable system defaults.
- Verify instrument guidance directly against a public manufacturer manual. Record its title and checked sections or printed pages in the source, website, PDF and reference register. Replace unverified instrument citations with verified manufacturer evidence or remove them and document the gap.
- Rebuild affected handouts, inspect rendered pages and run the chapter regression suites, including existing chapters affected by shared changes. Stage only intended files. Audit the actual Git index after staging, including new files, for private URLs, credentials and personal paths. Inspect PDFs beyond raw bytes using extracted text, metadata, annotations, actions, attachments and decoded streams. Review matches in context, correct findings at the source, rebuild and repeat the audit.
- Run `git diff --cached --check` and report results and limitations. Staging does not authorize a commit, push or deployment. Wait for explicit user approval.
