import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function ExpenseAreaChart({ expenses }) {

  const monthlyData = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ].map((month, index) => {

    const total = expenses
      .filter((expense) => {
        const date = new Date(expense.date);
        return date.getMonth() === index;
      })
      .reduce((sum, expense) => sum + Number(expense.amount), 0);

    return {
      month,
      expense: total,
    };

  });

  return (
    <div className="h-[320px]">

      <ResponsiveContainer width="100%" height="100%">

        <AreaChart data={monthlyData}>

          <defs>

            <linearGradient
              id="expenseGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="5%"
                stopColor="#6366F1"
                stopOpacity={0.8}
              />

              <stop
                offset="95%"
                stopColor="#6366F1"
                stopOpacity={0}
              />

            </linearGradient>

          </defs>

          <XAxis dataKey="month" />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="expense"
            stroke="#6366F1"
            strokeWidth={3}
            fill="url(#expenseGradient)"
          />

        </AreaChart>

      </ResponsiveContainer>

    </div>
  );
}

export default ExpenseAreaChart;