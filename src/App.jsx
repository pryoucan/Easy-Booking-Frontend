import { useEffect, useState } from "react";
import GlobalMovie from "./components/globalNovel";
import { Header } from "./components/Header";
import { Signup } from "./components/Signup";
import { Login } from "./components/Login"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import Logout from "./components/Logout";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const API_BASE_URL = "http://localhost:3000/api/v1";

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/auth/me`, {
          withCredentials: true
        });
        console.log(response.data.data);
        setIsLoggedIn(true);
      }
      catch (error) {
        console.log(error?.message?.data || error?.message);
        setIsLoggedIn(false);
      }
    };
    checkAuthStatus();
  }, []);

  return (
    <>
      <BrowserRouter>
        <Header onLogout={() => setIsLoggedIn(false)}
          API_BASE_URL={API_BASE_URL}
          isLoggedIn={isLoggedIn} />

        <Routes>
          <Route path="/" element={<GlobalMovie API_BASE_URL={API_BASE_URL} />} />
          <Route path="/register" element={<Signup API_BASE_URL={API_BASE_URL} />} />
          <Route path="/login" element={< Login
            onLogin={() => setIsLoggedIn(true)}
            API_BASE_URL={API_BASE_URL} />} />
          <Route path="/logout" element={< Logout
            onLogout={() => setIsLoggedIn(false)}
            API_BASE_URL={API_BASE_URL} />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};