import { FiEdit2, FiTrash2, FiCalendar } from "react-icons/fi";
import toast from "react-hot-toast";

const categoryColors = {
  Food: "bg-green-100 text-green-700",
  Shopping: "bg-pink-100 text-pink-700",
  Travel: "bg-blue-100 text-blue-700",
  Bills: "bg-orange-100 text-orange-700",
  Entertainment: "bg-purple-100 text-purple-700",
};

function TransactionTable({
  expenses,
  deleteExpense,
  setEditingExpense,
}) {
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Delete this expense?"
    );

    if (!confirmDelete) return;

    deleteExpense(id);

    toast.success("Expense Deleted Successfully");
  };

  return (
    <div
      className="
      bg-white
      rounded-3xl
      border
      border-gray-100
      shadow-sm
      overflow-hidden
      "
    >
      {/* Header */}

      <div className="flex items-center justify-between p-6 border-b">

        <div>

          <h2 className="text-2xl font-bold text-gray-900">
            Recent Transactions
          </h2>

          <p className="text-gray-500 mt-1">
            {expenses.length} Transactions
          </p>

        </div>

      </div>

      {expenses.length === 0 ? (

        <div className="py-20 text-center">

          <div className="text-6xl mb-4">
            💸
          </div>

          <h3 className="text-2xl font-bold text-gray-700">
            No Expenses Found
          </h3>

          <p className="text-gray-500 mt-3">
            Start by adding your first expense.
          </p>

        </div>

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="bg-gray-50 text-gray-500 text-left">

                <th className="px-6 py-4">
                  Expense
                </th>

                <th className="px-6 py-4">
                  Category
                </th>

                <th className="px-6 py-4">
                  Date
                </th>

                <th className="px-6 py-4 text-right">
                  Amount
                </th>

                <th className="px-6 py-4 text-center">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {expenses.map((expense, index) => (

                <tr
                  key={expense.id}
                  className={`
                  transition-all
                  hover:bg-indigo-50
                  ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-gray-50/40"
                  }
                  `}
                >

                  {/* Expense */}

                  <td className="px-6 py-5">

                    <div>

                      <h3 className="font-semibold text-gray-800 text-lg">
                        {expense.title}
                      </h3>

                    </div>

                  </td>

                  {/* Category */}

                  <td className="px-6">

                    <span
                      className={`
                      px-3
                      py-1
                      rounded-full
                      text-sm
                      font-semibold
                      ${
                        categoryColors[
                          expense.category
                        ] ||
                        "bg-gray-100 text-gray-700"
                      }
                      `}
                    >
                      {expense.category}
                    </span>

                  </td>

                  {/* Date */}

                  <td className="px-6">

                    <div className="flex items-center gap-2 text-gray-500">

                      <FiCalendar />

                      {expense.date}

                    </div>

                  </td>

                  {/* Amount */}

                  <td className="px-6 text-right">

                    <span className="font-bold text-red-500 text-lg">

                      ₹{Number(expense.amount).toLocaleString()}

                    </span>

                  </td>

                  {/* Actions */}

                  <td className="px-6">

                    <div className="flex justify-center gap-3">

                      <button
                        onClick={() =>
                          setEditingExpense(expense)
                        }
                        className="
                        h-10
                        w-10
                        rounded-xl
                        bg-indigo-100
                        text-indigo-600
                        hover:bg-indigo-600
                        hover:text-white
                        transition-all
                        duration-300
                        "
                      >
                        <FiEdit2 className="mx-auto" />
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(expense.id)
                        }
                        className="
                        h-10
                        w-10
                        rounded-xl
                        bg-red-100
                        text-red-500
                        hover:bg-red-500
                        hover:text-white
                        transition-all
                        duration-300
                        "
                      >
                        <FiTrash2 className="mx-auto" />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}

export default TransactionTable;