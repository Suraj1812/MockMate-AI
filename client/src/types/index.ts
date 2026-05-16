export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type QuestionCategory =
  | 'React'
  | 'Redux'
  | 'JavaScript'
  | 'FastAPI'
  | 'Python'
  | 'OOP'
  | 'DBMS'
  | 'HR Questions'
  | 'System Design';

export interface InterviewQuestion {
  id: string;
  category: QuestionCategory;
  difficulty: Difficulty;
  question: string;
  keywords: string[];
  idealAnswer: string;
  followUps: string[];
}
