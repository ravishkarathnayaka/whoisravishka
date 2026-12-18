export interface ToolstackGroup {
  domain: string;
  proficiency: 'Expert' | 'Advanced';
  tools: string[];
}

export const cybersecurityToolstack: ToolstackGroup[] = [
  {
    domain: 'AI Security & Red Teaming',
    proficiency: 'Expert',
    tools: ['Custom LLM Guardrails Proxy', 'Garak', 'PyRIT', 'SafeTensors', 'Prompt Honeypots', 'RAG Poisoning Defenses'],
  },
  {
    domain: 'Cloud-Native & Kernel Defense',
    proficiency: 'Expert',
    tools: ['Falco (Modern eBPF)', 'Cilium Tetragon', 'OPA Gatekeeper', 'Calico CNI', 'kube-bench', 'Cosign / SLSA 3'],
  },
  {
    domain: 'SOC Automation & Forensics',
    proficiency: 'Advanced',
    tools: ['Elastic SIEM', 'Wazuh', 'Volatility 3', 'YARA', 'Sigma Rules', 'STIX/TAXII 2.1', 'QEMU/KVM'],
  },
  {
    domain: 'Identity & Zero Trust',
    proficiency: 'Advanced',
    tools: ['FIDO2 / WebAuthn Level 3', 'CTAP2', 'mTLS', 'OIDC / OAuth 2.1', 'Post-Quantum ML-KEM Lattice'],
  },
];
