import React, { useState } from 'react';
import { IoMenu } from "react-icons/io5";
import { RxCross2 } from 'react-icons/rx';
import { NavLink } from 'react-router-dom';
import { FaHome, FaUser, FaLaptopCode, FaFileAlt, FaEnvelope } from 'react-icons/fa';

const Navbar = () => {

  const [navbar, setNavbar] = useState(false);
  const IconChange = () => {
    setNavbar(!navbar);
  }

  const closeMobileMenu = () => {
    setNavbar(false);
  }

  const navLinkClass = ({ isActive }) => isActive ? "text-blue-400" : "text-white";

  return (
    <div className="w-full sticky top-0 z-50">
      {/* Top decorative border */}
      <div className="h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"></div>
      
      <nav className="bg-gradient-to-br from-gray-900 via-black to-gray-900 backdrop-blur-xl border-b border-cyan-500/20 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <NavLink 
              to="/" 
              className="group flex items-center gap-2 text-3xl font-bold hover:scale-105 transition-all duration-300"
            >
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent animate-slideInLeft">
                Portfolio
              </span>
              <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full group-hover:scale-150 transition-all duration-300"></div>
            </NavLink>

            {/* Desktop Navigation */}
            <ul className="md:flex hidden items-center gap-1 ml-auto">
              <li className="group relative">
                <NavLink 
                  to="/" 
                  className={({ isActive }) => `flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all duration-300 ${
                    isActive 
                      ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-cyan-300 font-semibold shadow-lg shadow-cyan-500/20" 
                      : "text-gray-300 hover:text-cyan-300"
                  } relative`}
                >
                  <FaHome size={16} />
                  <span>Home</span>
                </NavLink>
                <span className="absolute bottom-1 left-5 h-0.5 w-0 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 group-hover:w-10 group-[&.active]:w-10"></span>
              </li>

              <li className="w-0.5 h-6 bg-gradient-to-b from-transparent via-cyan-500/40 to-transparent mx-2"></li>

              <li className="group relative">
                <NavLink 
                  to="/about" 
                  className={({ isActive }) => `flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all duration-300 ${
                    isActive 
                      ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-cyan-300 font-semibold shadow-lg shadow-cyan-500/20" 
                      : "text-gray-300 hover:text-cyan-300"
                  } relative`}
                >
                  <FaUser size={16} />
                  <span>About</span>
                </NavLink>
                <span className="absolute bottom-1 left-5 h-0.5 w-0 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 group-hover:w-10 group-[&.active]:w-10"></span>
              </li>

              <li className="w-0.5 h-6 bg-gradient-to-b from-transparent via-cyan-500/40 to-transparent mx-2"></li>

              <li className="group relative">
                <NavLink 
                  to="/services" 
                  className={({ isActive }) => `flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all duration-300 ${
                    isActive 
                      ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-cyan-300 font-semibold shadow-lg shadow-cyan-500/20" 
                      : "text-gray-300 hover:text-cyan-300"
                  } relative`}
                >
                  <FaLaptopCode size={16} />
                  <span>Services</span>
                </NavLink>
                <span className="absolute bottom-1 left-5 h-0.5 w-0 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 group-hover:w-16 group-[&.active]:w-16"></span>
              </li>

              <li className="w-0.5 h-6 bg-gradient-to-b from-transparent via-cyan-500/40 to-transparent mx-2"></li>

              <li className="group relative">
                <NavLink 
                  to="/blog" 
                  className={({ isActive }) => `flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all duration-300 ${
                    isActive 
                      ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-cyan-300 font-semibold shadow-lg shadow-cyan-500/20" 
                      : "text-gray-300 hover:text-cyan-300"
                  } relative`}
                >
                  <FaFileAlt size={16} />
                  <span>Blog</span>
                </NavLink>
                <span className="absolute bottom-1 left-5 h-0.5 w-0 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 group-hover:w-8 group-[&.active]:w-8"></span>
              </li>

              <li className="w-0.5 h-6 bg-gradient-to-b from-transparent via-cyan-500/40 to-transparent mx-2"></li>

              <li className="group relative">
                <NavLink 
                  to="/contact" 
                  className={({ isActive }) => `flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all duration-300 ${
                    isActive 
                      ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-cyan-300 font-semibold shadow-lg shadow-cyan-500/20" 
                      : "text-gray-300 hover:text-cyan-300"
                  } relative`}
                >
                  <FaEnvelope size={16} />
                  <span>Contact</span>
                </NavLink>
                <span className="absolute bottom-1 left-5 h-0.5 w-0 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 group-hover:w-12 group-[&.active]:w-12"></span>
              </li>
            </ul>

            {/* Mobile Menu Button */}
            <div 
              onClick={IconChange} 
              className='md:hidden cursor-pointer text-cyan-400 hover:text-blue-400 transition-all duration-300 hover:scale-110 ml-auto'
            >
              {navbar ? <RxCross2 size={28} /> : <IoMenu size={28} />}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      <div className={`fixed top-0 left-0 h-screen w-[65%] bg-gradient-to-b from-gray-900 via-black to-gray-900 border-r border-cyan-500/20 shadow-2xl transition-all duration-500 md:hidden overflow-y-auto ${
        navbar ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-6">
          {/* Mobile Logo */}
          <h1 className='text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-8'>
            Portfolio
          </h1>

          {/* Mobile Links */}
          <ul className='space-y-3'>
            <li className="group">
              <NavLink 
                to="/" 
                onClick={closeMobileMenu} 
                className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-cyan-300 font-semibold shadow-lg shadow-cyan-500/20 border-l-4 border-cyan-400" 
                    : "text-gray-300 hover:text-cyan-300 hover:bg-cyan-400/5"
                }`}
              >
                <FaHome size={18} />
                <span>Home</span>
              </NavLink>
            </li>

            <li className="group">
              <NavLink 
                to="/about" 
                onClick={closeMobileMenu} 
                className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-cyan-300 font-semibold shadow-lg shadow-cyan-500/20 border-l-4 border-cyan-400" 
                    : "text-gray-300 hover:text-cyan-300 hover:bg-cyan-400/5"
                }`}
              >
                <FaUser size={18} />
                <span>About</span>
              </NavLink>
            </li>

            <li className="group">
              <NavLink 
                to="/services" 
                onClick={closeMobileMenu} 
                className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-cyan-300 font-semibold shadow-lg shadow-cyan-500/20 border-l-4 border-cyan-400" 
                    : "text-gray-300 hover:text-cyan-300 hover:bg-cyan-400/5"
                }`}
              >
                <FaLaptopCode size={18} />
                <span>Services</span>
              </NavLink>
            </li>

            <li className="group">
              <NavLink 
                to="/blog" 
                onClick={closeMobileMenu} 
                className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-cyan-300 font-semibold shadow-lg shadow-cyan-500/20 border-l-4 border-cyan-400" 
                    : "text-gray-300 hover:text-cyan-300 hover:bg-cyan-400/5"
                }`}
              >
                <FaFileAlt size={18} />
                <span>Blog</span>
              </NavLink>
            </li>

            <li className="group">
              <NavLink 
                to="/contact" 
                onClick={closeMobileMenu} 
                className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-cyan-300 font-semibold shadow-lg shadow-cyan-500/20 border-l-4 border-cyan-400" 
                    : "text-gray-300 hover:text-cyan-300 hover:bg-cyan-400/5"
                }`}
              >
                <FaEnvelope size={18} />
                <span>Contact</span>
              </NavLink>
            </li>
          </ul>

          {/* Mobile Footer */}
          <div className="mt-12 pt-6 border-t border-cyan-500/20">
            <p className="text-gray-500 text-sm text-center">
              © 2026 Younas Khan. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar