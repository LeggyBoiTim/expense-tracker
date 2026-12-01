<script setup lang="ts">
import { ref } from 'vue';
import { useExpenses } from './composables/useExpenses';
import { Category } from './types/types';
import type { Expense } from './types/types';
import ExpenseForm from './components/ExpenseForm.vue';
import ExpenseList from './components/ExpenseList.vue';
import FilterBar from './components/FilterBar.vue';
import SummaryDashboard from './components/SummaryDashboard.vue';
import ConfirmModal from './components/ConfirmModal.vue';

const {
  loading,
  error,
  filterOptions,
  sortField,
  sortOrder,
  sortedExpenses,
  totalAmount,
  categoryBreakdown,
  addExpense,
  updateExpense,
  deleteExpense,
  setFilterOptions,
  setSortField,
  setSortOrder,
} = useExpenses();

const editingExpense = ref<Expense | null>(null);
const pendingDeleteId = ref<string | null>(null);
const confirmOpen = ref(false);

function handleFormSubmit(payload: {
  title: string;
  amount: number;
  category: Category;
  date: string;
}): void {
  if (editingExpense.value) {
    updateExpense(editingExpense.value.id, payload);
  } else {
    addExpense(payload.title, payload.amount, payload.category, payload.date);
  }
  editingExpense.value = null;
}

function handleFormCancel(): void {
  editingExpense.value = null;
}

function handleEdit(expense: Expense): void {
  editingExpense.value = expense;
}

function requestDelete(id: string): void {
  pendingDeleteId.value = id;
  confirmOpen.value = true;
}

function confirmDelete(): void {
  if (pendingDeleteId.value) {
    deleteExpense(pendingDeleteId.value);
  }
  pendingDeleteId.value = null;
  confirmOpen.value = false;
}

function cancelDelete(): void {
  pendingDeleteId.value = null;
  confirmOpen.value = false;
}

function handleFilterUpdate(value: (typeof filterOptions.value)): void {
  setFilterOptions(value);
}

function handleSortUpdate(value: { field: 'date' | 'amount'; order: 'asc' | 'desc' }): void {
  setSortField(value.field);
  setSortOrder(value.order);
}
</script>

<template>
  <main class="app-layout">
    <header class="app-header">
      <h1>Expense Tracker</h1>
    </header>

    <section class="app-form">
      <ExpenseForm :expense="editingExpense" :loading="loading" @submit="handleFormSubmit" @cancel="handleFormCancel" />
    </section>

    <section class="app-filters">
      <FilterBar
        :filter="filterOptions"
        :sort-field="sortField"
        :sort-order="sortOrder"
        :loading="loading"
        @update:filter="handleFilterUpdate"
        @update:sort="handleSortUpdate"
      />
    </section>

    <section class="app-list">
      <ExpenseList :expenses="sortedExpenses" :loading="loading" @edit="handleEdit" @delete="requestDelete" />
    </section>

    <section class="app-summary">
      <SummaryDashboard :total="totalAmount" :breakdown="categoryBreakdown" />
    </section>

    <ConfirmModal v-model:open="confirmOpen" :loading="loading" @confirm="confirmDelete" @cancel="cancelDelete" />

    <p v-if="error" class="app-error">{{ error }}</p>
    <p v-if="loading" class="app-loading">Loading...</p>
  </main>
</template>
