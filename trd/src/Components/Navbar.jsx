import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const activeLink = "text-yellow-400 border-b-2 border-yellow-400";

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white shadow-lg px-6 py-4 flex justify-between items-center z-50 border-b border-yellow-400">
        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl font-extrabold tracking-wide text-yellow-400"
        >
          Dollar Keeper
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6 text-lg">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition duration-300 hover:text-yellow-400 ${
                isActive ? activeLink : "text-white"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/courses"
            className={({ isActive }) =>
              `transition duration-300 hover:text-yellow-400 ${
                isActive ? activeLink : "text-white"
              }`
            }
          >
            Courses
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `transition duration-300 hover:text-yellow-400 ${
                isActive ? activeLink : "text-white"
              }`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `transition duration-300 hover:text-yellow-400 ${
                isActive ? activeLink : "text-white"
              }`
            }
          >
            Contact
          </NavLink>

          {/* Login Button */}
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `px-4 py-1 border rounded-lg transition duration-300 ${
                isActive
                  ? "bg-yellow-400 text-black border-yellow-400"
                  : "bg-transparent border-yellow-400 text-white hover:bg-yellow-400 hover:text-black"
              }`
            }
          >
            Login
          </NavLink>

          {/* Signup Button */}
          <NavLink
            to="/signup"
            className={({ isActive }) =>
              `px-4 py-1 rounded-lg transition duration-300 border ${
                isActive
                  ? "bg-yellow-400 text-white border-yellow-400" // active text white
                  : "bg-yellow-400 text-black hover:bg-yellow-300" // inactive text black
              }`
            }
          >
            Signup
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-yellow-400 text-2xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖" : "☰"}
        </button>

        {/* Mobile Menu Dropdown */}
        <div
          className={`absolute top-16 left-0 w-full bg-black bg-opacity-95 flex flex-col items-center space-y-4 py-6 md:hidden transform transition-all duration-500 ease-in-out ${
            isOpen
              ? "opacity-100 translate-y-0 visible"
              : "opacity-0 -translate-y-10 invisible"
          }`}
        >
          <NavLink
            to="/"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `transition duration-300 hover:text-yellow-400 ${
                isActive ? activeLink : "text-white"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/courses"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `transition duration-300 hover:text-yellow-400 ${
                isActive ? activeLink : "text-white"
              }`
            }
          >
            Courses
          </NavLink>
          <NavLink
            to="/about"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `transition duration-300 hover:text-yellow-400 ${
                isActive ? activeLink : "text-white"
              }`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `transition duration-300 hover:text-yellow-400 ${
                isActive ? activeLink : "text-white"
              }`
            }
          >
            Contact
          </NavLink>

          {/* Login Button */}
          <NavLink
            to="/login"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `px-4 py-1 border rounded-lg transition duration-300 ${
                isActive
                  ? "bg-yellow-400 text-black border-yellow-400"
                  : "bg-transparent border-yellow-400 text-white hover:bg-yellow-400 hover:text-black"
              }`
            }
          >
            Login
          </NavLink>

          {/* Signup Button */}
          <NavLink
            to="/signup"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `px-4 py-1 rounded-lg transition duration-300 border ${
                isActive
                  ? "bg-yellow-400 text-white border-yellow-400"
                  : "bg-yellow-400 text-black hover:bg-yellow-300"
              }`
            }
          >
            Signup
          </NavLink>
        </div>
      </nav>

      {/* Page padding to prevent navbar overlap */}
      <div className="pt-14"></div>
    </>
  );
};

export default Navbar;
