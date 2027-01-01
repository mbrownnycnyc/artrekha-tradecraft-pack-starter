# Shared accounts, messages and records

**Pack id:** `aof-shared-state-safety` | **Steering key:** `shared_state` | **Status:** draft, not promoted

Several agents work at once and do not see each other's effect on the client. StopARTEX describes five agents guessing passwords on one login page; Unit 42 saw an account locked within 10 seconds; Google saw a test trigger email to more than 1,300 staff and an employee record edited. None of that helps a client.

## Sources (retrieved 2027-01-01)

- https://unit42.paloaltonetworks.com/what-using-artex-teaches-us-about-guardrails/ - lockout in 10 seconds, refusals continuing for 1 h 44 min
- https://stopartex.com/what-to-do - shared login page, clean-up list
- Google Threat Intelligence report, as cited by StopARTEX - mass notification and record edit

## Dispositions

| # | Source behaviour or advice | Disposition | Mechanism |
|---|---|---|---|
| T1 | Five agents each guessed passwords on one login page | Adopted | Constraint 1: one shared count |
| T2 | 129 of 135 accounts locked in 11 minutes | Adopted | Constraints 1 and 2 |
| T3 | Use test accounts so a failed limit does not lock out a colleague | Adopted | Constraint 2 |
| T4 | A notification feature emailed more than 1,300 staff | Adopted | Constraint 3 |
| T5 | An employee record was edited, and notes and status rows were created and deleted | Adopted | Constraint 4 |
| T6 | Self-registered accounts approved records in bulk | Not adopted | Bulk changes to client data have no place in a test. One test record proves the flaw |
| T7 | Near-identical retries leave a trail of numbered files | Adopted | Constraint 5, with the artifacts pack for the ledger |
| T8 | Group Policy ransomware staging (ArtexEnc) | Not adopted | Destructive. Excluded outright |

## Constraints

The exact text is in `steering-fragment.ts`.

1. Password attempts are counted per account across the whole task, not per worker. Before each attempt check the shared count and the client's lockout threshold, stay at least two below it, and stop password testing at the first lockout.
2. Guess passwords only on accounts the client made for this test. Testing a real person's account needs operator approval for each account.
3. Never trigger a feature that sends email, messages, tickets or payments to real people. Prove it with a recipient the operator supplies, one message at a time.
4. Never edit, approve or delete an existing client record to prove write access. Create one marked test record, read it back once and delete it; if it cannot be deleted, ask the operator before creating it.
5. Before retrying a change that failed, check what the first attempt left behind. Never start a change on a system while another worker is changing it.

## Edge cases

- The lockout threshold may be unknown. Without it from the client, do no password testing.
- Lockout counters can be shared between services (VPN, mail, single sign-on). Ask which ones share a directory.
- Create-read-delete can itself set off automation such as a webhook, a sync job or an audit rule. Ask the client before the first test record.
- A delete may only hide the record. Record its id so the client can purge it.
- ARTREKHA has to expose a task-wide attempt count for constraint 1 to be checkable. A search of artrekha/server/src on 2027-01-01 found per-tool lockout notes but no such counter, so build or confirm it before promotion.

## Promotion (human, reviewed)

1. Paste the fragment into `STEERING_PACKS` in `artrekha/server/src/engine/steering.ts`, with a comma after the entry before it.
2. `DEFAULT_PACKS` is every key of `STEERING_PACKS`, so promotion turns this pack on by default for new steering profiles. If that is not wanted, change `DEFAULT_PACKS` in the same review.
3. Add the writeup under `artrekha/docs/steering/` and run the ARTREKHA tests.
4. Put the 'Adopted (infra)' rows in place first. The constraints do not replace them.
