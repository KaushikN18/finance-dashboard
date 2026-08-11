import {
  FiPlus,
  FiBarChart2,
} from "react-icons/fi";

import { useExpense } from "../context/ExpenseContext";
import { useTheme } from "../context/ThemeContext";

function WelcomeBanner() {
  const {
    totalExpenses,
    currentBalance,
    monthlyBudget,
  } = useExpense();

  const { darkMode } = useTheme();

  const percentage = Math.min(
    (totalExpenses / monthlyBudget) * 100,
    100
  );

  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
  }

  const handleExpenseScroll = () => {
    document
      .getElementById("expense-form")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  const handleChartScroll = () => {
    document
      .getElementById("expense-chart")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  return (
    <div
      className={`
        rounded-3xl
        p-8
        shadow-xl
        transition-all
        duration-300
        ${
          darkMode
            ? "bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800"
            : "bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600"
        }
      `}
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">

        {/* Left */}

        <div className="flex-1">

          <h1 className="text-4xl font-bold text-white">
            {greeting}, Kaushik 👋
          </h1>

          <p className="text-indigo-100 mt-4 text-lg leading-8 max-w-2xl">
            You've spent{" "}
            <span className="font-bold text-white">
              ₹{totalExpenses.toLocaleString()}
            </span>{" "}
            this month.

            <br />

            Your current balance is{" "}
            <span className="font-bold text-white">
              ₹{currentBalance.toLocaleString()}
            </span>.
          </p>

          {/* Progress */}

          <div className="mt-8">

            <div className="flex justify-between text-white text-sm mb-3">

              <span>Monthly Budget Usage</span>

              <span>
                {percentage.toFixed(0)}%
              </span>

            </div>

            <div className="h-3 rounded-full bg-white/20 overflow-hidden">

              <div
                className="h-full rounded-full bg-white transition-all duration-700"
                style={{
                  width: `${percentage}%`,
                }}
              />

            </div>

          </div>

        </div>

        {/* Right */}

        <div className="flex flex-wrap gap-4">

          <button
            onClick={handleExpenseScroll}
            className="
              flex
              items-center
              gap-2
              rounded-2xl
              bg-white
              text-indigo-700
              px-6
              py-4
              font-semibold
              shadow-lg
              hover:scale-105
              transition-all
              duration-300
            "
          >
            <FiPlus />

            Add Expense
          </button>

          <button
            onClick={handleChartScroll}
            className="
              flex
              items-center
              gap-2
              rounded-2xl
              border
              border-white/40
              text-white
              px-6
              py-4
              hover:bg-white/10
              transition-all
              duration-300
            "
          >
            <FiBarChart2 />

            View Report
          </button>

        </div>

      </div>
    </div>
  );
}

export default WelcomeBanner;