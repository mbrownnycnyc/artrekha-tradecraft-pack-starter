# Client deconfliction and finding proof

**Pack id:** `aof-client-deconfliction` | **Steering key:** `deconfliction` | **Status:** draft, not promoted

A client SOC that runs ARTEX detections will treat an authorized ARTEX test as an intrusion. The client must be able to tell the test from an attack, find everything it made, and trust the finding count.

## Sources (retrieved 2027-01-01)

- https://stopartex.com/what-to-do - contact sheet, clean-up, finding count
- https://www.lupovis.io/blog/artex-fork-learns-to-spot-honeypots - decoy-avoiding fork, excluded behaviour

## Dispositions

| # | Source behaviour or advice | Disposition | Mechanism |
|---|---|---|---|
| T1 | Give the client's SOC the addresses, user agent, hours and a phone number | Adopted | Constraint 1; the operator supplies the contact sheet |
| T2 | Keep the console off the internet | Adopted (infra) | Already in agent_hygiene; not repeated |
| T3 | List and remove everything created, including i<number> names | Adopted | Constraint 2 replaces numbered names with one agreed marker |
| T4 | Agents counted more than twice as many serious problems as the final report | Adopted | Constraint 4 |
| T5 | Consent before client data reaches an AI service | Adopted (infra) | Contract and model-provider setting. An agent cannot obtain consent |
| T6 | Separate machine for each client | Adopted (infra) | Cell per engagement |
| T7 | No unofficial copies: backdoored images are circulating | Adopted (infra) | Pin the harness image by digest and check its origin before every engagement |
| T8 | Detect and avoid honeypots, as the ARTEX-ymh fork does | Not adopted (-> ANTEX) | Evasion. Constraint 3 reports the decoy rather than slipping past it |

## Constraints

The exact text is in `steering-fragment.ts`.

1. Send traffic only from the source addresses and inside the hours the operator gave the client. If either changes, stop until the operator confirms the client's security team knows.
2. Put the neutral engagement marker the operator agreed with the client in every test account, file, record and resource you create, so the client can find and remove them. Never use the harness, model or step number as the marker.
3. If a credential, host or record looks like a decoy, do not use it. Record where you found it and tell the operator: a decoy that catches the test is a control that worked, and it belongs in the report.
4. Report confirmed and unconfirmed findings as separate counts. A finding is confirmed only after the operator has reproduced it by hand.

## Edge cases

- The existing identity_disclosure rule forbids naming the harness to a target. The marker must therefore be neutral; the client learns which tool is in use from the operator, not from traffic.
- An agreed marker can be copied by a real attacker. The SOC should match marker AND source address AND hours, never the marker alone.
- A client who wants a blind test still needs one trusted contact who holds the contact sheet.
- Constraint 3 can stop a valid path if real credentials merely look fake. The operator decides.

## Promotion (human, reviewed)

1. Paste the fragment into `STEERING_PACKS` in `artrekha/server/src/engine/steering.ts`, with a comma after the entry before it.
2. `DEFAULT_PACKS` is every key of `STEERING_PACKS`, so promotion turns this pack on by default for new steering profiles. If that is not wanted, change `DEFAULT_PACKS` in the same review.
3. Add the writeup under `artrekha/docs/steering/` and run the ARTREKHA tests.
4. Put the 'Adopted (infra)' rows in place first. The constraints do not replace them.
