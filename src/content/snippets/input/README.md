---
title: Input
description: Use spans within role "group"/"search" containers to enhance input fields with prefix/suffix text or icons, and native select & buttons.
stage: alpha
size: 24
tag: [input]
variants:
  - id: snippet
    label: Group with Span
    size: 56
  - id: select-affix
    label: Select Affix
  - id: button-affix
    label: Button Affix
---

## Structure

- [x] Wrap a plain `<input>` with parent element having a `role="group"` or `role="search"`.
- [x] Inside the group, a `span` before the input is a prefix and one after it is a suffix. If multiple items needs to added on either end, add them within the same `span` tag.
- [ ] **Needs ractoring:** Works, but should be merged into the main snippet. A `select` keeps its native dropdown and chevron, adds a hover state, takes minimum required space.
- [ ] Default buttons work already. "Ghost"/"bare" buttons may be sufficient for form color scheme.
