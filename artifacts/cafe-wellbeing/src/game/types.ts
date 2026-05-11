export type DrinkType =
  | 'chamomile_tea'
  | 'hot_chocolate'
  | 'matcha_latte'
  | 'coffee'
  | 'lemonade'
  | 'mint_tea';

export type StressType =
  | 'exams'
  | 'homesickness'
  | 'loneliness'
  | 'performance'
  | 'friendships'
  | 'identity';

export type StudentState =
  | 'entering'
  | 'queueing'
  | 'ordering'
  | 'seated'
  | 'leaving'
  | 'gone';

export interface Position {
  x: number;
  y: number;
}

export interface StudentTemplate {
  id: string;
  name: string;
  faceColor: string;
  hairColor: string;
  clothesColor: string;
  stressType: StressType;
  favoriteDrink: DrinkType;
  firstVisitLines: string[];
  repeatVisitLines: string[][];
  drinkAcceptedLines: string[];
  drinkWrongLines: string[];
  tableLines: string[][];
  journalNotes: string[];
}

export interface LiveStudent {
  instanceId: string;
  templateId: string;
  name: string;
  faceColor: string;
  hairColor: string;
  clothesColor: string;
  stressType: StressType;
  favoriteDrink: DrinkType;
  state: StudentState;
  position: Position;
  targetPosition: Position;
  tableIndex: number | null;
  queueIndex: number;
  drinkServedThisVisit: boolean;
  visitCount: number;
}

export interface JournalEntry {
  studentId: string;
  name: string;
  faceColor: string;
  hairColor: string;
  clothesColor: string;
  stressType: StressType;
  friendshipLevel: number;
  favoriteDrinkDiscovered: boolean;
  favoriteDrink: DrinkType;
  notes: string[];
  visitCount: number;
}

export interface ActiveDialog {
  studentInstanceId: string;
  studentName: string;
  lines: string[];
  currentIndex: number;
  phase: 'talking' | 'drink_prompt' | 'drink_responded' | 'farewell';
}

export interface GameState {
  students: LiveStudent[];
  journal: Record<string, JournalEntry>;
  tableOccupancy: (string | null)[];
  activeDialog: ActiveDialog | null;
  drinkMenuOpen: boolean;
  journalOpen: boolean;
  totalDrinksServed: number;
  happinessScore: number;
}
