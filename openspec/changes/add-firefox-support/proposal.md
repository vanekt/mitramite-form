## Why

Firefox users cannot install the extension.

## What Changes

- Make the same package installable in Firefox 140+ and publish it on addons.mozilla.org (AMO).
- In Firefox, review and share links point to the AMO page instead of the Chrome Web Store.
- The first AMO submission and later uploads stay manual.

## Capabilities

### New Capabilities

- `firefox-support`: running the extension in Firefox and pointing to the right store.

### Modified Capabilities

None. `review-request` and `share-extension` speak of the Chrome Web Store, which stays true for Chrome; the Firefox behaviour is specified here.

## Impact

- `manifest.json`: `browser_specific_settings`.
- `content.js`, `popup/popup.js`: store address and store name by browser.
- READMEs, `PRIVACY.md`, `CLAUDE.md`.
