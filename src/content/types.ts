export type Difficulty = 'easy' | 'medium' | 'hard';

export type QuestionType = 'mcq' | 'output' | 'order' | 'fill' | 'trace';

export type SyllabusTag = {
  scheme: '2022' | '2025';
  module: 1 | 2 | 3 | 4 | 5;
};

export type QuestionOption = {
  id: string;
  text: string;
};

export type Question = {
  id: string; // stable, never reused
  world: string;
  level: number; // 1-indexed (1..5)
  topic: string;
  syllabus: SyllabusTag[];
  difficulty: Difficulty;
  type: QuestionType;
  prompt: string;
  code?: string;
  options?: QuestionOption[];
  answer: string | string[];
  explanation: string;
  needsReview?: boolean;
};

export type World = {
  id: string;
  icon: string;
  name: string;
  desc: string;
  color: string;
  levels: number;
  unlock: number;
  levelNames: string[];
};

export type Lesson = {
  id: string;
  world: string;
  level: number;
  title: string;
  summary: string;
  needsReview?: boolean;
};
