import ChartCard from "../components/ChartCard";
import ExpenseAreaChart from "../components/ExpenseAreaChart";
import ExpensePieChart from "../components/ExpensePieChart";

import { useExpense } from "../context/ExpenseContext";

function Analytics() {
  const { expenses } = useExpense();

  const totalTransactions = expenses.length;

  const highestExpense =
    expenses.length > 0
      ? Math.max(...expenses.map((item) => Number(item.amount)))
      : 0;

  const averageExpense =
    expenses.length > 0
      ? (
          expenses.reduce(
            (sum, item) => sum + Number(item.amount),
            0
          ) / expenses.length
        ).toFixed(0)
      : 0;

  const categoryCount = {};

  expenses.forEach((item) => {
    categoryCount[item.category] =
      (categoryCount[item.category] || 0) + 1;
  });

  const topCategory =
    Object.keys(categoryCount).length > 0
      ? Object.entries(categoryCount).sort(
          (a, b) => b[1] - a[1]
        )[0][0]
      : "N/A";

  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-4xl font-bold">
          Analytics
        </h1>

        <p className="text-gray-500 mt-2">
          Analyze your financial insights and spending patterns.
        </p>

      </div>

      {/* Charts */}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        <div className="xl:col-span-2">

          <ChartCard title="Monthly Expense Trend">
            <ExpenseAreaChart expenses={expenses} />
          </ChartCard>

        </div>

        <ChartCard title="Expense Breakdown">
          <ExpensePieChart expenses={expenses} />
        </ChartCard>

      </div>

      {/* Statistics */}

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">

          <h3 className="text-gray-500">
            Highest Expense
          </h3>

          <h2 className="text-3xl font-bold mt-3 text-red-500">
            ₹{highestExpense.toLocaleString()}
          </h2>

        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">

          <h3 className="text-gray-500">
            Total Transactions
          </h3>

          <h2 className="text-3xl font-bold mt-3">
            {totalTransactions}
          </h2>

        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">

          <h3 className="text-gray-500">
            Top Category
          </h3>

          <h2 className="text-3xl font-bold mt-3">
            {topCategory}
          </h2>

        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">

          <h3 className="text-gray-500">
            Average Expense
          </h3>

          <h2 className="text-3xl font-bold mt-3 text-indigo-600">
            ₹{Number(averageExpense).toLocaleString()}
          </h2>

        </div>

      </div>

    </div>
  );
}

export default Analytics;