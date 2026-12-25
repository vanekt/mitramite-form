## Context

`content.js` keeps the last status of every found case, which tells whether a case was found before. The card is rebuilt on language switch and replaced on each check.

## Goals / Non-Goals

**Goals:** one quiet line.

**Non-Goals:** popups, star widgets, filtering users by satisfaction, counting clicks.

## Decisions

- **"Returning" means `lastStatus[num]` existed before this check.** No counter needed, and newcomers are not asked before the extension has been useful.
- **A separate element after the card list**, not part of the card, so card rebuilding stays unchanged.
- **No dismissal and no stored state.** The line is small and sits under the card, so hiding it is not worth a button or a `localStorage` key.
- **Link:** the listing URL from the README with `/reviews` appended.

## Risks / Trade-offs

- [Users who already left a review still see the line] → It is small; accepted.
- [User installed from a ZIP] → They see the store link too; harmless.
