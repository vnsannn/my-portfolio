import type {
  CatalogProduct,
  QuizQuestion,
  TerminalProgramMeta,
} from '../types/playground';

export const JAVA_REPO_BASE = 'https://github.com/vnsannn/mini-system/blob/main/';
export const PYTHON_REPO_BASE = 'https://github.com/vnsannn/python-lab7/blob/main/';

export const JAVA_PROGRAMS: TerminalProgramMeta[] = [
  {
    id: 'banking',
    filename: 'BankingSystem.java',
    command: 'java BankingSystem',
    sourcePath: 'BankingSystem.java',
    summary: 'Open account, PIN login, deposit, withdraw, and EOF handling.',
  },
  {
    id: 'cart',
    filename: 'ShoppingCartSystem.java',
    command: 'java ShoppingCartSystem',
    sourcePath: 'ShoppingCartSystem.java',
    summary: 'Browse 6-item catalog, add to cart, merge quantities, Peso receipt.',
  },
  {
    id: 'tasks',
    filename: 'TaskManagementSystem.java',
    command: 'java TaskManagementSystem',
    sourcePath: 'TaskManagementSystem.java',
    summary: 'Add tasks, inspect board, mark tasks done, or remove items.',
  },
  {
    id: 'contacts',
    filename: 'ContactManagementSystem.java',
    command: 'java ContactManagementSystem',
    sourcePath: 'ContactManagementSystem.java',
    summary: 'Add, view, and remove contacts with age/email validation.',
  },
  {
    id: 'quiz',
    filename: 'QuizApplication.java',
    command: 'java QuizApplication',
    sourcePath: 'QuizApplication.java',
    summary: 'Answer 5 Java questions interactively and review your score.',
  },
];

export const PYTHON_PROGRAMS: TerminalProgramMeta[] = [
  {
    id: 'main',
    filename: 'main.py',
    command: 'python main.py',
    sourcePath: 'main.py',
    summary: 'Run Activities 1-4 sequentially with the Y/N prompt for 5 & 6.',
  },
  {
    id: 'activity1',
    filename: 'activity1.py',
    command: 'python activities/activity1.py',
    sourcePath: 'activities/activity1.py',
    summary: 'Spawn 3 child processes and join them in the parent process.',
  },
  {
    id: 'activity2',
    filename: 'activity2.py',
    command: 'python activities/activity2.py',
    sourcePath: 'activities/activity2.py',
    summary: 'Unsynchronized shared counter (3 test runs showing race behavior).',
  },
  {
    id: 'activity3',
    filename: 'activity3.py',
    command: 'python activities/activity3.py',
    sourcePath: 'activities/activity3.py',
    summary: 'Test-and-Set spin lock (3 test runs with busy-wait count).',
  },
  {
    id: 'activity4',
    filename: 'activity4.py',
    command: 'python activities/activity4.py',
    sourcePath: 'activities/activity4.py',
    summary: 'Semaphore P/V blocking mutex (3 test runs with 0 spin cycles).',
  },
  {
    id: 'activity5',
    filename: 'activity5.py',
    command: 'python activities/activity5.py',
    sourcePath: 'activities/activity5.py',
    summary: 'Producer-Consumer bounded buffer trace (BUFFER_SIZE = 5).',
  },
  {
    id: 'activity6',
    filename: 'activity6.py',
    command: 'python activities/activity6.py',
    sourcePath: 'activities/activity6.py',
    summary: 'Round-Robin scheduler with custom time quantum input.',
  },
];

export const SHIPPING_FEE = 50.0;

// Grounded directly in ShoppingCartSystem.java
export const STORE_CATALOG: CatalogProduct[] = [
  { name: 'Ballpen', price: 12.5, stock: 20 },
  { name: 'Notebook', price: 45.0, stock: 15 },
  { name: 'Pencil', price: 8.75, stock: 30 },
  { name: 'Eraser', price: 6.0, stock: 25 },
  { name: 'Ruler', price: 18.25, stock: 10 },
  { name: 'Backpack', price: 850.0, stock: 5 },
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
