function BudgetCard({ budget, spent }) {
  const remaining = budget - spent;

  const percentage = Math.min(
    (spent / budget) * 100,
    100
  );

  const progressColor =
    percentage < 60
      ? "from-green-500 to-emerald-500"
      : percentage < 85
      ? "from-yellow-500 to-orange-500"
      : "from-red-500 to-rose-500";

  return (
    <div
      className="
      bg-white
      rounded-3xl
      border
      border-gray-100
      shadow-sm
      p-6
      hover:shadow-lg
      transition-all
      duration-300
      "
    >
      {/* Header */}

      <div className="flex justify-between items-center">

        <div>

          <p className="text-gray-500 font-medium">
            Monthly Budget
          </p>

          <h2 className="text-3xl font-bold mt-2">
            ₹{budget.toLocaleString()}
          </h2>

        </div>

        <div className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full font-semibold">
          {percentage.toFixed(0)}%
        </div>

      </div>

      {/* Progress */}

      <div className="mt-8">

        <div className="h-4 bg-gray-200 rounded-full overflow-hidden">

          <div
            className={`h-full bg-gradient-to-r ${progressColor} rounded-full transition-all duration-700`}
            style={{
              width: `${percentage}%`,
            }}
          />

        </div>

      </div>

      {/* Details */}

      <div className="grid grid-cols-2 gap-6 mt-8">

        <div>

          <p className="text-gray-400 text-sm">
            Spent
          </p>

          <h3 className="text-xl font-bold text-red-500 mt-1">
            ₹{spent.toLocaleString()}
          </h3>

        </div>

        <div className="text-right">

          <p className="text-gray-400 text-sm">
            Remaining
          </p>

          <h3
            className={`text-xl font-bold mt-1 ${
              remaining >= 0
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            ₹{remaining.toLocaleString()}
          </h3>

        </div>

      </div>

      {/* Status */}

      <div className="mt-8">

        <div
          className={`
          w-full
          rounded-xl
          px-4
          py-3
          text-sm
          font-semibold
          ${
            percentage < 60
              ? "bg-green-50 text-green-700"
              : percentage < 85
              ? "bg-yellow-50 text-yellow-700"
              : "bg-red-50 text-red-700"
          }
          `}
        >
          {percentage < 60 &&
            "✅ Great! Your spending is well within budget."}

          {percentage >= 60 &&
            percentage < 85 &&
            "⚠️ You're getting close to your monthly budget."}

          {percentage >= 85 &&
            "🚨 Budget limit almost reached. Spend carefully."}
        </div>

      </div>

    </div>
  );
}

export default BudgetCard;