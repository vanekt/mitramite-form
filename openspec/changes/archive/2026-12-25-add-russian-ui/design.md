## Context

All widget strings live in the `t` object in `content.js`. The script runs in the page's main world, so `chrome.i18n` is not available. Cards are built once from the API response and the response is not kept afterwards.

## Goals / Non-Goals

**Goals:** two languages, a switch, no extra requests.

**Non-Goals:** translating server data or images; a third language; changing `_locales`.

## Decisions

- **One dictionary per language inside `content.js`**; `t` points to the active one. Using `_locales` would need an isolated-world script to pass strings over, which is too much for about 20 strings.
- **Re-render from the last result.** Keep the response (or error) of the shown case and build its card again on switch. Refetching would spend a reCAPTCHA call and could fail; patching DOM text nodes is fragile.
- **Default from `navigator.language`.** It follows the browser, not the Spanish page.
- **Storage key `mm-restore-lang`**, read and written with the existing safe helpers. Saved only on manual choice.
- **Switch placement:** next to the widget title, two text buttons `ES` / `RU`.
- **History link label** combines an extension word with a Spanish stage title, so it is written as `История (Correo)` in Russian instead of one mixed phrase.
- **`lang` attribute on the widget root** follows the active language.

## Risks / Trade-offs

- [Mixed languages on screen] → Expected: server texts stay Spanish. Translating statuses depends on the postponed glossary idea.
- [Chrome auto-translate may still rewrite the widget] → Check manually with the page translated.
- [Expanded history and JSON panels close on switch] → Accepted, switching is rare.
