import {
  createContext,
  useContext,
  useMemo,
  useState,
  useEffect,
} from "react";

import { initialExpenses } from "../data/expenses";

const ExpenseContext = createContext();

export function ExpenseProvider({ children }) {

  // Load expenses from localStorage

  const [expenses, setExpenses] = useState(() => {

    const savedExpenses = localStorage.getItem("expenses");

    return savedExpenses
      ? JSON.parse(savedExpenses)
      : initialExpenses;

  });

  const [editingExpense, setEditingExpense] = useState(null);

  // Save expenses to localStorage whenever they change

  useEffect(() => {

    localStorage.setItem(
      "expenses",
      JSON.stringify(expenses)
    );

  }, [expenses]);

  // -----------------------------
  // CRUD
  // -----------------------------

  const addExpense = (expense) => {

    setExpenses((prev) => [
      {
        ...expense,
        id: Date.now(),
      },
      ...prev,
    ]);

  };

  const updateExpense = (updatedExpense) => {

    setExpenses((prev) =>
      prev.map((expense) =>
        expense.id === updatedExpense.id
          ? updatedExpense
          : expense
      )
    );

    setEditingExpense(null);

  };

  const deleteExpense = (id) => {

    setExpenses((prev) =>
      prev.filter((expense) => expense.id !== id)
    );

  };

  // -----------------------------
  // Dashboard Calculations
  // -----------------------------

  const totalIncome = 245000;

  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  const currentBalance =
    totalIncome - totalExpenses;

  const monthlyBudget = 50000;

  const remainingBudget =
    monthlyBudget - totalExpenses;

  // -----------------------------
  // Context Value
  // -----------------------------

  const value = useMemo(
    () => ({
      expenses,
      editingExpense,
      setEditingExpense,

      addExpense,
      updateExpense,
      deleteExpense,

      totalIncome,
      totalExpenses,
      currentBalance,
      monthlyBudget,
      remainingBudget,
    }),
    [
      expenses,
      editingExpense,
      totalExpenses,
      currentBalance,
      remainingBudget,
    ]
  );

  return (
    <ExpenseContext.Provider value={value}>
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpense() {
  return useContext(ExpenseContext);
}