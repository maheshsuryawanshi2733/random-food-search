import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  const linkClass = ({ isActive }) =>
    isActive ? "text-amber-700 font-semibold" : "text-gray-700 hover:text-amber-700";

  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between py-4">
          <h1 className="text-3xl font-bold text-amber-700">Random Recipe Finder</h1>
          <ul className="flex gap-6">
            <li>
              <NavLink to="/" className={linkClass} end>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/recipes" className={linkClass}>
                Recipes
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={linkClass}>
                About
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="py-4">
        </div>
      </div>
    </header>
  );
};

export default Header;