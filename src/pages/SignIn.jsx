import { Mail, Lock, LogIn, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import Navbar from "../components/Navbar";
import { loginUser, googleLogin } from "../slices/authSlice";
import { motion } from "framer-motion";

function SignIn() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const mode = useSelector((state) => state.app.mode);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); 
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await dispatch(loginUser({ email, password })).unwrap();
      navigate("/landingpage");
    } catch (error) {
      alert(error?.message || error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await dispatch(googleLogin()).unwrap();
      navigate("/landingpage");
    } catch (error) {
      alert(error?.message || error || "Google login failed");
    }
  };

  const dots = Array.from({ length: 25 });

  return (
    <div className={mode === "dark" ? "dark" : ""}>
      <Navbar />

      <div className="relative min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans px-4 overflow-hidden pt-16">
        
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          {dots.map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 bg-emerald-500/30 dark:bg-emerald-400/20 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, Math.random() * -100, Math.random() * 100, 0],
                x: [0, Math.random() * 80, Math.random() * -80, 0],
                scale: [1, 1.5, 0.8, 1],
                opacity: [0.2, 0.7, 0.4, 0.2]
              }}
              transition={{
                duration: 15 + Math.random() * 20,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/5 dark:bg-cyan-500/10 rounded-full blur-[120px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative max-w-md w-full bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-900 backdrop-blur-xl p-8 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none z-10"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black tracking-tight bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Welcome Back
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-2">
              Access your neural dashboard and agents
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
          
            <div>
              <label className="text-xs font-bold tracking-wider text-slate-600 dark:text-slate-400 uppercase">
                Email Address
              </label>
              <div className="relative mt-1.5 group">
                <Mail className="absolute left-3.5 top-3.5 text-slate-400 dark:text-slate-500 w-5 h-5 group-focus-within:text-emerald-500 transition-colors" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-slate-100 dark:bg-slate-900/60 text-slate-900 dark:text-white border border-transparent focus:border-emerald-500/50 dark:focus:border-emerald-400/30 focus:bg-white dark:focus:bg-slate-900 outline-none transition-all duration-200 font-medium placeholder-slate-400 dark:placeholder-slate-600 text-sm"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold tracking-wider text-slate-600 dark:text-slate-400 uppercase">
                  Password
                </label>
              
              </div>
              <div className="relative mt-1.5 group">
                <Lock className="absolute left-3.5 top-3.5 text-slate-400 dark:text-slate-500 w-5 h-5 group-focus-within:text-emerald-500 transition-colors" />
                <input
                  type={showPassword ? "text" : "password"} // Dynamic input type
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-12 py-3.5 rounded-xl bg-slate-100 dark:bg-slate-900/60 text-slate-900 dark:text-white border border-transparent focus:border-emerald-500/50 dark:focus:border-emerald-400/30 focus:bg-white dark:focus:bg-slate-900 outline-none transition-all duration-200 font-medium placeholder-slate-400 dark:placeholder-slate-600 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors focus:outline-none"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={loading}
              className="w-full py-3.5 mt-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold rounded-xl flex items-center justify-center text-sm tracking-wide shadow-lg shadow-emerald-500/10 hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn className="w-4 h-4 mr-2 stroke-[2.5]" />
                  SIGN IN 
                </>
              )}
            </motion.button>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-slate-200 dark:border-slate-800/80"></div>
              <span className="flex-shrink mx-4 text-slate-400 dark:text-slate-600 text-xs font-bold tracking-widest uppercase">
                OR
              </span>
              <div className="flex-grow border-t border-slate-200 dark:border-slate-800/80"></div>
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-3.5 bg-white dark:bg-slate-900/40 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-sm border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-center gap-2.5 transition-colors shadow-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              CONTINUE WITH GOOGLE
            </motion.button>
          </form>

          <p className="text-center text-xs font-medium mt-6 text-slate-500 dark:text-slate-400">
            Don&apos;t have an account?
            <Link
              to="/signup"
              className="text-emerald-600 dark:text-emerald-400 ml-1.5 font-bold hover:underline"
            >
              Create an account
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default SignIn;
