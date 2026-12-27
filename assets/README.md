# Shared assets

Chapter 1 remains self-contained. When a second approved lesson needs the same component, compare both uses before extracting a shared file.

- Use `css/` for shared light theory panels, dark demonstration panels and presentation styles.
- Use `js/` for small, locally loaded classic scripts. Bind controls within the relevant lesson and tolerate absent optional elements. Keep calculations specific to each chapter local.
- Use `svg/` for original reusable diagrams. Preserve inline SVG where a demonstration changes geometry or the print generator reads it. Verify wire endpoints, polarity, junctions, scale, units and labels in both outputs.

Use paths relative to the HTML file. Test offline from disk before adopting an extraction. Avoid runtime fetching of templates or cross-file SVG dependencies that fail from a local file. Do not add empty runtime files or copy the Chapter 1 implementation into placeholders.
