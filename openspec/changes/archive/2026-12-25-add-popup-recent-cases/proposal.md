## Why

Users want to see their latest cases from the toolbar icon and recheck one without typing its number.

## What Changes

- Show the five most recently checked cases in the popup, each with its last known status and check date.
- Clicking a case opens the site in a new tab and checks that case.
- The popup itself sends no requests.
- A header with the extension icon and name.
- A review request and share link at the bottom of the popup, as on the site.

Depends on `add-toolbar-popup`, which must be applied first.

## Capabilities

### New Capabilities

- `popup-recent-cases`: recent cases in the toolbar popup.

### Modified Capabilities

- `toolbar-popup`: the popup is no longer a bare button.

## Impact

- `manifest.json`: `storage` permission and a second content script.
- `content.js`: record check time, announce changes, check a case requested in the address.
- Popup files; `PRIVACY.md`, which says no browser permissions are requested; the package command in `CLAUDE.md`.
