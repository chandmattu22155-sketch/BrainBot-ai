import './App.css'
import { BrowserRouter } from "react-router-dom";
import Navbar from './components/Navbar';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Pricing from "./pages/Pricing";
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import { Feather } from 'lucide-react';
import Features from './pages/Features';
import LandingPage from './pages/LandingPage'
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase/firebase";
import { setUser } from "./slices/authSlice";
import { useDispatch } from 'react-redux';


function App() {

  const dispatch = useDispatch();
  const mode = useSelector((state) => state.app.mode);
  const isAuthChecked = useSelector((state) => state.auth.isAuthChecked);

  useEffect(() => {
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [mode]);


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(setUser(user ? { uid: user.uid, email: user.email } : null));
      } else {
        dispatch(setUser(null));
      }
    });


    return () => unsubscribe();
  }, [dispatch]);




  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/login" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/features" element={<Features />} />
          <Route path="/landingpage" element={<LandingPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App



