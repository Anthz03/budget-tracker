# Card Pattern Overlays — Design Spec
Date: 2026-05-18

## Overview

Add 6 selectable pattern overlays to credit/debit card visuals: None, Stripes, Geometric, Dots, Brush, and Circuit. Users choose a pattern per card when adding or editing an account. The pattern is stored on the account object alongside the existing `color` and `icon` fields.

---

## Patterns

| Key | Technique | Description |
|---|---|---|
| `none` | — | No pattern; current card appearance unchanged |
| `stripes` | CSS `repeating-linear-gradient` at 45° | Thin diagonal lines across the card |
| `geometric` | CSS double `repeating-linear-gradient` at +45° and −45° | Diamond/crosshatch grid |
| `dots` | CSS `radial-gradient` with `background-size` | Evenly spaced dot grid |
| `brush` | Inline SVG with rounded `<path>` strokes | Organic brushstroke curves |
| `circuit` | Inline SVG with `<line>`, `<circle>`, `<rect>` nodes | Circuit board traces and component pads |

All patterns render as `position:absolute; inset:0; pointer-events:none` overlays. They sit between the existing noise texture layer and the card content (z-index above texture, below content).

---

## Data

`account.pattern` — string, one of the 6 keys above. Optional; defaults to `'none'` when absent (backward compatible with existing accounts that have no `pattern` field).

No changes to the data layer (hooks, context, localStorage schema) are needed — the field is stored like `color` and `icon`, passed through `onSubmit` as-is.

---

## Components

### `CardItem.jsx`

- Add a `PATTERN_OVERLAYS` map: each key → a React element (or null for `'none'`) representing the overlay div/SVG.
- Add a `renderPattern(pattern)` helper that looks up `PATTERN_OVERLAYS[pattern ?? 'none']`.
- Insert `renderPattern(account.pattern)` after the noise texture div, before the card content div (so pattern renders above noise but below text).

### `CardForm.jsx`

- Add `PATTERNS_CONFIG` array (6 entries): `{ key, label }`.
- Add `pattern` state, initialized from `initial?.pattern ?? 'none'`.
- Add a **Card Pattern** picker section between the existing Card Theme and Icon pickers.
  - Renders 6 small swatches (similar size/style to the icon buttons).
  - Each swatch shows the pattern at small scale over the selected theme gradient as background.
  - Selected swatch gets a `ring-2 ring-brand-600` outline.
- Include `pattern` in the `onSubmit` payload.

---

## Pattern Picker UI

- Label: `"Card Pattern"` (same style as `"Card Theme"` and `"Icon"` labels)
- Layout: `flex flex-wrap gap-2`
- Each swatch: `w-14 h-10 rounded-xl overflow-hidden` with the current theme gradient as background, pattern overlay inside, small label text at the bottom
- Selected state: `ring-2 ring-brand-600 ring-offset-2 scale-105`

---

## Constraints

- All patterns are pure CSS or inline SVG — no external images or libraries.
- Patterns must not obscure card text; opacity is kept low (0.07–0.20 depending on pattern).
- Backward compatible: existing accounts without a `pattern` field render as `none`.
- No changes to routing, data hooks, or localStorage structure.

---

## Out of Scope

- Pattern color customization
- Pattern intensity slider
- Bank preset designs
- Custom background upload
