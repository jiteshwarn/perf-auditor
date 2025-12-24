import React, { useState } from 'react';
import './App.css';
import AnalysisForm from './components/AnalysisForm';
import PerformanceDashboard from './components/PerformanceDashboard';
import { AnalysisResult } from './types';

function App() {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (url: string) => {
    setAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="container">
          <div className="header-content">
            <h1 className="logo">
              <span className="logo-icon">⚡</span>
              PerfAuditor<span className="ai-badge">AI</span>
            </h1>
            <p className="tagline">
              AI-Powered Website Performance Analysis
            </p>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          {!result ? (
            <>
              <section className="hero">
                <h2>Analyze Any Website in Seconds</h2>
                <p className="hero-subtitle">
                  Get AI-powered insights on performance, bundle size, React optimizations, and more
                </p>
                <div className="features-grid">
                  <div className="feature">
                    <span className="feature-icon">🤖</span>
                    <h3>AI Analysis</h3>
                    <p>Google Gemini powered insights</p>
                  </div>
                  <div className="feature">
                    <span className="feature-icon">📦</span>
                    <h3>Bundle Analysis</h3>
                    <p>Detect bloated dependencies</p>
                  </div>
                  <div className="feature">
                    <span className="feature-icon">⚛️</span>
                    <h3>Framework Specific</h3>
                    <p>React/Angular/Vue optimizations</p>
                  </div>
                  <div className="feature">
                    <span className="feature-icon">🎯</span>
                    <h3>Actionable Fixes</h3>
                    <p>Code examples included</p>
                  </div>
                </div>
              </section>

              <AnalysisForm
                onAnalyze={handleAnalyze}
                analyzing={analyzing}
                error={error}
              />
            </>
          ) : (
            <PerformanceDashboard
              result={result}
              onReset={handleReset}
            />
          )}
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>
            Built with ❤️ by <strong>Jiteshwar Nishad</strong> | Frontend Lead + AI/ML Engineer
          </p>
          <p className="tech-stack">
            React + TypeScript + FastAPI + Google Gemini AI
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
