export interface SkillAnalysis {
  matched: string[];
  missing: string[];
  additional: string[];
}

export interface BiasAnalysis {
  detected: boolean;
  score: number; // 0-100, where 100 is very biased
  report: string;
}

export interface ProjectAnalysis {
  score: number; // 0-100
  reasoning: string;
}

export interface CandidateAnalysis {
  candidateName: string;
  matchScore: number; // 0-100
  summary: string;
  skills: SkillAnalysis;
  bias: BiasAnalysis;
  projects: ProjectAnalysis;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}
