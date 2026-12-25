## Context

`TEXTS` in `content.js` holds `es` and `ru`; the switch buttons are built from its keys. The saved value is validated against the two codes.

## Goals / Non-Goals

**Goals:** a third language with the same behaviour.

**Non-Goals:** translating site data; changing `_locales`.

## Decisions

- **Validate the saved code against the dictionary keys**, so adding a language needs no extra condition.
- **Order of buttons: ES, EN, RU**, the site's language first.
- **Official names stay in Spanish** (Migraciones, Correo Argentino, Certificado de Pre-identificación), as in the Russian texts.

## Risks / Trade-offs

- [Spanish speakers with an English browser now see English] → One click on `ES`, remembered afterwards.
