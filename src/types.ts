/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum AccountType {
  ASSET = 'Activo',
  LIABILITY = 'Pasivo',
  EQUITY = 'Patrimonio Neto',
  REVENUE = 'Ingreso',
  EXPENSE = 'Gasto',
}

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  code: string;
  balance: number;
  source?: 'standard' | 'manual';
}

export interface JournalEntry {
  id: string;
  date: string;
  description: string;
  lines: JournalLine[];
  exerciseId?: string;
}

export interface JournalLine {
  accountId: string;
  debit: number;
  credit: number;
}

export interface TheorySection {
  id: string;
  title: string;
  content: string;
  category: 'Basics' | 'Double Entry' | 'Financial Statements';
}

export interface QuizQuestion {
  id: string | number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  difficulty: 'Fácil' | 'Medio' | 'Difícil';
  level: 1 | 2 | 3 | 4;
  objective?: string;
  tasks: string[];
  includesAdvancedConcepts?: boolean;
  availableAccountCodes?: string[];
  quiz?: QuizQuestion[];
  justification?: string;
  initialBalances?: { code: string; debit: number; credit: number }[];
  ua?: string;
  isConceptual?: boolean;
  isECPN?: boolean;
}
