import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

import { useTheme } from "../context/ThemeContext";

function DashboardLayout() {
  const { darkMode } = useTheme();

  return (
    <div
      className={`
        flex
        h-screen
        overflow-hidden
        transition-all
        duration-300
        ${
          darkMode
            ? "bg-slate-900"
            : "bg-gradient-to-br from-slate-50 via-gray-50 to-indigo-50"
        }
      `}
    >
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-8">
        <Navbar />

        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;