# share-extension Specification

## Purpose

Lets a user pass the extension's Chrome Web Store address on to someone else who is waiting for a document.

## Requirements

### Requirement: Share link
The widget SHALL offer a share link wherever the review request is shown, in the interface language.

#### Scenario: Returning check
- **WHEN** the review request is shown
- **THEN** the share link is shown next to it

### Requirement: Only the store address is shared
Using the link SHALL copy the store address of the extension and nothing about the user or the case.

#### Scenario: Copy succeeds
- **WHEN** the user activates the link
- **THEN** the store address is in the clipboard
- **AND** the link confirms that it was copied

#### Scenario: Copy fails
- **WHEN** the clipboard cannot be written
- **THEN** the address is shown so that it can be copied by hand
