# Tasks

## Phase 1: Foundation & Types
1. [x] Delete `src/components/HelloWorld.vue` and remove its import/usage from `src/App.vue`.
2. [x] Create `src/types/types.ts` exporting `Category` enum (`Food`, `Transport`, `Entertainment`, `Other`), `Expense` interface, `FilterOptions` interface, `SortField` and `SortOrder` types per AGENTS.md.
3. [x] Create `src/utils/currency.ts` exporting `formatCurrency(amount)` using `Intl.NumberFormat` for currency formatting.
4. [x] Test Phase 1: verify types compile, `formatCurrency(12.5)` returns localized currency string, and app builds without HelloWorld references.

## Phase 2: `useExpenses` Composable
1. [x] Create `src/composables/useExpenses.ts` skeleton: reactive `expenses` ref, `loading` ref, `error` ref, and exported CRUD stubs.
2. [x] Implement `loadExpenses`: read `localStorage` key `expenses`, parse JSON, validate/drop invalid entries, set `expenses`; on read/parse failure set `expenses` to `[]` and surface `error`.
3. [x] Implement `saveExpenses`: serialize `expenses` to `localStorage`; on failure set `error`.
4. [x] Implement `addExpense(title, amount, category, date)`: build `Expense` with generated `id` and `createdAt`, append, persist, clear loading.
5. [x] Implement `updateExpense(id, patch)`: find by id, merge fields, persist.
6. [x] Implement `deleteExpense(id)`: remove by id, persist.
7. [x] Add `filterOptions`, `sortField`, `sortOrder` refs plus setters; expose `filteredExpenses` and `sortedExpenses` computeds.
8. [x] Add `totalAmount` and `categoryBreakdown` computeds (per-category sums).
9. [x] Wrap async operations in `loading` true/false with try/finally and error surfacing.
10. [x] Test Phase 2: add/edit/delete expenses, verify localStorage persistence, filtering, sorting, totals, and corrupt-data fallback.

## Phase 3: Components
1. [x] Create `src/components/ConfirmModal.vue`: props `open`, emits `confirm`/`cancel`/`update:open`; renders dialog with confirm and cancel buttons.
2. [x] Create `src/components/ExpenseItem.vue`: props `expense`; emits `edit`, `delete`; displays title, formatted amount, category, date with edit/delete buttons.
3. [x] Create `src/components/ExpenseList.vue`: props `expenses`; emits `edit`, `delete`; renders list of `ExpenseItem` or empty-state message when empty.
4. [x] Create `src/components/FilterBar.vue`: category filter select plus sort field/order controls; emits `update:filter`/`update:sort`.
5. [x] Create `src/components/SummaryDashboard.vue`: props `total`, `breakdown`; renders total and per-category amounts using `formatCurrency`.
6. [x] Create `src/components/ExpenseForm.vue` scaffold: props `expense` (optional, edit mode), emits `submit`, `cancel`; title/amount/category/date fields.
7. [x] Add real-time validation to `ExpenseForm`: title required 1-50 chars, amount required number > 0, category required, date required valid ISO; inline errors.
8. [x] Add `isValid` computed disabling submit until all fields valid; reset fields after submit; prefill when `expense` prop present.
9. [x] Test Phase 3: render each component in isolation, verify props/emits, validation errors, empty state, and modal confirm/cancel.

## Phase 4: App Integration
1. [x] Rebuild `src/App.vue` layout composing `ExpenseForm`, `ExpenseList`, `FilterBar`, `SummaryDashboard`, `ConfirmModal`.
2. [x] Wire `useExpenses` into `App.vue`: add/edit flows via `editingExpense` ref passed to form.
3. [x] Wire delete flow: store pending id, open `ConfirmModal`, delete on confirm.
4. [x] Wire `FilterBar` to composable filter/sort state and pass `sortedExpenses` to `ExpenseList`.
5. [x] Pass `totalAmount` and `categoryBreakdown` to `SummaryDashboard`.
6. [x] Display `error` from `useExpenses` in `App.vue` to surface localStorage failures.
7. [x] Clear `editingExpense` on form `cancel` and after successful submit (edit → create reset).
8. [x] Test Phase 4: end-to-end create/edit/delete/filter/sort flows and totals update in the running app.

## Phase 5: Styling & UX
1. [x] Add base styles in `src/style.css` for layout, form, list, modal, dashboard, and empty state.
2. [x] Add loading indicators bound to `loading` ref on async actions.
3. [x] Ensure disabled states for invalid submit and in-flight actions.
4. [x] Test Phase 5: verify loading/disabled states and responsive layout manually in dev server.

## Phase 6: Verification
1. [x] Run `npm run build` (`vue-tsc -b && vite build`) and fix all type/build errors.
2. [x] Manually test CRUD, filter, sort, totals, and empty state in dev server.
3. [x] Manually test edge cases: corrupt `localStorage`, invalid persisted entries, localStorage failure fallback.
4. [x] Test Phase 6: final regression pass covering all prior phases and document any remaining issues.

## Phase 7: Fixes
1. [x] Update `ExpenseForm.vue` so inline validation errors appear only after a submit attempt.
2. [x] Add a form title to `ExpenseForm.vue` indicating "Add Expense" or "Edit Expense" based on the `expense` prop.
3. [x] Remove the cancel button from `ExpenseForm.vue` when creating a new expense.
4. [x] Change the submit button label in `ExpenseForm.vue` to "Add" or "Edit" based on whether an expense is being added or edited.
5. [x] Format the amount input in `ExpenseForm.vue` as currency (including `$`) at all times.
6. [x] Add a `min` attribute to the amount input in `ExpenseForm.vue` preventing negative amounts.
7. [x] Add sensible placeholders to the title and amount inputs and a sensible starting date to the date input in `ExpenseForm.vue`.
8. [x] Update `formatCurrency` in `src/utils/currency.ts` so it displays `$0.00` instead of `US$ 0.00`.
