export function exportExpensesToCSV(expenses) {
  const headers = [
    "Title",
    "Category",
    "Amount",
    "Date",
  ];

  const rows = expenses.map((expense) => [
    expense.title,
    expense.category,
    expense.amount,
    expense.date,
  ]);

  const csvContent = [
    headers,
    ...rows,
  ]
    .map((row) => row.join(","))
    .join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "expenses.csv";

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}