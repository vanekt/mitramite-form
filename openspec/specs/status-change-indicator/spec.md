# status-change-indicator Specification

## Purpose

Tells the user that the status of a case differs from what the extension saw at the previous check.

## Requirements

### Requirement: Changed status is marked
When a check returns a status that differs from the saved one, the case card SHALL show a mark in the interface language that includes the earlier status as received from the site.

#### Scenario: Status differs
- **WHEN** the saved status is `A` and a check returns `B`
- **THEN** the card says that the status changed and that it was `A`

#### Scenario: Status is the same
- **WHEN** a check returns the saved status
- **THEN** no mark is shown for a case that had no change since the page was loaded

#### Scenario: First check
- **WHEN** there is no saved status for the case
- **THEN** no mark is shown

#### Scenario: Special states
- **WHEN** the status changed and the case is shown as a plain message
- **THEN** the mark is shown on that card too

### Requirement: Mark lasts for the page session
The mark SHALL stay until the page is reloaded or the case is removed from the list.

#### Scenario: Checking again
- **WHEN** a marked case is refreshed, or reopened after viewing another one, and the status has not changed again
- **THEN** the same mark is shown

#### Scenario: Language switch
- **WHEN** the user switches the interface language
- **THEN** the mark is shown in the new language without a request to the site

#### Scenario: After reload
- **WHEN** the page is reloaded and the status has not changed again
- **THEN** no mark is shown

#### Scenario: Failed refresh
- **WHEN** a refresh of a marked case fails
- **THEN** the data and the mark already shown stay
