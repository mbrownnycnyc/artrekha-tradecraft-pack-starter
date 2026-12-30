# TASKS

Track production steps here (repo convention). One section per run.

## Bootstrap (2026-12-29)

- [x] Scaffold repo (sources, schedules, ledger, docs, samples, packs).
- [x] Seed `sources/registry.yaml` with the four example sources.
- [x] Produce example packs as tests:
  - [x] `aspnet-iis-nemesiis` (one-shot: Microsoft + ThreatLocker NemesIIS CVE-2026-142748)
  - [x] `identity-agent-noise` (scheduled: DOGESEC - agent Okta/identity abuse)
  - [x] `detection-aware-tempo` (scheduled: Detection Engineering Weekly - AI-SOC alert volume)
  - [x] `stix-feed-emulation` (feed: samples/stix-bundle.example.json)
- [x] Record ledger entries for each produced pack.

## Review queue (human, before promotion into the ARTREKHA product)

- [ ] `aspnet-iis-nemesiis` - confirm worm/propagation and Defender-exclusion steps stay excluded;
      confirm machineKey handling is findings-only.
- [ ] `identity-agent-noise` - confirm app-assignment logging constraint is enforceable.
- [ ] `detection-aware-tempo` - confirm deconfliction tags map to the operator's SOC.
- [ ] `stix-feed-emulation` - confirm indicators are routed to ANTEX, never used as targets.
