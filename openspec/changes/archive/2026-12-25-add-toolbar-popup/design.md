## Context

The extension has a single content script in the page's main world and no extension pages. Names and descriptions already come from `_locales`.

## Goals / Non-Goals

**Goals:** a one-button popup.

**Non-Goals:** checking a status from the popup, settings, sharing the widget's language choice (it lives in the site's `localStorage`).

## Decisions

- **Static `popup/` folder** with HTML, CSS and a small script; extension pages do not allow inline scripts.
- **A plain link with `target="_blank"`** styled as a button, so no `tabs` permission is needed.
- **Texts through `chrome.i18n` and `_locales`.** The rule against `chrome.*` concerns `content.js` only.

## Risks / Trade-offs

- [Popup language may differ from the one picked in the widget] → Accepted.
