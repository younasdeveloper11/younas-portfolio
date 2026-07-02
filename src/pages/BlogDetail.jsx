import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import { Calendar, User, FileText, ArrowLeft, Share2 } from "lucide-react";
import blog1 from "../assets/1003-480x240.jpg";
import blog2 from "../assets/1010-480x240.jpg";
import blog3 from "../assets/1025-480x240.jpg";
import blog4 from "../assets/1035-480x240.jpg";
import blog5 from "../assets/1050-480x240.jpg";
import blog6 from "../assets/1069-480x240.jpg";

const BlogDetail = () => {
  const { blogId } = useParams();
  const navigate = useNavigate();

  const blogs = {
    "react-best-practices": {
      title: "React Best Practices in 2026",
      author: "Younas Khan",
      date: "June 16, 2026",
      category: "React",
      readTime: "8 min read",
      image: blog1,
      content: `React has evolved significantly over the years. In this comprehensive guide, we'll explore the best practices for writing efficient, maintainable React code.

## Why React Best Practices Matter

React is one of the most popular JavaScript libraries for building user interfaces. However, without following best practices, your code can become difficult to maintain, test, and scale.

## Key Topics Covered

### 1. Proper Use of Hooks
Hooks have revolutionized how we write React components. The most important hooks include:
- useState for state management
- useEffect for side effects
- useContext for context API
- useReducer for complex state logic
- Custom hooks for reusable logic

### 2. Performance Optimization
Performance is crucial for user experience. Key strategies include:
- React.memo for preventing unnecessary re-renders
- useMemo for memoizing expensive computations
- useCallback for stable function references
- Code splitting and lazy loading

### 3. State Management Best Practices
Proper state management keeps your application maintainable:
- Keep state as close as needed
- Use Context API for global state
- Consider Redux or Zustand for complex applications
- Normalize your state shape

### 4. Component Architecture
Well-structured components lead to better code:
- Single Responsibility Principle
- Composition over inheritance
- Compound components pattern
- Container and presentational components

## Conclusion

Following these best practices will help you write more efficient, maintainable, and scalable React applications. Keep learning and stay updated with the React ecosystem!`
    },
    "nodejs-api-development": {
      title: "Building Scalable Node.js APIs",
      author: "Younas Khan",
      date: "June 14, 2026",
      category: "Node.js",
      readTime: "10 min read",
      image: blog2,
      content: `Building a scalable API requires careful planning and implementation. This guide covers essential techniques and patterns.

## Introduction to Node.js APIs

Node.js has become the go-to choice for building fast, scalable network applications. Its event-driven, non-blocking I/O model makes it ideal for data-intensive real-time applications.

## Core Components

### Express.js Setup
Express.js is the most popular Node.js framework:
- Basic server setup
- Routing and middleware
- Error handling
- Request validation

### Authentication & Security
Securing your API is paramount:
- JWT (JSON Web Tokens) authentication
- Password hashing with bcrypt
- CORS configuration
- Rate limiting

### Database Integration
Connecting to databases efficiently:
- Connection pooling
- Query optimization
- Transaction handling
- Migration strategies

### Error Handling
Proper error handling improves reliability:
- Try-catch blocks
- Custom error classes
- Error logging
- Graceful degradation

## Performance Optimization

### Caching Strategies
Reduce database load with caching:
- In-memory caching with Redis
- HTTP caching headers
- Browser caching

### Load Balancing
Scale your application:
- Clustering
- Reverse proxying with Nginx
- Containerization with Docker

## Deployment Best Practices
- Environment configuration
- Health checks
- Graceful shutdown
- Monitoring and logging

## Conclusion

Building scalable Node.js APIs requires attention to security, performance, and maintainability. Implement these practices to ensure your APIs can handle growth.`
    },
    "mongodb-optimization": {
      title: "MongoDB Performance Optimization Tips",
      author: "Younas Khan",
      date: "June 12, 2026",
      category: "Database",
      readTime: "7 min read",
      image: blog3,
      content: `MongoDB is powerful, but without proper optimization, it can become slow. This article covers essential optimization techniques.

## Understanding MongoDB Performance

MongoDB's flexibility comes with the responsibility of proper configuration and usage patterns.

## Index Strategies

Indexing is crucial for performance:
- Single field indexes
- Compound indexes
- Text indexes for search
- TTL indexes for auto-deletion

## Query Optimization

Write efficient queries:
- Explain plans for query analysis
- Projection to limit fields
- Filtering early in the pipeline
- Avoiding N+1 queries

## Aggregation Pipeline

The aggregation framework is powerful:
- Stage ordering matters
- Use $match early
- Avoid large $lookup operations
- Pipeline optimization techniques

## Schema Design Patterns

Good schema design improves performance:
- Document structure
- Embedding vs. referencing
- Denormalization strategies
- Indexing strategy alignment

## Monitoring & Profiling

Track performance metrics:
- MongoDB Compass for visualization
- Database profiler
- Slow query logs
- Atlas monitoring

## Conclusion

MongoDB performance optimization requires understanding indexes, query patterns, and proper schema design. Regular monitoring ensures continued optimal performance.`
    },
    "full-stack-development": {
      title: "Full-Stack Development with MERN",
      author: "Younas Khan",
      date: "June 10, 2026",
      category: "Full-Stack",
      readTime: "12 min read",
      image: blog4,
      content: `The MERN stack is one of the most popular choices for modern web development. This comprehensive guide walks through building complete applications.

## What is the MERN Stack?

MERN stands for:
- **M**ongoDB: NoSQL database
- **E**xpress.js: Backend framework
- **R**eact: Frontend library
- **N**ode.js: JavaScript runtime

## Setting Up Your Project

### Backend Setup
- Initialize Node.js project
- Install Express and dependencies
- Create folder structure
- Set up environment variables

### Frontend Setup
- Create React app with Vite
- Install required packages
- Configure Tailwind CSS
- Set up routing

## Building REST APIs

### Endpoints Structure
- User endpoints
- Product endpoints
- Order endpoints
- Authorization endpoints

### Database Models
- User schema
- Product schema
- Order schema
- Relations management

## Frontend Implementation

### State Management
- React Context API
- Custom hooks
- Global state
- Local state

### Component Structure
- Page components
- Reusable components
- Form components
- Navigation

## Authentication Flow

### JWT Implementation
- Token generation
- Token storage
- Token validation
- Refresh tokens

### User Flow
- Password reset
- Profile management

## Deployment

### Backend Deployment
- Heroku, Railway, or Render
- Environment configuration
- Database hosting
- API documentation

### Frontend Deployment
- Vercel or Netlify
- Build optimization
- Environment variables
- Performance monitoring

## Conclusion

Building with the MERN stack provides a modern, efficient way to create full-stack applications. Practice these patterns and continue learning!`
    },
    "web-performance": {
      title: "Improving Web Performance Metrics",
      author: "Younas Khan",
      date: "June 8, 2026",
      category: "Performance",
      readTime: "9 min read",
      image: blog5,
      content: `Performance is critical for user satisfaction and SEO rankings. This guide covers improving Core Web Vitals and overall website performance.

## Understanding Core Web Vitals

Google's Core Web Vitals measure user experience:
- **LCP** (Largest Contentful Paint): Loading performance
- **FID** (First Input Delay): Interactivity
- **CLS** (Cumulative Layout Shift): Visual stability

## Image Optimization

Images often consume the most bandwidth:
- Format selection (WebP, AVIF)
- Responsive images with srcset
- Lazy loading with intersection observer
- CDN delivery

## Code Optimization

Reduce JavaScript and CSS:
- Code splitting
- Tree shaking
- Minification
- Compression

## Caching Strategies

Effective caching improves load times:
- Browser caching
- Service workers
- Cache busting
- CDN caching

## Monitoring Tools

Track your performance:
- Google Lighthouse
- Web Vitals library
- Chrome DevTools
- Real User Monitoring (RUM)

## Performance Checklist

- [ ] Optimize images
- [ ] Minify CSS/JS
- [ ] Enable compression
- [ ] Use CDN
- [ ] Implement caching
- [ ] Lazy load content
- [ ] Reduce third-party scripts
- [ ] Monitor metrics

## Conclusion

Web performance optimization is an ongoing process. Regular monitoring and optimization ensure your site remains fast and user-friendly.`
    },
    "web-security": {
      title: "Essential Web Security Best Practices",
      author: "Younas Khan",
      date: "June 6, 2026",
      category: "Security",
      readTime: "11 min read",
      image: blog6,
      content: `Security should never be an afterthought. This article covers essential web security practices to protect your applications.

## HTTPS Implementation

Always use HTTPS:
- SSL/TLS certificates
- Certificate management
- Mixed content prevention
- HSTS headers

## Common Vulnerabilities

### Cross-Site Scripting (XSS)
Prevent code injection:
- Input validation
- Output encoding
- Content Security Policy
- Escaping user input

### Cross-Site Request Forgery (CSRF)
Protect against unauthorized actions:
- CSRF tokens
- SameSite cookies
- Origin checking

### SQL Injection
Secure database queries:
- Prepared statements
- Input validation
- Parameterized queries
- ORM usage

## Authentication & Authorization

### Secure Password Handling
- Password hashing with bcrypt
- Salting and stretching
- Password policies
- Multi-factor authentication

### Session Management
- Secure session storage
- Session timeout
- Secure cookies
- Token-based auth

## Environment Configuration

Keep secrets safe:
- Environment variables
- .env files (never commit)
- Secrets management
- API key rotation

## Security Headers

Implement protective headers:
- Content-Security-Policy
- X-Frame-Options
- X-Content-Type-Options
- Strict-Transport-Security

## Regular Maintenance

- Update dependencies
- Security patches
- Penetration testing
- Security audits

## Conclusion

Security is a continuous process. Implement these practices and stay vigilant against emerging threats.`
    }
  };

  const blog = blogs[blogId];

  if (!blog) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
        <h1 className="text-4xl font-bold mb-4">Blog Post Not Found</h1>
        <button
          onClick={() => navigate("/blog")}
          className="px-8 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-black text-white py-20 px-4 overflow-hidden">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => navigate("/blog")}
            className="text-cyan-400 hover:text-blue-400 mb-8 transition-colors flex items-center gap-2 animate-slideInUp"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </button>

          {/* Article Header */}
          <article className="animate-slideInDown">
            <div className="mb-8">
              <div className="inline-block mb-4">
                <span className="px-4 py-2 bg-cyan-400 text-black font-bold rounded-full text-sm">
                  {blog.category}
                </span>
              </div>
              <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                {blog.title}
              </h1>
              
              {/* Meta Information */}
              <div className="flex flex-wrap gap-6 text-gray-400 mb-8 pb-8 border-b border-gray-800">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-cyan-400" />
                  <span>{blog.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-cyan-400" />
                  <span>{blog.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-cyan-400" />
                  <span>{blog.readTime}</span>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="mb-12 rounded-lg overflow-hidden h-96">
              <img 
                src={blog.image} 
                alt={blog.title}
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Article Content */}
            <div className="prose prose-invert max-w-none animate-slideInUp">
              {blog.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('##')) {
                  return (
                    <h2 
                      key={index}
                      className="text-3xl font-bold mt-8 mb-4 text-cyan-400"
                    >
                      {paragraph.replace('##', '').trim()}
                    </h2>
                  );
                } else if (paragraph.startsWith('###')) {
                  return (
                    <h3 
                      key={index}
                      className="text-2xl font-bold mt-6 mb-3 text-blue-400"
                    >
                      {paragraph.replace('###', '').trim()}
                    </h3>
                  );
                } else if (paragraph.startsWith('- ')) {
                  return (
                    <ul key={index} className="list-disc list-inside space-y-2 text-gray-300 mb-4">
                      {paragraph.split('\n').map((item, itemIndex) => (
                        <li key={itemIndex} className="ml-4">
                          {item.replace('- ', '')}
                        </li>
                      ))}
                    </ul>
                  );
                } else if (paragraph.startsWith('- [ ]')) {
                  return (
                    <ul key={index} className="space-y-2 text-gray-300 mb-4">
                      {paragraph.split('\n').map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-center gap-2 ml-4">
                          <input 
                            type="checkbox" 
                            className="w-4 h-4 rounded border-cyan-400"
                            disabled
                          />
                          {item.replace('- [ ] ', '')}
                        </li>
                      ))}
                    </ul>
                  );
                } else {
                  return (
                    <p 
                      key={index}
                      className="text-gray-300 mb-4 leading-relaxed text-lg"
                    >
                      {paragraph}
                    </p>
                  );
                }
              })}
            </div>

            {/* Share Section */}
            <div className="mt-12 pt-8 border-t border-gray-800 flex items-center gap-4">
              <span className="text-gray-400">Share this article:</span>
              <button className="p-2 hover:bg-gray-900 rounded-lg transition-colors">
                <Share2 className="w-5 h-5 text-cyan-400" />
              </button>
            </div>
          </article>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default BlogDetail;
