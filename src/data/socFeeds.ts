import { LiveTelemetryEvent } from '../hooks/useTelemetryStream';

export const socEventTemplates: Omit<LiveTelemetryEvent, 'id' | 'timestamp'>[] = [
  {
    sensor: 'ebpf-falco-node-01',
    severity: 'critical',
    mitreId: 'T1611',
    summary: 'Blocked container namespace breakout attempt; zero-traffic NetworkPolicy applied in 620ms.',
    status: 'quarantined',
  },
  {
    sensor: 'agentic-firewall-proxy',
    severity: 'high',
    mitreId: 'LLM01',
    summary: 'Intercepted multi-turn indirect prompt injection targeting MCP filesystem tool.',
    status: 'blocked',
  },
  {
    sensor: 'rag-vector-guard',
    severity: 'high',
    mitreId: 'LLM04',
    summary: 'Detected cosine centroid drift (+3.8 sigma) in ingested Qdrant embedding chunk.',
    status: 'quarantined',
  },
  {
    sensor: 'fido2-ztna-gateway',
    severity: 'medium',
    mitreId: 'T1556',
    summary: 'Verified CTAP2 hardware attestation nonce and rejected replayed bearer session.',
    status: 'blocked',
  },
  {
    sensor: 'slsa3-provenance-gate',
    severity: 'low',
    mitreId: 'T1195.002',
    summary: 'Verified Cosign keyless signature and Rekor transparency log entry for release artifact.',
    status: 'verified',
  },
  {
    sensor: 'volatility3-sandbox',
    severity: 'critical',
    mitreId: 'T1055.012',
    summary: 'Identified unmapped RWX memory injection and auto-synthesized YARA detection rule.',
    status: 'quarantined',
  },
];
