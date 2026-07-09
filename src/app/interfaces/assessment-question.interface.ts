export type QuestionType = 'mcq' | 'text';

export interface AssessmentQuestion {
  id: number;
  topic: 'React' | 'CSS' | 'MongoDB' | 'Node.js';
  type: QuestionType;
  question: string;
  options?: string[];
}
