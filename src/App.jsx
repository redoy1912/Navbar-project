import React, { useEffect, useState } from "react";
import Navbar from "./Components/navbar/navbar";
import "./index.css";

const App = () => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("current_theme") || "light";
  });

  useEffect(() => {
    localStorage.setItem("current_theme", theme);
    document.documentElement.className = theme;
  }, [theme]);

  return (
    <div className={`container ${theme}`}>
      <Navbar theme={theme} setTheme={setTheme} />

      {/* ✅ Main content */}
      <main className="main-content">
        <h1>{theme === "dark" ? "Dark Mode 🌙" : "Light Mode ☀️"}</h1>
        <p>
          This is a fully responsive React Theme Toggle project with a
          navigation bar, search box, and dark/light theme switcher.
        </p>
      </main>
    </div>
  );
};

export default App;

