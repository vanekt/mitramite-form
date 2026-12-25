# automated-release Specification

## Purpose
Publishes a GitHub Release with the extension package when a version tag is pushed.

## Requirements

### Requirement: Release on tag
Pushing a tag `v<version>` SHALL publish a GitHub Release for it with `mitramite-form-<version>.zip` containing only the files the extension needs.

#### Scenario: Valid tag
- **WHEN** a tag matching the manifest version is pushed
- **THEN** a release with the zip and generated notes appears

### Requirement: No release on a bad build
The workflow MUST NOT publish a release when the tag does not match the manifest version or a script has a syntax error.

#### Scenario: Version mismatch
- **WHEN** tag `v0.3.0` is pushed while the manifest says `0.2.0`
- **THEN** the run fails and no release is created
