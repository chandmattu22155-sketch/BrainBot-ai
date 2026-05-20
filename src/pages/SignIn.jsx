import { Mail, Lock, LogIn } from "lucide-react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  useSelector,
  useDispatch,
} from "react-redux";

import { useState } from "react";

import Navbar from "../components/Navbar";

import {
  loginUser,
  googleLogin,
} from "../slices/authSlice";

function SignIn() {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const mode = useSelector((state) => state.app.mode);

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");


  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      await dispatch(
        loginUser({ email, password })
      ).unwrap();

      navigate("/landingpage");

    } catch (error) {
      alert(error);
    }
  };


  const handleGoogleLogin = async () => {

    try {

      await dispatch(
        googleLogin()
      ).unwrap();

      navigate("/landingpage");

    } catch (error) {
      alert(error);
    }
  };

  return (
    <div className={mode === "dark" ? "dark" : ""}>

      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 pt-20">

        <div className="max-w-md w-full bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl">

          <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-8">
            Welcome Back
          </h2>

          <form
            className="space-y-5"
            onSubmit={handleLogin}
          >

            <div>
              <label className="text-sm text-gray-700 dark:text-gray-300">
                Email
              </label>

              <div className="relative mt-1">

                <Mail className="absolute left-3 top-3 text-gray-400 w-5 h-5" />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  placeholder="name@example.com"
                  className="w-full pl-10 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 text-black dark:text-white outline-none"
                />

              </div>
            </div>


            <div>
              <label className="text-sm text-gray-700 dark:text-gray-300">
                Password
              </label>

              <div className="relative mt-1">

                <Lock className="absolute left-3 top-3 text-gray-400 w-5 h-5" />

                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder="********"
                  className="w-full pl-10 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 text-black dark:text-white outline-none"
                />

              </div>
            </div>


            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold flex items-center justify-center"
            >
              <LogIn className="w-5 h-5 mr-2" />
              Sign In
            </button>


            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-3 border rounded-lg flex items-center justify-center dark:text-white"
            >
              Continue with Google
            </button>

          </form>

          <p className="text-center text-sm mt-6 dark:text-gray-300">
            Don&apos;t have an account?

            <Link
              to="/signup"
              className="text-blue-600 ml-1"
            >
              Sign Up
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default SignIn;

