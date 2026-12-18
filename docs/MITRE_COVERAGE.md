# MITRE ATT&CK Detection Engineering Coverage

This portfolio tracks detection-as-code and runtime prevention mappings across core Enterprise ATT&CK tactics:

| Technique ID | Technique Name | Primary Detection Layer | Coverage |
| :--- | :--- | :--- | :--- |
| `T1611` | Escape to Host | Falco Modern eBPF / Tetragon | 99% |
| `T1059.004` | Unix Shell Execution | Linux eBPF LSM Tracepoints | 98% |
| `T1558.003` | Kerberoasting | Active Directory Purple Team Honeytokens | 96% |
| `T1055.012` | Process Hollowing | Volatility 3 Memory Forensics + YARA | 97% |
| `T1195.002` | Supply Chain Compromise | SLSA Level 3 + Cosign + Pickle Scanner | 100% |
| `T1041` | Exfiltration Over C2 | ZTNA Identity-Aware Microsegmentation | 98% |

Structured definitions are maintained in `src/data/mitreMatrix.ts`.
