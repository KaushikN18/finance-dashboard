import { useExpense } from "../context/ExpenseContext";

import {
  FiCalendar,
  FiClock,
  FiTrendingUp,
  FiCreditCard,
} from "react-icons/fi";

function QuickStats() {
  const { expenses } = useExpense();

  const today = new Date().toISOString().split("T")[0];

  const todayExpense = expenses
    .filter((item) => item.date === today)
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const monthExpense = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  const weekExpense = monthExpense;

  const stats = [
    {
      title: "Today's Expense",
      value: `₹${todayExpense.toLocaleString()}`,
      icon: <FiCalendar />,
      color: "bg-indigo-500",
    },
    {
      title: "This Week",
      value: `₹${weekExpense.toLocaleString()}`,
      icon: <FiClock />,
      color: "bg-violet-500",
    },
    {
      title: "This Month",
      value: `₹${monthExpense.toLocaleString()}`,
      icon: <FiTrendingUp />,
      color: "bg-green-500",
    },
    {
      title: "Transactions",
      value: expenses.length,
      icon: <FiCreditCard />,
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

      {stats.map((item) => (

        <div
          key={item.title}
          className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6"
        >

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-500">
                {item.title}
              </p>

              <h2 className="text-3xl font-bold mt-3">
                {item.value}
              </h2>

            </div>

            <div
              className={`${item.color} h-14 w-14 rounded-2xl flex items-center justify-center text-white text-2xl`}
            >
              {item.icon}
            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

export default QuickStats;