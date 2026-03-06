import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaPhoneAlt, FaChevronDown, FaBars, FaTimes } from "react-icons/fa";
import logo from "../pics/logoCreator_imagetologo.jpg.jpeg";

function Navbar() {
  const [open, setOpen] = useState(false); // For dropdown menu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // For hamburger menu

  const specialities = [
    "Dermatologist",
    "Gynecologist",
    "Urologist",
    "Gastroenterologist",
    "Neurologist",
    "ENT Specialist",
    "Psychiatrist",
    "Pediatrician",
    "Dentist",
  ];

  return (
    <div className="bg-white shadow-sm border-b relative z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo and Name on Left */}
        <div className="flex items-center gap-3 ml-0">
          <Link to="/">

           <img
            src={logo}
            alt="Logo"
            className="w-20 h-20 object-contain"
          />
          
          </Link>
         
          <span className="text-2xl font-bold text-blue-900">APNA DOCTOR</span>
        </div>

        {/* Hamburger Menu for Mobile */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-blue-900"
          >
            {isMobileMenuOpen ? (
              <FaTimes className="text-2xl" />
            ) : (
              <FaBars className="text-2xl" />
            )}
          </button>
        </div>

        {/* Center Menu (Navigation links) */}
        <div className={`hidden md:flex items-center gap-8 text-gray-700 font-medium flex-grow justify-center`}>
          {/* Doctors Dropdown */}
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 hover:text-blue-700"
            >
              Doctors
              <FaChevronDown
                className={`text-xs transition-transform duration-200 ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>

            {open && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-xl rounded-lg p-4 z-50">
                <p className="text-blue-700 font-semibold mb-3">
                  Find doctor by speciality
                </p>

                {specialities.map((item, index) => (
                  <Link
                    key={index}
                    to="/doctors"
                    className="block py-1 hover:text-blue-600"
                    onClick={() => setOpen(false)}
                  >
                    {item}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/labs">Labs & Diagnostics</Link>
          <Link to="/surgeries">Surgeries</Link>
          <Link to="/blog">Health Blog</Link>
        </div>

        {/* Right Side (Buttons and Phone) */}
        <div className="hidden md:flex items-center gap-4 w-1/3 justify-end">
          {/* Phone Number */}
          <div className="flex items-center gap-2 border border-blue-600 px-4 py-2 rounded-lg text-blue-700">
            <FaPhoneAlt />
            <span>021 38140600</span>
          </div>

          {/* Join as Doctor Button */}
          <Link to="/dlog">
            <button className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600">
              Join as Doctor
            </button>
          </Link>

          {/* Login/SignUp Button */}
          <Link to="/user">
            <button className="bg-blue-900 text-white px-5 py-2 rounded-lg hover:bg-blue-800">
              Login/SignUp
            </button>
          </Link>
        </div>

      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden ${isMobileMenuOpen ? "block" : "hidden"} bg-white absolute top-0 left-0 w-full shadow-md py-4`}
      >
        <div className="flex flex-col items-center gap-4">
          <Link to="/labs" className="text-gray-700">Labs & Diagnostics</Link>
          <Link to="/surgeries" className="text-gray-700">Surgeries</Link>
          <Link to="/blog" className="text-gray-700">Health Blog</Link>
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 text-gray-700"
            >
              Doctors
              <FaChevronDown
                className={`text-xs transition-transform duration-200 ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>
            {open && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-xl rounded-lg p-4 z-50">
                <p className="text-blue-700 font-semibold mb-3">
                  Find doctor by speciality
                </p>
                {specialities.map((item, index) => (
                  <Link
                    key={index}
                    to="/doctors"
                    className="block py-1 hover:text-blue-600"
                    onClick={() => setOpen(false)}
                  >
                    {item}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link to="/user">
            <button className="bg-blue-900 text-white px-5 py-2 rounded-lg hover:bg-blue-800">
              Login/SignUp
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Navbar;