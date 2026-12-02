
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Wallet,
  Plus,
  Trash2,
  TrendingUp,
  PiggyBank,
  Receipt,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  budgetUpdated,
  expenseAdded,
  expenseRemoved,
  expensesCleared,
  selectBudget,
  selectExpenses,
  selectTotalExpenses,
  selectRemainingBudget,
} from "../features/budget/budgetSlice";

const categories = [
  "Accommodation",
  "Transport",
  "Food",
  "Activities",
  "Shopping",
  "Other",
];

const money = (amount, currency) =>
  new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);

export default function Budget() {
  const dispatch = useDispatch();

  const budget = useSelector(selectBudget);
  const expenses = useSelector(selectExpenses);
  const totalExpenses = useSelector(selectTotalExpenses);
  const remaining = useSelector(selectRemainingBudget);

  const [budgetInput, setBudgetInput] = useState(String(budget));
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Accommodation");
  const [error, setError] = useState("");

  const currency = "RWF";

  const handleBudgetSubmit = (event) => {
    event.preventDefault();
    const value = Number(budgetInput);

    if (!Number.isFinite(value) || value < 0) {
      setError("Enter a valid budget amount.");
      return;
    }

    dispatch(budgetUpdated(value));
    setError("");
  };

  const handleExpenseSubmit = (event) => {
    event.preventDefault();

    const value = Number(amount);

    if (!title.trim() || !Number.isFinite(value) || value <= 0) {
      setError("Enter an expense name and a valid amount.");
      return;
    }

    dispatch(
      expenseAdded({
        title,
        amount: value,
        category,
      }),
    );

    setTitle("");
    setAmount("");
    setCategory("Accommodation");
    setError("");
  };

  const percentage =
    budget > 0
      ? Math.min((totalExpenses / budget) * 100, 100)
      : 0;

  return (
    <div className="min-h-screen bg-[#F7F6F2]">
      <Navbar />

      <main>
        <section className="bg-[#123B35] px-6 py-16 text-white md:py-20">
          <div className="mx-auto max-w-7xl">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C58B45]">
              Travel finances
            </span>
            <h1 className="mt-4 text-4xl font-bold md:text-5xl">
              My Travel Budget
            </h1>
            <p className="mt-4 max-w-2xl leading-7 text-white/70">
              Plan your spending, track your expenses, and stay
              in control of your travel finances.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid gap-5 md:grid-cols-3">
            <article className="rounded-2xl border border-[#E5E7E2] bg-white p-6">
              <Wallet className="text-[#C58B45]" size={25} />
              <p className="mt-4 text-sm text-[#75817B]">
                Total budget
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#123B35]">
                {money(budget, currency)}
              </h2>
            </article>

            <article className="rounded-2xl border border-[#E5E7E2] bg-white p-6">
              <Receipt className="text-[#C58B45]" size={25} />
              <p className="mt-4 text-sm text-[#75817B]">
                Total expenses
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#123B35]">
                {money(totalExpenses, currency)}
              </h2>
            </article>

            <article className="rounded-2xl border border-[#E5E7E2] bg-white p-6">
              <PiggyBank className="text-[#C58B45]" size={25} />
              <p className="mt-4 text-sm text-[#75817B]">
                Remaining balance
              </p>
              <h2
                className={`mt-2 text-2xl font-bold ${
                  remaining < 0 ? "text-red-600" : "text-[#123B35]"
                }`}
              >
                {money(remaining, currency)}
              </h2>
            </article>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <section className="rounded-2xl border border-[#E5E7E2] bg-white p-6">
              <h2 className="text-xl font-bold text-[#123B35]">
                Set your travel budget
              </h2>

              <form
                onSubmit={handleBudgetSubmit}
                className="mt-5 flex flex-col gap-3 sm:flex-row"
              >
                <label className="flex-1">
                  <span className="mb-2 block text-sm text-[#75817B]">
                    Budget amount (RWF)
                  </span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={budgetInput}
                    onChange={(event) =>
                      setBudgetInput(event.target.value)
                    }
                    className="w-full rounded-xl border border-[#E5E7E2] px-4 py-3 outline-none focus:border-[#C58B45]"
                    placeholder="Enter your budget"
                  />
                </label>

                <button
                  type="submit"
                  className="self-end rounded-xl bg-[#123B35] px-6 py-3 font-semibold text-white hover:bg-[#1D5148]"
                >
                  Save budget
                </button>
              </form>
            </section>

            <section className="rounded-2xl border border-[#E5E7E2] bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#123B35]">
                  Spending overview
                </h2>
                <TrendingUp className="text-[#C58B45]" size={24} />
              </div>

              <div className="mt-6 flex justify-between text-sm">
                <span className="text-[#75817B]">
                  Budget used
                </span>
                <span className="font-bold text-[#123B35]">
                  {percentage.toFixed(1)}%
                </span>
              </div>

              <div
                className="mt-3 h-3 overflow-hidden rounded-full bg-[#E5E7E2]"
                role="progressbar"
                aria-label="Budget used"
                aria-valuenow={percentage}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className={`h-full rounded-full transition-all ${
                    percentage >= 100 ? "bg-red-500" : "bg-[#C58B45]"
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <p className="mt-4 text-sm text-[#75817B]">
                {remaining < 0
                  ? "You have exceeded your budget."
                  : budget === 0
                    ? "Set a budget to start tracking your spending."
                    : "Keep tracking your expenses to stay on budget."}
              </p>
            </section>
          </div>

          <section className="mt-8 rounded-2xl border border-[#E5E7E2] bg-white p-6">
            <h2 className="text-xl font-bold text-[#123B35]">
              Add a new expense
            </h2>

            <form
              onSubmit={handleExpenseSubmit}
              className="mt-5 grid gap-4 md:grid-cols-4"
            >
              <label>
                <span className="mb-2 block text-sm text-[#75817B]">
                  Expense name
                </span>
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="e.g. Hotel booking"
                  className="w-full rounded-xl border border-[#E5E7E2] px-4 py-3 outline-none focus:border-[#C58B45]"
                />
              </label>

              <label>
                <span className="mb-2 block text-sm text-[#75817B]">
                  Amount (RWF)
                </span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="Enter amount"
                  className="w-full rounded-xl border border-[#E5E7E2] px-4 py-3 outline-none focus:border-[#C58B45]"
                />
              </label>

              <label>
                <span className="mb-2 block text-sm text-[#75817B]">
                  Category
                </span>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="w-full rounded-xl border border-[#E5E7E2] bg-white px-4 py-3 outline-none focus:border-[#C58B45]"
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 self-end rounded-xl bg-[#123B35] px-5 py-3 font-semibold text-white hover:bg-[#1D5148]"
              >
                <Plus size={18} />
                Add expense
              </button>
            </form>

            {error && (
              <p role="alert" className="mt-4 text-sm text-red-600">
                {error}
              </p>
            )}
          </section>

          <section className="mt-8 rounded-2xl border border-[#E5E7E2] bg-white p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-bold text-[#123B35]">
                  Expense history
                </h2>
                <p className="mt-1 text-sm text-[#75817B]">
                  {expenses.length} recorded expenses
                </p>
              </div>

              {expenses.length > 0 && (
                <button
                  type="button"
                  onClick={() => dispatch(expensesCleared())}
                  className="flex items-center gap-2 self-start rounded-lg px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={16} />
                  Clear expenses
                </button>
              )}
            </div>

            {expenses.length === 0 ? (
              <div className="py-12 text-center">
                <Receipt
                  size={35}
                  className="mx-auto text-[#C58B45]"
                />
                <p className="mt-4 font-semibold text-[#123B35]">
                  No expenses recorded yet
                </p>
                <p className="mt-2 text-sm text-[#75817B]">
                  Add your first expense to start tracking your budget.
                </p>
              </div>
            ) : (
              <div className="mt-5 divide-y divide-[#E5E7E2]">
                {expenses.map((expense) => (
                  <div
                    key={expense.id}
                    className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="font-semibold text-[#123B35]">
                        {expense.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#75817B]">
                        {expense.category} ·{" "}
                        {new Date(expense.date).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <span className="font-bold text-[#123B35]">
                        {money(expense.amount, currency)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(expenseRemoved(expense.id))
                        }
                        aria-label={`Remove ${expense.title}`}
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </section>
      </main>

      <Footer />
    </div>
  );
}
