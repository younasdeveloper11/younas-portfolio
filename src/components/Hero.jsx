import React from "react";
import { ReactTyped } from "react-typed";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="text-white bg-black min-h-screen flex items-center justify-center overflow-hidden">
      <div className="max-w-4xl w-full text-center mx-auto px-6 py-20 animate-fadeIn">
        <p className="text-sky-400 font-bold text-lg mb-4 font-serif tracking-wide animate-slideInDown">Hello, I am</p>
        <div className="mb-6 animate-slideInUp">
          <h1 className="md:text-7xl sm:text-5xl text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent animate-pulse">
            Younas Khan
          </h1>
        </div>
        <div className="flex justify-center items-center flex-wrap gap-2 mb-8 animate-slideInUp" style={{ animationDelay: '0.2s' }}>
          <p className="md:text-2xl sm:text-xl text-lg font-semibold text-gray-300">
            A Professional
          </p>
          <ReactTyped
            className="md:text-2xl sm:text-xl text-lg font-semibold text-cyan-400 animate-pulse"
            strings={[
              "JavaScript Developer",
              "React Developer",
              "Full-Stack Developer",
              "Web Developer",
              "Backend Developer",
              "UI/UX Developer",
            ]}
            typeSpeed={80}
            backSpeed={60}
            loop
          />
        </div>
        <p className="md:text-lg sm:text-base text-base font-normal text-gray-400 leading-relaxed mb-8 max-w-2xl mx-auto animate-slideInUp" style={{ animationDelay: '0.4s' }}>
          I'm a passionate full-stack web developer specializing in creating responsive, modern, and user-friendly websites. With expertise in MERN stack, I bring ideas to life with clean code and beautiful designs.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slideInUp" style={{ animationDelay: '0.6s' }}>
          <button 
            onClick={() => scrollToSection('projects')}
            className="px-8 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105 button-hover">
            View My Work
          </button>
          <button 
            onClick={() => navigate('/contact')}
            className="px-8 py-3 border-2 border-cyan-400 text-cyan-400 font-bold rounded-lg hover:bg-cyan-400 hover:text-black transition-all duration-300 button-hover">
            Get In Touch
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
