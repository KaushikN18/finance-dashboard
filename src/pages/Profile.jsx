import {
  FiMail,
  FiUser,
  FiBriefcase,
  FiEdit,
} from "react-icons/fi";

import { useTheme } from "../context/ThemeContext";

function Profile() {
  const { darkMode } = useTheme();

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
          My Profile
        </h1>

        <p
          className={`mt-2 ${
            darkMode
              ? "text-gray-400"
              : "text-gray-500"
          }`}
        >
          Manage your personal information.
        </p>

      </div>

      {/* Profile Card */}

      <div
        className={`
          rounded-3xl
          shadow-sm
          border
          p-8
          transition-all
          duration-300
          ${
            darkMode
              ? "bg-slate-800 border-slate-700"
              : "bg-white border-gray-100"
          }
        `}
      >

        <div className="flex flex-col md:flex-row md:items-center gap-8">

          {/* Avatar */}

          <div
            className="
              h-28
              w-28
              rounded-full
              bg-gradient-to-r
              from-indigo-500
              to-violet-500
              flex
              items-center
              justify-center
              text-white
              text-5xl
              font-bold
              shadow-lg
            "
          >
            K
          </div>

          {/* Details */}

          <div className="flex-1 space-y-5">

            <div className="flex items-center gap-3">

              <FiUser
                className={`text-xl ${
                  darkMode
                    ? "text-indigo-400"
                    : "text-indigo-600"
                }`}
              />

              <div>

                <p
                  className={`text-sm ${
                    darkMode
                      ? "text-gray-400"
                      : "text-gray-500"
                  }`}
                >
                  Full Name
                </p>

                <h2
                  className={`text-2xl font-bold ${
                    darkMode
                      ? "text-white"
                      : "text-gray-900"
                  }`}
                >
                  Kaushik
                </h2>

              </div>

            </div>

            <div className="flex items-center gap-3">

              <FiMail
                className={`text-xl ${
                  darkMode
                    ? "text-indigo-400"
                    : "text-indigo-600"
                }`}
              />

              <div>

                <p
                  className={`text-sm ${
                    darkMode
                      ? "text-gray-400"
                      : "text-gray-500"
                  }`}
                >
                  Email
                </p>

                <p
                  className={
                    darkMode
                      ? "text-gray-200"
                      : "text-gray-700"
                  }
                >
                  admin@gmail.com
                </p>

              </div>

            </div>

            <div className="flex items-center gap-3">

              <FiBriefcase
                className={`text-xl ${
                  darkMode
                    ? "text-indigo-400"
                    : "text-indigo-600"
                }`}
              />

              <div>

                <p
                  className={`text-sm ${
                    darkMode
                      ? "text-gray-400"
                      : "text-gray-500"
                  }`}
                >
                  Role
                </p>

                <p
                  className={
                    darkMode
                      ? "text-gray-200"
                      : "text-gray-700"
                  }
                >
                  Frontend Developer
                </p>

              </div>

            </div>

          </div>

          {/* Button */}

          <button
            className="
              flex
              items-center
              gap-2
              px-6
              py-3
              rounded-2xl
              bg-indigo-600
              hover:bg-indigo-700
              text-white
              font-semibold
              transition-all
              duration-300
            "
          >
            <FiEdit />
            Edit Profile
          </button>

        </div>

      </div>

    </div>
  );
}

export default Profile;