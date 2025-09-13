import React from "react";
import "../css/nav.css";
import { Link } from "react-router-dom";
import Hamburger from "../components/Hamburger";

const Nav = () => {
  const handleCall = (e) => {
    e.preventDefault();
    alert("book a call");
  };
  return (
    <nav>
      <div>
        <img src="logo" alt="our logo" />
      </div>

      <div className="nav-links">
        <ul className="nav-list">
          <li>
            <Link to="/" className="react-link">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="react-link">
              About us
            </Link>
          </li>
          <li className>
            <Link to="/services" className="react-link">
              Services
            </Link>
          </li>
          <li className>
            <a href="#" className="nav-link">
              Why choose us
            </a>
          </li>
          <li className>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </li>
        </ul>
      </div>
      <div>
        <a href="">
          <button onClick={handleCall} className="nav-btn">
            Book a free Call
          </button>
        </a>
      </div>
      <Hamburger />
    </nav>
  );
};

export default Nav;
