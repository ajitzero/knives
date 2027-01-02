---
title: Input
description: Use spans within role "group"/"search" containers to enhance input fields with prefix/suffix text or icons, and native select & buttons.
stage: alpha
size: 24
tag: [input]
variants:
  - id: snippet
    label: Group with Span
    size: 82
  - id: button-affix
    label: Button Affix
---

## Structure

- Wrap a plain `<input>` with parent element having a `role="group"` or `role="search"`.
- Inside the group:
  - A `span` before the input is a prefix and one after it is a suffix. If multiple items needs to added on either end, add them within the same `span` tag.
  - A `select` before or after the input takes minimum required space.
  - Default buttons work already. "Ghost"/"bare" buttons may be sufficient for form color scheme.
