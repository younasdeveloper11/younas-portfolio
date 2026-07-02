import React, { useState } from "react";
import Toast from "./Toast";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ open: false, type: "", message: "" });

  const showToast = (type, message) => {
    setToast({ open: true, type, message });
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return showToast("error", "Please enter a valid email.");
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (res.ok) {
        showToast("success", data.message || "Subscribed successfully");
        setEmail("");
      } else {
        showToast("error", data.message || data.error || "Subscription failed");
      }
    } catch (err) {
      console.error("Subscribe request failed:", err);
      showToast("error", "Network error: Could not subscribe. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full py-20 bg-black px-4 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 text-center animate-slideInUp hover:border-cyan-400/50 transition-all duration-300">
          <h2 className="md:text-4xl sm:text-3xl text-2xl font-bold mb-4 text-white animate-slideInDown">
            Stay Updated
          </h2>
          <p className="text-gray-400 mb-8 text-lg animate-slideInUp" style={{ animationDelay: '0.1s' }}>
            Get notified about new projects, blog posts, and opportunities
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slideInUp" style={{ animationDelay: '0.2s' }}>
            <input
              className="px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 w-full sm:w-96 placeholder-gray-500 smooth-transition"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="px-8 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 whitespace-nowrap button-hover">
              Subscribe
            </button>
          </form>
          <p className="text-gray-500 text-sm mt-4 animate-slideInUp" style={{ animationDelay: '0.3s' }}>
            I respect your privacy. No spam guaranteed.
          </p>
          <Toast
            open={toast.open}
            type={toast.type}
            message={toast.message}
            onClose={() => setToast({ open: false, type: "", message: "" })}
          />
        </div>
      </div>
    </div>
  );
};

export default Newsletter;
 