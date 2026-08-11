import { useState } from "react";

import WelcomeBanner from "../components/WelcomeBanner";
import SummaryCard from "../components/SummaryCard";
import ChartCard from "../components/ChartCard";
import ExpenseAreaChart from "../components/ExpenseAreaChart";
import ExpensePieChart from "../components/ExpensePieChart";
import BudgetCard from "../components/BudgetCard";
import TransactionTable from "../components/TransactionTable";
import ExpenseForm from "../components/ExpenseForm";
import SearchFilter from "../components/SearchFilter";
import Footer from "../components/Footer";

import useFilteredExpenses from "../hooks/useFilteredExpenses";
import { useExpense } from "../context/ExpenseContext";

import {
  FiDollarSign,
  FiCreditCard,
  FiTrendingUp,
  FiTarget,
} from "react-icons/fi";

function Dashboard() {
  const {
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
  } = useExpense();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("latest");

  const filteredExpenses = useFilteredExpenses(
    expenses,
    search,
    category,
    sort
  );

  return (
    <div className="space-y-10">

      {/* Welcome Banner */}

      <WelcomeBanner />

      {/* Summary Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        <SummaryCard
          title="Total Income"
          amount={`₹${totalIncome.toLocaleString()}`}
          change="+12.4%"
          icon={<FiDollarSign />}
          iconBg="bg-green-500"
        />

        <SummaryCard
          title="Total Expenses"
          amount={`₹${totalExpenses.toLocaleString()}`}
          change="-3.2%"
          positive={false}
          icon={<FiCreditCard />}
          iconBg="bg-red-500"
        />

        <SummaryCard
          title="Current Balance"
          amount={`₹${currentBalance.toLocaleString()}`}
          change="+8.9%"
          icon={<FiTrendingUp />}
          iconBg="bg-indigo-500"
        />

        <SummaryCard
          title="Budget Remaining"
          amount={`₹${remainingBudget.toLocaleString()}`}
          change="+5.1%"
          icon={<FiTarget />}
          iconBg="bg-orange-500"
        />

      </div>

      {/* Charts */}

      <div
        id="expense-chart"
        className="grid grid-cols-1 xl:grid-cols-3 gap-6"
      >

        <div className="xl:col-span-2">

          <ChartCard title="Monthly Expense Trend">
            <ExpenseAreaChart expenses={expenses} />
          </ChartCard>

        </div>

        <ChartCard title="Expense Breakdown">
          <ExpensePieChart expenses={expenses} />
        </ChartCard>

      </div>

      {/* Budget + Transactions */}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        <BudgetCard
          budget={monthlyBudget}
          spent={totalExpenses}
        />

        <div className="xl:col-span-2 space-y-6">

          <SearchFilter
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
            sort={sort}
            setSort={setSort}
          />

          <TransactionTable
            expenses={filteredExpenses}
            deleteExpense={deleteExpense}
            setEditingExpense={setEditingExpense}
          />

        </div>

      </div>

      {/* Expense Form */}

      <ExpenseForm
        addExpense={addExpense}
        editingExpense={editingExpense}
        updateExpense={updateExpense}
      />

      {/* Footer */}

      <Footer />

    </div>
  );
}

export default Dashboard;