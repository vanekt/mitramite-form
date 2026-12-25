## Context

`lastStatus[num]` in `content.js` (stored as `mm-restore-last`) is overwritten by `remember()` after every successful check. The card is rebuilt from the kept response on language switch.

## Goals / Non-Goals

**Goals:** a visible mark using data already stored.

**Non-Goals:** notifications, automatic checks, a history of changes, telling from the suggestions list what changed.

## Decisions

- **Compare `descripcion_ultimo_estado` before `remember()` overwrites it.** A new date with the same text is not a change.
- **Keep changes in an in-memory map `num -> previous status`.** A mark that vanished on the next refresh would be easy to miss; storing it would add data and need a way to dismiss it.
- **Add the mark where the card is assembled**, shared by refresh and language switch, so both show it, including plain-message cards.
- **No separate date in the mark:** the card already shows the date of the current status.

## Risks / Trade-offs

- [The "Previous" row may repeat the earlier status] → Acceptable: that row is the site's history, the mark is about what the user last saw.
- [A change is missed if the page is reloaded right after] → Accepted.
