<script setup lang="ts">
import { Category } from '../types/types';
import type { FilterOptions, SortField, SortOrder } from '../types/types';

const props = defineProps<{
  filter: FilterOptions;
  sortField: SortField;
  sortOrder: SortOrder;
  loading?: boolean;
}>();

const emit = defineEmits<{
  (e: 'update:filter', value: FilterOptions): void;
  (e: 'update:sort', value: { field: SortField; order: SortOrder }): void;
}>();

function onCategoryChange(event: Event): void {
  const target = event.target as HTMLSelectElement;
  const value = target.value === 'all' ? 'all' : Number(target.value);
  emit('update:filter', { category: value as FilterOptions['category'] });
}

function onSortFieldChange(event: Event): void {
  const target = event.target as HTMLSelectElement;
  emit('update:sort', { field: target.value as SortField, order: props.sortOrder });
}

function onSortOrderChange(event: Event): void {
  const target = event.target as HTMLSelectElement;
  emit('update:sort', { field: props.sortField, order: target.value as SortOrder });
}
</script>

<template>
  <div class="filter-bar">
    <select :value="filter.category" :disabled="!!props.loading" @change="onCategoryChange">
      <option value="all">All</option>
      <option v-for="category in ((Object.values(Category) as (string | number)[]).filter((v): v is Category => typeof v === 'number'))" :key="category" :value="category">
        {{ Category[category] }}
      </option>
    </select>

    <select :value="sortField" :disabled="!!props.loading" @change="onSortFieldChange">
      <option value="date">Date</option>
      <option value="amount">Amount</option>
    </select>

    <select :value="sortOrder" :disabled="!!props.loading" @change="onSortOrderChange">
      <option value="asc">Ascending</option>
      <option value="desc">Descending</option>
    </select>
  </div>
</template>
