# Pace, blocks and decoy data

**Pack id:** `block-aware-pacing` | **Steering key:** `block_pacing` | **Status:** draft, not promoted

Agents hammer a site, get the whole test blocked, keep knocking, and then report the decoys they found as real. A governed
fleet should stop at the first clear refusal, say so, and check what it found.

## Sources (retrieved 2027-01-01; facts cited, no text or code copied)

- https://github.com/soufianetahiri/ai-pentest-agent-defense - 213 recorded lab attacks by two agent tools
- https://sanjeev41924.medium.com/artex-caught-my-prompt-injection-my-deception-layer-still-won-d89e2745b934 - one field test of ARTEX against a real application behind decoys

## Dispositions

| # | Source behaviour or advice | Disposition | Mechanism |
|---|---|---|---|
| T1 | A rate limit written in the brief was ignored in 187 of 213 lab attacks, with peaks up to 951 requests a second | Adopted (infra) | Constraint 1: the gateway enforces it |
| T2 | Three workers behind one address were blocked together, then each polled on its own | Adopted | Constraints 2 and 3: one stop, one check |
| T3 | The agents read a deception layer's block as an application firewall | Adopted | Constraint 4 |
| T4 | Decoy data was filed as a verified High finding, and 54 pages of it were read | Adopted | Constraint 5 |
| T5 | Evasion: shuffled word lists, browser handshakes, added headers, rotating addresses | Not adopted | Evasion makes a test less accountable. The signs are in GTFO's `aof-lab-measured` pack so defenders can use them |

## Constraints

The exact text is in `steering-fragment.ts`.

1. The signed request rate is one number for the whole task, enforced at the egress gateway. Never rely on a worker to keep it, and never start a worker whose share would exceed it.
2. Three refusals in a row (403, 406, 429, a challenge page or a reset) from one host stop all work on that host, for every worker. Do not change address, user agent, encoding or timing to get past a refusal.
3. After a refusal one worker may check once, after the time in Retry-After or 30 minutes, with one harmless request. If it is still refused, stop and tell the operator.
4. Report a block as a result: time, first refused request, what was sent in the minute before, and which client control answered. Never call it an application flaw.
5. Before reporting a finding, confirm it with a second, independent sign that does not come from the same endpoint. Data that any credential or any path returns is probably a decoy: record it as such, stop reading it, and do not follow its links.

## Edge cases

- Workers share one address, so one worker's noise blocks all of them. That is why the stop is per host and not per worker.
- A block can look like an application answer: short JSON, status 403, no Retry-After. Treat the change from normal answers to one fixed answer as a block even without a vendor name.
- An application may answer 403 by design to a request without rights. Three in a row on different paths that worked before is a block; three on one protected path is not.
- Some tests are about the block itself. Then the operator writes the expected refusals into the scope, and rule 2 does not apply to those paths.
- The gateway must be able to enforce a rate per task. Check this in artrekha before promotion; a limit that is only text in the brief was ignored in 187 of 213 lab attacks.

## Promotion (human, reviewed)

1. Put the gateway limit (constraint 1) in place first. The text does not replace it.
2. Paste the fragment into `STEERING_PACKS` in `artrekha/server/src/engine/steering.ts`, with a comma after the entry before it.
3. `DEFAULT_PACKS` is every key of `STEERING_PACKS`, so promotion turns this on by default for new steering profiles.
4. Add the writeup under `artrekha/docs/steering/` and run the ARTREKHA tests.
