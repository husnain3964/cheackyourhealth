import React, { useState } from "react";
import "./Navber.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <div className="nav-logo">MyWebsite</div>

        {/* Hamburger Icon */}
        <div className={`nav-menu-icon ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>

        {/* Links */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li> <Link  to="/" >home</Link> </li>
          <li> <Link  to="/about" >about</Link> </li>
          <li> <Link  to="/service" >service</Link> </li>
          <li> <Link  to="/contact" >contact</Link> </li>
          <li> <Link  to="/login" >login</Link> </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
