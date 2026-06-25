import { useState } from "react";
import { FaBars, FaTimes, FaSun, FaMoon } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { darkMode, toggleTheme } = useTheme();

  const closeMenu = () => setOpen(false);

  return (
    <nav className="w-full bg-white dark:bg-gray-900 shadow-sm border-b dark:border-gray-700 fixed top-0 left-0 z-50 transition-colors">

      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

        {/* LOGO */}
        <Link to="/" className="text-2xl font-bold">
          <span style={{ color: "var(--primary)" }}>Hire</span>Hub
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-6 text-gray-700 dark:text-gray-200 font-medium items-center">

          <Link to="/" className="hover:text-green-600">Jobs</Link>

          <a href="#" className="hover:text-green-600">Companies</a>
          <a href="#" className="hover:text-green-600">About</a>
          <a href="#" className="hover:text-green-600">Contact</a>

          <Link to="/saved" className="hover:text-green-600">
            Saved Jobs
          </Link>

          <Link to="/dashboard" className="hover:text-green-600">
            Recruiter
          </Link>

          {/* DARK MODE TOGGLE */}
          <button
            onClick={toggleTheme}
            className="px-3 py-2 border rounded-lg dark:border-gray-600"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        {/* DESKTOP AUTH BUTTONS */}
        <div className="hidden md:flex gap-3">
          <button className="px-4 py-2 border rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 dark:border-gray-600">
            Login
          </button>

          <button
            className="px-4 py-2 rounded-lg text-white"
            style={{ backgroundColor: "var(--primary)" }}
          >
            Sign Up
          </button>
        </div>

        {/* MOBILE ICON */}
        <div
          className="md:hidden text-2xl cursor-pointer text-gray-800 dark:text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-700 px-6 py-4 space-y-4 text-gray-700 dark:text-gray-200">

          <Link to="/" onClick={closeMenu} className="block">
            Jobs
          </Link>

          <a href="#" className="block">Companies</a>
          <a href="#" className="block">About</a>
          <a href="#" className="block">Contact</a>

          <Link to="/saved" onClick={closeMenu} className="block">
            Saved Jobs
          </Link>

          <Link to="/dashboard" onClick={closeMenu} className="block">
            Recruiter
          </Link>

          {/* DARK MODE MOBILE */}
          <button
            onClick={toggleTheme}
            className="px-4 py-2 border rounded-lg w-full flex items-center justify-center gap-2 dark:border-gray-600"
          >
            {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
          </button>

          {/* AUTH */}
          <div className="flex flex-col gap-2 mt-3">
            <button className="px-4 py-2 border rounded-lg dark:border-gray-600">
              Login
            </button>

            <button
              className="px-4 py-2 rounded-lg text-white"
              style={{ backgroundColor: "var(--primary)" }}
            >
              Sign Up
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}