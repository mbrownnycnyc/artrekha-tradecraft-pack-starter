# Methodology

This repo is the ARTREKHA half of the tradecraft-pack production line defined by the Morrigan skills.
The methodology lives in those skills; this file is the local pointer so a fork is self-explaining.

## The pipeline

    acquire -> triage/route -> deep research -> produce -> register (here) -> human review -> promote

- **acquire / triage / route / register / govern** are owned by the Morrigan skills:
  - `tradecraft-production` (hub: pipeline, routing gate, ledger, governance)
  - `tradecraft-scheduled-harvest` (P1 poll), `tradecraft-oneshot-bulletin` (P2 one-shot),
    `tradecraft-feed-stix-taxii` (P3 feed)
- **deep research + produce** are owned by `artrekha-tradecraft-pack` in the ARTREKHA repo.
- **promote** is a human action into `server/src/engine/steering.ts` and `docs/steering/`.

## Routing (what reaches this repo)

A source produces an ARTREKHA pack only for behaviour an operator should reproduce safely in an
authorized test. The routing gate (in `tradecraft-production/references/routing.md`) excludes
destructive, self-propagating, evasion and anti-forensics behaviour from steering and routes it to
ANTEX. Indicators from a feed are detection signals, never targets.

## Pack format

`packs/<pack-id>/`:

- `pack.json` - portable, promotion-ready fields (id, title, source, attack, dispositions,
  constraints, edge_cases, coverage, status).
- `README.md` - source, dispositions table, edge-case findings, promotion steps.
- `steering-fragment.ts` - the exact `STEERING_PACKS` entry to paste, in the existing operator voice.

## Promotion

See `CONTRIBUTING.md`. In short: review against the ARTREKHA RoE, paste the fragment into
`STEERING_PACKS`, copy the writeup into `docs/steering/`, add the coverage note, run the steering
tests, and only then consider adding the pack to `DEFAULT_PACKS`.
