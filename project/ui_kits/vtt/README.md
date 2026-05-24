# Maniagum VTT — UI kit

A high-fidelity, click-through recreation of the **playing surface** — the
single screen a DM and players see during a session.

## What's inside

| File | What it is |
| --- | --- |
| `index.html` | Mounts the kit. Open this to see the screen. |
| `app.jsx` | Top-level layout: top bar, left rail (initiative), center (battlemap), right rail (chat + dice). |
| `TopBar.jsx` | Brand + scene name + share / settings. |
| `InitiativeTracker.jsx` | Turn order, the candle ring on the active token, round counter. |
| `Battlemap.jsx` | The play surface: grid, walls, tokens, fog. |
| `ChatRail.jsx` | Roll log + player chat in one column. |
| `DiceTray.jsx` | The /r composer with quick-dice + adv/dis. |
| `StatBlock.jsx` | The selected-token sleeve. |
| `icons.jsx` | Inline Lucide-style SVG icons. |
| `data.js` | Mock encounter data — actors, tokens, log entries. |

## Interactive bits

- Click a token to select — its stat block appears in the right rail.
- Quick-dice (d4 … d20) populate the composer; press Enter to roll, the
  formula lands in the log.
- "End turn" advances the initiative tracker.
- Tabs in the right rail switch between Chat, Journal, and Sheets.

The kit is **cosmetic-first** — wiring is minimal mock state, not a real
game engine.

## Visual context

Reads `../../colors_and_type.css` for the design tokens. Don't redefine
colors or type here.
