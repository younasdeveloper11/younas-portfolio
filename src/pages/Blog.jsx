import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import { FileText, Calendar, User, ArrowRight } from "lucide-react";
import blog1 from "../assets/1003-480x240.jpg";
import blog2 from "../assets/1010-480x240.jpg";
import blog3 from "../assets/1025-480x240.jpg";
import blog4 from "../assets/1035-480x240.jpg";
import blog5 from "../assets/1050-480x240.jpg";
import blog6 from "../assets/1069-480x240.jpg";

const Blog = () => {
  const navigate = useNavigate();

  const blogs = [
    {
      id: "react-best-practices",
      title: "React Best Practices in 2026",
      author: "Younas Khan",
      date: "June 16, 2026",
      category: "React",
      excerpt: "Learn the latest React best practices including hooks, performance optimization, and state management techniques.",
      content: "React has evolved significantly over the years. In this comprehensive guide, we'll explore the best practices for writing efficient, maintainable React code. Topics include: proper use of hooks, avoiding common pitfalls, performance optimization through memoization, and advanced patterns like compound components.",
      image: blog1,
      readTime: "8 min read"
    },
    {
      id: "nodejs-api-development",
      title: "Building Scalable Node.js APIs",
      author: "Younas Khan",
      date: "June 14, 2026",
      category: "Node.js",
      excerpt: "Master the art of building scalable and performant REST APIs using Node.js and Express.js.",
      content: "Building a scalable API requires careful planning and implementation. This guide covers: setting up Express.js properly, implementing middleware, error handling strategies, authentication with JWT, database optimization, and deployment best practices.",
      image: blog2,
      readTime: "10 min read"
    },
    {
      id: "mongodb-optimization",
      title: "MongoDB Performance Optimization Tips",
      author: "Younas Khan",
      date: "June 12, 2026",
      category: "Database",
      excerpt: "Discover essential tips and tricks to optimize your MongoDB queries and improve database performance.",
      content: "MongoDB is powerful, but without proper optimization, it can become slow. This article covers: index creation and strategies, query optimization, aggregation pipeline performance, schema design patterns, and monitoring tools for identifying bottlenecks.",
      image: blog3,
      readTime: "7 min read"
    },
    {
      id: "full-stack-development",
      title: "Full-Stack Development with MERN",
      author: "Younas Khan",
      date: "June 10, 2026",
      category: "Full-Stack",
      excerpt: "Complete guide to building modern full-stack applications using MongoDB, Express, React, and Node.js.",
      content: "The MERN stack is one of the most popular choices for modern web development. This comprehensive guide walks through: setting up the development environment, building RESTful APIs, connecting frontend to backend, handling state management, authentication flows, and deployment strategies.",
      image: blog4,
      readTime: "12 min read"
    },
    {
      id: "web-performance",
      title: "Improving Web Performance Metrics",
      author: "Younas Khan",
      date: "June 8, 2026",
      category: "Performance",
      excerpt: "Learn how to improve Core Web Vitals and overall website performance for better user experience.",
      content: "Performance is critical for user satisfaction and SEO rankings. This guide covers: understanding Core Web Vitals, image optimization, code splitting, lazy loading, caching strategies, CDN usage, and performance monitoring tools.",
      image: blog5,
      readTime: "9 min read"
    },
    {
      id: "web-security",
      title: "Essential Web Security Best Practices",
      author: "Younas Khan",
      date: "June 6, 2026",
      category: "Security",
      excerpt: "Protect your web applications from common vulnerabilities with these security best practices.",
      content: "Security should never be an afterthought. This article covers: HTTPS implementation, CSRF protection, XSS prevention, SQL injection prevention, secure password handling, environment variables management, and security headers configuration.",
      image: blog6,
      readTime: "11 min read"
    }
  ];

  return (
    <>
      <div className="min-h-screen bg-black py-20 px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-slideInDown">
            <h1 className="text-5xl font-bold text-white mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Blog & Articles
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Insights, tutorials, and thoughts on web development, programming, and technology
            </p>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog, index) => (
              <div
                key={blog.id}
                className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden hover:border-cyan-400 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/20 hover:-translate-y-2 animate-slideInUp group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Blog Image */}
                <div className="relative h-48 overflow-hidden bg-gray-800">
                  <img 
                    src={blog.image} 
                    alt={blog.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 cursor-pointer"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-cyan-400 text-black text-xs font-bold rounded-full">
                      {blog.category}
                    </span>
                  </div>
                </div>

                {/* Blog Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {blog.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {blog.excerpt}
                  </p>

                  {/* Meta Info */}
                  <div className="space-y-2 mb-4 text-gray-500 text-sm">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>{blog.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{blog.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      <span>{blog.readTime}</span>
                    </div>
                  </div>

                  {/* Read More Button */}
                  <button
                    onClick={() => navigate(`/blog/${blog.id}`)}
                    className="w-full py-2 px-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 button-hover"
                  >
                    Read More <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Blog;
