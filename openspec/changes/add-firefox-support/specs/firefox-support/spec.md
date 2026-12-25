## Purpose

Lets Firefox users use the extension and sends them to the Firefox add-on page.

## ADDED Requirements

### Requirement: Works in Firefox
In Firefox 140 or later the extension SHALL offer the same lookup form and toolbar popup as in Chrome.

#### Scenario: Check and recheck
- **WHEN** a Firefox user checks a case on the site and later selects it in the popup
- **THEN** the result is shown both times

### Requirement: Store links match the browser
Review and share links SHALL point to, and name, the store of the browser in use.

#### Scenario: Firefox
- **WHEN** the review request or share link is used in Firefox
- **THEN** it refers to the addons.mozilla.org page

#### Scenario: Chromium
- **WHEN** it is used in a Chromium browser
- **THEN** it refers to the Chrome Web Store as before
