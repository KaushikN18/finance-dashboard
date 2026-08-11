import { useState } from "react";
import toast from "react-hot-toast";

import {
  FiBell,
  FiMoon,
  FiGlobe,
  FiDollarSign,
  FiSave,
  FiUser,
} from "react-icons/fi";

import { useTheme } from "../context/ThemeContext";

function Settings() {
  const { darkMode, toggleTheme } = useTheme();

  const [notifications, setNotifications] =
    useState(true);

  const [currency, setCurrency] =
    useState("INR");

  const [language, setLanguage] =
    useState("English");

  const saveSettings = () => {
    toast.success("Settings Saved Successfully");
  };

  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1
          className={`text-4xl font-bold ${
            darkMode
              ? "text-white"
              : "text-gray-900"
          }`}
        >
          Settings
        </h1>

        <p
          className={`mt-2 ${
            darkMode
              ? "text-gray-400"
              : "text-gray-500"
          }`}
        >
          Customize your finance dashboard preferences.
        </p>

      </div>

      {/* Profile */}

      <div
        className={`rounded-3xl shadow-sm border p-8 ${
          darkMode
            ? "bg-slate-800 border-slate-700"
            : "bg-white border-gray-100"
        }`}
      >

        <div className="flex items-center gap-6">

          <div
            className="
              h-20
              w-20
              rounded-full
              bg-gradient-to-r
              from-indigo-500
              to-violet-500
              text-white
              flex
              items-center
              justify-center
              text-3xl
              font-bold
            "
          >
            K
          </div>

          <div>

            <h2
              className={`text-2xl font-bold ${
                darkMode
                  ? "text-white"
                  : "text-gray-900"
              }`}
            >
              Kaushik
            </h2>

            <p
              className={
                darkMode
                  ? "text-gray-400"
                  : "text-gray-500"
              }
            >
              Frontend Developer
            </p>

          </div>

        </div>

      </div>

      {/* Preferences */}

      <div className="grid lg:grid-cols-2 gap-6">

        {/* Notifications */}

        <div
          className={`rounded-3xl shadow-sm border p-6 ${
            darkMode
              ? "bg-slate-800 border-slate-700"
              : "bg-white border-gray-100"
          }`}
        >

          <div className="flex justify-between items-center">

            <div className="flex items-center gap-3">

              <FiBell className="text-xl text-indigo-600" />

              <span
                className={
                  darkMode
                    ? "text-white font-semibold"
                    : "font-semibold"
                }
              >
                Notifications
              </span>

            </div>

            <input
              type="checkbox"
              checked={notifications}
              onChange={() =>
                setNotifications(!notifications)
              }
            />

          </div>

        </div>

        {/* Dark Mode */}

        <div
          className={`rounded-3xl shadow-sm border p-6 ${
            darkMode
              ? "bg-slate-800 border-slate-700"
              : "bg-white border-gray-100"
          }`}
        >

          <div className="flex justify-between items-center">

            <div className="flex items-center gap-3">

              <FiMoon className="text-xl text-indigo-600" />

              <span
                className={
                  darkMode
                    ? "text-white font-semibold"
                    : "font-semibold"
                }
              >
                Dark Mode
              </span>

            </div>

            <input
              type="checkbox"
              checked={darkMode}
              onChange={toggleTheme}
            />

          </div>

        </div>

        {/* Currency */}

        <div
          className={`rounded-3xl shadow-sm border p-6 ${
            darkMode
              ? "bg-slate-800 border-slate-700"
              : "bg-white border-gray-100"
          }`}
        >

          <div className="flex items-center gap-3 mb-4">

            <FiDollarSign className="text-xl text-indigo-600" />

            <span
              className={
                darkMode
                  ? "text-white font-semibold"
                  : "font-semibold"
              }
            >
              Currency
            </span>

          </div>

          <select
            value={currency}
            onChange={(e) =>
              setCurrency(e.target.value)
            }
            className={`
              w-full
              rounded-xl
              px-4
              py-3
              border
              ${
                darkMode
                  ? "bg-slate-700 border-slate-600 text-white"
                  : "bg-white border-gray-200"
              }
            `}
          >
            <option>INR</option>
            <option>USD</option>
            <option>EUR</option>
          </select>

        </div>

        {/* Language */}

        <div
          className={`rounded-3xl shadow-sm border p-6 ${
            darkMode
              ? "bg-slate-800 border-slate-700"
              : "bg-white border-gray-100"
          }`}
        >

          <div className="flex items-center gap-3 mb-4">

            <FiGlobe className="text-xl text-indigo-600" />

            <span
              className={
                darkMode
                  ? "text-white font-semibold"
                  : "font-semibold"
              }
            >
              Language
            </span>

          </div>

          <select
            value={language}
            onChange={(e) =>
              setLanguage(e.target.value)
            }
            className={`
              w-full
              rounded-xl
              px-4
              py-3
              border
              ${
                darkMode
                  ? "bg-slate-700 border-slate-600 text-white"
                  : "bg-white border-gray-200"
              }
            `}
          >
            <option>English</option>
            <option>Tamil</option>
            <option>Hindi</option>
          </select>

        </div>

      </div>

      {/* Save */}

      <button
        onClick={saveSettings}
        className="
          flex
          items-center
          gap-3
          bg-indigo-600
          hover:bg-indigo-700
          text-white
          px-8
          py-4
          rounded-2xl
          font-semibold
          transition-all
          duration-300
          hover:scale-105
        "
      >
        <FiSave />

        Save Settings

      </button>

    </div>
  );
}

export default Settings;