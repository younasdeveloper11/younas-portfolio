import React from "react";
import SubCard from "./SubCard";
import project1 from "../assets/1020-300x240.jpg";
import project2 from "../assets/1024-300x240.jpg";
import project3 from "../assets/1031-300x240.jpg";
import project4 from "../assets/1040-800x800.jpg";
import project5 from "../assets/1052-300x240.jpg";
import project6 from "../assets/1062-300x240.jpg";

const Card = () => {
  const projects = [
    { name: "E-commerce Website", price: "$1500", picture: project1 },
    { name: "Business Website", price: "$800", picture: project2 },
    { name: "Portfolio Website", price: "$600", picture: project3 },
    { name: "Event Website", price: "$900", picture: project4 },
    { name: "Personal Website", price: "$500", picture: project5 },
    { name: "Custom Web App", price: "$2000", picture: project6 },
  ];

  return (
    <div className="w-full py-20 px-4 bg-black min-h-screen overflow-hidden" id="projects">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-slideInDown">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 animate-pulse">Featured Projects</h2>
          <p className="text-gray-400 text-lg">Explore some of my recent work and portfolio pieces</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <SubCard
              key={index}
              name={project.name}
              price={project.price}
              picture={project.picture}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Card;
