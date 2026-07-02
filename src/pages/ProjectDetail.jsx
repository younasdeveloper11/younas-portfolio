import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import project1 from "../assets/1020-300x240.jpg";
import project2 from "../assets/1024-300x240.jpg";
import project3 from "../assets/1031-300x240.jpg";
import project4 from "../assets/1040-800x800.jpg";
import project5 from "../assets/1052-300x240.jpg";
import project6 from "../assets/1062-300x240.jpg";

const projects = [
  { id: "e-commerce-website", title: "E-commerce Website", price: "$1500", image: project1, description: "Full featured e-commerce website with cart, checkout, and admin dashboard." },
  { id: "business-website", title: "Business Website", price: "$800", image: project2, description: "Clean business website with contact forms and responsive layouts." },
  { id: "portfolio-website", title: "Portfolio Website", price: "$600", image: project3, description: "Personal portfolio showcasing projects and blog posts." },
  { id: "event-website", title: "Event Website", price: "$900", image: project4, description: "Event website with ticketing and schedule pages." },
  { id: "personal-website", title: "Personal Website", price: "$500", image: project5, description: "Simple personal website with about and contact sections." },
  { id: "custom-web-app", title: "Custom Web App", price: "$2000", image: project6, description: "Custom web applications tailored to business requirements." },
];

const ProjectDetail = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
          <button onClick={() => navigate(-1)} className="px-4 py-2 bg-cyan-400 text-black rounded">Go Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate(-1)} className="text-cyan-400 mb-6">← Back</button>
        <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
        <img src={project.image} alt={project.title} className="w-full rounded-lg mb-6 object-cover" />
        <p className="text-gray-300 mb-4">{project.description}</p>
        <p className="text-gray-400 font-semibold">Starting price: {project.price}</p>
      </div>
    </div>
  );
};

export default ProjectDetail;
