## Why

Reviews help the extension be found in the Chrome Web Store, and users are not asked for one.

## What Changes

- Show an unobtrusive line with a link to the Web Store reviews after a successful check of a case the user has checked before.
- The line cannot be closed and stays there after the link is followed.

## Capabilities

### New Capabilities

- `review-request`: asking the user for a Web Store review.

### Modified Capabilities

None.

## Impact

- `content.js`: one element and texts in both dictionaries.
- Nothing new is stored, so `PRIVACY.md` stays as it is.
- No new permissions or requests; the Web Store opens only when the user clicks.
