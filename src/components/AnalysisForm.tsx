import React, { useState } from 'react';
import './AnalysisForm.css';

interface AnalysisFormProps {
  onAnalyze: (url: string) => void;
  analyzing: boolean;
  error: string | null;
}

const AnalysisForm: React.FC<AnalysisFormProps> = ({ onAnalyze, analyzing, error }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onAnalyze(url.trim());
    }
  };

  const exampleSites = [
    { name: 'Example.com', url: 'https://example.com' },
    { name: 'GitHub', url: 'https://github.com' },
    { name: 'Wikipedia', url: 'https://wikipedia.org' },
  ];

  return (
    <div className="analysis-form">
      <form onSubmit={handleSubmit} className="url-form">
        <div className="input-group">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter website URL (e.g., https://example.com)"
            required
            disabled={analyzing}
            className="url-input"
          />
          <button
            type="submit"
            disabled={analyzing || !url.trim()}
            className="analyze-button"
          >
            {analyzing ? (
              <>
                <span className="spinner"></span>
                Analyzing...
              </>
            ) : (
              <>
                <span>🚀</span>
                Analyze
              </>
            )}
          </button>
        </div>
      </form>

      {error && (
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          <p>{error}</p>
        </div>
      )}

      {analyzing && (
        <div className="analysis-progress">
          <div className="progress-steps">
            <div className="progress-step active">
              <span className="step-icon">🌐</span>
              <p>Fetching website...</p>
            </div>
            <div className="progress-step active">
              <span className="step-icon">🔍</span>
              <p>Analyzing resources...</p>
            </div>
            <div className="progress-step active">
              <span className="step-icon">🤖</span>
              <p>Running AI analysis...</p>
            </div>
          </div>
        </div>
      )}

      {!analyzing && (
        <div className="examples">
          <p className="examples-label">Try these examples:</p>
          <div className="example-buttons">
            {exampleSites.map((site) => (
              <button
                key={site.url}
                onClick={() => setUrl(site.url)}
                className="example-button"
              >
                {site.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisForm;

