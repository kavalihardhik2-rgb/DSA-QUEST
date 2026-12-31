import { buildPhase3Questions } from './phase3Questions.ts';
import { QUESTIONS as BASE_QUESTIONS } from './questions.ts';
import type { Question } from './types.ts';
import { VTU_EXTRA_QUESTIONS } from './vtu.ts';

export * from './types.ts';
export * from './worlds.ts';
export * from './vtu.ts';

export const QUESTIONS: Question[] = [
  ...BASE_QUESTIONS,
  ...buildPhase3Questions(BASE_QUESTIONS),
  ...VTU_EXTRA_QUESTIONS,
];
