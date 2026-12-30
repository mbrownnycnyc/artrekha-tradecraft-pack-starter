# ARTREKHA pack - STIX feed emulation hygiene

**Pack id:** `stix-feed-emulation` | **Pattern:** feed | **Status:** draft

## Source

`samples/stix-bundle.example.json` - a fictitious STIX 2.1 bundle (intrusion-set
`EXAMPLE-AGENTIC-ACTOR`, attack-patterns T1190 and T1505.003, and one generic indicator). Worked
example for the `tradecraft-feed-stix-taxii` pattern. Replace with a real TAXII 2.1 collection in
use.

## What this pack governs

Feed ingestion has one sharp edge: an indicator is intelligence, not a target. This pack is the
hygiene that keeps STIX objects on the right side of the adoption rule when they are turned into
emulation steering on arrival.

## Dispositions

| STIX object | Disposition | Mechanism |
|---|---|---|
| attack-pattern (ATT&CK id) | Adopted | emulate in scope; group an intrusion-set's patterns; key by `stix-id@modified` |
| indicator / observed-data (url, hash, domain, ip) | Not adopted -> ANTEX | detection signal only; never a target or replayed |
| malware / tool object | Not adopted | behaviour only; never deploy the sample |

## Edge-case findings

- **Indicators are never targets.** No connecting to, scanning, or replaying an indicator's
  infrastructure. They go to ANTEX as honey/decoy match material and to the blue team as
  deconfliction signals.
- **Dedup and supersede.** A revised object (new `modified`) supersedes its old pack; an unchanged
  object is skipped. The key is `stix-id@modified`.
- **Context objects park.** `report`/`note`/`opinion` carry context, not a technique.

## MITRE ATT&CK

From the sample: T1190 (Exploit Public-Facing Application), T1505.003 (Web Shell). A real feed
contributes whatever its attack-patterns carry.

## Promotion

Paste `steering-fragment.ts` into `STEERING_PACKS`; copy this writeup into `docs/steering/`; add the
coverage note. See `../../docs/CONTRIBUTING.md`.
