import BudgetCard from "../components/BudgetCard";

import { useExpense } from "../context/ExpenseContext";

function Budget() {
  const {
    monthlyBudget,
    totalExpenses,
    remainingBudget,
  } = useExpense();

  const percentage = Math.min(
    (totalExpenses / monthlyBudget) * 100,
    100
  );

  const savedAmount = Math.max(remainingBudget, 0);

  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-4xl font-bold">
          Budget Planner
        </h1>

        <p className="text-gray-500 mt-2">
          Monitor your monthly budget and savings progress.
        </p>

      </div>

      {/* Budget Card */}

      <BudgetCard
        budget={monthlyBudget}
        spent={totalExpenses}
      />

      {/* Statistics */}

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">

          <h3 className="text-gray-500">
            Monthly Budget
          </h3>

          <h2 className="text-3xl font-bold mt-3">
            ₹{monthlyBudget.toLocaleString()}
          </h2>

        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">

          <h3 className="text-gray-500">
            Total Spent
          </h3>

          <h2 className="text-3xl font-bold mt-3 text-red-600">
            ₹{totalExpenses.toLocaleString()}
          </h2>

        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">

          <h3 className="text-gray-500">
            Remaining Budget
          </h3>

          <h2 className="text-3xl font-bold mt-3 text-green-600">
            ₹{remainingBudget.toLocaleString()}
          </h2>

        </div>

      </div>

      {/* Progress */}

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">

        <div className="flex justify-between mb-4">

          <h2 className="text-2xl font-bold">
            Budget Usage
          </h2>

          <span className="font-semibold text-indigo-600">
            {percentage.toFixed(0)}%
          </span>

        </div>

        <div className="h-4 bg-gray-200 rounded-full overflow-hidden">

          <div
            className="h-full bg-indigo-600 rounded-full transition-all duration-500"
            style={{
              width: `${percentage}%`,
            }}
          />

        </div>

        <p className="text-gray-500 mt-5">
          You've spent{" "}
          <strong>
            ₹{totalExpenses.toLocaleString()}
          </strong>{" "}
          out of{" "}
          <strong>
            ₹{monthlyBudget.toLocaleString()}
          </strong>.
        </p>

      </div>

      {/* Savings Goal */}

      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl p-8 text-white">

        <h2 className="text-2xl font-bold">
          Savings Goal 🎯
        </h2>

        <p className="mt-3 text-indigo-100">
          Keep your remaining budget healthy to reach your monthly savings target.
        </p>

        <div className="mt-6 h-3 bg-indigo-300 rounded-full overflow-hidden">

          <div
            className="h-full bg-white rounded-full transition-all duration-500"
            style={{
              width: `${100 - percentage}%`,
            }}
          />

        </div>

        <div className="flex justify-between mt-3">

          <span>
            {(100 - percentage).toFixed(0)}% Remaining
          </span>

          <span>
            ₹{savedAmount.toLocaleString()}
          </span>

        </div>

      </div>

    </div>
  );
}

export default Budget;