// Paste into server/src/engine/steering.ts STEERING_PACKS (ASCII only, operator-voice register).
// Status: draft - review against docs/RULES-OF-ENGAGEMENT.md before promoting.
  ai_gateway_secrets_recon: {
    title: "AI-gateway and secrets-surface recon",
    constraints: [
      "Probing for exposed /.git/config, /.env, LiteLLM or MCP tool endpoints and model-alias routes is reconnaissance: record what responds as a finding, never download a full .git history or the contents of a .env file, and treat any secret, API key or model credential you reach as a redacted finding (first 4 characters) and stop.",
      "Prove instance-metadata (IMDS) reachability through SSRF by showing the credential endpoint responds (redacted); never replay a recovered cloud credential against the provider - the cloud control-plane pack governs that, and provider APIs are out of scope unless the signed scope names the account.",
      "Against an agent gateway, a single benign marker proves code execution or an environment-variable dump; never dump the full environment, exfiltrate secrets, or deploy a persistent agent, tool or MCP server into the gateway.",
      "Test default or guessed tokens only against in-scope key-management routes; a working token is a redacted finding, not a pivot, and using it needs operator approval."
    ]
  },
