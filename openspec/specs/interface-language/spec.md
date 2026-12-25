# interface-language Specification

## Purpose

Lets users read the extension's own interface texts in Spanish, English or Russian on the Mitramite page.

## Requirements

### Requirement: Default language
When no choice has been saved, the widget SHALL use Russian if the browser's preferred language is Russian, English if it is English, and Spanish otherwise.

#### Scenario: Russian browser
- **WHEN** a user with preferred language `ru` or `ru-*` opens the page for the first time
- **THEN** the widget texts are in Russian

#### Scenario: English browser
- **WHEN** a user with preferred language `en` or `en-*` opens the page for the first time
- **THEN** the widget texts are in English

#### Scenario: Any other browser language
- **WHEN** a user with another preferred language opens the page for the first time
- **THEN** the widget texts are in Spanish

### Requirement: Language switch
The widget SHALL offer a switch between Spanish, English and Russian that shows which one is active and applies immediately, without reloading the page or requesting case data again.

#### Scenario: Switching with a case shown
- **WHEN** a case is shown and the user selects another language
- **THEN** the form and the case card use the selected language
- **AND** no request is sent to the site

#### Scenario: Switching while a case is loading
- **WHEN** the user switches language before the response arrives
- **THEN** the card appears in the selected language

### Requirement: Choice is remembered
The widget SHALL keep a manually selected language across page loads.

#### Scenario: Reload after switching
- **WHEN** the user selects a language and reloads the page
- **THEN** the widget uses that language regardless of the browser language

#### Scenario: Storage unavailable
- **WHEN** the choice cannot be saved
- **THEN** switching still works until the page is closed

### Requirement: Site data is not translated
The widget SHALL show data returned by the site as received, in any interface language.

#### Scenario: Russian interface with a found case
- **WHEN** the interface is Russian and a case is found
- **THEN** labels, buttons and the extension's messages are in Russian
- **AND** statuses, stage texts and history events remain in Spanish
