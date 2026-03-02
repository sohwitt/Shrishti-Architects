import React, { useEffect } from 'react';
import TeamSection from '../components/TeamSection';

const Associates: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 bg-soft-white min-h-screen">
      <div className="bg-rich-black text-white py-16 px-6 md:px-12 mb-8">
        <div className="max-w-[1400px] mx-auto">
             <h1 className="text-5xl md:text-7xl font-serif text-rich-gold">Our Associates</h1>
             <p className="text-gray-400 mt-4 font-sans tracking-widest text-sm uppercase">The minds behind the design</p>
        </div>
      </div>
      <TeamSection />
    </div>
  );
};

export default Associates;