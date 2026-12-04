---
title: Meter
description: The native meter element styled with Pico's sizing and accent colours, keeping its optimum, suboptimum and even-less-good states.
stage: 'alpha'
size: 20
tag:
  - visualization
---

## Structure

- Use a plain `<meter>` with `value`, `min` and `max`. No classes or attributes are required.
- Use `low`, `high` and `optimum` to describe the range. The browser picks the optimum, suboptimum or even-less-good state from those values, and the snippet paints each state with a different Pico accent.
- The text inside `<meter>` is fallback content for browsers without support. Modern browsers do not display it, so show the numeric value beside the bar as well.
- Wrap the meter in a `<label>`, or use `<label for>` with an `id` on the meter, to give it an accessible name.
- Set `optimum` near the end of the range when a high value is good (`optimum="100"`), or near the start when a low value is good (`optimum="0"`). The state colours follow the attribute, not the direction of the bar.

## Styling

- The bar mirrors Pico's `<progress>`: `--pico-progress-background-color` for the track, `--pico-progress-color` for the optimum fill, `calc(var(--pico-spacing) * 0.5)` for the height, and `--pico-border-radius`.
- Suboptimum uses `--pico-secondary`; even-less-good uses `--pico-form-element-invalid-border-color`.
- The value pseudo-elements use the `background` shorthand, not `background-color`: Chromium paints the native state colour as a background image, so a background colour alone leaves the native gradient visible.

## Limitations

- The value, track and state styling uses non-standard pseudo-elements: `::-webkit-meter-*` in Chromium and WebKit, and `::-moz-meter-bar` with the `:-moz-meter-*` state pseudo-classes in Firefox. Browsers without them show the native meter and its native state colours.
- `appearance: none` is required to replace the native bevel. Modern Chromium (133+), Firefox and Safari support it; older Chromium renders only the fallback.
- A meter without a `value` is indeterminate. The snippet does not style the indeterminate state.
- The numeric value is not painted inside the bar; keep a visible text value next to it.
- No JavaScript is required.
