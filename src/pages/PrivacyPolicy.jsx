import React from "react";
import Footer from "../components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-black text-white pt-20 pb-10">
      <div className="max-w-4xl mx-auto px-4 md:px-0">
        <h1 className="text-4xl font-bold mb-8 text-cyan-400 animate-slideInUp">
          Privacy Policy
        </h1>

        <div className="space-y-8 text-gray-300">
          {/* Last Updated */}
          <div className="animate-slideInUp" style={{ animationDelay: "0.1s" }}>
            <p className="text-sm text-gray-500">
              <strong>Last Updated:</strong> June 16, 2026
            </p>
          </div>

          {/* Introduction */}
          <section className="animate-slideInUp" style={{ animationDelay: "0.2s" }}>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Introduction</h2>
            <p>
              Welcome to my portfolio website ("we," "our," or "us"). I am committed to protecting your privacy. This Privacy Policy explains how I collect, use, disclose, and safeguard your information when you visit my website.
            </p>
          </section>

          {/* Information We Collect */}
          <section className="animate-slideInUp" style={{ animationDelay: "0.3s" }}>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Information We Collect</h2>
            <p className="mb-4">I may collect information about you in a variety of ways. The information we may collect on the site includes:</p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li><strong>Personal Data:</strong> Name, email address, and any other information you voluntarily provide through contact forms</li>
              <li><strong>Derivative Data:</strong> Information our servers automatically collect when you access the site, such as your IP address, browser type, and access times</li>
              <li><strong>Financial Data:</strong> Financial information may be collected if services are purchased</li>
            </ul>
          </section>

          {/* Use of Your Information */}
          <section className="animate-slideInUp" style={{ animationDelay: "0.4s" }}>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Use of Your Information</h2>
            <p className="mb-4">Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the site to:</p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Respond to your inquiries and fulfill your requests</li>
              <li>Send periodic emails regarding your inquiry or order</li>
              <li>Improve the site and our services</li>
              <li>Monitor and analyze usage and trends</li>
              <li>Conduct research and development for new services</li>
            </ul>
          </section>

          {/* Disclosure of Your Information */}
          <section className="animate-slideInUp" style={{ animationDelay: "0.5s" }}>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Disclosure of Your Information</h2>
            <p>
              I may share information we have collected about you in certain situations:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2 mt-4">
              <li><strong>By Law or to Protect Rights:</strong> If required by law or to protect our rights</li>
              <li><strong>Third-Party Service Providers:</strong> We may share your information with third parties that perform services for us</li>
              <li><strong>Your Consent:</strong> We will disclose your personal information where we have your permission to do so</li>
            </ul>
          </section>

          {/* Security of Your Information */}
          <section className="animate-slideInUp" style={{ animationDelay: "0.6s" }}>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Security of Your Information</h2>
            <p>
              I use administrative, technical, and physical security measures to help protect your personal information. While I have taken reasonable steps to secure the personal information you provide, please be aware that despite our efforts, no security measures are perfect or impenetrable.
            </p>
          </section>

          {/* Contact Us */}
          <section className="animate-slideInUp" style={{ animationDelay: "0.7s" }}>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Contact Us</h2>
            <p>
              If you have questions or comments about this Privacy Policy, please contact me through the contact form on my website or email me directly at your-email@example.com.
            </p>
          </section>

          {/* Policy Changes */}
          <section className="animate-slideInUp" style={{ animationDelay: "0.8s" }}>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Changes to This Privacy Policy</h2>
            <p>
              I may update this Privacy Policy from time to time in order to reflect, for example, changes to our practices or for other operational, legal, or regulatory reasons. Any changes will be effective immediately upon posting to the website.
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
