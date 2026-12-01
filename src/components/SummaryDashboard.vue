<script setup lang="ts">
import { Category } from '../types/types';
import { formatCurrency } from '../utils/currency';

const props = defineProps<{
  total: number;
  breakdown: Record<Category, number>;
}>();

const categories = (Object.values(Category) as (string | number)[]).filter((v): v is Category => typeof v === 'number');
</script>

<template>
  <div class="summary-dashboard">
    <div class="summary-total">
      Total: {{ formatCurrency(props.total) }}
    </div>
    <ul class="summary-breakdown">
      <li v-for="category in categories" :key="category">
        {{ Category[category] }}: {{ formatCurrency(props.breakdown[category] ?? 0) }}
      </li>
    </ul>
  </div>
</template>
