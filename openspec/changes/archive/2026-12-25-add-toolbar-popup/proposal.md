## Why

The extension icon does nothing when clicked, and users have to find the mitramite site themselves.

## What Changes

- Add a popup to the toolbar icon with a button that opens https://mitramite.renaper.gob.ar/ in a new tab.
- Popup texts follow the browser language (English, Spanish, Russian).

## Capabilities

### New Capabilities

- `toolbar-popup`: what the extension icon offers when clicked.

### Modified Capabilities

None.

## Impact

- `manifest.json`: `action.default_popup`.
- New files for the popup, new strings in `_locales`.
- The package command in `CLAUDE.md` must include the new files.
- No new permissions, storage or requests.
