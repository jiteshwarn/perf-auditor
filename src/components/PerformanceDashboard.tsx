import React from 'react';
import './PerformanceDashboard.css';
import { AnalysisResult } from '../types';
import ScoreGauge from './ScoreGauge';
import IssuesList from './IssuesList';
import AIInsights from './AIInsights';

interface PerformanceDashboardProps {
  result: AnalysisResult;
  onReset: () => void;
}

const PerformanceDashboard: React.FC<PerformanceDashboardProps> = ({ result, onReset }) => {
  const { metrics, issues, ai_analysis, url } = result;

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#4caf50';
    if (score >= 50) return '#ff9800';
    return '#f44336';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Good';
    if (score >= 50) return 'Needs Improvement';
    return 'Poor';
  };

  return (
    <div className="performance-dashboard">
      <div className="dashboard-header">
        <div>
          <h2>Performance Analysis</h2>
          <p className="analyzed-url">{url}</p>
          <p className="site-title">{metrics.title}</p>
        </div>
        <button onClick={onReset} className="new-analysis-button">
          <span>🔄</span>
          New Analysis
        </button>
      </div>

      <div className="metrics-grid">
        <div className="metric-card score-card">
          <ScoreGauge score={metrics.score} />
          <div className="score-details">
            <h3>Overall Score</h3>
            <p className="score-value" style={{ color: getScoreColor(metrics.score) }}>
              {metrics.score}/100
            </p>
            <p className="score-label">{getScoreLabel(metrics.score)}</p>
          </div>
        </div>

        <div className="metric-card">
          <span className="metric-icon">⏱️</span>
          <h3>Load Time</h3>
          <p className="metric-value">{metrics.loadTime}s</p>
          <p className="metric-label">Estimated load time</p>
        </div>

        <div className="metric-card">
          <span className="metric-icon">📦</span>
          <h3>Resources</h3>
          <p className="metric-value">{metrics.resourceCount}</p>
          <p className="metric-label">Files loaded</p>
        </div>

        <div className="metric-card">
          <span className="metric-icon">📄</span>
          <h3>HTML Size</h3>
          <p className="metric-value">{metrics.htmlSize} KB</p>
          <p className="metric-label">Document size</p>
        </div>
      </div>

      <AIInsights analysis={ai_analysis} />

      <IssuesList issues={issues} />

      <div className="export-section">
        <button className="export-button">
          <span>📥</span>
          Export Report (Coming Soon)
        </button>
      </div>
    </div>
  );
};

export default PerformanceDashboard;

