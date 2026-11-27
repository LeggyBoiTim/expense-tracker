# Tasks

## Phase 1: Foundation & Types
1. [ ] Delete `src/components/HelloWorld.vue` and remove its import/usage from `src/App.vue`.
2. [ ] Create `src/types/types.ts` exporting `Category` enum (`Food`, `Transport`, `Entertainment`, `Other`), `Expense` interface, `FilterOptions` interface, `SortField` and `SortOrder` types per AGENTS.md.
3. [ ] Create `src/utils/currency.ts` exporting `formatCurrency(amount)` using `Intl.NumberFormat` for currency formatting.
4. [ ] Test Phase 1: verify types compile, `formatCurrency(12.5)` returns localized currency string, and app builds without HelloWorld references.

## Phase 2: `useExpenses` Composable
1. [ ] Create `src/composables/useExpenses.ts` skeleton: reactive `expenses` ref, `loading` ref, `error` ref, and exported CRUD stubs.
2. [ ] Implement `loadExpenses`: read `localStorage` key `expenses`, parse JSON, validate/drop invalid entries, set `expenses`; on read/parse failure set `expenses` to `[]` and surface `error`.
3. [ ] Implement `saveExpenses`: serialize `expenses` to `localStorage`; on failure set `error`.
4. [ ] Implement `addExpense(title, amount, category, date)`: build `Expense` with generated `id` and `createdAt`, append, persist, clear loading.
5. [ ] Implement `updateExpense(id, patch)`: find by id, merge fields, persist.
6. [ ] Implement `deleteExpense(id)`: remove by id, persist.
7. [ ] Add `filterOptions`, `sortField`, `sortOrder` refs plus setters; expose `filteredExpenses` and `sortedExpenses` computeds.
8. [ ] Add `totalAmount` and `categoryBreakdown` computeds (per-category sums).
9. [ ] Wrap async operations in `loading` true/false with try/finally and error surfacing.
10. [ ] Test Phase 2: add/edit/delete expenses, verify localStorage persistence, filtering, sorting, totals, and corrupt-data fallback.

## Phase 3: Components
1. [ ] Create `src/components/ConfirmModal.vue`: props `open`, emits `confirm`/`cancel`/`update:open`; renders dialog with confirm and cancel buttons.
2. [ ] Create `src/components/ExpenseItem.vue`: props `expense`; emits `edit`, `delete`; displays title, formatted amount, category, date with edit/delete buttons.
3. [ ] Create `src/components/ExpenseList.vue`: props `expenses`; emits `edit`, `delete`; renders list of `ExpenseItem` or empty-state message when empty.
4. [ ] Create `src/components/FilterBar.vue`: category filter select plus sort field/order controls; emits `update:filter`/`update:sort`.
5. [ ] Create `src/components/SummaryDashboard.vue`: props `total`, `breakdown`; renders total and per-category amounts using `formatCurrency`.
6. [ ] Create `src/components/ExpenseForm.vue` scaffold: props `expense` (optional, edit mode), emits `submit`, `cancel`; title/amount/category/date fields.
7. [ ] Add real-time validation to `ExpenseForm`: title required 1-50 chars, amount required number > 0, category required, date required valid ISO; inline errors.
8. [ ] Add `isValid` computed disabling submit until all fields valid; reset fields after submit; prefill when `expense` prop present.
9. [ ] Test Phase 3: render each component in isolation, verify props/emits, validation errors, empty state, and modal confirm/cancel.

## Phase 4: App Integration
1. [ ] Rebuild `src/App.vue` layout composing `ExpenseForm`, `ExpenseList`, `FilterBar`, `SummaryDashboard`, `ConfirmModal`.
2. [ ] Wire `useExpenses` into `App.vue`: add/edit flows via `editingExpense` ref passed to form.
3. [ ] Wire delete flow: store pending id, open `ConfirmModal`, delete on confirm.
4. [ ] Wire `FilterBar` to composable filter/sort state and pass `sortedExpenses` to `ExpenseList`.
5. [ ] Pass `totalAmount` and `categoryBreakdown` to `SummaryDashboard`.
6. [ ] Display `error` from `useExpenses` in `App.vue` to surface localStorage failures.
7. [ ] Clear `editingExpense` on form `cancel` and after successful submit (edit → create reset).
8. [ ] Test Phase 4: end-to-end create/edit/delete/filter/sort flows and totals update in the running app.

## Phase 5: Styling & UX
1. [ ] Add base styles in `src/style.css` for layout, form, list, modal, dashboard, and empty state.
2. [ ] Add loading indicators bound to `loading` ref on async actions.
3. [ ] Ensure disabled states for invalid submit and in-flight actions.
4. [ ] Test Phase 5: verify loading/disabled states and responsive layout manually in dev server.

## Phase 6: Verification
1. [ ] Run `npm run build` (`vue-tsc -b && vite build`) and fix all type/build errors.
2. [ ] Manually test CRUD, filter, sort, totals, and empty state in dev server.
3. [ ] Manually test edge cases: corrupt `localStorage`, invalid persisted entries, localStorage failure fallback.
4. [ ] Test Phase 6: final regression pass covering all prior phases and document any remaining issues.
