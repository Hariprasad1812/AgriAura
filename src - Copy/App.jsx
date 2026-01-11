const isLoggedIn = () => localStorage.getItem("isLoggedIn") === "true";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Advisory from "./pages/Advisory";
import Weather from "./pages/Weather";
import Schemes from "./pages/Schemes";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Header from "./components/Header";
import Chat from "./pages/Chat";
import Market from "./pages/Market";
import Profile from "./pages/Profile";
export default function App() {
  return (
    <BrowserRouter>
      <div
        style={{
          width: "100%",
          maxWidth: 1100,   // DESKTOP WIDTH
          padding: 24,
        }}
      >
        <Header />

        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/home" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/advisory" element={<Advisory />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/schemes" element={<Schemes />} />
          <Route path="/market" element={<Market />} />
          <Route
  path="/profile"
  element={isLoggedIn() ? <Profile /> : <Navigate to="/login" />}
/>

        </Routes>
      </div>
    </BrowserRouter>
  );
}
