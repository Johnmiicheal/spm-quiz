export type QuestionType = "true-false" | "multiple-choice" | "scenario";
export type Difficulty = "easy" | "medium" | "hard";

export interface TrueFalseQuestion {
  id: string;
  type: "true-false";
  question: string;
  answer: boolean;
  explanation: string;
  difficulty: Difficulty;
}

export interface MultipleChoiceQuestion {
  id: string;
  type: "multiple-choice";
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: Difficulty;
}

export interface ScenarioQuestion {
  id: string;
  type: "scenario";
  scenario: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: Difficulty;
}

export type Question = TrueFalseQuestion | MultipleChoiceQuestion | ScenarioQuestion;

export interface Section {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  scenarioText?: string;
  questions: Question[];
}

export interface SectionProgress {
  bestScore: number;
  totalQuestions: number;
  totalXP: number;
  attempts: number;
  lastAttempt?: string;
}

export interface UserProgress {
  sections: Record<string, SectionProgress>;
  totalXP: number;
  streak: number;
  lastPlayed?: string;
}
