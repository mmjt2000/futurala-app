// FUTURALA — República Dominicana (estudios clásicos / segundo ciclo)

export type SubjectId =
  | 'lengua-espanola'
  | 'matematicas'
  | 'ciencias-naturaleza'
  | 'ciencias-sociales';

// Les 3 dernières années du segundo ciclo
export type Grade = '4to' | '5to' | '6to';

export type Difficulty = 'basico' | 'intermedio' | 'avanzado';

export interface QuestionImage {
  url: string;
  alt: string;
  description?: string;
}

export interface Option {
  id: string;
  text: string;
  image?: QuestionImage;
}

export interface Question {
  id: string;
  subjectId: SubjectId;
  grade: Grade;          // ← NOUVEAU : année scolaire
  lessonId: string;
  difficulty: Difficulty;
  prompt: string;
  options: Option[];
  correctOptionId: string;
  explanation: string;
  distractorsExplanation?: Record<string, string>;
  tags: string[];
  image?: QuestionImage;
}

export interface Lesson {
  id: string;
  subjectId: SubjectId;
  grade: Grade;          // ← NOUVEAU
  order: number;
  title: string;
  objective: string;
  explanation: string[];
  keyConcepts: { term: string; definition: string }[];
  workedExample?: { statement: string; steps: string[]; result: string };
  summary: string[];
  questionIds: string[];
  reviewTips: string[];
}

export interface Subject {
  id: SubjectId;
  name: string;
  shortName: string;
  icon: string;
  color: string;
  description: string;
}