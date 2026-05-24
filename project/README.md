# Maniagum VTT — Design System

Maniagum is a **virtual tabletop (VTT)** for tabletop role-playing games — the
DM's binder, the players' character sheets, the battlemap, and the dice tray, all
running in one browser tab. It sits in the same product space as **Foundry VTT**
and **Roll20**, but with a more deliberate, atelier-feel aesthetic: an actual
table, candlelit, with hand-marked maps and inked stat blocks — not a chrome
fantasy app.

This document is the system. Everything visual, verbal, and structural that we
ship has to fit through here.

---

## Sources

- **GitHub** — [`ThiagoAguirre/maniagum`](https://github.com/ThiagoAguirre/maniagum)
  (branch `master`). Browsed via `github_get_tree` / `github_read_file`.
  > ⚠️ At the time of writing, this repo is a stock **CakePHP 5.x application
  > skeleton** with a single `Users/login` + `register` page. It has no
  > VTT-specific UI, branding, or design tokens — the only assets are CakePHP's
  > default Raleway webfont, the Cake dingbat font, and the Cake logo. So this
  > design system is **founded on the product premise** ("a VTT in the spirit
  > of Foundry / Roll20") rather than lifted from the repo. The CakePHP
  > skeleton informs *that the app uses server-rendered PHP templates plus a
  > realtime JS layer*, but not what the UI should look like.

The reader is encouraged to explore the repo to track upstream conventions
(routing, form helpers, layout templates) when building real production
artifacts.

---

## Pillars

1. **The table is the product.** Everything is staged on a felt / wood / stone
   surface. Panels are *trays, sleeves, and binders* set on that surface — they
   cast soft shadows, they have weight, they don't float in space.
2. **Ink, parchment, candle.** The three material tones we mix: cold black
   ink, warm aged paper, and the small honey-gold light a candle throws on
   both. Avoid neon, avoid pure white, avoid gradients that read as "tech".
3. **Mechanics are first-class.** Dice notation, modifiers, conditions,
   initiative — these are the nouns and verbs. Type them in a monospace face
   and treat them with the same care as code.
4. **The DM is a craftsman.** Tools should feel like instruments, not toys.
   Tight tolerances, real keyboard shortcuts, no celebratory animation when you
   roll a 20 — the *roll itself* is the celebration.

---

## Content fundamentals

See the **Content fundamentals** section below for the writing rules.

## Visual foundations

See the **Visual foundations** section below for color / type / shadows /
borders / motion.

## Iconography

See **Iconography** below.

---

## Project index

```
README.md                  ← you are here
SKILL.md                   ← Claude / Agent Skill entry point
colors_and_type.css        ← the token sheet (load this first)
assets/
  logo-mark.svg            ← 96×96 d20-in-ring mark
  logo-wordmark.svg        ← lockup with MANIAGUM in Cinzel
preview/                   ← design-system cards (Type · Colors · Spacing · Components · Brand)
  type-*.html              ← 5 type specimens
  color-*.html             ← 5 color cards
  spacing-*.html, motion.html
  comp-*.html              ← 9 component cards (buttons → dice tray)
  brand-*.html             ← logo · iconography · voice
ui_kits/
  vtt/                     ← the playing surface kit
    README.md              ← what's inside
    index.html             ← open this for the full mock
    app.jsx                ← top-level App + state
    TopBar.jsx
    InitiativeTracker.jsx
    Battlemap.jsx          ← grid · walls · fog · tokens · candle
    ChatRail.jsx           ← log + tabs
    DiceTray.jsx           ← /r composer
    StatBlock.jsx          ← selected-token sheet
    icons.jsx              ← inline Lucide-style icons
    data.js                ← mock encounter data
```

Read `colors_and_type.css` and `preview/*.html` before building anything new.
Then pick the closest UI-kit screen, copy its components, and adjust.

---

## Content fundamentals

### Voice

Maniagum talks like a **good DM at the table**: dry, precise, occasionally
wry, never excited at you. It doesn't say "Awesome!" — it nods. It doesn't say
"Oops!" — it says "Doesn't hit." It treats players like adults who chose to
spend a Saturday rolling dice.

### Person

- **"You"** is the active player or DM ("You roll initiative").
- **"The party"** / **"the table"** for the group.
- Never **"we"** (the app talking about itself) — the app is invisible.
- Avoid **"users"** in product copy. They are *players* and *gamemasters*.

### Casing

- **Sentence case** for buttons, menus, headings, dialog titles.
  - ✅ "Roll initiative" · "End turn" · "New encounter"
  - ❌ "Roll Initiative" · "ROLL INITIATIVE"
- **Title Case** *only* for proper-noun game terms inside body copy:
  *Action Surge*, *Bless*, *Pact of the Blade*.
- **Small caps** for stat-block labels (STR, DEX, AC, HP). This is a typographic
  rule, not a casing rule — see the type system.

### Length

- **Buttons:** 1–3 words. Verb first.
- **Tooltips:** one sentence, no period if it's a fragment.
- **Empty states:** one line describing what goes here + one action.
- **Read-aloud / lore text:** as long as needed, set in serif, indented like a
  block quote.

### Numbers and dice

- Always use the **standard dice notation**: `1d20+5`, `2d6`, `4d6kh3`.
  Never "1 d 20" or "1D20".
- Modifiers: `+5` / `−2` (use a real minus sign U+2212, not a hyphen, when
  rendering — the token sheet exposes a `--minus` content var).
- Damage types after the number: `8 piercing`, `2d6 fire`.
- DCs: `DC 15 Dexterity` (never "Difficulty Class 15").

### Tone examples

| Situation               | ❌ Off-brand                          | ✅ Maniagum                          |
| ----------------------- | ------------------------------------ | ----------------------------------- |
| Empty character list    | "No characters yet! Let's make one!" | "No characters at this table yet."  |
| Failed save             | "Oh no! You failed!"                 | "Save failed. Take 13 fire."        |
| Login error             | "Oops, something went wrong 😬"      | "That password doesn't match."      |
| Critical hit            | "🎉 CRITICAL HIT! 🎉"                | "Critical. Roll damage twice."      |
| Save confirmation       | "Saved successfully!"                | "Saved."                            |
| Connection lost         | "Yikes — you've been disconnected!"  | "Connection lost. Reconnecting…"    |

### Emoji

**No emoji in product UI.** The candle-and-parchment palette and the chiseled
type do all the affect we need; emoji break it instantly. Exceptions:

- Player **chat messages** are user content — emoji are fine there, rendered
  inline at body size.
- The **rolling-dice glyph** (🎲) is *not* used; we have a real d20 SVG mark.

### Unicode characters we *do* use

- `—` em dash for parenthetical breaks (never `--`).
- `·` middle dot to separate inline metadata: `Lvl 5 · Fighter · 38 HP`.
- `†` dagger for footnoted clauses in stat blocks.
- `↵` to indicate the Enter key in shortcut hints.
- `⌘` `⌥` `⇧` `⌃` for Mac modifier keys; `Ctrl` `Alt` `Shift` spelled out for
  Windows.

---

## Visual foundations

### Surface model

The app stages everything on three layers, in order of distance from the
viewer:

| Layer        | Token         | Color           | Used for                                  |
| ------------ | ------------- | --------------- | ----------------------------------------- |
| **Table**    | `--bg-table`  | `#0F1115`       | The deepest backdrop. Battlemap edges.    |
| **Tray**    | `--bg-tray`   | `#171A21`       | Side panels, modals, the chat column.     |
| **Sleeve**  | `--bg-sleeve` | `#1F242C`       | Cards inside a tray — a stat block, a roll log entry. |
| **Parchment** | `--bg-parchment` | `#EFE3CA`   | Read-aloud, character sheets, handouts.   |

Parchment is the *paper* layer — it inverts the type system (ink-on-paper)
and is used wherever a player would, in real life, be reading from a printed
sheet.

### Color

Five hues, each in a 3-step ramp. Full list in `colors_and_type.css`.

- **Ink** — neutral grays from `#0F1115` to `#E6E2D8`. Backgrounds, type.
- **Parchment** — aged paper, `#EFE3CA` body with `#DCC9A0` shadow and
  `#B59866` rule lines.
- **Candle** — the only warm accent. `#E2B45C` for primary actions,
  selection rings, and the candle-glow halo on hovered tokens.
- **Vermillion** — `#B0413E`. Damage, danger, low HP, the active turn.
- **Moss** — `#6F8B5A`. Healing, save success, "passive" indicators.
- **Lapis** — `#4A6FA5`. Magic, information, the *spell school* tint.

Never mix two accent hues in the same control. Candle is the primary; the
other three are *meanings*, not decoration.

### Type

Three families. All loaded from Google Fonts at build time, with local
fallback in `fonts/`.

- **Cinzel** — display caps. Chapter headings, the logotype, scene names.
- **EB Garamond** — body serif. Read-aloud, character description, lore.
- **Inter** — UI sans. Buttons, menus, chat, every number you'd type.
- **JetBrains Mono** — mono. Dice formulas, macros, IDs.

Scale and tokens in `colors_and_type.css`. Headings use Cinzel only for h1/h2;
below that we drop to Inter at a heavier weight to keep things readable.

> ⚠️ **Font substitution note.** The maniagum repo ships **Raleway** and a
> custom **Cakedingbats** dingbat font (both CakePHP defaults — neither is
> appropriate for a VTT). We've substituted in **Cinzel / EB Garamond / Inter
> / JetBrains Mono** from Google Fonts. If the team has chosen specific
> licensed faces (e.g. *Trajan*, *Garamond Premier Pro*), drop the `.woff2`
> files into `fonts/` and update `colors_and_type.css`.

### Spacing

8-pt grid. Tokens: `--space-1` (4px) through `--space-10` (64px). Density on
the battlemap surface is *tight* (the table is busy); density inside a
character sheet is *loose* (you're reading).

### Radii

- `--r-1` = 2px — chat bubbles, chip tags
- `--r-2` = 4px — buttons, inputs
- `--r-3` = 8px — cards, sleeves
- `--r-4` = 14px — modals
- Battlemap tokens are **circular**. Stat-block sleeves are **square** with
  a 2px brass border.

### Borders

- **Hairline rule** `1px solid var(--ink-rule)` (`#2A2F38` on dark, `#B59866`
  on parchment) — separates list items.
- **Brass rule** `1px solid var(--candle-line)` — the *only* place we draw
  a colored border. Reserved for the active turn ring, the selected token,
  and the primary button focus state.
- **No double borders, no outset, no inset.** All borders are 1px.

### Shadows

Two shadow systems — *inner* (the surface is recessed into the table) and
*outer* (the surface is laid on top of the table).

```
--shadow-inset:  inset 0 1px 0 #00000040, inset 0 -1px 0 #ffffff08;
--shadow-tray:   0 1px 0 #00000060, 0 8px 24px -8px #00000080;
--shadow-modal:  0 24px 60px -12px #000000cc, 0 2px 0 #00000080;
--glow-candle:   0 0 0 1px #E2B45C, 0 0 16px -4px #E2B45C80;
```

The candle glow is **the** active state. Use it sparingly — selection, focus,
the currently-acting token. It should always feel like *one* flame in the
room.

### Backgrounds

- **No gradients in chrome.** Panels are flat.
- **Textures** are allowed in two places: the **table surface** (a subtle
  dark felt or oak grain at ~6% opacity), and the **parchment** (a fiber
  noise at ~12% opacity on the cream).
- **No hand-drawn illustrations** generated by us. Where art is needed
  (a class portrait, a map), it comes from the user's uploaded assets or a
  curated pack. Placeholders are a solid sleeve color with a brass-bordered
  square.
- **No blur / glass** on chrome. The chat column is a flat tray, not a frosted
  pane.

### Motion

- Default ease: `cubic-bezier(0.2, 0.6, 0.2, 1)` over **160ms**. This is the
  *only* curve and duration unless noted.
- Dice rolls have their own sequence: the result number **fades in over 80ms**
  with a 1px upward translate. **No tumbling 3D dice**, no celebratory bounce.
- Hover: 80ms, the surface lifts by 1px (`translateY(-1px)`) and gains
  `--shadow-tray`. No color change.
- Press: surface returns to 0px and the candle glow appears at 50% strength.
- The **active-turn ring** breathes — a 2.4s opacity loop between 0.5 and
  1.0 on the brass border only. This is the only ambient animation.

### Layout rules

- The play surface uses a fixed left rail (combat tracker), a flexible center
  (battlemap), and a collapsible right rail (chat + dice + sheets).
- Modals are **centered, 560–840px wide**, never full-screen except for the
  battlemap-edit and sheet-edit modes.
- Cards inside a list are 8px apart. Never 0px (they merge into a single
  block) and never 16px (they feel disconnected).
- Touch targets ≥ 36px high on chrome, ≥ 44px on the touch-targeted parts of
  the battlemap.

### Transparency and blur

- **Tokens on the battlemap** can be 50% opacity to show "out of sight" or
  "obscured". This is meaningful, not decoration.
- The **fog-of-war** layer is the only place we use blur (4px) — to blur
  the unexplored portion of the map.
- Chrome is never translucent.

### Imagery vibe

- **Warm, low-key, slightly grainy.** Imagine the table by candlelight: deep
  shadows, honey highlights, color desaturated. We do not use cold, bright,
  high-key fantasy art.
- Portraits and tokens are **circular**, with a 2px brass ring and the
  candle glow on the active turn.

---

## Iconography

Maniagum needs two distinct icon systems and we keep them strictly separate.

### 1. UI icons — **Lucide**

For chrome (chevrons, settings cog, eye, lock, pencil, plus, etc) we use
**[Lucide](https://lucide.dev)**, loaded from CDN. Lucide is a clean, even
1.5px stroke set, which sits well next to Inter and stays out of the way of
the parchment and dice motifs.

- Strokes: `1.5px` at 20px size, `1.25px` at 16px size.
- Color: `currentColor` — they always inherit type color.
- We don't customize Lucide; if a glyph doesn't fit, we re-evaluate the UI,
  not the icon.

> ⚠️ The maniagum repo ships **Cakedingbats**, a dingbat font tied to the
> CakePHP demo skeleton — *not* a VTT icon set. We're substituting Lucide
> as the closest CDN-available 1.5px-stroke set. If a custom icon font is
> commissioned, drop it into `fonts/` and switch.

### 2. Game icons — bespoke SVG marks

For game-meaning glyphs (dice faces, conditions, schools of magic, damage
types, action / bonus / reaction) we ship a small set of bespoke SVG marks
in `assets/icons/game/`. These are heavier, **filled** marks designed to read
at small sizes against the candle palette. They are *not* in `currentColor` —
they carry meaning, so they keep their hue:

- **d4 / d6 / d8 / d10 / d12 / d20 / d100** — the dice. Brass-on-ink, with
  the number etched in.
- **Damage types** — fire (vermillion), cold (lapis), poison (moss), and so on.
- **Conditions** — blinded, charmed, frightened, poisoned, prone… A bespoke
  ink-on-parchment glyph each.
- **Action economy** — Action (filled triangle), Bonus (open triangle),
  Reaction (return arrow), Movement (footprint).

Emoji are **not** used in product UI (see Content fundamentals). Unicode
glyphs *are* used in places like keyboard-shortcut hints (`⌘`, `↵`, `⌥`).

---

## Caveats and what's next

- The maniagum repo had **no VTT-specific design content**, so this system is
  founded on the product premise rather than lifted from existing brand. The
  first concrete artifact to ship against the real product will likely shift
  things — keep this doc open as that happens.
- Fonts are Google Fonts substitutions. If real licensed faces exist, drop
  them in `fonts/`.
- Game icons are *described* here and stubbed in `assets/icons/game/`. A real
  illustrator pass should replace them.
