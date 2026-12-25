## Context

The package command is documented in `CLAUDE.md`. There is no CI and no build step.

## Goals / Non-Goals

**Goals:** tag push produces the release.

**Non-Goals:** Web Store upload (needs stored OAuth credentials), tests, version bumping.

## Decisions

- **The `gh` CLI on the hosted runner** instead of a third-party release action: fewer dependencies with write access.
- **`contents: write` only**, with the built-in token.
- **Same file list as the documented package command**, including popup and bridge files.

## Risks / Trade-offs

- [File list drifts from the documented command] → `CLAUDE.md` points to the workflow as the source of truth.
