import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import { Code, Smartphone, PenTool, Server, Zap, Database } from "lucide-react";

const services = [
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Building responsive and beautiful web interfaces with React, Tailwind CSS, and modern JavaScript.",
    icon: <Code className="w-12 h-12 text-blue-400" />,
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Creating secure, scalable backend systems with Node.js, Express, and database management.",
    icon: <Server className="w-12 h-12 text-green-400" />,
  },
  {
    id: "fullstack",
    title: "Full-Stack Web Development",
    description: "End-to-end web application development using MERN stack with modern best practices.",
    icon: <Zap className="w-12 h-12 text-yellow-400" />,
  },
  {
    id: "database",
    title: "Database Design",
    description: "Designing and optimizing databases with MongoDB and SQL for optimal performance.",
    icon: <Database className="w-12 h-12 text-purple-400" />,
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    description: "Creating user-friendly and visually appealing interfaces for web applications.",
    icon: <PenTool className="w-12 h-12 text-pink-400" />,
  },
  {
    id: "api",
    title: "API Development",
    description: "Building RESTful APIs and implementing real-time communication for modern applications.",
    icon: <Smartphone className="w-12 h-12 text-red-400" />,
  },
];

const Services = () => {
  const navigate = useNavigate();

  return (
    <>
      <section className="py-20 px-4 bg-black min-h-screen overflow-hidden" id="services">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-slideInDown">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 animate-pulse">My Services</h2>
            <p className="text-gray-400 text-lg">Comprehensive web development solutions tailored to your needs</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                onClick={() => navigate(`/services/${service.id}`)}
                className="bg-gray-900 border border-gray-800 rounded-xl p-8 transition-all duration-300 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-y-2 animate-slideInUp button-hover cursor-pointer group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-6 p-3 inline-block bg-gray-800 rounded-lg group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-blue-500 transition-all duration-300">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-cyan-400 transition-colors">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">{service.description}</p>
                <div className="mt-4 inline-block text-cyan-400 group-hover:text-blue-400 transition-colors font-semibold">
                  Learn More →
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Services;
