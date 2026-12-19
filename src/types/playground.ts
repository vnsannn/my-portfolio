export interface CatalogProduct {
  id: string;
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

export interface RoundRobinStep {
  pid: string;
  ranFor: number;
  timeNow: number;
  startAt: number;
}

export interface RoundRobinResult {
  quantum: number;
  order: RoundRobinStep[];
  finishTimes: Record<string, number>;
  waitingTimes: Record<string, number>;
  averageWait: number;
  totalTime: number;
}

export type ContentionLevel = 'low' | 'medium' | 'high';

export interface LockComparisonRow {
  activity: string;
  mechanism: string;
  expected: number;
  finalBalance: number;
  lostUpdates: number;
  spinCycles: number;
  verdict: string;
  status: 'warn' | 'partial' | 'ok';
}
