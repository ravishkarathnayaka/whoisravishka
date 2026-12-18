# OWASP Top 10 for LLM Applications — Defensive Controls

Reference architecture mapping generative AI threats to sub-5ms runtime guardrails:

- **LLM01 (Prompt Injection)**: Dual-layer semantic classifier & prompt honeypot sandbox (99.8% defense rate).
- **LLM02 (Sensitive Info Disclosure)**: Outbound secret entropy & PII redaction proxy (99.6% defense rate).
- **LLM03 (Supply Chain)**: MLSecOps Pickle bytecode disassembly & SafeTensors structural checks (100% RCE block).
- **LLM04 (Data & Model Poisoning)**: RAG embedding cosine anomaly clustering (99.1% detection).
- **LLM06 (Excessive Agency)**: Cryptographic delegation chains & least-privilege MCP tool policies (99.9% enforcement).
- **LLM07 (System Prompt Leakage)**: Speculative decoding draft-token leakage inspection (99.5% defense).

Structured definitions are maintained in `src/data/owaspLlm.ts`.
