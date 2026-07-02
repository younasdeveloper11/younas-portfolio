import React, { useState } from "react";
import Footer from "../components/Footer";
import contactImg from "../assets/1015-600x600.jpg";

const Contact = () => {
  const contactus = contactImg;
  const [useFormData, setFormData] = useState({
    username: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handlechange = (e) => {
    const name = e.target.name;
    const val = e.target.value;

    setFormData({
      ...useFormData,
      [name]: val,
    });

    // console.log(useFormData)
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(useFormData);
 
    setLoading(true);
    setStatusMessage("");

    try {
      const response = await fetch(`http://localhost:5000/api/form/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(useFormData),
      });

      if (response.ok) {
        const res_data = await response.json();
        console.log(res_data);

        setFormData({
          username: "",
          email: "",
          message: "",
        });
        setStatusMessage("✓ Message sent successfully! I'll get back to you soon.");
        setTimeout(() => setStatusMessage(""), 5000);
      } else {
        setStatusMessage("⚠ Failed to send message. Please try again.");
      }

      console.log("contact page", response);
    } catch (error) {
      console.log("error in sending message", error);
      setStatusMessage("✗ Connection error. Please check your internet and try again.");
    } finally {
      setLoading(false);
    }
  };




  return (
    <>
      <div className="min-h-screen bg-black text-white flex flex-col md:flex-row items-center justify-center px-6 py-20 overflow-hidden" id="contact">
        {/* Left Side: Image and Title */}
        <div className="flex flex-col items-center md:w-1/2 mb-10 md:mb-0 animate-slideInLeft">
          <h1 className="text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
            Get In Touch
          </h1>
          <p className="text-gray-400 mb-8 text-center text-lg animate-slideInUp">
            Have a project in mind? Let's collaborate and create something amazing together.
          </p>
          <img
            src={contactus}
            alt="Contact Us"
            className="w-72 h-auto object-contain hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Right Side: Form */}
        <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl shadow-lg w-full md:w-1/2 md:ml-8 hover:border-cyan-400/50 transition-all duration-300 animate-slideInRight">
          <form
            className="space-y-6"
            autoComplete="off"
            onSubmit={handleSubmit}
          >
            <div className="animate-slideInUp" style={{ animationDelay: '0.1s' }}>
              <label className="block text-gray-300 mb-2 font-semibold" htmlFor="username">
                Name
              </label>
              <input
                type="text"
                name="username"
                onChange={(e) => handlechange(e)}
                value={useFormData.username}
                id="username"
                placeholder="Your Name"
                className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition smooth-transition"
              />
            </div>

            <div className="animate-slideInUp" style={{ animationDelay: '0.2s' }}>
              <label className="block text-gray-300 mb-2 font-semibold" htmlFor="email">
                Email
              </label>
              <input
                type="email"
                name="email"
                onChange={(e) => handlechange(e)}
                value={useFormData.email}
                id="email"
                placeholder="your@email.com"
                className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition smooth-transition"
              />
            </div>

            <div className="animate-slideInUp" style={{ animationDelay: '0.3s' }}>
              <label className="block text-gray-300 mb-2 font-semibold" htmlFor="message">
                Message
              </label>
              <textarea
                name="message"
                id="message"
                onChange={(e) => handlechange(e)}
                value={useFormData.message}
                placeholder="Tell me about your project..."
                rows="5"
                className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition resize-none smooth-transition"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 transform hover:scale-105 button-hover animate-slideInUp disabled:opacity-50 disabled:cursor-not-allowed" 
              style={{ animationDelay: '0.4s' }}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {statusMessage && (
              <div className={`p-4 rounded-lg text-center font-semibold animate-slideInUp ${
                statusMessage.includes("✓") 
                  ? "bg-green-900/30 text-green-400 border border-green-500" 
                  : "bg-red-900/30 text-red-400 border border-red-500"
              }`}>
                {statusMessage}
              </div>
            )}
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
