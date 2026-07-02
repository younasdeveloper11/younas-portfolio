import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import { Code, Smartphone, PenTool, Server, Zap, Database } from "lucide-react";

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  const services = {
    frontend: {
      title: "Frontend Development",
      description: "Building beautiful, responsive, and interactive user interfaces",
      icon: <Code className="w-16 h-16 text-blue-400" />,
      details: [
        "React.js & Modern JavaScript",
        "Responsive Design (Mobile-First)",
        "CSS3 & Tailwind CSS",
        "State Management (Context, Redux)",
        "API Integration",
        "Performance Optimization",
      ],
      technologies: ["React", "JavaScript (ES6+)", "Tailwind CSS", "HTML5", "Vite"],
      price: "$500-1000",
    },
    backend: {
      title: "Backend Development",
      description: "Secure, scalable, and efficient server-side solutions",
      icon: <Server className="w-16 h-16 text-green-400" />,
      details: [
        "Node.js & Express.js",
        "RESTful API Development",
        "Database Design & Optimization",
        "Authentication & Authorization",
        "Server-side Validation",
        "Error Handling & Logging",
      ],
      technologies: ["Node.js", "Express.js", "MongoDB", "REST APIs", "JWT"],
      price: "$800-1500",
    },
    fullstack: {
      title: "Full-Stack Web Development",
      description: "End-to-end web application development with modern best practices",
      icon: <Zap className="w-16 h-16 text-yellow-400" />,
      details: [
        "Complete Web Applications",
        "MERN Stack Development",
        "Database & Server Setup",
        "Frontend & Backend Integration",
        "Deployment & Hosting",
        "Maintenance & Support",
      ],
      technologies: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
      price: "$1500-3000",
    },
    database: {
      title: "Database Design",
      description: "Designing and optimizing databases for optimal performance",
      icon: <Database className="w-16 h-16 text-purple-400" />,
      details: [
        "Schema Design",
        "MongoDB & SQL Databases",
        "Query Optimization",
        "Indexing Strategies",
        "Data Security",
        "Backup & Recovery",
      ],
      technologies: ["MongoDB", "SQL", "MySQL", "PostgreSQL", "Firebase"],
      price: "$300-800",
    },
    uiux: {
      title: "UI/UX Design",
      description: "Creating user-friendly and visually appealing interfaces",
      icon: <PenTool className="w-16 h-16 text-pink-400" />,
      details: [
        "User Research & Analysis",
        "Wireframing & Prototyping",
        "Visual Design",
        "User Testing",
        "Accessibility Standards",
        "Design Systems",
      ],
      technologies: ["Figma", "Adobe XD", "Tailwind CSS", "Component Libraries"],
      price: "$400-800",
    },
    api: {
      title: "API Development",
      description: "Building robust and scalable REST and GraphQL APIs",
      icon: <Smartphone className="w-16 h-16 text-red-400" />,
      details: [
        "REST API Design",
        "GraphQL Implementation",
        "API Documentation",
        "Rate Limiting",
        "Versioning Strategy",
        "Testing & Debugging",
      ],
      technologies: ["Express.js", "REST", "GraphQL", "Postman", "JWT Auth"],
      price: "$600-1200",
    },
  };

  const service = services[serviceId];

  if (!service) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
        <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
        <button
          onClick={() => navigate("/services")}
          className="px-8 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 transform hover:scale-105"
        >
          Back to Services
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-black text-white py-20 px-6 overflow-hidden">
        {/* Header */}
        <div className="max-w-5xl mx-auto mb-16 animate-slideInDown">
          <button
            onClick={() => navigate("/services")}
            className="text-cyan-400 hover:text-blue-400 mb-8 transition-colors flex items-center gap-2"
          >
            ← Back to Services
          </button>
          <div className="flex items-center gap-6 mb-8">
            {service.icon}
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              {service.title}
            </h1>
          </div>
          <p className="text-xl text-gray-300">{service.description}</p>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Left Column */}
          <div className="animate-slideInLeft">
            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-cyan-400">Key Features</h2>
              <ul className="space-y-4">
                {service.details.map((detail, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-gray-300 hover:text-cyan-300 transition-colors animate-slideInUp"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-cyan-400/50 transition-all animate-slideInUp" style={{ animationDelay: '0.6s' }}>
              <h3 className="text-2xl font-bold text-cyan-400 mb-4">Pricing</h3>
              <p className="text-3xl font-bold text-white mb-4">{service.price}</p>
              <button 
                onClick={() => navigate("/contact")}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 transform hover:scale-105"
              >
                Get Started
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div className="animate-slideInRight">
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
              <h2 className="text-3xl font-bold mb-6 text-cyan-400">Technologies</h2>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {service.technologies.map((tech, index) => (
                  <div
                    key={index}
                    className="bg-gray-800 border border-gray-700 rounded-lg p-4 text-center hover:border-cyan-400 transition-all hover:shadow-lg hover:shadow-cyan-400/20 animate-slideInUp"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <p className="text-gray-200 font-semibold">{tech}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gray-800 border border-cyan-400/30 rounded-lg p-6">
                <h3 className="text-lg font-bold text-cyan-400 mb-3">Why Choose Me?</h3>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>✓ 3+ years of experience</li>
                  <li>✓ Quality & on-time delivery</li>
                  <li>✓ Full project support</li>
                  <li>✓ Post-launch maintenance</li>
                  <li>✓ Best coding practices</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="max-w-5xl mx-auto mt-20 text-center animate-slideInUp">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and find the best solution for your needs.
          </p>
          <button 
            onClick={() => navigate("/contact")}
            className="px-8 py-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 transform hover:scale-105 text-lg"
          >
            Contact Me Today
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ServiceDetail;
