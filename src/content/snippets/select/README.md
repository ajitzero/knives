---
title: Select
description: A native select whose drop-down is styled with CSS - the field keeps Blades' form styling, and the picker, options, checkmark and arrow take Pico's tokens.
stage: 'not baseline'
size: 22
placeItems: 'center'
tag:
  - input
---

## Structure

- Use a plain `<select>` with a `<label>`, exactly as before. Nothing is replaced by a custom widget.
- Put a `<button>` as the select's first child, with `<selectedcontent>` inside it. The button is what the closed select shows, and `selectedcontent` holds a clone of the chosen option's content.
- Everything after the button is the drop-down picker. Options can now hold markup, not just text.
- Opt in by setting `appearance: base-select` on both the `select` and `::picker(select)`.
- Browsers without support ignore the button and render the classic Blades select, chevron and all, so the markup needs no fallback branch.
- The field keeps Blades' form styling: border, surface, spacing, focus ring and the `:invalid` state all still come from the framework. Only the internals and the picker are restyled.

### Optional

#### Tokens

- The picker reuses Blades' dropdown tokens, so it matches the site's menus: `--pico-dropdown-background-color`, `--pico-dropdown-border-color`, `--pico-dropdown-box-shadow`, `--pico-dropdown-color` and `--pico-dropdown-hover-background-color`.
- Options use `--pico-form-element-spacing-vertical` and `-horizontal` for their padding, and `--pico-form-element-selected-background-color` for the chosen row.
- The arrow reuses Blades' own chevron token, `--pico-icon-chevron`, masked over a `currentColor` fill so it can be tinted instead of painted by the SVG's fixed stroke. The checkmark takes `--pico-primary`.

#### Picker states

- The arrow takes `--pico-muted-color` at rest and the field's text colour on hover and while open. It is not rotated: only its colour changes.
- `:open` on the `select` fades the picker in with a `@starting-style` transition, the same pattern Blades uses for popovers.
- `option:hover` and `option:focus` use the dropdown hover colour, so keyboard and pointer highlight the same row.
- `option:focus-visible` repaints the row's focus ring with the field's focus colour, so keyboard focus matches the ring on the select.
- `option:checked` keeps the native `::checkmark`, repainted with the primary colour. Set `[data-select-icons]` on the field to drop the checkmark and rely on the row background; options can then carry their own markup, e.g. an inline `svg` icon.

## Notes

- Customizable select is not Baseline yet: Chromium 135+ and Safari 27+ support it, and Firefox has it behind a flag. Elsewhere the classic field renders instead.
- The picker is a popover in the top layer, so the page's element selectors never match it. It is styled through `::picker(select)`, and it inherits the custom properties from the select.
- Demo-only: two examples in a responsive grid, stacked on narrow screens and side-by-side at equal height once there is room; the second shows the no-checkmark icons variant. In a real layout the grid comes from the surrounding column.
