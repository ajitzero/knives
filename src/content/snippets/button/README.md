---
title: Button
description: Button variants opted into with plain classes - a plain <button> or an anchor with role="button", no framework classes.
stage: stable
size: 15
tag: [button]
variants:
  - id: blade
    label: Pico (Default)
    size: 28
  - id: bare
    label: Ghost
  - id: destructive
    label: Destructive
---

## Structure

- Use a plain `<button>` for the default style. No classes or attributes are needed: it is the stock Blades (Pico) button.
- Add `class="bare"` directly to the button to opt into the ghost style. It also applies to anchors with `role="button"`.
- Add `class="destructive"` for destructive actions. It only changes the background; make the action explicit with text or an `aria-label`. Combine it with `class="outline"` for a transparent red-bordered button, or with `class="bare"` for red text with no background or border.
- A button whose only element child is an SVG icon gets a square, centered hit area; give it an accessible name with `aria-label` - no variant class needed.
- An SVG beside a label is sized and spaced automatically; the icon sits at the start when it comes first in the markup and at the end when it comes last.
- Copy the CSS of the variant you want. The default variant has no CSS.
