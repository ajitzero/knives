---
title: Select
description: A native select styled with Pico tokens - the field keeps Blades' form styling in every browser, and the drop-down is restyled where customizable select is supported.
stage: 'stable'
size: 26
placeItems: 'center'
tag:
  - input
---

## Supported

- Plain `<select>` + `<option>` markup works in every browser, with no wrapper, class or extra attribute.
- The field gets Blades' form styling everywhere: font, colours, height, padding, width, radius, focus ring and `:invalid` state.
- The drop-down is restyled where customizable select is supported; see **Not baseline** below.

## Optional

- A `<button>` with `<selectedcontent>` as the select's first child is a progressive enhancement: it controls the closed display and lets the chosen option's markup show in the field. Omit it and supporting browsers render the same display and arrow automatically.
- Options may hold inline markup, e.g. an `svg` icon; browsers without support show the option's text.
- `[data-select-icons]` on the field drops the checkmark, so selection reads from the row background, and dims option icons until hover, focus or selection. When any option has an icon, icon-less rows and the closed `selectedcontent` reserve the icon column, so labels line up.
- A disabled option, such as a placeholder, is muted and never takes the hover highlight.
- Options reuse the form spacing and dropdown surface tokens, so they follow the site theme with no setup. The one token worth knowing is the arrow: `--pico-icon-chevron` is masked over `currentColor`, so theme, hover and open states tint it without editing the SVG.
- **Not baseline:** these parts need customizable select, so they do not apply everywhere yet (Chromium 135+, Safari 27+, Firefox behind a flag). Without it, the field keeps the Blades styling and the drop-down is the browser's native list:
  - `<button>` + `<selectedcontent>`, and the chosen option's markup in the closed field
  - inline markup inside `<option>`, such as icons
  - the restyled drop-down: `::picker(select)`, option rows, highlight, checkmark and arrow
  - `[data-select-icons]`, which removes the checkmark and dims icons

## Notes

- The snippet opts in with `appearance: base-select` on the `select` and `::picker(select)`, inside `@supports (appearance: base-select)`.
- The picker is a top-layer popover, matched only by `::picker(select)`; it inherits custom properties from the select.
- Demo-only: two examples in a responsive grid, side by side at equal height when there is room and stacked on narrow screens; the first is plain markup, the second adds `selectedcontent` and icons.
