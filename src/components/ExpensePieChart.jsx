import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = [
  "#6366F1",
  "#22C55E",
  "#F97316",
  "#EF4444",
  "#14B8A6",
  "#8B5CF6",
];

function ExpensePieChart({ expenses }) {

  const grouped = {};

  expenses.forEach((expense) => {

    if (!grouped[expense.category]) {
      grouped[expense.category] = 0;
    }

    grouped[expense.category] += Number(expense.amount);

  });

  const data = Object.keys(grouped).map((category) => ({
    name: category,
    value: grouped[category],
  }));

  return (
    <div className="h-[320px]">

      <ResponsiveContainer width="100%" height="100%">

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={4}
          >

            {data.map((item, index) => (

              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />

            ))}

          </Pie>

          <Tooltip />

          <Legend />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}

export default ExpensePieChart;