<script setup lang="ts">
import type { Expense } from '../types/types';
import ExpenseItem from './ExpenseItem.vue';

const props = defineProps<{ expenses: Expense[]; loading?: boolean }>();

const emit = defineEmits<{
  (e: 'edit', expense: Expense): void;
  (e: 'delete', id: string): void;
}>();
</script>

<template>
  <div class="expense-list">
    <div v-if="expenses.length === 0" class="empty-state" data-testid="empty-state">
      No expenses yet.
    </div>
    <div v-else class="expense-items">
      <ExpenseItem
        v-for="expense in expenses"
        :key="expense.id"
        :expense="expense"
        :loading="props.loading"
        @edit="emit('edit', $event)"
        @delete="emit('delete', $event)"
      />
    </div>
  </div>
</template>
