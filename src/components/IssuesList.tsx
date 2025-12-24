import React from 'react';
import './IssuesList.css';
import { Issue } from '../types';

interface IssuesListProps {
  issues: Issue[];
}

const IssuesList: React.FC<IssuesListProps> = ({ issues }) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return '#f44336';
      case 'High':
        return '#ff9800';
      case 'Medium':
        return '#ffc107';
      case 'Low':
        return '#2196f3';
      default:
        return '#666';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return '🔴';
      case 'High':
        return '🟠';
      case 'Medium':
        return '🟡';
      case 'Low':
        return '🔵';
      default:
        return '⚪';
    }
  };

  if (issues.length === 0) {
    return (
      <div className="issues-section">
        <h3>🎉 No Issues Found!</h3>
        <p>This website is performing well.</p>
      </div>
    );
  }

  return (
    <div className="issues-section">
      <h3>Detected Issues ({issues.length})</h3>
      <div className="issues-list">
        {issues.map((issue, index) => (
          <div key={index} className="issue-card">
            <div className="issue-header">
              <span className="issue-severity-icon">{getSeverityIcon(issue.severity)}</span>
              <span
                className="issue-severity"
                style={{ color: getSeverityColor(issue.severity) }}
              >
                {issue.severity}
              </span>
              <span className="issue-category">{issue.category}</span>
            </div>
            <h4 className="issue-title">{issue.issue}</h4>
            <p className="issue-impact">
              <strong>Impact:</strong> {issue.impact}
            </p>
            <div className="issue-fix">
              <strong>Fix:</strong>
              <pre>{issue.fix}</pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IssuesList;

