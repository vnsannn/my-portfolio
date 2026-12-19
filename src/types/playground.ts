export type PlaygroundSuite = 'java-suite' | 'python-lab7';

export interface TerminalProgramMeta {
  id: string;
  filename: string;
  command: string;
  sourcePath: string;
  summary: string;
}

export interface CatalogProduct {
  name: string;
  price: number;
  stock: number;
}

export interface QuizQuestion {
  id: number;
  text: string;
  choices: {
    letter: 'A' | 'B' | 'C' | 'D';
    label: string;
  }[];
  correct: 'A' | 'B' | 'C' | 'D';
}
