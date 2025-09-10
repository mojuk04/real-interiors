import React from "react";
import "../css/nav.css";
import { Link } from "react-router-dom";

const Nav = () => {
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
        <a href="#">
          <button className="nav-btn">Book a free Call</button>
        </a>
      </div>
    </nav>
  );
};

export default Nav;
