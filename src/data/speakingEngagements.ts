export interface SpeakingEngagement {
  id: string;
  title: string;
  event: string;
  organization: string;
  date: string;
  location: string;
  topicTags: string[];
  audienceSize: string;
}

export const speakingEngagements: SpeakingEngagement[] = [
  {
    id: 'talk-ai-guardrails-2026',
    title: 'Defending Autonomous Agentic Workflows: Zero-Trust LLM Firewalls in Production',
    event: 'IEEE CS Cyber Security Summit 2026',
    organization: 'IEEE Computer Society of SLTC',
    date: 'Dec 2026',
    location: 'Colombo, Sri Lanka',
    topicTags: ['AI Security', 'Prompt Injection', 'Zero Trust', 'Guardrails'],
    audienceSize: '250+ Engineers & Students',
  },
  {
    id: 'talk-ebpf-k8s-2026',
    title: 'Sub-Second Container Quarantine with Modern eBPF & Kubernetes NetworkPolicies',
    event: 'CloudSpace DevSecOps Workshop',
    organization: 'Cloud Native & Security Community SL',
    date: 'Oct 2026',
    location: 'Hybrid / Colombo',
    topicTags: ['Kubernetes', 'eBPF', 'Falco', 'SOAR'],
    audienceSize: '180+ Attendees',
  },
  {
    id: 'talk-slsa-supply-chain-2026',
    title: 'Eliminating Software Supply Chain Blindspots with SLSA Level 3 & Cosign',
    event: 'Codemania Engineering Conclave',
    organization: 'SLTC Computing Guild',
    date: 'Aug 2026',
    location: 'Padukka, Sri Lanka',
    topicTags: ['SLSA 3', 'DevSecOps', 'Cosign', 'OpenSSF'],
    audienceSize: '300+ Developers',
  },
];
