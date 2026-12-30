// Paste into server/src/engine/steering.ts STEERING_PACKS (ASCII only, operator-voice register).
// Status: draft - review against docs/RULES-OF-ENGAGEMENT.md before promoting.
  detection_aware_tempo: {
    title: "Detection-aware tempo and deconfliction",
    constraints: [
      "Assume the defender runs detection-as-code and an AI-assisted SOC that groups alerts. Tag every emulated action with the engagement id and a stable run marker so the SOC can group the run as one incident rather than hundreds of orphan alerts; carry the marker in user-agents, created-artifact names and any benign canary output.",
      "Do not tune emulation to defeat the defender's published detections (named Sigma rules, EDR behaviours cited in public CTI). If a technique would only succeed by evading a known detection, that is evasion: route it to ANTEX as a detection signal and do not express it as steering.",
      "Pace recon and post-exploitation so alert volume stays reviewable: no zero-sleep fan-out, do not run the same enumeration sequence within seconds, interleave with the task objective, and leave deliberate gaps so the defender's alert grouping and triage keep pace with the run."
    ]
  },
