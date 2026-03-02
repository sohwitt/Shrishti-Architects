import React, { useEffect } from "react";

const Contact: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-primary-bg min-h-screen pt-32 pb-24 px-6 md:px-12 text-white font-sans">
      <div className="max-w-[1400px] mx-auto">
        {/* Page Heading */}
        <div className="mb-12 border-b border-white/10 pb-8">
          <h1 className="text-5xl md:text-7xl font-serif font-light mb-4">
            Get in Touch
          </h1>
        </div>
        <div className="mb-24 flex flex-col md:flex-row justify-between items-top">
          <div className="w-full md:w-1/3">
            {" "}
            <h2 className="text-3xl font-serif font-bold tracking-wide text-white mb-6">
              Enquiries
            </h2>
            <div className="space-y-4">
              <p className="text-xl md:text-2xl font-sans text-gray-300 hover:text-white transition-colors cursor-pointer">
                +91 98565 89554
              </p>
            </div>
          </div>
          <div className="w-full md:w-1/3">
            {" "}
            <h2 className="text-3xl font-serif font-bold tracking-wide text-white mb-6">
              Careers
            </h2>
            <div className="space-y-4">
              <p className="text-xl md:text-2xl font-sans text-gray-300 hover:text-white transition-colors cursor-pointer">
                hello@shrishti.arch
              </p>
            </div>
          </div>
          <div className="w-full md:w-1/3">
            {" "}
            <h2 className="text-3xl font-serif font-bold tracking-wide text-white mb-6">
              Socials
            </h2>
            <div className="flex gap-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors"
                aria-label="X (Twitter)"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Details (Left Column) */}
          <div className="space-y-12">
            <div>
              <h2 className="text-xl font-bold uppercase tracking-[0.2em] text-rich-gold mb-6">
                Find Us at
              </h2>
              <div className="space-y-2">
                <p className="text-xl md:text-3xl font-serif leading-relaxed text-gray-200">
                  Shrishti Architects
                </p>
                <p className="text-lg md:text-2xl font-sans leading-relaxed text-gray-400 font-light">
                  Shop No.-75, Commercial Complex, Nehru Nagar East,
                  <br />
                  Bhilai, Chhattisgarh, India
                </p>
              </div>
            </div>
          </div>

          {/* Map (Right Column) */}
          <div className="w-full h-[400px] md:h-[500px] bg-white/5 relative overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.645168565798!2d81.3276809!3d21.206250200000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a29230f731a1e89%3A0x89bf4c154dfda466!2sSHRISHTI%20ARCHITECTS%20(%20Ar.Rupesh%20Patni)!5e0!3m2!1sen!2sin!4v1769242417732!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Studio Location"
              className="opacity-70 hover:opacity-100 transition-opacity duration-500 rounded-lg"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
