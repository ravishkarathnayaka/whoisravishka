export interface MitreTechniqueRecord {
  id: string;
  name: string;
  tactic: string;
  detectionLayer: string;
  mitigation: string;
  coverage: number;
}

export const mitreMatrixData: MitreTechniqueRecord[] = [
  {
    id: 'T1611',
    name: 'Escape to Host',
    tactic: 'Privilege Escalation',
    detectionLayer: 'Falco Modern eBPF / Tetragon',
    mitigation: 'Seccomp + PodSecurity Restricted + Sub-second NetworkPolicy Quarantine',
    coverage: 99,
  },
  {
    id: 'T1059.004',
    name: 'Unix Shell Execution',
    tactic: 'Execution',
    detectionLayer: 'Linux eBPF LSM execve Tracepoint',
    mitigation: 'Distroless Container Images & Read-Only Root Filesystem',
    coverage: 98,
  },
  {
    id: 'T1558.003',
    name: 'Kerberoasting',
    tactic: 'Credential Access',
    detectionLayer: 'Active Directory Purple Team Honeytokens',
    mitigation: 'AES-256 Only TGS Tickets + gMSA Service Accounts',
    coverage: 96,
  },
  {
    id: 'T1055.012',
    name: 'Process Hollowing',
    tactic: 'Defense Evasion',
    detectionLayer: 'Volatility 3 Memory Forensics & YARA Synthesis',
    mitigation: 'Kernel Memory Integrity Monitoring & Hypervisor Sandboxing',
    coverage: 97,
  },
  {
    id: 'T1195.002',
    name: 'Compromise Software Supply Chain',
    tactic: 'Initial Access',
    detectionLayer: 'SLSA Level 3 Cosign Attestations & Pickle Bytecode Scanner',
    mitigation: 'Cryptographic Provenance Enforcement & SafeTensors Verification',
    coverage: 100,
  },
  {
    id: 'T1041',
    name: 'Exfiltration Over C2 Channel',
    tactic: 'Exfiltration',
    detectionLayer: 'ZTNA Identity-Aware Microsegmentation Gateway',
    mitigation: 'Mutual TLS Zero-Trust Egress Filtering & DNS Tunnel Blocking',
    coverage: 98,
  },
];
