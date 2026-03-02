import React, { useEffect } from 'react';
import { CORE_VALUES } from '../constants';
import TeamSection from '../components/TeamSection';

const About: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 bg-primary-bg min-h-screen text-white">
       {/* Hero for About */}
      <div className="bg-primary-bg text-white py-24 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/id/1036/1600/900')] bg-cover bg-center opacity-20"></div>
        <div className="max-w-[1400px] mx-auto relative z-10">
             <h1 className="text-5xl md:text-8xl font-serif leading-none">
                We are Shrishti Architects
             </h1>
        </div>
      </div>

      {/* Vision Board */}
      <section className="py-24 px-6 md:px-12 border-b border-white/10">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row gap-16 items-center">
              <div className="w-full md:w-1/2">
                   <h2 className="text-4xl md:text-5xl font-serif mb-8 text-white">Our Vision</h2>
                   <p className="text-lg font-sans font-light leading-loose text-gray-300">
                       To be the global benchmark in sustainable and culturally rooted architecture, creating spaces that not only shelter but inspire. We envision a world where every structure tells a story, respects its environment, and enhances the well-being of its inhabitants.
                   </p>
              </div>
              <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
                  <img src="https://picsum.photos/id/1048/400/500" className="w-full h-full object-cover rounded-sm translate-y-8" alt="Vision 1" />
                  <img src="https://picsum.photos/id/1050/400/500" className="w-full h-full object-cover rounded-sm" alt="Vision 2" />
              </div>
          </div>
      </section>

      {/* Core Values */}
      <section className="py-24 px-6 md:px-12 bg-primary-bg">
          <div className="max-w-[1400px] mx-auto">
              <h2 className="text-4xl md:text-5xl font-serif text-center mb-16 text-white">Core Values</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {CORE_VALUES.map((value, idx) => (
                      <div key={idx} className="p-8 bg-white/5 border border-transparent hover:border-rich-gold/30 transition-all duration-300">
                          <h3 className="text-xl font-serif text-rich-gold mb-4">{value.title}</h3>
                          <p className="text-sm font-sans font-light leading-relaxed text-gray-300">{value.description}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* Team Section */}
      <TeamSection />
    </div>
  );
};

export default About;