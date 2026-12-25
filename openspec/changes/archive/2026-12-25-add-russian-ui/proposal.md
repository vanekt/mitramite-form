## Why

The in-page interface is Spanish only, while most users run Chrome in Russian. The extension name and description are already localized, but the form itself is not.

## What Changes

- Add Russian as a second in-page interface language next to Spanish.
- Add a language switch (ES / RU) to the widget.
- On first use, pick the language from the browser: Russian for a Russian browser, Spanish otherwise.
- Remember a manual choice in the site's `localStorage`.
- Only texts written by the extension are translated. Data returned by the site (statuses, stage titles and descriptions, history, images) stays in Spanish.

## Capabilities

### New Capabilities

- `interface-language`: language of the widget's own texts, its default, switching and persistence.

### Modified Capabilities

None (there are no specs yet).

## Impact

- `content.js`: text table, rendering, one new `localStorage` key.
- `PRIVACY.md`: the language choice is now stored.
- `README.md`, `README-RU.md`, `README-ES.md`, `CLAUDE.md`: they state that the interface is Spanish.
- No new permissions, dependencies or network requests.
