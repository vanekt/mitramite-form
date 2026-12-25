# review-request Specification

## Purpose

Asks returning users, without getting in the way, to review the extension in the Chrome Web Store.

## Requirements

### Requirement: When the request appears
The widget SHALL show the request below the case card only after a successful check of a case that had been found before, and SHALL NOT offer anything in exchange for a review.

#### Scenario: Returning check
- **WHEN** a previously found case is checked successfully
- **THEN** the request is shown below the card with a link

#### Scenario: First check or error
- **WHEN** the case is checked for the first time, or the check fails
- **THEN** no request appears

### Requirement: Cannot be dismissed
The request SHALL have no dismiss control, SHALL NOT be hidden by following the link, and SHALL NOT store anything.

#### Scenario: Link followed
- **WHEN** the user follows the link
- **THEN** the reviews page opens in a new tab and the request stays

### Requirement: Follows the interface language
The request SHALL use the selected interface language.

#### Scenario: Language switch
- **WHEN** the request is visible and the user switches language
- **THEN** its text changes without a request to the site
