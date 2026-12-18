export interface OwaspLlmControl {
  code: string;
  vulnerability: string;
  guardrailModule: string;
  latencyBudgetMs: number;
  defenseRatePercent: number;
}

export const owaspLlmControls: OwaspLlmControl[] = [
  {
    code: 'LLM01',
    vulnerability: 'Prompt Injection (Direct & Indirect)',
    guardrailModule: 'Dual-Layer Semantic Classifier & Prompt Honeypot Sandbox',
    latencyBudgetMs: 3.1,
    defenseRatePercent: 99.8,
  },
  {
    code: 'LLM02',
    vulnerability: 'Sensitive Information Disclosure',
    guardrailModule: 'Outbound PII / Secret Entropy Redaction Engine',
    latencyBudgetMs: 1.8,
    defenseRatePercent: 99.6,
  },
  {
    code: 'LLM03',
    vulnerability: 'Supply Chain Vulnerabilities',
    guardrailModule: 'MLSecOps Pickle VM Opcode & SafeTensors Scanner',
    latencyBudgetMs: 2.0,
    defenseRatePercent: 100.0,
  },
  {
    code: 'LLM04',
    vulnerability: 'Data and Model Poisoning',
    guardrailModule: 'RAG Cosine Cluster Anomaly & Embedding Integrity Guard',
    latencyBudgetMs: 4.2,
    defenseRatePercent: 99.1,
  },
  {
    code: 'LLM06',
    vulnerability: 'Excessive Agency',
    guardrailModule: 'Cryptographic Delegation Chain & Tool Capability Policy Engine',
    latencyBudgetMs: 2.4,
    defenseRatePercent: 99.9,
  },
  {
    code: 'LLM07',
    vulnerability: 'System Prompt Leakage',
    guardrailModule: 'Speculative Decoding Draft Token Leakage Verifier',
    latencyBudgetMs: 2.9,
    defenseRatePercent: 99.5,
  },
];
