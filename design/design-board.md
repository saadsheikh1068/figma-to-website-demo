# Design Board — Lumen Trail (Recreated Sample)

**Honest note:** there is no editable Figma file in this sample. The design was
recreated as this board (style guide + desktop/mobile frames in `assets/`) to
demonstrate the Figma-to-website workflow: read the design, extract tokens,
build pixel-matched responsive code. On a real project I work from your actual
Figma file, frames and components.

Fictional brand: **Lumen Trail**, guided hiking tours. All copy, prices and
ratings are invented demo content.

## Style guide (tokens)
| Token | Value | Used for |
|---|---|---|
| Navy | `#0B1F3A` | Header, hero, footer, headings on light |
| Navy 2 | `#102A4E` | Gradient end, feature cards |
| Gold | `#C9A227` | Primary buttons, accents, logo mark |
| Gold light | `#E8C96A` | Hover states, stats, dark-bg headings |
| Ink | `#142034` | Body text |
| Muted | `#5A6B84` | Secondary text |
| Soft | `#F4F6FA` | Alternate section background |
| Line | `#DCE3EE` | Card borders |
| Radius | `16px` cards, `999px` buttons | — |
| Max width | `1120px`, 32px side padding | Content column |
| Type | System sans; H1 64/40, H2 40/30, body 16–20 | Desktop/mobile sizes |

## Frames
- **Desktop 1440 frame:** sticky navy header, hero left-aligned in 1120 column,
  3 tour cards, 4 feature cards, 3 pricing cards (middle featured, gold border),
  FAQ accordion, navy footer.
- **Mobile 390 frame:** hamburger nav, stacked cards, H1 40px, stats row kept,
  full-width buttons in pricing.
- **Breakpoints:** 900px (2-column grids), 640px (single column + mobile nav).
