import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";

import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

function Login() {
  const { login } = useAuth();
  const { darkMode } = useTheme();

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);

    setTimeout(() => {
      const success = login(
        email,
        password,
        rememberMe
      );

      if (success) {
        navigate("/");
      }

      setLoading(false);
    }, 800);
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-6 ${
        darkMode
          ? "bg-slate-900"
          : "bg-gradient-to-br from-indigo-100 via-white to-violet-100"
      }`}
    >
      <div
        className={`w-full max-w-md rounded-3xl shadow-2xl p-10 transition-all duration-300 ${
          darkMode
            ? "bg-slate-800"
            : "bg-white"
        }`}
      >
        <h1
          className={`text-4xl font-bold text-center ${
            darkMode
              ? "text-white"
              : "text-gray-900"
          }`}
        >
          Welcome Back 👋
        </h1>

        <p
          className={`mt-3 text-center ${
            darkMode
              ? "text-gray-400"
              : "text-gray-500"
          }`}
        >
          Login to continue to FinTrack.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 mt-10"
        >
          {/* Email */}

          <div className="relative">

            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              required
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full rounded-2xl border border-gray-300 pl-12 pr-4 py-4 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            />

          </div>

          {/* Password */}

          <div className="relative">

            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Enter Password"
              value={password}
              required
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full rounded-2xl border border-gray-300 pl-12 pr-12 py-4 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
            >
              {showPassword ? (
                <FiEyeOff />
              ) : (
                <FiEye />
              )}
            </button>

          </div>

          {/* Remember */}

          <div className="flex items-center justify-between">

            <label className="flex items-center gap-2">

              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) =>
                  setRememberMe(
                    e.target.checked
                  )
                }
              />

              <span
                className={
                  darkMode
                    ? "text-gray-300 text-sm"
                    : "text-gray-600 text-sm"
                }
              >
                Remember Me
              </span>

            </label>

            <Link
              to="/forgot-password"
              className="text-indigo-600 text-sm hover:underline"
            >
              Forgot Password?
            </Link>

          </div>

          {/* Login */}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white py-4 font-semibold transition-all"
          >
            {loading
              ? "Signing In..."
              : "Login"}
          </button>

          {/* Register */}

          <p
            className={`text-center ${
              darkMode
                ? "text-gray-300"
                : "text-gray-600"
            }`}
          >
            Don't have an account?{" "}

            <Link
              to="/register"
              className="text-indigo-600 font-semibold hover:underline"
            >
              Register
            </Link>

          </p>

        </form>

      </div>

    </div>
  );
}

export default Login;