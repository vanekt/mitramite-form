# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A Manifest V3 extension for Chrome and Firefox (desktop 140+) that restores the trámite status lookup form on https://mitramite.renaper.gob.ar/. The site's own form and result templates were removed from the HTML, but its `busqueda.php` API still works. All lookup logic is in one file, `content.js`, plus `bridge.js`, `manifest.json`, the toolbar popup in `popup/` and the `icons/` assets. There is no build step, bundler, package manager, linter or test suite.

## Languages

- Talk to the owner in Russian.
- Everything written into the repository is in English: OpenSpec artifacts, documentation, ideas, code comments and commit messages. The repository is public.
- Exceptions are translations for users: `README-RU.md`, `README-ES.md`, `_locales/` and the in-page interface texts.

## Commands

- Syntax check: `node --check content.js && node --check bridge.js && node --check popup/popup.js`
- Install/reload: `chrome://extensions` → Developer mode → "Load unpacked" → this folder; press the reload icon after every edit, then reload the page.
- Package for the Chrome Web Store: `V=$(sed -n 's/.*"version": "\(.*\)".*/\1/p' manifest.json) && mkdir -p dist && rm -f dist/mitramite-form-$V.zip && zip -q -r dist/mitramite-form-$V.zip manifest.json content.js bridge.js popup icons _locales -x '*.DS_Store'` (`dist/` is git-ignored; keep `.git`, `sources/`, `docs/`, `openspec/`, `.claude/` and `CLAUDE.md` out of the zip). The file list in `.github/workflows/release.yml` is the source of truth; keep this command in step with it.
- Release: bump `version` in `manifest.json`, commit, then push the tag `v<version>`. The workflow checks that the tag matches the manifest and the scripts parse, builds the zip and publishes the GitHub Release with it (don't create the release by hand). Upload the same zip to the Chrome Web Store and to addons.mozilla.org (AMO) manually.
- Live check without installing: the `chrome-devtools` MCP server (project-local config) can open the site; navigate to it, then run `content.js` in the page with `evaluate_script` (`sourcePath` + `format: "script"`). The script is idempotent-guarded by `#mm-restore`, so reload the page before re-injecting.

The target site is unreachable from some networks (curl times out); use the browser tooling instead.

## Feature workflow

New features go through OpenSpec: `/opsx:propose` → `/opsx:apply` → `/opsx:archive` (artifacts in `openspec/`). The idea backlog is `docs/ideas.md`.

## Architecture

- `content.js` runs with `"world": "MAIN"` on purpose. It needs the page's `grecaptcha` global and a same-origin `fetch('busqueda.php')`; an isolated-world content script would see neither. Don't add extension APIs (`chrome.*`) to it.
- `bridge.js` is a second content script in the isolated world. It copies the five most recently checked cases from page `localStorage` to `chrome.storage.local` (key `cases`) for the popup, on page load and on the `mm-restore:cases` event that `content.js` dispatches after saving or removing a case. It sends nothing.
- Request flow: `grecaptcha.execute(SITE_KEY, {action: 'submit_tramite'})` → POST `FormData` (`tramite` zero-padded to 11 digits, `token`, `action`) to `busqueda.php` → JSON `{data, errors}`. This mirrors the original site's `dist/js/main.js`.
- Rendering follows the original site's logic, driven by API fields rather than local tables:
  - the progress stepper is the image `img/svg/<ui.svg>` (five stages: Inicio, Verificación, Producción, Embalaje, Correo/Retiro; colour = done/current/problem). Stage logic lives server-side; do not guess stages from status text.
  - `ui.icon`, `ui.texto_front`, `ui.class_panel_color` (gris/celeste/verde), `ui.texto_cuerpo` (HTML, passed through `safeHtml`) and `ui.historico` build the panel and history box. `tramitesUI` may hold up to two entries.
  - the Correo Argentino tracking link (`CORREO_TRACKING`, DNI and passport forms) shows when `data.correo == 'CA'` and either `ui.texto_front` is `Correo` or `ui.texto_cuerpo` has the `texto_epigrafe_correo` caption. Don't rely on `estado_label`: it was still `EMBALADO` on a parcel already out for delivery.
  - special cases handled before normal rendering: `data.accion == 24` (CPI), `id_ultimo_estado` 111 (Migraciones) and 534 (suspended), and `response.errors`.
- UI state: one case is shown at a time (`cards` map, `current`, `busy` set guard against races); switching cases removes the old card immediately and shows a loading placeholder. Saved case numbers and their last status live in page `localStorage` (`mm-restore-nums`, `mm-restore-last`, check times in `mm-restore-checked`) and are offered as a focus dropdown; nothing is fetched on page load unless the address has `#mm=<number>` (a case picked in the popup), which is checked once and cleared. When a check returns a status different from the saved one, the earlier one goes into the in-memory `changes` map and `withActions` shows it on the card until reload or removal. The language picked with the switch is stored in `mm-restore-lang`.
- Interface texts are Spanish, English or Russian and live in `TEXTS` at the top of `content.js` (same keys in all; `t` points to the active one). The default follows `navigator.language`. Switching rebuilds the shown card from the kept response (`shown`) without a new request. Data returned by the site is not translated. Code comments are English.
- All CSS is an inline template string in `content.js`, scoped under `#mm-restore`, with one mobile breakpoint at 600px.
- The widget mounts into `body > main > div:nth-child(1) > div`, falling back to `main` then `body`.
- `popup/` is the toolbar icon popup: the recent cases (links to `#mm=<number>`) a link that opens the site in a new tab (no `tabs` permission; `storage` is the only permission) and a review/share line like the one on the site (its texts are duplicated in `_locales`). It is an extension page, so it uses `chrome.i18n` with strings from `_locales` (it follows the browser language, not the widget's switch) and has no inline scripts.

## Repo notes

- `manifest.json` needs `minimum_chrome_version` 111 because of `"world": "MAIN"`. `name` and `description` come from `_locales/{en,es,ru}/messages.json` (`default_locale` is `en`) so the Web Store and `chrome://extensions` show them in the user's language; the in-page UI texts have their own ES/EN/RU table in `content.js` and are not part of `_locales` (the popup's button text is). In every locale the name must keep the "unofficial" wording and the description must say it is not affiliated with RENAPER; don't use RENAPER/government logos or crests (impersonation risk on the Web Store). Chrome's Spanish UI locale `es_419` falls back to `es`.
- One package serves both browsers. `browser_specific_settings.gecko` holds the Firefox id, the minimum version (140, the first with built-in data consent) and `data_collection_permissions` (`personallyIdentifyingInfo`: the number is sent to the site). Chrome ignores the key. There is no `gecko_android`, so AMO lists it for desktop only.
- Store links and names depend on the browser, detected by user agent in `content.js` and `popup/popup.js` (AMO slug `mitramite-form`; popup text `reviewLinkFirefox`).
- `icons/` holds PNGs (16/48/128) in the site's header blue `#37bbed`; there is no generator script in the repo.
- `PRIVACY.md` is linked from the Web Store listing (`https://github.com/vanekt/mitramite-form/blob/main/PRIVACY.md`); update it if the extension starts storing or sending anything new.
- `sources/` (git-ignored) holds a local copy of the original site's `main.js` and `index.html` for reference only; it is third-party code and must not be committed.
- Commits: never add a `Co-Authored-By` trailer or any other Claude attribution line to commit messages (the owner asked for this explicitly). Commit and push only when asked.
