---
title: Task List
description: A task list built from a plain unordered list with disabled checkboxes, following the structure Astro generates for Markdown task lists.
stage: 'stable'
size: 23
tag:
  - list
---

## Structure

- Use a single `<ul>` for the list.
- Start each `<li>` with `<input type="checkbox" disabled>` followed by the task text.
  - Add `checked` to the checkbox of a completed task.
  - Nest another `<ul>` inside an `<li>` to add subtasks. Nesting can go as deep as needed.
- No classes are required — the markup mirrors the task-list HTML Astro/GFM produces from markdown, excluding the optional generated classes and the whitespace after each checkbox so labels align with regular list-item text.

### Notes

- The checkboxes are `disabled`, so the list is read-only and the browser does not expect a form around it. `disabled` is what Astro/GFM emits for markdown task lists and keeps the list non-interactive, but it is **not** what drives the styling: the CSS matches `input[type="checkbox"]`, so a checkbox styled this way renders the same with or without `disabled`. `disabled` only affects interaction, which is only relevant for read-only output (Astro-generated or markdown-driven lists); drop it if you want to let users toggle tasks.
- Task lists reserve one marker gutter per level. List items that start with a disabled checkbox drop their marker and are pulled back into that gutter, so the checkbox takes the bullet's place. Regular list items keep their bullets.
- The optional `snippet.md` source shows the equivalent Markdown task list.
