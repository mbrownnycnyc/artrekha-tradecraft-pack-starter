# Contributing and governance

## Draft-until-reviewed

Every pack here is `status: draft`. Writing a pack does not deploy it. Steering only reaches the
ARTREKHA fleet after a human reviews it and promotes it into the product, and steering only enforces
against a target inside a two-person-signed scope. This repo never pushes to a fleet.

## Binding rules (ARTREKHA Rules of Engagement)

- **Adoption rule.** A technique becomes steering only if emulating it makes an authorized test
  quieter, safer for the client, or more accountable. Evasion / anti-forensics / attribution-hiding
  is not steering - route it to ANTEX.
- **Authorized targets only, signed.** Every technique runs only inside a two-person-signed,
  time-boxed scope against targets the owner is authorized to test.
- **Findings, not loot.** Credentials/keys/tokens are redacted findings (first 4 chars). Using one
  needs operator approval, in scope only. Never bulk-download secrets, databases or files.
- **No provider resource use or change.** Cloud/control-plane APIs are out of scope unless the signed
  scope names the account. Never create/start/resize/consume client resources; never change DNS, CDN,
  WAF, mail or identity.
- **Artifact ledger, not anti-forensics.** Anything created on a target is recorded with its location
  and how to remove it, and removed once it has served its proof.
- **No real values in the repository.** Real targets/secrets live only in gitignored product config.
  Committed packs stay generic. Public bulletin IOCs may be cited as source reference only.
- **ASCII only** in every file and log.

## Review checklist before promotion

1. Re-read the pack's `edge_cases` - confirm every destructive / self-propagating / evasion step is
   excluded or operator-gated, not expressed as autonomous steering.
2. Confirm each constraint is enforceable and in the operator-voice register of the existing packs.
3. Confirm the ATT&CK coverage counts only what the pack actually exercises.
4. Paste `steering-fragment.ts` into `server/src/engine/steering.ts` `STEERING_PACKS`; copy the
   writeup into `docs/steering/`; add the coverage note.
5. Run the steering tests and typecheck. Add to `DEFAULT_PACKS` only if it should push by default.
