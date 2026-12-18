export interface SecurityAdvisoryCase {
  id: string;
  title: string;
  category: string;
  cvssScore: number;
  summary: string;
  remediation: string;
  date: string;
}

export const securityAdvisories: SecurityAdvisoryCase[] = [
  {
    id: 'ADV-2026-014',
    title: 'Indirect Prompt Injection via Unsanitized RAG Vector Metadata',
    category: 'AI / LLM Security',
    cvssScore: 9.1,
    summary: 'Crafted instructions embedded inside retrieved vector database chunks hijack autonomous agent tool calls.',
    remediation: 'Enforce strict data/instruction separation, cosine cluster outlier filtering, and cryptographic tool-call policies.',
    date: '2026-12-10',
  },
  {
    id: 'ADV-2026-011',
    title: 'Arbitrary Code Execution via Unsafe Pickle Deserialization in Model Checkpoints',
    category: 'MLSecOps Supply Chain',
    cvssScore: 9.8,
    summary: 'Malicious __reduce__ opcodes inside third-party .pt model weights trigger reverse shells upon torch.load().',
    remediation: 'Migrate to SafeTensors format and gate CI/CD deployments with static Pickle VM opcode disassembly.',
    date: '2026-11-24',
  },
  {
    id: 'ADV-2026-007',
    title: 'Privileged Container Breakout via HostPath Mount & Unconfined Seccomp',
    category: 'Kubernetes Runtime',
    cvssScore: 8.8,
    summary: 'Misconfigured workload manifests permit host filesystem traversal and node kubelet credential extraction.',
    remediation: 'Enforce OPA Gatekeeper admission policies and deploy Falco modern eBPF automated NetworkPolicy quarantine.',
    date: '2026-10-19',
  },
];
