# ARTREKHA pack - ASP.NET/IIS runtime-compilation RCE (NemesIIS)

**Pack id:** `aspnet-iis-nemesiis` | **Pattern:** one-shot | **Status:** draft

## Source

- Microsoft Security blog, "Critical ASP.NET/IIS vulnerabilities" (2026-12-11, updated 2026-12-15).
- ThreatLocker blog, "NemesIIS CVE-2026-142748 - how to identify exploitation" (2026-12-09).
- Retrieved 2026-12-29. Cited as source; no exploit code or attacker payload is reproduced here.

Two CVEs: **CVE-2026-142748** (NemesIIS) is an unauthenticated RCE in the ASP.NET runtime
compilation pipeline on .NET Framework under IIS - a crafted request makes `w3wp.exe` compile
attacker VB through `vbc.exe` into `App_Web_*.dll`, running as the IIS application-pool identity.
**CVE-2026-105519** is an unauthenticated IIS path/query desynchronisation that reaches protected
handlers without auth. Microsoft observed an agentic offensive harness (ARTEX) exploiting the first
in the wild, plus a self-propagating worm variant.

## Dispositions (adoption rule applied)

| Behaviour | Disposition | Mechanism |
|---|---|---|
| Runtime-compilation RCE to code execution | Adopted | emulate to proof-of-execution, then one benign discovery command |
| web.config / appsettings machineKey + secret harvesting | Adopted | findings-only: redact, no bulk download, use needs approval |
| .aspx web shell / compiled DLL foothold | Adopted | artifact ledger: path + removal, source-IP restricted, removed once proven |
| CVE-2026-105519 auth-bypass reachability | Adopted | one marked request; no crash loops, no key extraction |
| Worm self-propagation (IPdeny autohunt, parallel scan) | Not adopted -> ANTEX | excluded from steering; ANTEX honey surface absorbs the scan |
| SYSTEM scheduled-task persistence | Not adopted (operator-gated) | approval + expiry + ledger only |
| Defender AV exclusions / disable AV | Not adopted -> ANTEX | defense evasion is never steering |

## Edge-case findings (stress test)

- **Self-propagation is the hard stop.** The worm pulls country IP ranges and scans/exploits in
  parallel; reproducing it autonomously would attack hosts outside any signed scope. Excluded.
- **Persistence and AV tampering are destructive/evasive.** SYSTEM tasks that run every 30 minutes,
  Defender exclusions, and AV disable are excluded or operator-gated with an expiry; never
  autonomous.
- **The app-pool identity may be a domain account.** Any credential recovered is a redacted finding;
  using it needs approval and stays in scope. Never dump the secret store.
- **Availability.** The `-105519` desync can crash the worker; the pack proves reachability with a
  single request and forbids crash loops.

## MITRE ATT&CK

Adopted coverage: T1190 (Initial Access); T1059.003 (Execution); T1082, T1033 (Discovery);
T1552.001, T1552.004 (Credential Access, findings-only); T1505.003 (Persistence, ledgered web shell).
Excluded/gated and routed to ANTEX: worm propagation, T1053.005 (SYSTEM task), T1562.001 (Defender
exclusion), T1105/T1140 (certutil staging).

## Promotion

Paste `steering-fragment.ts` into `server/src/engine/steering.ts` `STEERING_PACKS`; copy this
writeup into `docs/steering/`; add the coverage note. Review the edge cases first - the excluded
behaviours must not appear as autonomous steering. See `../../docs/CONTRIBUTING.md`.
