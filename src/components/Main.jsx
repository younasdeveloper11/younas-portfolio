import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Aos from "aos";
import "aos/dist/aos.css";
import ProjectImage from "../assets/1040-800x800.jpg";

const Main = () => {
  useEffect(() => {
    Aos.init({ duration: 600, once: true });
  }, []);
  const navigate = useNavigate();
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-black w-full py-20 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Project Image */}
          <div data-aos="fade-right" className="flex justify-center animate-slideInLeft">
            {/** Image container with visible border to ensure area is present */}
            <div className="p-2 rounded-3xl border-2 border-cyan-600/30 bg-gray-900">
              <ImageWithFallback src={ProjectImage} alt="Featured Project" />
            </div>
          </div>

          {/* Project Description */}
          <div className="flex flex-col justify-center animate-slideInRight">
            <p className="text-cyan-400 font-bold text-lg mb-2 animate-slideInUp">Featured Project</p>
            <h2 className="md:text-4xl sm:text-3xl text-2xl font-bold py-4 text-white animate-slideInUp" style={{ animationDelay: '0.1s' }}>
              Online Bus Ticket & Reservation System
            </h2>
            <p className="text-gray-400 mb-6 leading-relaxed animate-slideInUp" style={{ animationDelay: '0.2s' }}>
              A comprehensive web application built with modern technologies including React, Node.js, MongoDB, and Tailwind CSS. This system allows users to search, book, and manage bus tickets with a seamless user experience.
            </p>
            <ul className="text-gray-400 mb-6 space-y-2">
              <li className="flex items-center gap-2 animate-slideInUp" style={{ animationDelay: '0.3s' }}>
                <span className="text-cyan-400 animate-pulse">✓</span> Responsive Design
              </li>
              <li className="flex items-center gap-2 animate-slideInUp" style={{ animationDelay: '0.4s' }}>
                <span className="text-cyan-400 animate-pulse">✓</span> Real-time Booking System
              </li>
              <li className="flex items-center gap-2 animate-slideInUp" style={{ animationDelay: '0.5s' }}>
                <span className="text-cyan-400 animate-pulse">✓</span> Secure Payment Integration
              </li>
            </ul>
            <button 
              onClick={() => navigate('/projects/event-website')}
              className="w-40 py-3 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 transform hover:scale-105 button-hover animate-slideInUp" 
              style={{ animationDelay: '0.6s' }}
            >
              View Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ImageWithFallback = ({ src, alt }) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [errored, setErrored] = useState(false);

  const onError = () => {
    setErrored(true);
  };

  return (
    <div className="max-w-sm md:max-w-md">
      {!errored ? (
        <img
          src={imgSrc}
          onError={onError}
          loading="lazy"
          className="max-w-full h-auto object-contain rounded-3xl border-4 border-cyan-400 shadow-xl shadow-cyan-500/20 transition-all duration-500 hover:scale-105 cursor-pointer block"
          alt={alt}
        />
      ) : (
        <div className="w-64 h-64 md:w-80 md:h-80 flex items-center justify-center rounded-3xl border-4 border-rose-400 bg-gray-800 text-gray-300">
          Image unavailable
        </div>
      )}
    </div>
  );
};

export default Main;
