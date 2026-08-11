import { useState, useRef, useEffect } from "react";

import {
  FiSearch,
  FiBell,
  FiSun,
  FiMoon,
} from "react-icons/fi";

import { useTheme } from "../context/ThemeContext";

import NotificationDropdown from "./NotificationDropdown";
import ProfileDropdown from "./ProfileDropdown";
import SearchModal from "./SearchModal";

function Navbar() {
  const { darkMode, toggleTheme } = useTheme();

  const [showNotifications, setShowNotifications] =
    useState(false);

  const [showProfile, setShowProfile] =
    useState(false);

  const [showSearch, setShowSearch] =
    useState(false);

  const notificationRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(e.target)
      ) {
        setShowNotifications(false);
      }

      if (
        profileRef.current &&
        !profileRef.current.contains(e.target)
      ) {
        setShowProfile(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  const today = new Date();

  const formattedDate = today.toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <>
      <header
        className={`
          rounded-3xl
          shadow-sm
          border
          px-8
          py-5
          mb-6
          transition-all
          duration-300
          ${
            darkMode
              ? "bg-slate-800 border-slate-700"
              : "bg-white border-gray-100"
          }
        `}
      >
        <div className="flex items-center justify-between">

          {/* Left */}

          <div>

            <h1
              className={`text-3xl font-bold ${
                darkMode
                  ? "text-white"
                  : "text-gray-900"
              }`}
            >
              Finance Dashboard 💰
            </h1>

            <p
              className={`mt-2 ${
                darkMode
                  ? "text-gray-300"
                  : "text-gray-500"
              }`}
            >
              {formattedDate}
            </p>

          </div>

          {/* Right */}

          <div className="flex items-center gap-4">

            {/* Search */}

            <button
              onClick={() => setShowSearch(true)}
              className={`
                h-12
                w-12
                rounded-2xl
                transition-all
                duration-300
                ${
                  darkMode
                    ? "bg-slate-700 text-white hover:bg-indigo-600"
                    : "bg-gray-100 hover:bg-indigo-500 hover:text-white"
                }
              `}
            >
              <FiSearch className="mx-auto text-xl" />
            </button>

            {/* Theme */}

            <button
              onClick={toggleTheme}
              className={`
                h-12
                w-12
                rounded-2xl
                transition-all
                duration-300
                ${
                  darkMode
                    ? "bg-yellow-500 text-white hover:bg-yellow-400"
                    : "bg-gray-100 hover:bg-yellow-400 hover:text-white"
                }
              `}
            >
              {darkMode ? (
                <FiMoon className="mx-auto text-xl" />
              ) : (
                <FiSun className="mx-auto text-xl" />
              )}
            </button>

            {/* Notifications */}

            <div
              className="relative"
              ref={notificationRef}
            >
              <button
                onClick={() =>
                  setShowNotifications(
                    (prev) => !prev
                  )
                }
                className={`
                  relative
                  h-12
                  w-12
                  rounded-2xl
                  transition-all
                  duration-300
                  ${
                    darkMode
                      ? "bg-slate-700 text-white hover:bg-indigo-600"
                      : "bg-gray-100 hover:bg-indigo-500 hover:text-white"
                  }
                `}
              >
                <FiBell className="mx-auto text-xl" />

                <span
                  className="
                    absolute
                    top-2
                    right-2
                    h-2.5
                    w-2.5
                    rounded-full
                    bg-red-500
                  "
                />
              </button>

              {showNotifications && (
                <NotificationDropdown />
              )}
            </div>

            {/* Profile */}

            <div
              className="relative ml-4"
              ref={profileRef}
            >
              <button
                onClick={() =>
                  setShowProfile(
                    (prev) => !prev
                  )
                }
                className="flex items-center gap-3"
              >
                <div
                  className="
                    h-12
                    w-12
                    rounded-full
                    bg-gradient-to-r
                    from-indigo-500
                    to-violet-500
                    flex
                    items-center
                    justify-center
                    text-white
                    font-bold
                    text-lg
                  "
                >
                  K
                </div>

                <div className="hidden md:block text-left">

                  <h3
                    className={`font-semibold ${
                      darkMode
                        ? "text-white"
                        : "text-gray-900"
                    }`}
                  >
                    Kaushik
                  </h3>

                  <p
                    className={`text-sm ${
                      darkMode
                        ? "text-gray-400"
                        : "text-gray-500"
                    }`}
                  >
                    Frontend Developer
                  </p>

                </div>

              </button>

              {showProfile && (
                <ProfileDropdown />
              )}

            </div>

          </div>

        </div>

      </header>

      <SearchModal
        open={showSearch}
        onClose={() => setShowSearch(false)}
      />
    </>
  );
}

export default Navbar;