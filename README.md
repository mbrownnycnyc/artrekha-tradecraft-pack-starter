<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo/artrekha-white.png">
    <img alt="ARTREKHA" src="assets/logo/artrekha.png" width="110">
  </picture>
</p>

<h1 align="center">ARTREKHA Tradecraft Pack Starter</h1>

<p align="center"><b>Offensive-emulation tradecraft production line</b> &mdash; threat sources in, ATT&amp;CK-mapped steering-pack drafts out. A forkable template; it deploys nothing.</p>

---

A forkable template for running an **ARTREKHA offensive-emulation tradecraft** production line.
Threat sources come in; curated, ATT&CK-mapped **steering packs** go out as reviewed-ready drafts,
ready to promote into the ARTREKHA product (`server/src/engine/steering.ts` `STEERING_PACKS` +
`docs/steering/`).

This repo holds drafts and the production config. It does **not** deploy anything: promoting a pack
into the product and pushing it to the fleet is a reviewed, two-person-signed human action under the
ARTREKHA Rules of Engagement.

## How a pack gets here

The Morrigan tradecraft skills drive the pipeline:

- `tradecraft-production` - the methodology hub: pipeline, routing gate, ledger, governance.
- `tradecraft-scheduled-harvest` - poll a blog/newsletter weekly (P1).
- `tradecraft-oneshot-bulletin` - action a single advisory now (P2).
- `tradecraft-feed-stix-taxii` - consume a STIX/TAXII feed as objects arrive (P3).
- `artrekha-tradecraft-pack` (in the ARTREKHA repo) - writes the pack body.

Pipeline: acquire -> triage/route -> deep research -> produce -> register (here, as a draft) ->
human review -> promote into the product.

## Layout

    sources/registry.yaml        source catalogue (id, url, pattern, cadence, route, enabled)
    schedules/*.example.yaml      cron for weekly harvest and feed polling
    ledger/seen.jsonl            dedup + parked + fetch-blocked ledger (JSONL)
    samples/                     sample STIX bundle for the feed example
    packs/<pack-id>/             a produced pack: pack.json + README.md + steering-fragment.ts
    docs/METHODOLOGY.md          how this maps to the Morrigan skills
    docs/CONTRIBUTING.md         governance: draft-until-reviewed, ASCII, no real values
    docs/SCHEDULING.md           how to register the weekly/feed schedule (held; not yet registered)

## The adoption rule (what may become ARTREKHA steering)

A technique becomes steering only if emulating it makes an **authorized** test **quieter, safer for
the client, or more accountable**. Destructive, self-propagating, evasion or anti-forensics behaviour
is excluded from steering; where useful it is routed to ANTEX detection instead. ARTREKHA gets a
noise governor, never anonymisation or anti-forensics.

## Example packs (produced as tests)

| Pack | Pattern | Source |
|---|---|---|
| `aspnet-iis-nemesiis` | one-shot | Microsoft + ThreatLocker NemesIIS (CVE-2026-142748) advisories |
| `identity-agent-noise` | scheduled | DOGESEC blog - agent-driven Okta/identity abuse |
| `detection-aware-tempo` | scheduled | Detection Engineering Weekly - AI-SOC alert volume |
| `ai-gateway-secrets-recon` | scheduled | ollieatncsc (NCSC weekly, wk 2026-12-27; harvested via RSS) |
| `stix-feed-emulation` | feed | `samples/stix-bundle.example.json` |
| `aof-hard-limits` | one-shot | StopARTEX and the reports it cites |
| `aof-shared-state-safety` | one-shot | StopARTEX and the reports it cites |
| `aof-client-deconfliction` | one-shot | StopARTEX and the reports it cites |
| `block-aware-pacing` | one-shot | soufianetahiri lab study; sanjeev41924 field report |

Every pack ships as `status: draft`. See `docs/CONTRIBUTING.md` before promoting one.

---

## Contributing

Contributions are welcome on GitHub &mdash; open an issue or a pull request. See **[CONTRIB.md](CONTRIB.md)**.

## License

Released under the **[WTFPL](LICENSE)** (Do What The Fuck You Want To Public License, Version 2).
