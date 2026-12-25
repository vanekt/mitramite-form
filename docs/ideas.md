# Ideas

Backlog of ideas for the extension. An idea taken into work goes through OpenSpec (`/opsx:propose`) and is checked off after release.

## First

- [x] **Russian interface language** with a switch.
- [x] **"Status changed since the last check"** with the change date. Case numbers and last status are already kept in `localStorage`.

## Later

- [x] **English interface language** in addition to Spanish and Russian, default for an English browser.
- [ ] **Status explanations:** what a status means and what to do next. On hold: needs real data, meanings must not be invented.
- [x] **Share button** or a link to the extension, to pass it on to someone else who is waiting.
- [x] **Ask for a review** after a successful check, unobtrusively.
- [x] **Web Store description tuned for search** (DNI, RENAPER, trámite).
- [ ] **New screenshots** for the Web Store and README, including Russian ones.
- [ ] **Firefox version**, to reach users outside Chromium browsers. The package supports Firefox 140+; not yet published on addons.mozilla.org.
- [x] **Automated release** with GitHub Actions: build the zip and create the GitHub Release on a version tag.
- [x] **Delivery address** (street, postal code, province) in the case card, to check it before the courier comes. Shown from `direccion`; unverified on real data, it was empty in every case checked so far.
- [x] **DNI type and class** in the case card.
- [x] **Toolbar popup** on the extension icon, with a button that opens mitramite.

## Needs research

- [ ] **Tracking link for express deliveries.** First collect real express cases and look at the API response: which courier, is there a shipment number.

## Not doing for now

- **Ads in the extension.** On a government site they look like a scam, AdSense and remotely hosted ad scripts are not allowed, and the income would be negligible. Possible alternative: a small "support the author" link under the result.
