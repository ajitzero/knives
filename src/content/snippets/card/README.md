---
title: Card
description: Pico's article card with an opt-in outline class for a border-only card and edge-to-edge header and footer separators.
stage: alpha
size: 28
tag: [card]
---

## Structure

- Use a plain `<article>` for the card. No classes are required: it keeps Blades (Pico)'s card background, shadow and radius.
- Add `class="outline"` directly on the `<article>` for a border-only card - the same spelling as the `.outline` modifier on buttons and links. It removes the background from the card and its header/footer, removes the box-shadow, and leaves only the card border. There is no hover state.
- Put a `<header>` as the first child to add a bottom border above the content, and a `<footer>` as the last child to add a top border below it. In the default card they keep Pico's section background; the outline card makes both transparent.
- A `<header>` that is not the first child or a `<footer>` that is not the last child gets no separator border.
- The card keeps Pico's padding, and header/footer keep Pico's bleed margins (negative inline, plus negative top for a header and bottom for a footer) and inner padding, so the separator borders run edge to edge across the card.
- The last element inside a `<header>` or `<footer>` has its bottom margin removed so its content stays vertically centred in the section - Blades' heading and `hgroup` margins would otherwise push a title toward the top.
