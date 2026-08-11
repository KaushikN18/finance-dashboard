import { useMemo, useState } from "react";

import {
  FiDownload,
} from "react-icons/fi";

import SearchFilter from "../components/SearchFilter";
import TransactionTable from "../components/TransactionTable";

import { useExpense } from "../context/ExpenseContext";

import { exportExpensesToCSV } from "../utils/exportCSV";

function Transactions() {
  const {
    expenses,
    deleteExpense,
    setEditingExpense,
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

    switch (sort) {
      case "highest":
        data.sort((a, b) => b.amount - a.amount);
        break;

      case "lowest":
        data.sort((a, b) => a.amount - b.amount);
        break;

      default:
        data.sort(
          (a, b) =>
            new Date(b.date) - new Date(a.date)
        );
    }

    return data;
  }, [expenses, search, category, sort]);

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

        <div>

          <h1 className="text-4xl font-bold">
            Transactions
          </h1>

          <p className="text-gray-500 mt-2">
            View and manage all your financial transactions.
          </p>

        </div>

        <button
          onClick={() =>
            exportExpensesToCSV(filteredExpenses)
          }
          className="
            flex
            items-center
            gap-2
            bg-indigo-600
            hover:bg-indigo-700
            text-white
            px-6
            py-3
            rounded-2xl
            font-semibold
            shadow-lg
            transition-all
            duration-300
            hover:scale-105
          "
        >
          <FiDownload />

          Export CSV
        </button>

      </div>

      {/* Search */}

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

    </div>
  );
}

export default Transactions;