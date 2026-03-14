
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import StudentManager from "./components/StudentManager";
import Admin from "./components/Admin";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StudentManager />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;
