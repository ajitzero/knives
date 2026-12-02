---
title: Select
description: A native select styled with Pico tokens - the field keeps Blades' form styling in every browser, and the drop-down is restyled where customizable select is supported.
stage: 'stable'
size: 40
placeItems: 'center'
tag:
  - input
---

## Supported

- Plain `<select>` + `<option>` markup works in every browser, with no wrapper, class or extra attribute.
- The field gets Blades' form styling everywhere, including focus ring and `:invalid` state.
- New features are gated behind CSS `@supports` as a progressive enhancement.

## Optional

- A `<button>` with `<selectedcontent>` as the select's first child is a progressive enhancement: it controls the closed display and lets the chosen option's markup show in the field. Omit it and supporting browsers render the same display and arrow automatically.
- Options may hold inline markup, e.g. an `svg` icon; browsers without support show the option's text.
- Icon support: `[data-select-icons]` on the field drops the checkmark, so selection reads from the row background, and dims SVG-based option icons until hover, focus or selection. When any option has an icon, icon-less rows and the closed `selectedcontent` reserve the icon column, so labels line up.
- **Not baseline:** These parts need customizable select, so they do not apply everywhere yet (Chromium 135+, Safari 27+, Firefox behind a flag). Without it, the field keeps the Blades styling and the drop-down is the browser's native list:
  - `<button>` + `<selectedcontent>`, and the chosen option's markup in the closed field.
  - inline markup inside `<option>`, such as icons.
  - the restyled drop-down: `::picker(select)`, option rows, highlight, checkmark and arrow.
  - `[data-select-icons]`, which removes the checkmark and dims icons.

## Notes

- The snippet opts in with `appearance: base-select` on the `select` and `::picker(select)`, inside `@supports (appearance: base-select)`.
- The picker is a top-layer popover, matched only by `::picker(select)`; it inherits custom properties from the select.
