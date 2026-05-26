import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../slices/AppSlice";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.app.mode);
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false); // Mobile menu state

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
    { name: "Pricing", path: "/pricing" },
  ];

  return (
    <motion.div 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-4 left-0 right-0 z-50 px-4 md:px-8"
    >
      <nav className="max-w-6xl rounded-2xl mx-auto border border-slate-200/50 dark:border-slate-800/80 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md shadow-xl shadow-slate-200/10 dark:shadow-emerald-500/5 transition-colors duration-300">
        <div className="flex items-center justify-between px-6 py-3.5">
          
          {/* LOGO SECTION */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
                <div className="relative w-9 h-9 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center overflow-hidden">
                  <span className="text-transparent bg-clip-text bg-gradient-to-br from-emerald-400 to-teal-600 font-black text-xl">
                    B
                  </span>
                </div>
              </div>
              <h1 className="hidden sm:block text-xl font-black bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent tracking-tight">
                BrainBot <span className="text-emerald-500">AI</span>
              </h1>
            </Link>
          </div>

          {/* DESKTOP NAV LINKS (Hidden on Mobile) */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-4 py-2 rounded-lg text-sm font-bold transition-colors duration-300 tracking-wide ${
                    isActive
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  
                  {/* Smooth Active Background Pill */}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBackground"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-emerald-500/10 rounded-lg z-0"
                    />
                  )}

                  {/* Smooth Active Indicator Dot */}
                  {isActive && (
                    <motion.span 
                      layoutId="activeNavDot"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-emerald-500 rounded-full shadow-[0_0_8px_#10b981] z-10"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* RIGHT ACTION BUTTONS */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ rotate: 12 }}
              onClick={() => dispatch(toggleTheme())}
              className="flex items-center justify-center p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-emerald-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/80 transition-all"
            >
              {mode === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
            </motion.button>

            {/* Desktop Auth Buttons (Hidden on Mobile) */}
            <Link
              to="/login"
              className="hidden md:flex px-5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-emerald-500 transition-all duration-300"
            >
              Sign In
            </Link>

            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="hidden md:block"
            >
              <Link
                to="/signup"
                className="block px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-sm font-extrabold shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 transition-shadow duration-300"
              >
                Sign Up
              </Link>
            </motion.div>

            {/* HAMBURGER TRIGGER (Visible only on Mobile) */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
            >
              {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>

        </div>
      </nav>

      {/* MOBILE SCREEN SLIDE DOWN DRAWER */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden mt-2 max-w-6xl mx-auto rounded-2xl border border-slate-200/50 dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/95 backdrop-blur-lg shadow-2xl overflow-hidden z-40"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`p-3 rounded-xl text-base font-bold transition-all ${
                      isActive
                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <hr className="border-slate-200 dark:border-slate-800/60 my-1" />

              {/* Mobile Auth Actions */}
              <div className="flex flex-col gap-2.5 pb-2">
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-sm font-extrabold shadow-md shadow-emerald-500/10"
                >
                  Sign Up
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default Navbar;
