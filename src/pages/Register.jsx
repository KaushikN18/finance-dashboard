import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";

import toast from "react-hot-toast";

import { useTheme } from "../context/ThemeContext";

function Register() {
  const { darkMode } = useTheme();

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      toast.error("Please fill all fields");
      return;
    }

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      toast.error("Passwords do not match");
      return;
    }

    localStorage.setItem(
      "registeredUser",
      JSON.stringify({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      })
    );

    toast.success("Registration Successful");

    navigate("/login");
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
        className={`w-full max-w-md rounded-3xl shadow-2xl p-10 ${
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
          Create Account
        </h1>

        <p
          className={`mt-3 text-center ${
            darkMode
              ? "text-gray-400"
              : "text-gray-500"
          }`}
        >
          Register to continue.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 mt-8"
        >
          <div className="relative">
            <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-2xl border pl-12 py-4 pr-4"
            />
          </div>

          <div className="relative">
            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-2xl border pl-12 py-4 pr-4"
            />
          </div>

          <div className="relative">
            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full rounded-2xl border pl-12 py-4 pr-12"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              className="absolute right-4 top-1/2 -translate-y-1/2"
            >
              {showPassword ? (
                <FiEyeOff />
              ) : (
                <FiEye />
              )}
            </button>
          </div>

          <div className="relative">
            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={
                formData.confirmPassword
              }
              onChange={handleChange}
              className="w-full rounded-2xl border pl-12 py-4 pr-4"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white py-4 font-semibold"
          >
            Register
          </button>

          <p
            className={`text-center ${
              darkMode
                ? "text-gray-300"
                : "text-gray-600"
            }`}
          >
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-indigo-600 font-semibold"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;