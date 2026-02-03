import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { Outlet } from "react-router-dom";
import authService from "./appwrite/auth";
import { login, logout } from "./store/authSlice";
import { Header, Footer } from "./components/index.js";

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    authService
      .getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login(userData));
        } else {
          dispatch(logout());
        }
      })
      .catch((error) => {
        console.log("Auth error:", error);
        dispatch(logout());
      })
      .finally(() => setLoading(false));
  }, [dispatch]);

  return !loading ? (
    <div className="min-h-screen flex flex-wrap content-between bg-gray-100">
      <div className="w-full block relative">
        <Header />
        <main className="w-full min-h-screen flex items-center justify-center py-20">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  ) : (
    <div className="w-full h-screen grid items-center">
      <div className="m-auto">
        <h1 className="text-3xl font-bold text-center">Loading...</h1>
      </div>
    </div>
  );
}

export default App;
