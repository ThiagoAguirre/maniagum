---
name: maniagum-design
description: Use this skill to generate well-branded interfaces and assets for Maniagum, a virtual tabletop (VTT) for tabletop role-playing games in the spirit of Foundry VTT and Roll20 — either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

The system in one paragraph: Maniagum stages everything on a candle-lit table.
Surfaces are dark (ink → tray → sleeve) with a parchment paper layer for
sheets. There is **one** warm accent — `--candle-100` (#E2B45C) — used for
primary actions, focus rings, and the active-turn glow. Type is Cinzel (display
only), Inter (UI), EB Garamond (read-aloud / lore), JetBrains Mono (dice
notation). Voice is dry and precise — "Save failed. Take 13 fire." No emoji.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy
assets out and create static HTML files for the user to view. Always
`@import url('colors_and_type.css')` first — never invent new tokens.

If working on production code, the same tokens apply. Read the rules in
`README.md` to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they
want to build or design, ask some questions (audience, surface, level of
fidelity, whether they have art to drop in), and act as an expert designer who
outputs HTML artifacts _or_ production code, depending on the need.

Key files to load:

- `README.md` — the full visual + content rulebook
- `colors_and_type.css` — drop-in CSS variables for every color, type, shadow,
  spacing, motion token in the system
- `preview/*.html` — design-system cards, useful as reference for any
  individual concept (a button, a stat block, the dice tray, the surface model)
- `ui_kits/vtt/` — a clickable React mock of the playing surface; lift
  components from here rather than building from scratch
- `assets/logo-mark.svg`, `assets/logo-wordmark.svg` — the brand marks
