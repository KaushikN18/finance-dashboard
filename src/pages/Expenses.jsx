import { useMemo, useState } from "react";

import ExpenseForm from "../components/ExpenseForm";
import TransactionTable from "../components/TransactionTable";
import SearchFilter from "../components/SearchFilter";

import { useExpense } from "../context/ExpenseContext";

function Expenses() {
  const {
    expenses,
    editingExpense,
    setEditingExpense,
    addExpense,
    updateExpense,
    deleteExpense,
  } = useExpense();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("latest");

  const filteredExpenses = useMemo(() => {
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

    if (sort === "highest") {
      data.sort((a, b) => b.amount - a.amount);
    }

    if (sort === "lowest") {
      data.sort((a, b) => a.amount - b.amount);
    }

    if (sort === "latest") {
      data.sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );
    }

    return data;
  }, [expenses, search, category, sort]);

  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-4xl font-bold">
          Expense Management
        </h1>

        <p className="text-gray-500 mt-2">
          Add, edit and manage all your expenses.
        </p>

      </div>

      {/* Search Filter */}

      <SearchFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
      />

      {/* Table */}

      <TransactionTable
        expenses={filteredExpenses}
        deleteExpense={deleteExpense}
        setEditingExpense={setEditingExpense}
      />

      {/* Form */}

      <ExpenseForm
        addExpense={addExpense}
        editingExpense={editingExpense}
        updateExpense={updateExpense}
      />

    </div>
  );
}

export default Expenses;