## Why

A noticeable share of users run Chrome in English and get the interface in Spanish.

## What Changes

- Add English as a third interface language with an `EN` button in the switch.
- An English browser gets English by default. Russian stays for a Russian browser, Spanish for all others.
- A previously saved choice keeps working.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `interface-language`: default language and the set of languages in the switch.

## Impact

- `content.js`: one more dictionary and default detection.
- `PRIVACY.md`, the three READMEs, `CLAUDE.md`: they list the languages.
- No new storage, permissions or requests.
