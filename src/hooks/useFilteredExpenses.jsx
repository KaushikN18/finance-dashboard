import { useMemo } from "react";

function useFilteredExpenses(
  expenses,
  search,
  category,
  sort
) {
  return useMemo(() => {
    let data = [...expenses];

    if (search) {
      data = data.filter((item) =>
        item.title
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (category !== "All") {
      data = data.filter(
        (item) => item.category === category
      );
    }

    switch (sort) {
      case "highest":
        data.sort((a, b) => b.amount - a.amount);
        break;

      case "lowest":
        data.sort((a, b) => a.amount - b.amount);
        break;

      default:
        data.sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );
    }

    return data;
  }, [expenses, search, category, sort]);
}

export default useFilteredExpenses;