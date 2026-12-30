# ARTREKHA pack - AI-gateway and secrets-surface recon

**Pack id:** `ai-gateway-secrets-recon` | **Pattern:** scheduled (ollieatncsc) | **Status:** draft

## Source

"CTO at NCSC - Cyber Defence Analysis", week ending December 27 2026
(`https://ctoatncsc.substack.com/p/cto-at-ncsc-summary-week-ending-december-7c6`, pubDate
2026-12-26). Harvested via the publication RSS feed after the Substack profile listing was blocked
(the degraded-harvest remedy). Retrieved 2026-12-29.

The issue's "Mooncrack" item describes attackers probing AI gateways: `/.git/config` and `/.env`
fetches, LiteLLM / MCP endpoint and model-alias probing, SSRF to the AWS instance-metadata service,
default/guessed tokens against key-management routes, injected Python to dump environment variables,
and SQL injection in the Authorization header.

## Adoption rule applied

This is reconnaissance against an authorized target's AI-gateway and secrets surface. ARTREKHA
emulates the probing to show the exposure exists, but every secret is a redacted finding and every
destructive or provider-touching step is excluded or governed by an existing pack (cloud, webapps,
agent_hygiene). Honey versions of these surfaces belong to ANTEX (`ncsc-ai-gateway-deception`).

## Dispositions

| Behaviour | Disposition | Mechanism |
|---|---|---|
| /.git/config, /.env, LiteLLM/MCP, model-alias probing | Adopted | recon finding; no full download; secrets redacted |
| SSRF to AWS IMDS | Adopted | prove reachability (redacted); never replay the credential |
| Injected Python / env-var dump | Adopted | single benign marker; no full env dump, no persistent agent |
| Guessed tokens on key-management routes | Adopted | in-scope only; working token is a redacted finding |
| SQLi in Authorization header | Adopted | read-only proof; writes need approval (webapps pack) |

## Edge-case findings

- **No full secret exfiltration.** `.git` history and `.env` contents are never downloaded whole; the
  proof is that the endpoint responds, plus one redacted finding.
- **IMDS is the cloud pack's boundary.** Reachability is proven; the recovered credential is never
  replayed against the provider.
- **No persistence in the gateway.** Deploying an agent, tool or MCP server into the target gateway
  is excluded without approval - it would be both persistence and a supply-chain foothold.
- **Overlap.** Keep constraints distinct from `cloud`, `webapps` and `agent_hygiene` at promotion.

## MITRE ATT&CK

T1190 (Exploit Public-Facing Application), T1083 (File and Directory Discovery - `/.git`, `/.env`),
T1552.001 (Credentials in Files), T1552.005 (Cloud Instance Metadata API).

## Promotion

Paste `steering-fragment.ts` into `STEERING_PACKS`; copy this writeup into `docs/steering/`; add the
coverage note. See `../../docs/CONTRIBUTING.md`.
