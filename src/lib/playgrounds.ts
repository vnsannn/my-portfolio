import type {
  CatalogProduct,
  ContentionLevel,
  LockComparisonRow,
  QuizQuestion,
  RoundRobinResult,
  RoundRobinStep,
} from '../types/playground';

export const SHIPPING_FEE = 50.0;

// Grounded directly in ShoppingCartSystem.java
export const STORE_CATALOG: CatalogProduct[] = [
  { id: 'ballpen', name: 'Ballpen', price: 12.5, stock: 20 },
  { id: 'notebook', name: 'Notebook', price: 45.0, stock: 15 },
  { id: 'pencil', name: 'Pencil', price: 8.75, stock: 30 },
  { id: 'eraser', name: 'Eraser', price: 6.0, stock: 25 },
  { id: 'ruler', name: 'Ruler', price: 18.25, stock: 10 },
  { id: 'backpack', name: 'Backpack', price: 850.0, stock: 5 },
];

// Grounded directly in QuizApplication.java
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: 'Who created Java?',
    choices: [
      { letter: 'A', label: 'James Gosling' },
      { letter: 'B', label: 'Dennis Ritchie' },
      { letter: 'C', label: 'Bjarne Stroustrup' },
      { letter: 'D', label: 'Guido van Rossum' },
    ],
    correct: 'A',
  },
  {
    id: 2,
    text: 'What does JVM stand for?',
    choices: [
      { letter: 'A', label: 'Java Version Manager' },
      { letter: 'B', label: 'Java Virtual Machine' },
      { letter: 'C', label: 'Joint Variable Method' },
      { letter: 'D', label: 'Java Verified Module' },
    ],
    correct: 'B',
  },
  {
    id: 3,
    text: 'Which data type stores true or false?',
    choices: [
      { letter: 'A', label: 'int' },
      { letter: 'B', label: 'char' },
      { letter: 'C', label: 'boolean' },
      { letter: 'D', label: 'double' },
    ],
    correct: 'C',
  },
  {
    id: 4,
    text: 'Which operator returns the remainder of a division?',
    choices: [
      { letter: 'A', label: '+' },
      { letter: 'B', label: '/' },
      { letter: 'C', label: '*' },
      { letter: 'D', label: '%' },
    ],
    correct: 'D',
  },
  {
    id: 5,
    text: 'Which loop is guaranteed to execute at least once?',
    choices: [
      { letter: 'A', label: 'for' },
      { letter: 'B', label: 'while' },
      { letter: 'C', label: 'do-while' },
      { letter: 'D', label: 'for-each' },
    ],
    correct: 'C',
  },
];

// Grounded directly in activity6.py
export const DEFAULT_RR_PROCESSES: [string, number][] = [
  ['P1', 10],
  ['P2', 5],
  ['P3', 8],
];

export function simulateRoundRobin(
  quantum: number,
  processes: [string, number][] = DEFAULT_RR_PROCESSES,
): RoundRobinResult {
  const safeQuantum = Math.max(1, Math.min(10, Math.round(quantum)));
  const queue: [string, number][] = processes.map(([pid, burst]) => [pid, burst]);
  const remaining: Record<string, number> = {};
  const bursts: Record<string, number> = {};
  for (const [pid, burst] of processes) {
    remaining[pid] = burst;
    bursts[pid] = burst;
  }

  let timeElapsed = 0;
  const order: RoundRobinStep[] = [];
  const finishTimes: Record<string, number> = {};

  while (queue.length > 0) {
    const next = queue.shift();
    if (!next) break;
    const pid = next[0];
    const startAt = timeElapsed;
    const runTime = Math.min(safeQuantum, remaining[pid]);
    timeElapsed += runTime;
    remaining[pid] -= runTime;
    order.push({ pid, ranFor: runTime, timeNow: timeElapsed, startAt });

    if (remaining[pid] > 0) {
      queue.push([pid, remaining[pid]]);
    } else {
      finishTimes[pid] = timeElapsed;
    }
  }

  const waitingTimes: Record<string, number> = {};
  let totalWait = 0;
  for (const [pid] of processes) {
    const wait = (finishTimes[pid] ?? 0) - bursts[pid];
    waitingTimes[pid] = wait;
    totalWait += wait;
  }

  return {
    quantum: safeQuantum,
    order,
    finishTimes,
    waitingTimes,
    averageWait: Number((totalWait / processes.length).toFixed(2)),
    totalTime: timeElapsed,
  };
}

export function simulateLockComparison(
  contention: ContentionLevel,
): LockComparisonRow[] {
  const expected = 200_000;
  const config: Record<ContentionLevel, { lostMin: number; lostMax: number; spinBase: number }> = {
    low: { lostMin: 0, lostMax: 4200, spinBase: 48_000 },
    medium: { lostMin: 18_500, lostMax: 42_000, spinBase: 195_000 },
    high: { lostMin: 51_000, lostMax: 84_000, spinBase: 460_000 },
  };
  const cfg = config[contention];
  const lost =
    cfg.lostMin + Math.floor(Math.random() * Math.max(1, cfg.lostMax - cfg.lostMin));
  const spinJitter = Math.floor(Math.random() * 25_000);

  return [
    {
      activity: 'activity2.py',
      mechanism: 'Unsynchronized (Race)',
      expected,
      finalBalance: expected - lost,
      lostUpdates: lost,
      spinCycles: 0,
      verdict: lost === 0 ? 'Lucky timing (still unsafe)' : 'Unsafe: lost updates',
      status: 'warn',
    },
    {
      activity: 'activity3.py',
      mechanism: 'Test-and-Set Lock',
      expected,
      finalBalance: expected,
      lostUpdates: 0,
      spinCycles: cfg.spinBase + spinJitter,
      verdict: 'Correct, wastes CPU spinning',
      status: 'partial',
    },
    {
      activity: 'activity4.py',
      mechanism: 'Semaphore (P / V)',
      expected,
      finalBalance: expected,
      lostUpdates: 0,
      spinCycles: 0,
      verdict: 'Correct & efficient (blocks)',
      status: 'ok',
    },
  ];
}
