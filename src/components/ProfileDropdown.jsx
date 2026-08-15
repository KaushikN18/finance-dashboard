import {
  FiUser,
  FiSettings,
  FiMoon,
  FiLogOut,
} from "react-icons/fi";

import { Link, useNavigate } from "react-router-dom";

import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

function ProfileDropdown() {
  const { darkMode, toggleTheme } = useTheme();
  const { logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div
      className={`
        absolute
        right-0
        top-16
        w-64
        rounded-3xl
        shadow-2xl
        border
        overflow-hidden
        z-50
        ${
          darkMode
            ? "bg-slate-800 border-slate-700"
            : "bg-white border-gray-100"
        }
      `}
    >
      <div className="p-5 border-b border-gray-200 dark:border-slate-700">

        <h3 className={`font-bold text-lg ${
          darkMode ? "text-white" : "text-gray-900"
        }`}>
          Kaushik
        </h3>

        <p className={`text-sm ${
          darkMode ? "text-gray-400" : "text-gray-500"
        }`}>
          Frontend Developer
        </p>

      </div>

      <Link
        to="/profile"
        className={`w-full flex items-center gap-3 px-5 py-4 transition ${
          darkMode
            ? "hover:bg-slate-700 text-white"
            : "hover:bg-gray-100 text-gray-800"
        }`}
      >
        <FiUser />
        My Profile
      </Link>

      <Link
        to="/settings"
        className={`w-full flex items-center gap-3 px-5 py-4 transition ${
          darkMode
            ? "hover:bg-slate-700 text-white"
            : "hover:bg-gray-100 text-gray-800"
        }`}
      >
        <FiSettings />
        Settings
      </Link>

      <button
        onClick={toggleTheme}
        className={`w-full flex items-center gap-3 px-5 py-4 transition ${
          darkMode
            ? "hover:bg-slate-700 text-white"
            : "hover:bg-gray-100 text-gray-800"
        }`}
      >
        <FiMoon />
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <button
        onClick={handleLogout}
        className="w-full flex items-center gap-3 px-5 py-4 text-red-500 hover:bg-red-50 transition"
      >
        <FiLogOut />
        Logout
      </button>

    </div>
  );
}

export default ProfileDropdown;