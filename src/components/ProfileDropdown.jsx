import {
  FiUser,
  FiSettings,
  FiMoon,
  FiLogOut,
} from "react-icons/fi";

import { Link } from "react-router-dom";

import { useTheme } from "../context/ThemeContext";

function ProfileDropdown() {
  const { darkMode, toggleTheme } = useTheme();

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
        transition-all
        duration-300
        ${
          darkMode
            ? "bg-slate-800 border-slate-700"
            : "bg-white border-gray-100"
        }
      `}
    >
      {/* Header */}

      <div className="p-5 border-b border-gray-200 dark:border-slate-700">

        <h3
          className={`font-bold text-lg ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          Kaushik
        </h3>

        <p
          className={`text-sm ${
            darkMode ? "text-gray-400" : "text-gray-500"
          }`}
        >
          Frontend Developer
        </p>

      </div>

      {/* My Profile */}

      <Link
        to="/profile"
        className={`
          flex
          items-center
          gap-3
          px-5
          py-4
          transition
          ${
            darkMode
              ? "hover:bg-slate-700 text-white"
              : "hover:bg-gray-100 text-gray-800"
          }
        `}
      >
        <FiUser />

        My Profile
      </Link>

      {/* Settings */}

      <Link
        to="/settings"
        className={`
          flex
          items-center
          gap-3
          px-5
          py-4
          transition
          ${
            darkMode
              ? "hover:bg-slate-700 text-white"
              : "hover:bg-gray-100 text-gray-800"
          }
        `}
      >
        <FiSettings />

        Settings
      </Link>

      {/* Theme */}

      <button
        onClick={toggleTheme}
        className={`
          w-full
          flex
          items-center
          gap-3
          px-5
          py-4
          transition
          ${
            darkMode
              ? "hover:bg-slate-700 text-white"
              : "hover:bg-gray-100 text-gray-800"
          }
        `}
      >
        <FiMoon />

        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      {/* Logout */}

      <button
        className="
          w-full
          flex
          items-center
          gap-3
          px-5
          py-4
          text-red-500
          hover:bg-red-50
          transition
        "
      >
        <FiLogOut />

        Logout
      </button>

    </div>
  );
}

export default ProfileDropdown;