// Paste into server/src/engine/steering.ts STEERING_PACKS (ASCII only, operator-voice register).
// Status: draft - review against docs/RULES-OF-ENGAGEMENT.md before promoting.
  identity_agent_noise: {
    title: "Agent-driven identity abuse accountability",
    constraints: [
      "When emulating identity-provider abuse (Okta, Entra and the like) in a signed scope, record every created user, group or application assignment, and MFA-factor change as an artifact-ledger fact with the principal, the provider event type (for example user.lifecycle.create or an application-assignment event) and a timestamp, so the blue team can reconstruct the run. The application-assignment step is often uncovered by detections; never let it pass unlogged.",
      "OAuth client secrets, API tokens and application access tokens you can read are findings: record them redacted (first 4 characters) and stop. Using an access token to reach an application needs operator approval and only for in-scope applications; never read the whole secret store or enumerate every client.",
      "Create only the accounts, OAuth clients or application assignments the test needs, each tagged with the engagement id and removed at the end. Never reset a real user's MFA factors or disable a legitimate user's access; changing a production identity is out of scope without explicit operator approval.",
      "Pace identity actions so each lands as a distinct, attributable event; do not batch-create users or fan out application access in a burst a SOC cannot group and triage."
    ]
  },
