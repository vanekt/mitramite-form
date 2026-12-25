# case-details Specification

## Purpose

Shows the service type, case class and delivery address of a case in its card.

## Requirements

### Requirement: Type and class
The card summary SHALL show the service type and the case class returned by the site, with labels in the interface language and values as received, except that type `24` is shown as `24hs`.

#### Scenario: Fields present
- **WHEN** a found case has a type and a class
- **THEN** both are shown in the summary

#### Scenario: Field empty
- **WHEN** one of them is missing
- **THEN** its row is not shown

### Requirement: Delivery address
The card summary SHALL show the delivery address only when the site returns a non-empty one, and MUST NOT substitute the office address for it.

#### Scenario: Address returned
- **WHEN** the response contains a delivery address
- **THEN** it is shown as received

#### Scenario: Address empty
- **WHEN** the delivery address is empty
- **THEN** no address row is shown
