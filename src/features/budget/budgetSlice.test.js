import { describe, expect, it } from "vitest";
import budgetReducer, {
  budgetUpdated,
  expenseAdded,
  expenseRemoved,
  expensesCleared,
  selectTotalExpenses,
  selectRemainingBudget,
} from "./budgetSlice";

describe("budgetSlice", () => {
  it("updates the total travel budget", () => {
    const state = budgetReducer(undefined, budgetUpdated(500000));

    expect(state.totalBudget).toBe(500000);
  });

  it("adds a new expense", () => {
    const state = budgetReducer(
      undefined,
      expenseAdded({
        title: "Hotel",
        amount: 100000,
        category: "Accommodation",
      }),
    );

    expect(state.expenses).toHaveLength(1);
    expect(state.expenses[0].title).toBe("Hotel");
    expect(state.expenses[0].amount).toBe(100000);
  });

  it("removes an expense by its ID", () => {
    let state = budgetReducer(
      undefined,
      expenseAdded({
        title: "Transport",
        amount: 20000,
        category: "Transport",
      }),
    );

    const expenseId = state.expenses[0].id;
    state = budgetReducer(state, expenseRemoved(expenseId));

    expect(state.expenses).toHaveLength(0);
  });

  it("calculates the total expenses", () => {
    const state = {
      budget: {
        totalBudget: 500000,
        expenses: [
          { id: "1", title: "Hotel", amount: 100000 },
          { id: "2", title: "Food", amount: 50000 },
        ],
      },
    };

    expect(selectTotalExpenses(state)).toBe(150000);
  });

  it("calculates the remaining budget", () => {
    const state = {
      budget: {
        totalBudget: 500000,
        expenses: [
          { id: "1", title: "Hotel", amount: 100000 },
          { id: "2", title: "Food", amount: 50000 },
        ],
      },
    };

    expect(selectRemainingBudget(state)).toBe(350000);
  });

  it("clears all expenses", () => {
    let state = budgetReducer(
      undefined,
      expenseAdded({
        title: "Flight",
        amount: 150000,
        category: "Transport",
      }),
    );

    state = budgetReducer(state, expensesCleared());

    expect(state.expenses).toEqual([]);
  });
});