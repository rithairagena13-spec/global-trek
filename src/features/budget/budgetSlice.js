
import { createSlice, createSelector, nanoid } from "@reduxjs/toolkit";

const initialState = {
  totalBudget: 0,
  expenses: [],
};

const budgetSlice = createSlice({
  name: "budget",
  initialState,
  reducers: {
    budgetUpdated(state, action) {
      state.totalBudget = Math.max(0, Number(action.payload) || 0);
    },

    expenseAdded: {
      reducer(state, action) {
        state.expenses.push(action.payload);
      },
      prepare(expense) {
        return {
          payload: {
            id: nanoid(),
            title: expense.title.trim(),
            amount: Number(expense.amount),
            category: expense.category,
            date: expense.date || new Date().toISOString(),
          },
        };
      },
    },

    expenseRemoved(state, action) {
      state.expenses = state.expenses.filter(
        (expense) => expense.id !== action.payload,
      );
    },

    expensesCleared(state) {
      state.expenses = [];
    },
  },
});

export const {
  budgetUpdated,
  expenseAdded,
  expenseRemoved,
  expensesCleared,
} = budgetSlice.actions;

export const selectBudget = (state) => state.budget.totalBudget;
export const selectExpenses = (state) => state.budget.expenses;

export const selectTotalExpenses = createSelector(
  [selectExpenses],
  (expenses) =>
    expenses.reduce((total, expense) => total + expense.amount, 0),
);

export const selectRemainingBudget = createSelector(
  [selectBudget, selectTotalExpenses],
  (budget, expenses) => budget - expenses,
);

export default budgetSlice.reducer;
