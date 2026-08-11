import { useMemo, useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { useExpense } from "../context/ExpenseContext";
import { useTheme } from "../context/ThemeContext";

function SearchModal({ open, onClose }) {
  const { expenses } = useExpense();
  const { darkMode } = useTheme();

  const [search, setSearch] = useState("");

  const filteredExpenses = useMemo(() => {
    if (!search.trim()) return [];

    return expenses.filter((expense) =>
      expense.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [expenses, search]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-start justify-center bg-black/40 pt-24">

      <div
        className={`
          w-full
          max-w-2xl
          rounded-3xl
          shadow-2xl
          overflow-hidden
          ${
            darkMode
              ? "bg-slate-800"
              : "bg-white"
          }
        `}
      >

        {/* Header */}

        <div className="flex items-center gap-4 p-5 border-b border-gray-200 dark:border-slate-700">

          <FiSearch className="text-xl text-gray-400" />

          <input
            autoFocus
            type="text"
            placeholder="Search expenses..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className={`
              flex-1
              outline-none
              bg-transparent
              text-lg
              ${
                darkMode
                  ? "text-white"
                  : "text-gray-900"
              }
            `}
          />

          <button onClick={onClose}>
            <FiX className="text-2xl" />
          </button>

        </div>

        {/* Results */}

        <div className="max-h-[420px] overflow-y-auto">

          {search.trim() === "" && (

            <p className="p-6 text-gray-500">
              Start typing to search...
            </p>

          )}

          {filteredExpenses.map((expense) => (

            <div
              key={expense.id}
              className={`
                px-6
                py-4
                border-b
                cursor-pointer
                transition
                ${
                  darkMode
                    ? "border-slate-700 hover:bg-slate-700"
                    : "border-gray-100 hover:bg-gray-50"
                }
              `}
            >

              <div className="flex justify-between">

                <div>

                  <h3
                    className={
                      darkMode
                        ? "text-white font-semibold"
                        : "font-semibold"
                    }
                  >
                    {expense.title}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {expense.category}
                  </p>

                </div>

                <span className="font-bold text-indigo-600">
                  ₹{expense.amount}
                </span>

              </div>

            </div>

          ))}

          {search.trim() !== "" &&
            filteredExpenses.length === 0 && (

              <p className="p-6 text-center text-gray-500">
                No matching expenses found.
              </p>

            )}

        </div>

      </div>

    </div>
  );
}

export default SearchModal;