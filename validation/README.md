# Validation reports

Keep the [Chapter 1 report](../CHAPTER-01-VALIDATION.md) at its existing path. The [Chapter 2 report](../CHAPTER-02-VALIDATION.md) and [Chapter 3 report](../CHAPTER-03-VALIDATION.md) also live at the root as requested. For subsequent chapters use `validation/chapter-NN.md`. Record the tested revision or date, schedule, source checks, calculations, diagrams, practical safety conditions, accessibility, offline and subpath results, handout comparison, unresolved issues and approval recommendation. Distinguish automated checks, manual inspection and physical trials.

## Preparation check — 27 December 2026

The [Chapter 1 suite](../scripts/check_chapter.py) passed before and after preparation in local Chromium with Poppler installed. The second run also required the supervision and circuit limits to match the website on handout pages 1 and 12. Both runs exercised the quiz, input validation, all binary and gate cases, fan logic, motion preferences, keyboard navigation and four viewport sizes. The offline file opened and the repository subpath served both HTML and PDF with HTTP 200. No browser errors were reported.

Checked the corrected triangle dimensions, gate lead coordinates and separate Boolean assignments in the HTML. Rebuilt the PDF with the existing toolchain. All 14 pages rendered. Only pages 1 and 12 differed from the prior renders at 760 pixels on the long side. Both were visually reviewed. The other 12 matched exactly at that resolution.

This was a local regression check. No live Pages deployment, physical lab, projector, paper print, assistive technology or cross-browser trial was performed. The existing recommendation for a supervised pilot stands. Chapter 2 was pending at the time of this preparation check. See its separate implementation report above.
