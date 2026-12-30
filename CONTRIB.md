# Contributing to artrekha-tradecraft-pack-starter

This is a forkable template for an **ARTREKHA offensive-emulation tradecraft** production line: threat
sources come in, curated ATT&CK-mapped **steering-pack drafts** go out. It deploys nothing. Read
`README.md`, `docs/METHODOLOGY.md` and `docs/CONTRIBUTING.md` first.

> **Where to contribute:** this project's public home is **GitHub**. Open an issue or a pull request
> here, against the `main` branch. The intended way to *use* this repo is to **fork** it and run your
> own production line; contributions here improve the template, its methodology and its examples.

## Ground rules

1. **Everything ships as a draft.** A pack is `status: draft` until a two-person-signed human promotes
   it into the ARTREKHA product (`server/src/engine/steering.ts` `STEERING_PACKS` + `docs/steering/`)
   under the Rules of Engagement. Nothing here deploys, pushes to a fleet, or auto-promotes.
2. **The adoption rule is the gate.** A technique becomes ARTREKHA steering only if emulating it makes
   an *authorized* test **quieter, safer for the client, or more accountable**. Destructive,
   self-propagating, evasion or anti-forensics behaviour is excluded from steering and routed to ANTEX
   detection instead. ARTREKHA gets a noise governor, never anonymisation or anti-forensics.
3. **No real values, ever.** No real targets, hostnames, client names, credentials or secrets &mdash;
   in packs, sources, the ledger, config or commit messages. Keep sources as URLs plus the ledger, not
   raw dumps. Every example uses a documentation placeholder (`example.lan`, RFC 5737 ranges such as
   `192.0.2.0/24`, generic personas). Private config lives in `config/*.private.yaml` (gitignored).
4. **ASCII only** in packs, config, scripts and docs.

## How a pack is produced

The Morrigan tradecraft skills drive the pipeline (`tradecraft-production` and the P1/P2/P3 pattern
skills); the `artrekha-tradecraft-pack` skill in the ARTREKHA repo writes the pack body. The flow is
acquire -> triage/route -> deep research -> produce -> register here as a draft -> human review ->
promote into the product. See `docs/METHODOLOGY.md`, and `docs/CONTRIBUTING.md` for the promotion
governance.

## Pull requests

- Fork the repository, work on a topic branch, then open a pull request against `main`.
- Keep commits small, with a message that says *why*.
- A new or changed example pack must stay `status: draft` and cite a public source.
- Never commit scratch, fetched raw source bodies, or private config (`config/*.private.yaml`).
- Say in the PR description what you could not verify.
