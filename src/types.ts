export type ExpenseCategory =
  | 'salle'
  | 'traiteur'
  | 'mobilier'
  | 'sono'
  | 'deco'
  | 'tenues'
  | 'photo'
  | 'dot'
  | 'divers';

export type Expense = {
  id: string;
  category: ExpenseCategory;
  label: string;
  amount: number;
};

export type Guest = {
  id: string;
  name: string;
  group: string;
  status: 'pending' | 'confirmed' | 'declined';
};

export type Wedding = {
  catalogVersion: number;
  partnerOne: string;
  partnerTwo: string;
  date: string;
  budget: number;
  guestTarget: number;
  expenses: Expense[];
  selectedVendors: Partial<Record<ExpenseCategory, number>>;
  guests: Guest[];
  completedTasks: number[];
  darkMode: boolean;
};
