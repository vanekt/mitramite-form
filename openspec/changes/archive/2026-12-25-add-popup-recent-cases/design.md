## Context

Case numbers and statuses live in the site's `localStorage`, which extension pages cannot read. `content.js` runs in the main world and has no `chrome.*` access. No check time is stored, and the saved number list is ordered by first lookup.

## Goals / Non-Goals

**Goals:** recent cases in the popup, one click to recheck.

**Non-Goals:** checking from the popup, background checks, notifications, sync between devices.

## Decisions

- **A small isolated-world content script** copies the data to `chrome.storage.local`. It runs on page load and on an event that `content.js` dispatches after saving or removing a case, since `storage` events do not fire in the same tab.
- **New key `mm-restore-checked`** (number to time) gives the order and the date.
- **Recheck through the URL hash** `#mm=<number>`: `content.js` accepts digits only, checks once and clears the hash.

## Risks / Trade-offs

- [Cases appear only after the site is visited once after updating, older ones without a date] → Accepted.
- [Case numbers are now also kept in extension storage] → State it in `PRIVACY.md`.
