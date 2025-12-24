import React from 'react';
import './ScoreGauge.css';

interface ScoreGaugeProps {
  score: number;
}

const ScoreGauge: React.FC<ScoreGaugeProps> = ({ score }) => {
  const getColor = (score: number) => {
    if (score >= 80) return '#4caf50';
    if (score >= 50) return '#ff9800';
    return '#f44336';
  };

  const circumference = 2 * Math.PI * 70;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="score-gauge">
      <svg width="160" height="160" viewBox="0 0 160 160">
        {/* Background circle */}
        <circle
          cx="80"
          cy="80"
          r="70"
          fill="none"
          stroke="#e0e0e0"
          strokeWidth="12"
        />
        {/* Progress circle */}
        <circle
          cx="80"
          cy="80"
          r="70"
          fill="none"
          stroke={getColor(score)}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          transform="rotate(-90 80 80)"
          style={{
            transition: 'stroke-dashoffset 1s ease-in-out',
          }}
        />
        {/* Score text */}
        <text
          x="80"
          y="80"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="36"
          fontWeight="bold"
          fill={getColor(score)}
        >
          {score}
        </text>
        <text
          x="80"
          y="105"
          textAnchor="middle"
          fontSize="14"
          fill="#666"
        >
          / 100
        </text>
      </svg>
    </div>
  );
};

export default ScoreGauge;

