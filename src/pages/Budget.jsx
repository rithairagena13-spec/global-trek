
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Wallet,
  Plus,
  Trash2,
  TrendingUp,
  PiggyBank,
  Receipt,
  CircleDollarSign,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { usePreferences } from "../context/usePreferences";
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

const money = (amount) =>
  new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    maximumFractionDigits: 0,
  }).format(amount);

export default function Budget() {
  const dispatch = useDispatch();
  const { theme } = usePreferences();
  const isDark = theme === "dark";

  const budget = useSelector(selectBudget);
  const expenses = useSelector(selectExpenses);
  const totalExpenses = useSelector(selectTotalExpenses);
  const remaining = useSelector(selectRemainingBudget);

  const [budgetInput, setBudgetInput] = useState(
    budget > 0 ? String(budget) : "",
  );
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Accommodation");
  const [budgetError, setBudgetError] = useState("");
  const [expenseError, setExpenseError] = useState("");

  const page = isDark
    ? "bg-[#111C19] text-[#F0F4F1]"
    : "bg-[#F7F6F2] text-[#26332F]";

  const heading = isDark ? "text-[#F0F4F1]" : "text-[#123B35]";
  const muted = isDark ? "text-[#AAB8B0]" : "text-[#75817B]";

  const surface = isDark
    ? "border-[#35463F] bg-[#1C2B26]"
    : "border-[#E5E7E2] bg-white";

  const field = isDark
    ? "border-[#35463F] bg-[#111C19] text-white placeholder:text-[#82948A]"
    : "border-[#E5E7E2] bg-white text-[#26332F]";

  const handleBudgetSubmit = (event) => {
    event.preventDefault();

    const value = Number(budgetInput);

    if (
      budgetInput.trim() === "" ||
      !Number.isFinite(value) ||
      value <= 0
    ) {
      setBudgetError("Please enter a budget greater than zero.");
      return;
    }

    dispatch(budgetUpdated(value));
    setBudgetError("");
  };

  const handleExpenseSubmit = (event) => {
    event.preventDefault();

    const value = Number(amount);

    if (!title.trim() || !Number.isFinite(value) || value <= 0) {
      setExpenseError("Enter an expense name and a valid amount.");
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
    setExpenseError("");
  };

  const percentage =
    budget > 0
      ? Math.min((totalExpenses / budget) * 100, 100)
      : 0;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${page}`}>
      <Navbar />

      <main>
        <section className="relative overflow-hidden bg-[#123B35] px-6 py-16 text-white md:py-20">
          <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-[#C58B45]/15 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#C58B45]">
              Travel finances
            </span>

            <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">
              My Travel Budget
            </h1>

            <p className="mt-5 max-w-2xl leading-8 text-white/70">
              Make your travel plans more manageable. Set your budget,
              record your expenses, and keep track of your spending.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Total budget",
                value: money(budget),
                icon: Wallet,
              },
              {
                title: "Total expenses",
                value: money(totalExpenses),
                icon: Receipt,
              },
              {
                title: "Remaining balance",
                value: money(remaining),
                icon: PiggyBank,
                danger: remaining < 0,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className={`rounded-2xl border p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg ${surface}`}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C58B45]/15 text-[#C58B45]">
                    <Icon size={24} />
                  </span>

                  <p className={`mt-5 text-sm font-medium ${muted}`}>
                    {item.title}
                  </p>

                  <h2
                    className={`mt-2 text-2xl font-extrabold ${
                      item.danger ? "text-red-500" : heading
                    }`}
                  >
                    {item.value}
                  </h2>
                </article>
              );
            })}
          </div>

          {budget === 0 && (
            <div className="mt-8 rounded-3xl border border-[#C58B45]/30 bg-[#C58B45]/10 p-7 md:p-9">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[#C58B45]">
                    <CircleDollarSign size={19} />
                    Let's get started
                  </span>

                  <h2 className={`mt-3 text-2xl font-extrabold ${heading}`}>
                    Your travel budget is waiting.
                  </h2>

                  <p className={`mt-2 max-w-xl leading-7 ${muted}`}>
                    Set your estimated travel budget below to start
                    monitoring expenses and tracking your remaining balance.
                  </p>
                </div>

                <ArrowRight
                  size={35}
                  className="hidden text-[#C58B45] md:block"
                />
              </div>
            </div>
          )}

          <div className="mt-8 grid gap-7 lg:grid-cols-2">
            <section className={`rounded-2xl border p-7 shadow-sm ${surface}`}>
              <h2 className={`text-xl font-extrabold ${heading}`}>
                Set your travel budget
              </h2>

              <p className={`mt-2 text-sm leading-6 ${muted}`}>
                Enter the amount you plan to spend on your trip.
              </p>

              <form
                onSubmit={handleBudgetSubmit}
                className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end"
              >
                <label className="flex-1">
                  <span className={`mb-2 block text-sm font-semibold ${muted}`}>
                    Budget amount (RWF)
                  </span>

                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={budgetInput}
                    onChange={(event) => setBudgetInput(event.target.value)}
                    className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:border-[#C58B45] focus:ring-2 focus:ring-[#C58B45]/15 ${field}`}
                    placeholder="Enter your budget"
                  />
                </label>

                <button
                  type="submit"
                  className="rounded-xl bg-[#123B35] px-6 py-3 font-bold text-white transition hover:bg-[#1D5148]"
                >
                  Save budget
                </button>
              </form>

              {budgetError && (
                <p role="alert" className="mt-4 text-sm text-red-500">
                  {budgetError}
                </p>
              )}
            </section>

            <section className={`rounded-2xl border p-7 shadow-sm ${surface}`}>
              <div className="flex items-center justify-between">
                <h2 className={`text-xl font-extrabold ${heading}`}>
                  Spending overview
                </h2>

                <TrendingUp className="text-[#C58B45]" size={25} />
              </div>

              <div className="mt-7 flex justify-between text-sm">
                <span className={muted}>Budget used</span>
                <span className={`font-extrabold ${heading}`}>
                  {percentage.toFixed(1)}%
                </span>
              </div>

              <div
                className={`mt-3 h-3 overflow-hidden rounded-full ${
                  isDark ? "bg-[#35463F]" : "bg-[#E5E7E2]"
                }`}
                role="progressbar"
                aria-label="Budget used"
                aria-valuenow={percentage}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    percentage >= 100 ? "bg-red-500" : "bg-[#C58B45]"
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <p className={`mt-5 text-sm leading-6 ${muted}`}>
                {remaining < 0
                  ? "You have exceeded your budget."
                  : budget === 0
                    ? "Set your budget to start tracking your spending."
                    : "You are tracking your spending. Keep your expenses organized."}
              </p>
            </section>
          </div>

          <section className={`mt-8 rounded-2xl border p-7 shadow-sm ${surface}`}>
            <h2 className={`text-xl font-extrabold ${heading}`}>
              Add a new expense
            </h2>

            <form
              onSubmit={handleExpenseSubmit}
              className="mt-6 grid gap-4 md:grid-cols-4"
            >
              <label>
                <span className={`mb-2 block text-sm font-semibold ${muted}`}>
                  Expense name
                </span>

                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="e.g. Hotel booking"
                  className={`w-full rounded-xl border px-4 py-3 outline-none focus:border-[#C58B45] ${field}`}
                />
              </label>

              <label>
                <span className={`mb-2 block text-sm font-semibold ${muted}`}>
                  Amount (RWF)
                </span>

                <input
                  type="number"
                  min="1"
                  step="1"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="Enter amount"
                  className={`w-full rounded-xl border px-4 py-3 outline-none focus:border-[#C58B45] ${field}`}
                />
              </label>

              <label>
                <span className={`mb-2 block text-sm font-semibold ${muted}`}>
                  Category
                </span>

                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className={`w-full rounded-xl border px-4 py-3 outline-none focus:border-[#C58B45] ${field}`}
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
                className="flex items-center justify-center gap-2 self-end rounded-xl bg-[#123B35] px-5 py-3 font-bold text-white transition hover:bg-[#1D5148]"
              >
                <Plus size={18} />
                Add expense
              </button>
            </form>

            {expenseError && (
              <p role="alert" className="mt-4 text-sm text-red-500">
                {expenseError}
              </p>
            )}
          </section>

          <section className={`mt-8 rounded-2xl border p-7 shadow-sm ${surface}`}>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className={`text-xl font-extrabold ${heading}`}>
                  Expense history
                </h2>

                <p className={`mt-1 text-sm ${muted}`}>
                  {expenses.length} recorded expenses
                </p>
              </div>

              {expenses.length > 0 && (
                <button
                  type="button"
                  onClick={() => dispatch(expensesCleared())}
                  className={`flex items-center gap-2 self-start rounded-lg px-3 py-2 text-sm font-bold text-red-500 ${
                    isDark ? "hover:bg-red-950/40" : "hover:bg-red-50"
                  }`}
                >
                  <Trash2 size={16} />
                  Clear expenses
                </button>
              )}
            </div>

            {expenses.length === 0 ? (
              <div className="py-12 text-center">
                <Receipt size={38} className="mx-auto text-[#C58B45]" />

                <p className={`mt-4 font-bold ${heading}`}>
                  No expenses recorded yet
                </p>

                <p className={`mt-2 text-sm ${muted}`}>
                  Your expenses will appear here after you add them.
                </p>
              </div>
            ) : (
              <div className={`mt-5 divide-y ${
                isDark ? "divide-[#35463F]" : "divide-[#E5E7E2]"
              }`}>
                {expenses.map((expense) => (
                  <div
                    key={expense.id}
                    className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className={`font-bold ${heading}`}>
                        {expense.title}
                      </h3>

                      <p className={`mt-1 text-sm ${muted}`}>
                        {expense.category} ·{" "}
                        {new Date(expense.date).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <span className={`font-bold ${heading}`}>
                        {money(expense.amount)}
                      </span>

                      <button
                        type="button"
                        onClick={() => dispatch(expenseRemoved(expense.id))}
                        aria-label={`Remove ${expense.title}`}
                        className={`rounded-lg p-2 text-red-500 ${
                          isDark ? "hover:bg-red-950/40" : "hover:bg-red-50"
                        }`}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="mt-8 text-center">
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 font-bold text-[#C58B45] transition hover:gap-3"
            >
              Explore destinations <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
