import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">HOSTEL MANAGEMENT</div>
      <div className="nav-links">
        <Link to="/">HOME</Link>
        <Link to="/login">LOGIN</Link>
        <Link to="/signup">SIGNUP</Link>
       
      </div>
    </nav>
  );
};

export default Navbar;
