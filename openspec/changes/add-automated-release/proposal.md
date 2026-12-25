## Why

Releasing is manual: build the zip, create the GitHub Release, attach the file.

## What Changes

- A GitHub Actions workflow that runs on a `v*` tag, builds the package and publishes a GitHub Release with it.
- Uploading to the Chrome Web Store stays manual.

## Capabilities

### New Capabilities

- `automated-release`: publishing a GitHub Release from a version tag.

### Modified Capabilities

None.

## Impact

- New `.github/workflows/release.yml`; release steps in `CLAUDE.md`.
- The extension itself is unchanged.
