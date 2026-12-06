import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        Foodie<span>Hub.</span>
      </div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Menu</li>
        <li>Offers</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      <button className="nav-login">Login</button>
    </nav>
  );
}

export default Navbar;