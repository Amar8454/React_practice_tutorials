import { useEffect, useState } from "react";
import "./App.css";
import { useDispatch } from "react-redux";
import { Outlet } from "react-router-dom";
import userAccountService from "./appwrite/auth";
import { login } from "./featureSlice/AuthSlice";
import { Footer, Header } from "./component";

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    userAccountService
      .getUserAccount()
      .then((userData) => {
        if (userData) {
          dispatch(login(userData));
        }
      })
      .finally(() => setLoading(false));
  }, []);

  return !loading ? (
    <div className="min-h-screen flex flex-wrap content-between bg-gray-400">
      <div className="w-full block">
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  ) : null;
}

export default App;
