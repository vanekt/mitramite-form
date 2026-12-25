## Context

The summary lists non-empty rows. The fields are `tipo_dni`, `clase_tramite` and `direccion`. In five live cases checked on 2026-12-25, all with postal delivery, `direccion` was empty, so its filled format is unknown.

## Goals / Non-Goals

**Goals:** three more rows from data already received.

**Non-Goals:** the office street address; any extra request.

## Decisions

- **Same summary list, after delivery and office**, so empty rows are skipped by the existing filter.
- **Accept `direccion` as a string or a flat object**, joining non-empty values with commas. The format is not known yet.
- **Keep the express/24h suffix on the stage panel** as it is.

## Risks / Trade-offs

- [The address row may never appear] → Accepted; verify once a filled response is seen.
