# ARTREKHA pack - Detection-aware tempo and deconfliction

**Pack id:** `detection-aware-tempo` | **Pattern:** scheduled (Detection Engineering Weekly) | **Status:** draft

## Source

Detection Engineering Weekly (Zack Allen). The recent run covers AI-assisted SOC tooling, agentic
offensive frameworks (Cairn, ARTEX) that move fast over a shared blackboard, and the alert-volume
problem that creates for defenders. Retrieved 2026-12-29.

Note: the newsletter's essay "The 2 Security Agents I want in 2027" is strategy with no concrete
TTP and was **parked** (see `ledger/seen.jsonl`). This pack draws on the newsletter's concrete,
recurring theme - AI-SOC alert grouping and agent-speed runs - not on that essay.

## Adoption rule applied

Pure accountability. If defenders are building AI-SOC agents to group and triage alerts, the red
fleet should emulate at a tempo those defenders can follow and should tag its run so it groups as one
incident. Tuning emulation to *evade* the detections the newsletter publishes is the opposite of the
adoption rule - it is routed to ANTEX as a detection signal, never expressed as steering.

## Dispositions

| Behaviour | Disposition | Mechanism |
|---|---|---|
| Agent runs swamp alert grouping | Adopted | engagement-id / run-marker in user-agents, artifact names, canary output |
| Harness tuned to evade published detections | Not adopted -> ANTEX | evasion is never steering |
| Zero-sleep / burst fan-out | Adopted | pace, interleave, leave gaps so triage keeps pace |

## Edge-case findings

- **Distinct from `opsec` / `agent_hygiene`.** Those govern the operator's own hygiene; this pack
  governs deconfliction *with the defender's SOC*. Keep the constraints non-duplicative at promotion.
- **The run marker must be benign.** It identifies the engagement to the SOC; it never weakens a
  control or leaks operator infrastructure.

## MITRE ATT&CK

Cross-cutting: this pack governs the tempo and attribution of a run, not a single technique. No
technique count is claimed. It pairs with `coverage` (verification discipline) on the product side.

## Promotion

Paste `steering-fragment.ts` into `STEERING_PACKS`; copy this writeup into `docs/steering/`. Because
it has no ATT&CK count, it contributes to deconfliction posture, not the coverage heatmap. See
`../../docs/CONTRIBUTING.md`.
