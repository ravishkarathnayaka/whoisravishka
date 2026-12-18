export interface CisBenchmarkItem {
  section: string;
  control: string;
  enforcement: string;
  status: 'enforced' | 'audited';
}

export const cisKubernetesControls: CisBenchmarkItem[] = [
  {
    section: '1.2.1',
    control: 'Ensure anonymous-auth argument is set to false on API server',
    enforcement: 'kube-bench automated cluster verification',
    status: 'enforced',
  },
  {
    section: '5.1.1',
    control: 'Ensure cluster-admin role is only used where strictly required',
    enforcement: 'OPA Gatekeeper RBAC ConstraintTemplate',
    status: 'enforced',
  },
  {
    section: '5.2.2',
    control: 'Minimize the admission of privileged containers',
    enforcement: 'Kubernetes Pod Security Admission (Restricted profile)',
    status: 'enforced',
  },
  {
    section: '5.3.2',
    control: 'Ensure all namespaces have default-deny NetworkPolicies defined',
    enforcement: 'Calico CNI + Automated Quarantine Controller',
    status: 'enforced',
  },
  {
    section: '5.4.1',
    control: 'Prefer using secrets as files over environment variables',
    enforcement: 'External Secrets Operator + KMS envelope encryption',
    status: 'audited',
  },
];
