export type Subject = "국어" | "영어" | "수학" | "과학" | "역사";
export type Difficulty = "쉬움" | "보통" | "어려움";
export type ProblemCount = 5 | 10 | 15 | 20;

export interface AnalysisResult {
  subject: string;
  topic: string;
  concepts: string[];
  summary: string;
}

export interface GeneratedProblem {
  id: number;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  type: "multiple" | "short" | "fill";
}

export interface FillInBlankProblem {
  id: number;
  sentence: string;
  answer: string;
  hint?: string;
}

export interface GenerationResult {
  analysis: AnalysisResult;
  problems: GeneratedProblem[];
  fillInBlank: FillInBlankProblem[];
}
