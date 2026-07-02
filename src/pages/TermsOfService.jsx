import React from "react";
import Footer from "../components/Footer";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-black text-white pt-20 pb-10">
      <div className="max-w-4xl mx-auto px-4 md:px-0">
        <h1 className="text-4xl font-bold mb-8 text-cyan-400 animate-slideInUp">
          Terms of Service
        </h1>

        <div className="space-y-8 text-gray-300">
          {/* Last Updated */}
          <div className="animate-slideInUp" style={{ animationDelay: "0.1s" }}>
            <p className="text-sm text-gray-500">
              <strong>Last Updated:</strong> June 16, 2026
            </p>
          </div>

          {/* Disclaimer */}
          <section className="animate-slideInUp" style={{ animationDelay: "0.2s" }}>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Agreement to Terms</h2>
            <p>
              By accessing and using this portfolio website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          {/* Use License */}
          <section className="animate-slideInUp" style={{ animationDelay: "0.3s" }}>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Use License</h2>
            <p className="mb-4">
              Permission is granted to temporarily download one copy of the materials (information or software) on this website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
              <li>Attempt to decompile or reverse engineer any software contained on the website</li>
              <li>Remove any copyright or other proprietary notations from the materials</li>
              <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
              <li>Violate any applicable laws or regulations related to access to or use of this website</li>
            </ul>
          </section>

          {/* Disclaimer of Warranties */}
          <section className="animate-slideInUp" style={{ animationDelay: "0.4s" }}>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Disclaimer of Warranties</h2>
            <p>
              The materials on my website are provided on an 'as is' basis. I make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </section>

          {/* Limitations of Liability */}
          <section className="animate-slideInUp" style={{ animationDelay: "0.5s" }}>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Limitations of Liability</h2>
            <p>
              In no event shall the website owner or suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on this website, even if I or an authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>
          </section>

          {/* Accuracy of Materials */}
          <section className="animate-slideInUp" style={{ animationDelay: "0.6s" }}>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Accuracy of Materials</h2>
            <p>
              The materials appearing on this website could include technical, typographical, or photographic errors. I do not warrant that any of the materials on my website are accurate, complete, or current. I may make changes to the materials contained on my website at any time without notice.
            </p>
          </section>

          {/* Links */}
          <section className="animate-slideInUp" style={{ animationDelay: "0.7s" }}>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Links</h2>
            <p>
              I have not reviewed all of the sites linked to my website and am not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by me of the site. Use of any such linked website is at the user's own risk.
            </p>
          </section>

          {/* Modifications */}
          <section className="animate-slideInUp" style={{ animationDelay: "0.8s" }}>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Modifications</h2>
            <p>
              I may revise these terms of service for my website at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.
            </p>
          </section>

          {/* Governing Law */}
          <section className="animate-slideInUp" style={{ animationDelay: "0.9s" }}>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Governing Law</h2>
            <p>
              These terms and conditions are governed by and construed in accordance with the laws of your country, and you irrevocably submit to the exclusive jurisdiction of the courts located in that location.
            </p>
          </section>

          {/* Contact Information */}
          <section className="animate-slideInUp" style={{ animationDelay: "1s" }}>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Contact Information</h2>
            <p>
              If you have any questions about these Terms of Service, please contact me through the contact form on my website or reach out via email at your-email@example.com.
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TermsOfService;
