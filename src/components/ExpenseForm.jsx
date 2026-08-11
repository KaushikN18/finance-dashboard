import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  FiPlus,
  FiEdit3,
} from "react-icons/fi";

function ExpenseForm({
  addExpense,
  editingExpense,
  updateExpense,
}) {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    amount: "",
    date: "",
  });

  useEffect(() => {
    if (editingExpense) {
      setFormData({
        id: editingExpense.id,
        title: editingExpense.title,
        category: editingExpense.category,
        amount: editingExpense.amount,
        date: editingExpense.date,
      });
    }
  }, [editingExpense]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      category: "",
      amount: "",
      date: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.category ||
      !formData.amount ||
      !formData.date
    ) {
      toast.error("Please fill all fields");
      return;
    }

    if (editingExpense) {
      updateExpense({
        ...formData,
        amount: Number(formData.amount),
      });

      toast.success("Expense Updated Successfully");
    } else {
      addExpense({
        ...formData,
        amount: Number(formData.amount),
      });

      toast.success("Expense Added Successfully");
    }

    resetForm();
  };

  return (
    <div
      id="expense-form"
      className="
        bg-white
        rounded-3xl
        border
        border-gray-100
        shadow-sm
        hover:shadow-xl
        transition-all
        duration-300
        p-8
      "
    >
      {/* Header */}

      <div className="flex items-center justify-between mb-8">

        <div>

          <h2 className="text-2xl font-bold text-gray-900">
            {editingExpense
              ? "Edit Expense"
              : "Add New Expense"}
          </h2>

          <p className="text-gray-500 mt-2">
            Track your daily spending with ease.
          </p>

        </div>

        <div
          className="
            h-14
            w-14
            rounded-2xl
            bg-indigo-100
            flex
            items-center
            justify-center
          "
        >
          {editingExpense ? (
            <FiEdit3 className="text-2xl text-indigo-600" />
          ) : (
            <FiPlus className="text-2xl text-indigo-600" />
          )}
        </div>

      </div>

      {/* Form */}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >

        <div>

          <label className="block text-sm font-medium text-gray-600 mb-2">
            Expense Name
          </label>

          <input
            type="text"
            name="title"
            placeholder="Enter expense name"
            value={formData.title}
            onChange={handleChange}
            className="
              w-full
              bg-gray-50
              border
              border-gray-200
              rounded-2xl
              px-4
              py-3
              outline-none
              transition-all
              duration-300
              focus:bg-white
              focus:border-indigo-500
              focus:ring-4
              focus:ring-indigo-100
            "
          />

        </div>

        <div>

          <label className="block text-sm font-medium text-gray-600 mb-2">
            Category
          </label>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="
              w-full
              bg-gray-50
              border
              border-gray-200
              rounded-2xl
              px-4
              py-3
              outline-none
              transition-all
              duration-300
              focus:bg-white
              focus:border-indigo-500
              focus:ring-4
              focus:ring-indigo-100
            "
          >
            <option value="">Select Category</option>
            <option value="Food">Food</option>
            <option value="Shopping">Shopping</option>
            <option value="Travel">Travel</option>
            <option value="Bills">Bills</option>
            <option value="Entertainment">Entertainment</option>
          </select>

        </div>

        <div>

          <label className="block text-sm font-medium text-gray-600 mb-2">
            Amount
          </label>

          <input
            type="number"
            name="amount"
            placeholder="₹ Enter amount"
            value={formData.amount}
            onChange={handleChange}
            className="
              w-full
              bg-gray-50
              border
              border-gray-200
              rounded-2xl
              px-4
              py-3
              outline-none
              transition-all
              duration-300
              focus:bg-white
              focus:border-indigo-500
              focus:ring-4
              focus:ring-indigo-100
            "
          />

        </div>

        <div>

          <label className="block text-sm font-medium text-gray-600 mb-2">
            Date
          </label>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="
              w-full
              bg-gray-50
              border
              border-gray-200
              rounded-2xl
              px-4
              py-3
              outline-none
              transition-all
              duration-300
              focus:bg-white
              focus:border-indigo-500
              focus:ring-4
              focus:ring-indigo-100
            "
          />

        </div>

        <button
          type="submit"
          className="
            md:col-span-2
            h-14
            rounded-2xl
            bg-indigo-600
            hover:bg-indigo-700
            text-white
            font-semibold
            flex
            items-center
            justify-center
            gap-2
            transition-all
            duration-300
            hover:scale-[1.01]
            shadow-lg
          "
        >
          {editingExpense ? (
            <>
              <FiEdit3 />
              Update Expense
            </>
          ) : (
            <>
              <FiPlus />
              Add Expense
            </>
          )}
        </button>

      </form>

    </div>
  );
}

export default ExpenseForm;