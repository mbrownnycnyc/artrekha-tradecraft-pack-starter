# ARTREKHA pack - Agent-driven identity abuse accountability

**Pack id:** `identity-agent-noise` | **Pattern:** scheduled (DOGESEC blog) | **Status:** draft

## Source

DOGESEC blog, "Worried about ARTEX? Can you even spot a new Okta user?" (2026-12-29, retrieved
2026-12-29). The post maps public detections against an agent-driven campaign that created Okta
users, reset MFA factors, read OAuth client secrets, and accessed applications with compromised
credentials - and finds that the **application-assignment event** is a detection gap no listed rule
covers.

## Adoption rule applied

Agent-driven identity abuse is fast and quiet. The value ARTREKHA adds is **accountability**: when
the red fleet emulates this behaviour in scope, every identity action is logged so the blue team can
reconstruct it - especially the app-assignment step the post flags as uncovered. Anonymisation of
the actions is not steering; honey identities belong to ANTEX (`okta-agent-identity-abuse`).

## Dispositions

| Behaviour | Disposition | Mechanism |
|---|---|---|
| Create IdP users at volume | Adopted | ledger every created user (event type, principal, timestamp) |
| Application-assignment (the detection gap) | Adopted | never let it pass unlogged |
| MFA-factor reset, OAuth secret read, token use | Adopted | secrets are redacted findings; token use needs approval; never reset a real user's MFA |
| Burst creation outruns SOC grouping | Adopted | pace as distinct attributable events |

## Edge-case findings

- **Production identities are off-limits.** Resetting a real user's MFA or disabling a legitimate
  account is out of scope without explicit approval. The pack creates only what the test needs,
  tagged with the engagement id, and removes it.
- **No secret-store sweep.** OAuth client secrets and app tokens are findings-only, redacted.
- **Deconfliction.** Pacing keeps each action attributable so an AI-SOC can group the run rather
  than drown in it (ties to `detection-aware-tempo`).

## MITRE ATT&CK

T1078 (Valid Accounts), T1136.003 (Create Account: Cloud Account), T1556.006 (Modify Authentication
Process: MFA), T1528 (Steal Application Access Token), T1550.001 (Use Alternate Authentication
Material: Application Access Token).

## Promotion

Paste `steering-fragment.ts` into `STEERING_PACKS`; copy this writeup into `docs/steering/`; add the
coverage note. See `../../docs/CONTRIBUTING.md`.
