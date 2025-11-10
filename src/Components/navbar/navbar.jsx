import React, { useState } from "react";
import "./navbar.css";

import logo_light from "../../assets/logo-black.png";
import logo_dark from "../../assets/logo-white.png";
import search_light from "../../assets/search-w.png";
import search_dark from "../../assets/search-b.png";
import toggle_light from "../../assets/night.png";
import toggle_dark from "../../assets/day.png";

const Navbar = ({ theme, setTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMode = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <nav className={`navbar ${theme}`}>
      {/* Logo */}
      <img
        src={theme === "light" ? logo_light : logo_dark}
        alt="logo"
        className="logo"
      />

      {/* Hamburger Menu */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      {/* Menu Links */}
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li>Home</li>
        <li>Products</li>
        <li>Features</li>
        <li>About</li>
      </ul>

      {/* Search Box */}
      <div className="search-box">
        <input type="text" placeholder="Search..." />
        <img
          src={theme === "light" ? search_light : search_dark}
          alt="search"
        />
      </div>

      {/* Theme Toggle */}
      <img
        onClick={toggleMode}
        src={theme === "light" ? toggle_light : toggle_dark}
        alt="toggle icon"
        className="toggle-icon"
      />
    </nav>
  );
};

export default Navbar;
