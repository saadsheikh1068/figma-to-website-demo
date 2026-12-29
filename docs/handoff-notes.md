# Handoff Notes — Design to Code (Sample)

## How the build maps to the design
- Every colour/size on the design board is a CSS variable in `site/style.css`
  (`:root`), named after the token table in `design/design-board.md` — change a
  token once and the whole page follows, like editing a Figma style.
- Layout uses CSS grid for cards/features (3/4 columns desktop → 2 tablet →
  1 mobile) and flex for header/hero actions, matching the frame spacing.
- Interactive pieces from the prototype notes: mobile nav toggle and FAQ
  accordion in `site/app.js`, with `aria-expanded` states kept in sync.
- Card artwork is CSS gradients standing in for photos, so the sample needs no
  image files; a live build drops in real photos at the same aspect.

## Checked before handoff
- Desktop (1200px), tablet (768px) and mobile (390px) sample renders compared with
  the frames; no horizontal scroll, tap targets stay comfortable.
- Headings, buttons and prices match the board; sample content is labelled.

## What a real project adds
Your actual Figma file as source of truth, exported assets at 2x, component
states (hover/focus/disabled), CMS or framework wiring if needed, and a
staging link for your review before launch.
