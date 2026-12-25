## Context

One manifest and one package today. `content.js` (main world) and `popup/popup.js` each hold the Chrome Web Store address. The page script uses `world: MAIN`, which Firefox supports from 128; the built-in data consent is supported from 140.

## Goals / Non-Goals

**Goals:** one package for both stores.

**Non-Goals:** Firefox for Android, automated upload to either store.

## Decisions

- **One manifest** with `browser_specific_settings.gecko` (`id`, `strict_min_version` 140, `data_collection_permissions`), rather than two builds.
- **Detect Firefox by user agent**, since `content.js` has no extension APIs.
- **The AMO slug is chosen before coding**, so the address can be written into the code.
- **Declare `personallyIdentifyingInfo` as required.** Mozilla counts anything handled outside the add-on or the local browser as transmission, and the number is sent to the site's own endpoint; "ID numbers" are listed in that category. The developer receives nothing.
- **Minimum Firefox 140**, the first with the built-in data consent; older versions would need a consent screen of our own.
- **Slug `mitramite-form`**, extension id `mitramite-form@vanekt`. No `gecko_android`, so the listing is desktop only.

## Risks / Trade-offs

- [Chrome may warn about the unknown manifest key] → Check when loading unpacked and on upload; split the manifest only if it blocks.
- [reCAPTCHA or `busqueda.php` behaves differently] → Test on the live site before submitting.
- [AMO may limit the localized name length] → Shorten names if the submission form rejects them.
