import React from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Navbar from "./components/Navbar";   // 👈 import Navbar
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import NoteDetailPage from "./pages/NoteDetailPage";

const App = () => {
  return (
    <div data-theme="forest">
      {/* ✅ Navbar visible on every page */}
      <Navbar />  

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/note/:id" element={<NoteDetailPage />} />
      </Routes>

      {/* 👇 required so toasts show up */}
      <Toaster position="top-center" reverseOrder={false} />
    </div>
  );
};

export default App;
