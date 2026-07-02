import React from "react";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import ProjectDetail from "./pages/ProjectDetail";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import Error404 from "./pages/error404";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";

const RouteWrapper = () => {
  const location = useLocation();
  const showNavbar = [
    "/",
    "/contact",
    "/about",
    "/services",
    "/blog",
    "/privacy",
    "/terms",
  ];

  const existOrNot = showNavbar.includes(location.pathname) || location.pathname.includes("/services/") || location.pathname.includes("/blog/");
  return(
    <>
    {existOrNot && <Navbar />}
         <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:serviceId" element={<ServiceDetail />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:blogId" element={<BlogDetail />} />
          <Route path="/projects/:projectId" element={<ProjectDetail />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="*" element={<Error404 />} />
        </Routes>
    </>
  );
};

function App() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <RouteWrapper />
   
      </BrowserRouter>
    </>
  );
}

export default App;
