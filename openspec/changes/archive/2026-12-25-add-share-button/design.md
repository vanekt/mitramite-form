## Context

The review line under the card list is shown after a returning check. The script runs in the page's main world on an HTTPS page.

## Goals / Non-Goals

**Goals:** one click to get the address.

**Non-Goals:** social network buttons, the system share dialog, referral or usage tracking.

## Decisions

- **`navigator.clipboard.writeText`** rather than `navigator.share`: it behaves the same on Windows and macOS and needs no dialog.
- **Same line and visibility as the review request**, so nothing new appears elsewhere.
- **Address:** the store listing without `/reviews`, without tracking parameters.

## Risks / Trade-offs

- [Newcomers do not see the link] → Accepted, it keeps the first use clean.
