<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { Category } from '../types/types';
import type { Expense } from '../types/types';

const props = defineProps<{ expense?: Expense | null; loading?: boolean }>();

const emit = defineEmits<{
  (e: 'submit', value: { title: string; amount: number; category: Category; date: string }): void;
  (e: 'cancel'): void;
}>();

const title = ref('');
const amount = ref<string | number>('');
const category = ref<Category | ''>('');
const today = new Date().toISOString().slice(0, 10);
const date = ref(today);
const submitted = ref(false);

const categories = (Object.values(Category) as (string | number)[]).filter((v): v is Category => typeof v === 'number');

const titleError = computed<string>(() => {
  const value = String(title.value).trim();
  if (value === '') return 'Title is required';
  if (value.length > 50) return 'Title must be at most 50 characters';
  return '';
});

const amountError = computed<string>(() => {
  const value = String(amount.value).trim();
  if (value === '') return 'Amount is required';
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return 'Amount must be a number';
  if (numeric <= 0) return 'Amount must be greater than 0';
  return '';
});

const categoryError = computed<string>(() => {
  return category.value === '' ? 'Category is required' : '';
});

const dateError = computed<string>(() => {
  const value = String(date.value).trim();
  if (value === '') return 'Date is required';
  return Number.isNaN(Date.parse(value)) ? 'Date must be a valid ISO date' : '';
});

const isValid = computed<boolean>(
  () => !titleError.value && !amountError.value && !categoryError.value && !dateError.value
);

const errorSummary = computed<string>(() =>
  [titleError.value, amountError.value, categoryError.value, dateError.value].filter(Boolean).join(' - ')
);

const formTitle = computed<string>(() => (props.expense ? 'Edit Expense' : 'Add Expense'));

const submitLabel = computed<string>(() => {
  if (props.loading) return props.expense ? 'Updating...' : 'Adding...';
  return props.expense ? 'Edit' : 'Add';
});

watch(
  () => props.expense,
  (value) => {
    submitted.value = false;
    if (value) {
      title.value = value.title;
      amount.value = value.amount;
      category.value = value.category;
      date.value = value.date;
    } else {
      title.value = '';
      amount.value = '';
      category.value = '';
      date.value = today;
    }
  },
  { immediate: true }
);

function resetFields(): void {
  title.value = '';
  amount.value = '';
  category.value = '';
  date.value = today;
  submitted.value = false;
}

function onSubmit(): void {
  submitted.value = true;
  if (!isValid.value) return;
  emit('submit', {
    title: String(title.value),
    amount: Number(amount.value),
    category: category.value as Category,
    date: String(date.value),
  });
  resetFields();
  submitted.value = false;
}

defineExpose({ isValid });
</script>

<template>
  <form class="expense-form" @submit.prevent="onSubmit">
    <h2 class="form-title">{{ formTitle }}</h2>
    <div class="field">
      <label for="title">Title</label>
      <input id="title" v-model="title" type="text" placeholder="Enter expense title" />
      <p v-if="submitted && titleError" class="error">{{ titleError }}</p>
    </div>

    <div class="field">
      <label for="amount">Amount</label>
      <div class="amount-input">
        <span class="currency-prefix">$</span>
        <input id="amount" v-model="amount" type="number" step="0.01" min="0.00" placeholder="0.00" />
      </div>
      <p v-if="submitted && amountError" class="error">{{ amountError }}</p>
    </div>

    <div class="field">
      <label for="category">Category</label>
      <select id="category" v-model="category">
        <option value="" disabled>Select category</option>
        <option v-for="item in categories" :key="item" :value="item">
          {{ Category[item] }}
        </option>
      </select>
      <p v-if="submitted && categoryError" class="error">{{ categoryError }}</p>
    </div>

    <div class="field">
      <label for="date">Date</label>
      <input id="date" v-model="date" type="date" />
      <p v-if="submitted && dateError" class="error">{{ dateError }}</p>
    </div>

    <div class="form-actions">
      <button v-if="props.expense" type="button" :disabled="!!props.loading" @click="submitted = false; emit('cancel')">Cancel</button>
      <button type="submit" :disabled="!isValid || !!props.loading" :title="isValid ? '' : errorSummary">
        {{ submitLabel }}
      </button>
    </div>
  </form>
</template>
