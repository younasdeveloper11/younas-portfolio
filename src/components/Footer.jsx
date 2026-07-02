import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 border-t border-gray-800 text-gray-300 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div className="animate-slideInUp">
            <h3 className="text-2xl font-bold text-cyan-400 mb-4 hover:text-blue-400 transition-colors">Younas Khan</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Full-stack web developer passionate about creating beautiful, responsive, and functional web applications using modern technologies.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition transform hover:scale-110 button-hover">
                <FaGithub size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition transform hover:scale-110 button-hover">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition transform hover:scale-110 button-hover">
                <FaTwitter size={20} />
              </a>
              <a href="mailto:younasjani9990@gmail.com" className="text-gray-400 hover:text-cyan-400 transition transform hover:scale-110 button-hover">
                <FaEnvelope size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-slideInUp" style={{ animationDelay: '0.1s' }}>
            <h4 className="text-xl font-bold text-cyan-400 mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <NavLink to="/" className="text-gray-400 hover:text-cyan-400 transition smooth-transition">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className="text-gray-400 hover:text-cyan-400 transition smooth-transition">
                  About Me
                </NavLink>
              </li>
              <li>
                <NavLink to="/services" className="text-gray-400 hover:text-cyan-400 transition smooth-transition">
                  Services
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="text-gray-400 hover:text-cyan-400 transition smooth-transition">
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="animate-slideInUp" style={{ animationDelay: '0.2s' }}>
            <h4 className="text-xl font-bold text-cyan-400 mb-6">Services</h4>
            <ul className="space-y-3">
              <li className="text-gray-400 hover:text-cyan-400 transition cursor-pointer">
                <NavLink to="/services/frontend">Frontend Development</NavLink>
              </li>
              <li className="text-gray-400 hover:text-cyan-400 transition cursor-pointer">
                <NavLink to="/services/backend">Backend Development</NavLink>
              </li>
              <li className="text-gray-400 hover:text-cyan-400 transition cursor-pointer">
                <NavLink to="/services/fullstack">Full-Stack Solutions</NavLink>
              </li>
              <li className="text-gray-400 hover:text-cyan-400 transition cursor-pointer">
                <NavLink to="/services/api">API Development</NavLink>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8 animate-slideInUp" style={{ animationDelay: '0.3s' }}>
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              © {currentYear} Younas Khan. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <NavLink to="/privacy" className="text-gray-500 hover:text-cyan-400 text-sm transition smooth-transition">
                Privacy Policy
              </NavLink>
              <NavLink to="/terms" className="text-gray-500 hover:text-cyan-400 text-sm transition smooth-transition">
                Terms of Service
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;