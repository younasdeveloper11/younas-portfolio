import React from "react";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight } from "lucide-react";
import blog1 from "../assets/1003-480x240.jpg";
import blog2 from "../assets/1010-480x240.jpg";
import blog3 from "../assets/1025-480x240.jpg";

const blogs = [
  {
    id: "react-best-practices",
    title: "React Best Practices in 2026",
    excerpt: "Learn the latest React best practices including hooks, performance optimization, and state management techniques.",
    author: "Younas Khan",
    date: "June 16, 2026",
    image: blog1,
  },
  {
    id: "nodejs-api-development",
    title: "Building Scalable Node.js APIs",
    excerpt: "Master the art of building scalable and performant REST APIs using Node.js and Express.js.",
    author: "Younas Khan",
    date: "June 14, 2026",
    image: blog2,
  },
  {
    id: "mongodb-optimization",
    title: "MongoDB Performance Optimization Tips",
    excerpt: "Discover essential tips and tricks to optimize your MongoDB queries and improve database performance.",
    author: "Younas Khan",
    date: "June 12, 2026",
    image: blog3,
  },
];

const HomeBlogPreview = () => {
  return (
    <section className="w-full py-20 px-4 bg-black overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-slideInDown">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Latest Blog Insights
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Quick previews of the latest blog posts. Click any detail button to read the full article.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <div
              key={blog.id}
              className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden hover:border-cyan-400 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/20 hover:-translate-y-2 animate-slideInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden bg-gray-800">
                <img
                  src={blog.image}
                  alt={blog.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">
                  {blog.title}
                </h3>
                <p className="text-gray-400 text-sm mb-5 line-clamp-3">
                  {blog.excerpt}
                </p>
                <div className="mb-5 text-gray-500 text-sm space-y-2">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{blog.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{blog.date}</span>
                  </div>
                </div>
                <Link
                  to={`/blog/${blog.id}`}
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold hover:scale-105 transform transition-all duration-300"
                >
                  View Details <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeBlogPreview;
