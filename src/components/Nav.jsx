import React from "react";
import "../css/nav.css";
import { Link } from "react-router-dom";
import Hamburger from "../components/Hamburger";
import logo from "/images/realmaaxlogo.png"

const Nav = () => {
  const handleCall = (e) => {
    e.preventDefault();
    alert("book a call");
  };
  return (
    <nav>
      <div>
        <img src={logo} alt="our logo" style={{width:"50px"}} />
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

          <li>
            <Link to="/contact" className="react-link">
              Contact us
            </Link>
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
