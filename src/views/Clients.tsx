import React, { useEffect } from 'react';
import { CLIENTS } from '../constants';

const Clients: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = ["Hospitality", "Retail", "Healthcare", "Residential", "Corporate"];
  
  const reasons = [
    "Uncompromising execution quality from concept to key handover.",
    "Total budget clarity with zero hidden costs.",
    "Strict timeline discipline ensuring on-time delivery.",
    "End-to-end project handling, minimizing client stress.",
    "Future-proof designs that maximize asset value."
  ];

  const metrics = [
    { label: "Projects Delivered", value: "50+" },
    { label: "Sq.ft. Designed", value: "3L+" },
    { label: "Presence", value: "Multi-city" },
    { label: "Client Retention", value: "High" }
  ];

  return (
    <div className="bg-primary-bg min-h-screen text-white pt-24">
      
      {/* Hero Section */}
      <div className="py-24 px-6 md:px-12 border-b border-white/10">
        <div className="max-w-[1400px] mx-auto">
             <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">Client Relationships</h1>
             <p className="text-gray-400 font-sans text-lg md:text-xl font-light max-w-2xl leading-relaxed">
               Building legacy through long-term partnerships and repeat collaborations.
             </p>
        </div>
      </div>

      {/* Client Categories Strip */}
      <div className="border-b border-white/10 py-6 overflow-x-auto">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex gap-8 md:gap-16 whitespace-nowrap min-w-max">
          {categories.map((cat, idx) => (
            <span key={idx} className="text-gray-400 font-sans text-xs uppercase tracking-[0.2em] hover:text-rich-gold transition-colors cursor-default">
              {cat} {idx !== categories.length - 1 && <span className="text-white/20 ml-8 md:ml-16">·</span>}
            </span>
          ))}
        </div>
      </div>

      {/* Why Clients Choose Us */}
      <section className="py-24 px-6 md:px-12 border-b border-white/10">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          {/* Text Left */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-serif mb-12 text-white">Why Visionaries Choose Us</h2>
            <ul className="space-y-8">
              {reasons.map((reason, idx) => (
                <li key={idx} className="flex gap-6 items-start group">
                  <span className="text-rich-gold font-serif text-xl italic">0{idx + 1}</span>
                  <p className="text-gray-300 font-sans font-light text-lg leading-relaxed group-hover:text-white transition-colors">
                    {reason}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          {/* Visual Right */}
          <div className="w-full lg:w-1/2 h-[500px] bg-white/5 relative overflow-hidden group">
            <div className="absolute inset-0 bg-rich-gold/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <img 
              src="https://picsum.photos/id/1076/800/1000" 
              alt="Architectural Detail" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* Key Metrics Band */}
      <div className="border-b border-white/10 bg-white/5 py-12">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {metrics.map((metric, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <span className="text-3xl md:text-4xl font-serif text-rich-gold mb-2">{metric.value}</span>
              <span className="text-xs font-sans uppercase tracking-widest text-gray-400">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Project-based Testimonials (Case Study Cards) */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif mb-16 text-center text-white">Client Voices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CLIENTS.map((client, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 p-8 hover:border-rich-gold/50 transition-all duration-300 group flex flex-col justify-between min-h-[300px]">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-xl font-serif text-white mb-1">{client.projectName}</h3>
                      <p className="text-[10px] font-sans uppercase tracking-widest text-rich-gold">{client.role}</p>
                    </div>
                    {/* Placeholder for small project thumbnail or icon could go here */}
                  </div>
                  <blockquote className="text-gray-300 font-light leading-relaxed italic mb-8">
                    "{client.quote}"
                  </blockquote>
                </div>
                
                <div className="pt-6 border-t border-white/10 flex justify-between items-center">
                  <span className="text-sm font-bold text-white">{client.name}</span>
                  {client.projectSlug && (
                    <a href={`/project/${client.projectSlug}`} className="text-xs font-sans uppercase tracking-widest text-gray-400 hover:text-rich-gold flex items-center gap-2 group-hover:gap-3 transition-all">
                      View Project <span className="text-lg leading-none">→</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logo Grid */}
      <section className="py-24 px-6 md:px-12 border-t border-white/10 bg-white/5">
        <div className="max-w-[1400px] mx-auto text-center">
          <h4 className="text-xs font-sans uppercase tracking-[0.25em] text-gray-400 mb-12">Trusted Partners</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Using text placeholders styled as logos since we don't have SVGs */}
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
              <div key={i} className="h-12 flex items-center justify-center border border-white/10 text-gray-500 font-serif font-bold text-xl hover:text-white hover:border-white/30 transition-colors cursor-pointer">
                LOGO {i}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="py-32 px-6 md:px-12 text-center border-t border-white/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight">
            "We measure success by clients who return with their next project."
          </h2>
        </div>
      </section>

    </div>
  );
};

export default Clients;