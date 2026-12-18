import { CvssEvaluation, CvssRating, CvssVectorMetrics } from '../types/advisory';

export function classifyCvssScore(score: number): CvssRating {
  if (score <= 0) return 'None';
  if (score < 4.0) return 'Low';
  if (score < 7.0) return 'Medium';
  if (score < 9.0) return 'High';
  return 'Critical';
}

export function evaluateCvssV31(metrics: CvssVectorMetrics): CvssEvaluation {
  const avWeight = { N: 0.85, A: 0.62, L: 0.55, P: 0.2 }[metrics.attackVector];
  const acWeight = { L: 0.77, H: 0.44 }[metrics.attackComplexity];
  const prWeight =
    metrics.scope === 'C'
      ? { N: 0.85, L: 0.68, H: 0.5 }[metrics.privilegesRequired]
      : { N: 0.85, L: 0.62, H: 0.27 }[metrics.privilegesRequired];
  const uiWeight = { N: 0.85, R: 0.62 }[metrics.userInteraction];

  const impactMap = { N: 0, L: 0.22, H: 0.56 };
  const iss =
    1 -
    (1 - impactMap[metrics.confidentiality]) *
      (1 - impactMap[metrics.integrity]) *
      (1 - impactMap[metrics.availability]);

  const impact =
    metrics.scope === 'U'
      ? 6.42 * iss
      : 7.52 * (iss - 0.029) - 3.25 * Math.pow(iss - 0.02, 15);

  const exploitability = 8.22 * avWeight * acWeight * prWeight * uiWeight;

  let baseScore = 0;
  if (impact > 0) {
    const raw =
      metrics.scope === 'U'
        ? Math.min(impact + exploitability, 10)
        : Math.min(1.08 * (impact + exploitability), 10);
    baseScore = Math.ceil(raw * 10) / 10;
  }

  const vectorString = `CVSS:3.1/AV:${metrics.attackVector}/AC:${metrics.attackComplexity}/PR:${metrics.privilegesRequired}/UI:${metrics.userInteraction}/S:${metrics.scope}/C:${metrics.confidentiality}/I:${metrics.integrity}/A:${metrics.availability}`;

  return {
    score: baseScore,
    rating: classifyCvssScore(baseScore),
    vectorString,
  };
}
