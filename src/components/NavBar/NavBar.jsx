import React from "react";
import "./NavBar.css";
import CartWidget from "../CartWidget/CartWidget.jsx";
import { NavLink, Link } from "react-router-dom";

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h1>
          <Link to="/">BarTraining</Link>
        </h1>
      </div>
      <ul className="navbar-links">
        <li>
          <NavLink to="/" end>
            Inicio
          </NavLink>
        </li>
        <li>
          <NavLink to="/category/hipertrofia">Hipertrofia</NavLink>
        </li>
        <li>
          <NavLink to="/category/powerlifting">Powerlifting</NavLink>
        </li>
        <li>
          <NavLink to="/category/bjj">Jiu-Jitsu</NavLink>
        </li>
      </ul>
      <CartWidget />
    </nav>
  );
};

export default NavBar;
