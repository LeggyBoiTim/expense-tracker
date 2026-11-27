# Expense Tracker

## Goal
- Track personal expenses: create, edit, delete, filter by category, sort by date/amount, persist via `localStorage`, show totals and per-category breakdown.
- CRUD patterns: create/edit via `ExpenseForm`, read/list via `ExpenseList`, delete via `ConfirmModal`, all orchestrated by the `useExpenses` composable with `localStorage` persistence.

## Component Architecture
- components/
	- ExpenseForm.vue (create/edit expense form with real-time validation)
	- ExpenseList.vue (expense list with empty state)
	- ExpenseItem.vue (single expense row with edit/delete actions)
	- FilterBar.vue (category filter and sort controls)
	- SummaryDashboard.vue (totals and per-category breakdown, currency formatted)
	- ConfirmModal.vue (confirmation dialog for delete)
- composables/
	- useExpenses.ts (CRUD + `localStorage` persistence)
- types/
	- types.ts (Category enum, Expense interface, FilterOptions interface, SortField type)
- App.vue (root layout composing all components)

## TypeScript Types
```ts
enum Category { Food, Transport, Entertainment, Other }
interface Expense { id: string; title: string; amount: number; category: Category; date: string; createdAt: number }
interface FilterOptions { category: Category | 'all' }
type SortField = 'date' | 'amount'; type SortOrder = 'asc' | 'desc'
```

## Validation Rules
- `title` required, 1-50 chars
- `amount` required, number > 0
- `category` required
- `date` required, valid ISO, errors shown in real time, submit disabled until valid

## Edge Cases
- Empty list shows empty state
- `localStorage` read/write failures fall back to empty list and surface error
- Negative/zero/non-numeric amounts rejected; invalid persisted entries ignored
- Corrupt persisted data is ignored and falls back to an empty list

## UX Rules
- Submit disabled until form valid
- Delete requires confirmation modal
- Inline error messages
- Disabled buttons while invalid
- Currency formatting in summaries
- Loading states shown during async operations

## Vue 3 Best Practices
- Composition API with `<script setup lang="ts">`
- Use `computed` for derived values
