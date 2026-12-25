## Why

People check the same case again and again, and have to remember the previous result to tell whether anything moved. The extension already saves the last status of each case.

## What Changes

- Mark the case card when the status differs from the one saved at the previous check, showing the earlier status.
- Keep the mark until the page is reloaded.

No background checks or notifications: comparison happens only when the user checks a case.

## Capabilities

### New Capabilities

- `status-change-indicator`: telling the user that a case's status changed since the previous check.

### Modified Capabilities

None.

## Impact

- `content.js`: comparison before saving, one mark on the card, one text in each dictionary.
- No new stored data, permissions or requests; `PRIVACY.md` and the READMEs mention the new use of the saved status.
