export interface AnalysisMetrics {
  score: number;
  loadTime: number;
  resourceCount: number;
  htmlSize: number;
  title: string;
}

export interface Issue {
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  category: string;
  issue: string;
  impact: string;
  fix: string;
}

export interface CriticalIssue {
  title: string;
  description: string;
  fix: string;
  impact: string;
}

export interface FrameworkRecommendation {
  framework: string;
  recommendation: string;
  code_example: string;
}

export interface AIAnalysis {
  overall_assessment: string;
  critical_issues: CriticalIssue[];
  framework_specific: FrameworkRecommendation[];
  quick_wins: string[];
}

export interface AnalysisResult {
  success: boolean;
  url: string;
  metrics: AnalysisMetrics;
  issues: Issue[];
  ai_analysis: AIAnalysis;
}

