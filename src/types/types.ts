export enum Category {
  Food,
  Transport,
  Entertainment,
  Other,
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: Category;
  date: string;
  createdAt: number;
}

export interface FilterOptions {
  category: Category | 'all';
}

export type SortField = 'date' | 'amount';
export type SortOrder = 'asc' | 'desc';
