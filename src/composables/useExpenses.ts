import { ref, computed } from 'vue';
import { Category } from '../types/types';
import type { Expense, FilterOptions, SortField, SortOrder } from '../types/types';

const STORAGE_KEY = 'expenses';

function isValidIsoDate(value: string): boolean {
  return typeof value === 'string' && value.trim() !== '' && !Number.isNaN(Date.parse(value));
}

function isValidExpense(value: unknown): value is Expense {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === 'string' &&
    v.id.length > 0 &&
    typeof v.title === 'string' &&
    v.title.length >= 1 &&
    v.title.length <= 50 &&
    typeof v.amount === 'number' &&
    Number.isFinite(v.amount) &&
    v.amount > 0 &&
    typeof v.category === 'number' &&
    (Object.values(Category) as (string | number)[]).filter((v): v is Category => typeof v === 'number').includes(v.category) &&
    typeof v.date === 'string' &&
    isValidIsoDate(v.date) &&
    typeof v.createdAt === 'number' &&
    Number.isFinite(v.createdAt)
  );
}

export function useExpenses() {
  const expenses = ref<Expense[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const filterOptions = ref<FilterOptions>({ category: 'all' });
  const sortField = ref<SortField>('date');
  const sortOrder = ref<SortOrder>('desc');

  const filteredExpenses = computed<Expense[]>(() => {
    const category = filterOptions.value.category;
    if (category === 'all') return [...expenses.value];
    return expenses.value.filter((expense) => expense.category === category);
  });

  const sortedExpenses = computed<Expense[]>(() => {
    const factor = sortOrder.value === 'asc' ? 1 : -1;
    return [...filteredExpenses.value].sort((a, b) => {
      if (sortField.value === 'date') {
        return (Date.parse(a.date) - Date.parse(b.date)) * factor;
      }
      return (a.amount - b.amount) * factor;
    });
  });

  const totalAmount = computed<number>(() => expenses.value.reduce((sum, expense) => sum + expense.amount, 0));

  const categoryBreakdown = computed<Record<Category, number>>(() => {
    const breakdown = ((Object.values(Category) as (string | number)[]).filter((v): v is Category => typeof v === 'number')).reduce<Record<Category, number>>((acc, category) => {
      acc[category] = 0;
      return acc;
    }, {} as Record<Category, number>);
    for (const expense of expenses.value) {
      breakdown[expense.category] += expense.amount;
    }
    return breakdown;
  });

  function loadExpenses(): void {
    loading.value = true;
    try {
      let raw: string | null;
      try {
        raw = localStorage.getItem(STORAGE_KEY);
      } catch {
        expenses.value = [];
        error.value = 'Failed to load expenses';
        return;
      }
      if (raw === null) {
        expenses.value = [];
        error.value = null;
        return;
      }
      let parsed: unknown;
      try {
        parsed = JSON.parse(raw);
      } catch {
        expenses.value = [];
        error.value = 'Failed to load expenses';
        return;
      }
      if (!Array.isArray(parsed)) {
        expenses.value = [];
        error.value = null;
        return;
      }
      expenses.value = parsed.filter(isValidExpense);
      error.value = null;
    } catch {
      expenses.value = [];
      error.value = 'Failed to load expenses';
    } finally {
      loading.value = false;
    }
  }

  function saveExpenses(): void {
    loading.value = true;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses.value));
      error.value = null;
    } catch {
      error.value = 'Failed to save expenses';
    } finally {
      loading.value = false;
    }
  }

  function addExpense(title: string, amount: number, category: Category, date: string): void {
    loading.value = true;
    try {
      const expense: Expense = {
        id: crypto.randomUUID(),
        title,
        amount,
        category,
        date,
        createdAt: Date.now(),
      };
      expenses.value.push(expense);
      saveExpenses();
    } catch {
      error.value = 'Failed to add expense';
    } finally {
      loading.value = false;
    }
  }

  function updateExpense(id: string, patch: Partial<Omit<Expense, 'id' | 'createdAt'>>): void {
    loading.value = true;
    try {
      const index = expenses.value.findIndex((expense) => expense.id === id);
      if (index !== -1) {
        expenses.value[index] = { ...expenses.value[index], ...patch };
        saveExpenses();
      }
    } catch {
      error.value = 'Failed to update expense';
    } finally {
      loading.value = false;
    }
  }

  function deleteExpense(id: string): void {
    loading.value = true;
    try {
      expenses.value = expenses.value.filter((expense) => expense.id !== id);
      saveExpenses();
    } catch {
      error.value = 'Failed to delete expense';
    } finally {
      loading.value = false;
    }
  }

  function setFilterOptions(options: FilterOptions): void {
    filterOptions.value = options;
  }

  function setSortField(field: SortField): void {
    sortField.value = field;
  }

  function setSortOrder(order: SortOrder): void {
    sortOrder.value = order;
  }

  loadExpenses();

  return {
    expenses,
    loading,
    error,
    filterOptions,
    sortField,
    sortOrder,
    filteredExpenses,
    sortedExpenses,
    totalAmount,
    categoryBreakdown,
    loadExpenses,
    saveExpenses,
    addExpense,
    updateExpense,
    deleteExpense,
    setFilterOptions,
    setSortField,
    setSortOrder,
  };
}
