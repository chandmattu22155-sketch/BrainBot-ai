import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FiSun, FiMoon } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../slices/AppSlice";



function Navbar() {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.app.mode);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
    { name: "Pricing", path: "/pricing" },
  ];

  
  return (
    <div className="fixed top-4 left-0 right-0 z-50 px-4 md:px-8">
      <nav className="max-w-6xl rounded-2xl mx-auto border border-black/5 dark:border-white/10 bg-white/70 dark:bg-[#0B1120]/70 backdrop-blur-md shadow-xl shadow-black/5 dark:shadow-cyan-500/10 transition-colors duration-300">
        <div className="flex items-center justify-between px-6 py-3">
          
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
                <div className="relative w-9 h-9 rounded-xl bg-white dark:bg-slate-900 border border-black/10 dark:border-white/10 flex items-center justify-center overflow-hidden">
                  <span className="text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-blue-600 font-black text-xl">
                    B
                  </span>
                </div>
              </div>
              <h1 className="hidden sm:block text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-500 dark:from-white dark:to-gray-400 bg-clip-text text-transparent transition-all duration-300">
                BrainBot <span className="text-cyan-500">AI</span>
              </h1>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  location.pathname === link.path
                    ? "text-cyan-600 dark:text-white bg-cyan-50 dark:bg-white/5"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-cyan-500 rounded-full shadow-[0_0_8px_#22d3ee]"></span>
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => dispatch(toggleTheme())}
              className="flex items-center justify-center p-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-black/10 dark:hover:bg-white/10 hover:rotate-12 transition-all active:scale-95"
            >
              {mode === "dark" ? (
                <FiMoon size={18} className="text-indigo-400" />
              ) : (
                <FiSun size={18} className="text-amber-500" />
              )}
            </button>

            <Link
              to="/login"
              className="hidden sm:flex px-5 py-2 rounded-xl border border-black/10 dark:border-white/10 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/5 hover:text-cyan-500 transition-all duration-300"
            >
              Sign In
            </Link>

            <Link
              to="/signup"
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-cyan-500/20 hover:scale-105 hover:shadow-cyan-500/40 transition-all duration-300"
            >
              Sign Up
            </Link>
          </div>

        </div>
      </nav>
    </div>
  );
}

export default Navbar;

