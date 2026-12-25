## Why

The API returns the service type, the case class and a delivery address field that the card does not show.

## What Changes

- Add the service type (regular, express, 24h) and the case class to the card summary.
- Add the delivery address to the summary when the site sends one.

## Capabilities

### New Capabilities

- `case-details`: additional case fields in the card summary.

### Modified Capabilities

None.

## Impact

- `content.js`: three summary rows and their labels in three dictionaries.
- No new storage, permissions or requests.
