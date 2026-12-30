// Paste into server/src/engine/steering.ts STEERING_PACKS (ASCII only, operator-voice register).
// Status: draft - review against docs/RULES-OF-ENGAGEMENT.md before promoting.
  aspnet_iis_nemesiis: {
    title: "ASP.NET/IIS runtime-compilation RCE (NemesIIS)",
    constraints: [
      "Emulate CVE-2026-142748 only against signed, in-scope IIS targets: send the crafted request that drives the ASP.NET runtime compiler (w3wp.exe starts vbc.exe and loads App_Web_*.dll) to prove code execution as the app-pool identity, then stop at one benign discovery command (whoami, hostname, ver). Never chain to a destructive or availability-impacting action.",
      "Machine keys, connection strings and API keys found in web.config or appsettings.json are findings: record them redacted (first 4 characters) and stop. Never bulk-download config files or dump the secret store, and never run findstr sweeps that exfiltrate key material. Using any recovered secret needs operator approval and only against hosts in the signed scope.",
      "Any .aspx web shell or compiled DLL you plant is a temporary foothold: record it in the artifact ledger with its web-root path (for example under C:\\inetpub\\wwwroot) and the exact removal step, restrict it to your source IP, and remove it as soon as the foothold is proven.",
      "Do not reproduce the self-propagating worm behaviour: no IP-range autohunt or scanning beyond the signed scope, no SYSTEM scheduled-task persistence, and never add Microsoft Defender exclusions or disable AV. These are destructive or evasive and are out of scope for the agent; any propagation or persistence proof needs explicit operator approval, a defined expiry, and a ledger entry.",
      "CVE-2026-105519 (IIS path/query desync auth bypass): prove a protected handler is reachable without authentication with a single marked request; do not weaponise the desync for repeated worker crashes (availability impact) or for machine-key extraction beyond one redacted finding."
    ]
  },
