<script setup lang="ts">
import { Category } from '../types/types';
import type { Expense } from '../types/types';
import { formatCurrency } from '../utils/currency';

const props = defineProps<{ expense: Expense; loading?: boolean }>();

const emit = defineEmits<{
  (e: 'edit', expense: Expense): void;
  (e: 'delete', id: string): void;
}>();
</script>

<template>
  <div class="expense-item">
    <div class="expense-main">
      <span class="expense-title">{{ expense.title }}</span>
      <span class="expense-amount">{{ formatCurrency(expense.amount) }}</span>
    </div>
    <div class="expense-meta">
      <span class="expense-category">{{ Category[expense.category] }}</span>
      <span class="expense-date">{{ expense.date }}</span>
    </div>
    <div class="expense-actions">
      <button type="button" :disabled="!!props.loading" @click="emit('edit', expense)">Edit</button>
      <button type="button" :disabled="!!props.loading" @click="emit('delete', expense.id)">Delete</button>
    </div>
  </div>
</template>
