# toolbar-popup Specification

## Purpose

Lets users reach the mitramite site from the extension icon in the browser toolbar.

## Requirements

### Requirement: Open the site
The popup SHALL offer a button that opens the mitramite site in a new tab, under a header with the extension icon and name.

#### Scenario: Button clicked
- **WHEN** the user clicks the icon and then the button
- **THEN** https://mitramite.renaper.gob.ar/ opens in a new tab

### Requirement: Browser language
The popup SHALL use the browser's interface language: Spanish, Russian, or English otherwise.

#### Scenario: Russian browser
- **WHEN** the browser interface is Russian
- **THEN** the popup texts are in Russian
