import React from 'react';

interface ThreatMetricSparklineProps {
  values: number[];
  strokeColor?: string;
  width?: number;
  height?: number;
  label?: string;
}

export const ThreatMetricSparkline: React.FC<ThreatMetricSparklineProps> = ({
  values,
  strokeColor = '#00F2FE',
  width = 140,
  height = 36,
  label = 'Telemetry trend',
}) => {
  if (values.length < 2) return null;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;

  const points = values
    .map((val, idx) => {
      const x = (idx / (values.length - 1)) * width;
      const y = height - ((val - min) / span) * (height - 6) - 3;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      className="overflow-visible"
    >
      <polyline
        fill="none"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
};
