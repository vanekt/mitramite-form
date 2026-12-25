# popup-recent-cases Specification

## Purpose

Lets users see their most recently checked cases from the toolbar icon and recheck one.

## Requirements

### Requirement: Recent cases in the popup
The popup SHALL list up to five most recently checked found cases, newest first, under a subheading, each with its number, last known status and check date.

#### Scenario: Cases checked
- **WHEN** the user has checked six cases and opens the popup
- **THEN** the five latest are listed, newest first

#### Scenario: Nothing to show
- **WHEN** no case is known to the extension
- **THEN** no list is shown, only the title, the button that opens the site and the review and share line

#### Scenario: Case removed
- **WHEN** the user removes a case from the list on the site
- **THEN** it no longer appears in the popup

### Requirement: Recheck from the popup
Selecting a case SHALL open the site in a new tab and check that case once.

#### Scenario: Case selected
- **WHEN** the user selects a case in the popup
- **THEN** the site opens and shows the fresh result for that case

#### Scenario: Reload afterwards
- **WHEN** the user reloads that tab
- **THEN** the case is not checked again automatically

### Requirement: Review and share line
The popup SHALL show, below the button that opens the site, a request to leave a Chrome Web Store review and a control that copies the store address.

#### Scenario: Share selected
- **WHEN** the user selects the share control
- **THEN** the store address is copied, or shown for copying by hand if the clipboard is unavailable

### Requirement: Data stays in the browser
The extension MUST NOT send case data anywhere in order to show it in the popup.

#### Scenario: Popup opened
- **WHEN** the popup is opened
- **THEN** no network request is made
