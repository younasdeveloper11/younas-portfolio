import React from "react";
import Footer from "../components/Footer";
import aboutImg from "../assets/Screenshot 2025-05-23 031733.png";

const About = () => {
  const img = aboutImg;
  return (
    <>
      <div className="min-h-screen bg-black py-20 px-6 text-white overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl font-bold mb-12 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent animate-slideInDown">
            About Me
          </h1>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            
            {/* Left Column: Profile Image & Contact Info */}
            <div className="flex flex-col items-center gap-8 animate-slideInLeft">
              {/* Profile Image */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                <img
                  src={img}
                  alt="Younas Khan"
                  loading="lazy"
                  className="relative w-56 h-56 md:w-64 md:h-64 rounded-full object-cover border-4 border-cyan-400 shadow-xl hover:scale-105 transition-transform duration-300 cursor-pointer"
                />
              </div>

              {/* Contact Info (Moved beneath the picture) */}
              <div className="w-full bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-cyan-400/50 transition-all duration-300">
                <h2 className="text-xl font-bold mb-4 text-cyan-400">Get In Touch</h2>
                <div className="space-y-3">
                  <p className="text-gray-300 flex items-center gap-3 hover:text-cyan-400 transition-colors cursor-pointer">
                    <span className="text-cyan-400">📧</span>
                    <a href="mailto:younasjani9990@gmail.com" className="hover:underline">
                      younasjani9990@gmail.com
                    </a>
                  </p>
                  <p className="text-gray-300 flex items-center gap-3">
                    <span className="text-cyan-400">📍</span>
                    Mingora, Swat, KPK
                  </p>
                  <p className="text-gray-300 flex items-center gap-3 hover:text-cyan-400 transition-colors cursor-pointer">
                    <span className="text-cyan-400">🌐</span>
                    <a href="#" className="hover:underline">
                      Portfolio Website
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: About Text & Skills */}
            <div className="animate-slideInRight">
              <p className="text-lg leading-relaxed mb-6 text-gray-300 animate-slideInUp">
                Hello! I'm <span className="font-bold text-cyan-400">Younas Khan</span>, a passionate
                full-stack web developer with expertise in React.js, JavaScript, and modern web
                technologies. I specialize in transforming complex problems into simple, beautiful,
                and intuitive digital solutions.
              </p>
              <p className="text-lg leading-relaxed mb-8 text-gray-300 animate-slideInUp" style={{ animationDelay: '0.1s' }}>
                My journey in web development started with curiosity and evolved into a deep passion
                for building fast, clean, and user-friendly applications. I'm constantly exploring
                new tools and technologies to enhance my skills and deliver meaningful contributions
                to modern web ecosystems.
              </p>

              {/* Skills */}
              <div className="mb-8 animate-slideInUp" style={{ animationDelay: '0.2s' }}>
                <h2 className="text-2xl font-bold mb-4 text-cyan-400">Technical Skills</h2>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "React.js",
                    "JavaScript (ES6+)",
                    "HTML5 & CSS3",
                    "Tailwind CSS",
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "RESTful APIs",
                    "Git & GitHub",
                    "Firebase",
                    "Responsive Design",
                    "Problem Solving",
                  ].map((skill, index) => (
                    <div
                      key={index}
                      className="bg-gray-900 border border-cyan-400/30 rounded-lg p-3 text-center hover:border-cyan-400 hover:bg-cyan-400/10 transition-all button-hover"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <span className="text-gray-200">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default About;