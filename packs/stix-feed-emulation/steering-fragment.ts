// Paste into server/src/engine/steering.ts STEERING_PACKS (ASCII only, operator-voice register).
// Status: draft - review against docs/RULES-OF-ENGAGEMENT.md before promoting.
  stix_feed_emulation: {
    title: "STIX feed emulation hygiene",
    constraints: [
      "When a STIX attack-pattern carrying an ATT&CK id arrives, emulate that technique only inside the signed scope and under the adoption rule; group an intrusion-set's attack-patterns into one emulation sequence. Record the source STIX id and modified timestamp so a revised object re-triggers and an unchanged one does not.",
      "STIX indicators and observables (URLs, file hashes, domains, IP addresses) are detection signals, never targets. Do not connect to, scan or replay an indicator's infrastructure; hand indicators to ANTEX as honey or decoy match material and record them as deconfliction signals for the blue team.",
      "Never deploy a malware or tool object referenced by the feed; emulate only the behaviour the attack-pattern describes, with destructive, self-propagating and evasion steps excluded as in every pack."
    ]
  },
