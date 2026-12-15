export type FieldType = 'select' | 'text' | 'number' | 'tf' | 'textarea';

export interface Field {
  id: string;
  type: FieldType;
  options?: string[];
  placeholder?: string;
  unit?: string;
}

export type Cell = string | Field | null;

export interface TaskTable {
  columns: string[];
  rows: Cell[][];
}

export interface Task {
  id: string; // activity id, e.g. "1.1-t1"
  n: number;
  icon: string; // 🧠 🗺 💡
  title: string;
  badge: string;
  instruction: string;
  figure?: string;
  table?: TaskTable;
  extra?: { label: string; field: Field }[];
  note?: string;
  kind: 'auto' | 'open' | 'mixed'; // mixed = auto part + open part checked by teacher
  maxScore: number;
}

export interface XWord { n: number; clue: string; answer?: never; len: number; row: number; col: number }

export interface Crossword {
  id: string;
  across: XWord[];
  down: XWord[];
}

export type RebusPart =
  | { e: string; pre?: number; post?: number; note?: string; strike?: string }
  | { letter: string }
  | '+';

export type TestQ =
  | { id: string; type: 'single' | 'image' | 'map'; q: string; options: string[]; figure?: string }
  | { id: string; type: 'multi'; q: string; options: string[] }
  | { id: string; type: 'tf'; q: string }
  | { id: string; type: 'match'; q: string; left: string[]; right: string[] }
  | { id: string; type: 'order'; q: string; items: string[] }
  | { id: string; type: 'short'; q: string; numeric?: boolean };

export interface Topic {
  id: string;
  chapter: number;
  title: string;
  textbook: string;
  bookPage: number;
  essence: string;
  badge?: string;
  image?: string;
  concepts: [string, string][];
  ideaTitle: string;
  remember: string;
  infoTitle: string;
  tasks: Task[];
  crossword: Crossword;
  rebus: RebusPart[];
  research: { text: string; link: { label: string; url: string } };
  reflection: [string, string, string];
  test: TestQ[];
}

export interface Chapter {
  n: number;
  roman: string;
  title: string;
  color: string; // tailwind-ish hex
  soft: string;
  summary: string;
}
