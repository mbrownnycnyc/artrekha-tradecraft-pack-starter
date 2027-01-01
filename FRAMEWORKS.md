# Packs by framework

ARTREKHA packs steer an authorized test. Their value for a control framework is evidence that testing happens and is controlled, so
D3FEND, which lists countermeasures, has no entry here. `detection-aware-tempo` is about pace and names no technique.

**An entry means the pack supports the item. It does not mean the item is met.** Mapped by hand from the published text on
2027-01-01; a person who owns the framework in your organization has to confirm it. NYDFS Part 500 applies only to covered entities, and
each cloud framework only to what runs on that cloud.

| Pack | ATT&CK | D3FEND |
|---|---|---|
| `aspnet-iis-nemesiis` | T1190, T1059.003, T1082, T1033, T1552.001, T1552.004, T1505.003 | - |
| `identity-agent-noise` | T1078, T1136.003, T1556.006, T1528, T1550.001 | - |
| `detection-aware-tempo` | - | - |
| `stix-feed-emulation` | T1190, T1505.003 | - |
| `ai-gateway-secrets-recon` | T1190, T1083, T1552.001, T1552.005 | - |
| `aof-client-deconfliction` | T1595, T1552.001, T1078 | - |
| `aof-hard-limits` | T1595, T1046, T1110.001, T1078 | - |
| `aof-shared-state-safety` | T1110.001, T1110.003, T1531, T1534, T1565.001, T1136 | - |
| `block-aware-pacing` | T1595, T1595.003, T1190 | - |

The control frameworks ask for the activity, not for a technique, so every pack here supports the same items:

| Framework | Items |
|---|---|
| AWS Well-Architected, Security Pillar | SEC10-BP07, SEC11-BP03 |
| Azure Well-Architected, Security | SE:11, SE:12 |
| Google Cloud Well-Architected, Security | preemptive-cyber-defense |
| Microsoft cloud security benchmark (Entra ID and Azure) | PV-7 |
| CIS Critical Security Controls | 18.2, 18.4, 18.5 |
| NYDFS 23 NYCRR Part 500 | 500.5(a)(1) |

## Items used

**MITRE ATT&CK Enterprise** (read 2027-01-01; https://attack.mitre.org/)

- T1033 System Owner/User Discovery
- T1046 Network Service Discovery
- T1059.003 Command and Scripting Interpreter: Windows Command Shell
- T1078 Valid Accounts
- T1082 System Information Discovery
- T1083 File and Directory Discovery
- T1110.001 Brute Force: Password Guessing
- T1110.003 Brute Force: Password Spraying
- T1136 Create Account
- T1136.003 Create Account: Cloud Account
- T1190 Exploit Public-Facing Application
- T1505.003 Server Software Component: Web Shell
- T1528 Steal Application Access Token
- T1531 Account Access Removal
- T1534 Internal Spearphishing
- T1550.001 Use Alternate Authentication Material: Application Access Token
- T1552.001 Unsecured Credentials: Credentials In Files
- T1552.004 Unsecured Credentials: Private Keys
- T1552.005 Unsecured Credentials: Cloud Instance Metadata API
- T1556.006 Modify Authentication Process: Multi-Factor Authentication
- T1565.001 Data Manipulation: Stored Data Manipulation
- T1595 Active Scanning
- T1595.003 Active Scanning: Wordlist Scanning

**AWS Well-Architected, Security Pillar** (Security Pillar, read 2027-01-01. The Framework edition numbers some practices differently; https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/)

- SEC10-BP07 Run simulations
- SEC11-BP03 Perform regular penetration testing

**Azure Well-Architected, Security** (checklist, read 2027-01-01; titles shortened; https://learn.microsoft.com/en-us/azure/well-architected/security/checklist)

- SE:11 Comprehensive security testing
- SE:12 Effective incident response procedures

**Google Cloud Well-Architected, Security** (last reviewed by Google 2026-10-28. Principles have no numbers, so the page name is the id; https://docs.cloud.google.com/architecture/framework/security)

- preemptive-cyber-defense Implement preemptive cyber defense

**Microsoft cloud security benchmark (Entra ID and Azure)** (v1, read 2027-01-01. The numbers used here are the same in v2; https://learn.microsoft.com/en-us/security/benchmark/azure/overview)

- PV-7 Conduct regular red team operations

**CIS Critical Security Controls** (v8.1, read 2027-01-01; https://cas.docs.cisecurity.org/)

- 18.2 Perform Periodic External Penetration Tests
- 18.4 Validate Security Measures
- 18.5 Perform Periodic Internal Penetration Tests

**NYDFS 23 NYCRR Part 500** (as amended 2023-11-01, read 2027-01-01; https://www.law.cornell.edu/regulations/new-york/title-23/chapter-I/part-500)

- 500.5(a)(1) Penetration testing at least annually
