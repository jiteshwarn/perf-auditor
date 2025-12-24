import React, { useState } from 'react';
import './AIInsights.css';
import { AIAnalysis } from '../types';

interface AIInsightsProps {
  analysis: AIAnalysis;
}

const AIInsights: React.FC<AIInsightsProps> = ({ analysis }) => {
  const [expandedIssue, setExpandedIssue] = useState<number | null>(null);

  return (
    <div className="ai-insights-section">
      <div className="section-header">
        <h3>
          <span className="ai-icon">🤖</span>
          AI-Powered Insights
        </h3>
        <span className="powered-by">Powered by Google Gemini</span>
      </div>

      {analysis.overall_assessment && (
        <div className="overall-assessment">
          <h4>Overall Assessment</h4>
          <p>{analysis.overall_assessment}</p>
        </div>
      )}

      {analysis.critical_issues && analysis.critical_issues.length > 0 && (
        <div className="critical-issues">
          <h4>🔴 Critical Issues</h4>
          <div className="issues-grid">
            {analysis.critical_issues.map((issue, index) => (
              <div
                key={index}
                className={`ai-issue-card ${expandedIssue === index ? 'expanded' : ''}`}
                onClick={() => setExpandedIssue(expandedIssue === index ? null : index)}
              >
                <div className="ai-issue-header">
                  <h5>{issue.title}</h5>
                  <span className="expand-icon">{expandedIssue === index ? '−' : '+'}</span>
                </div>
                <p className="ai-issue-description">{issue.description}</p>
                {expandedIssue === index && (
                  <div className="ai-issue-details">
                    <div className="detail-section">
                      <strong>Fix:</strong>
                      <pre>{issue.fix}</pre>
                    </div>
                    <div className="detail-section">
                      <strong>Expected Impact:</strong>
                      <p>{issue.impact}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {analysis.framework_specific && analysis.framework_specific.length > 0 && (
        <div className="framework-specific">
          <h4>⚛️ Framework-Specific Optimizations</h4>
          <div className="framework-cards">
            {analysis.framework_specific.map((rec, index) => (
              <div key={index} className="framework-card">
                <div className="framework-badge">{rec.framework}</div>
                <p className="framework-recommendation">{rec.recommendation}</p>
                {rec.code_example && (
                  <div className="code-example">
                    <strong>Code Example:</strong>
                    <pre>{rec.code_example}</pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {analysis.quick_wins && analysis.quick_wins.length > 0 && (
        <div className="quick-wins">
          <h4>⚡ Quick Wins (&lt; 1 hour)</h4>
          <ul className="quick-wins-list">
            {analysis.quick_wins.map((win, index) => (
              <li key={index}>
                <span className="checkmark">✓</span>
                {win}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AIInsights;

