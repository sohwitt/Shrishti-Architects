import React from 'react';
import { TEAM_MEMBERS } from '../constants';

const TeamSection: React.FC = () => {
  return (
    <section className="py-24 bg-primary-bg border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-20 items-start">
             
             {/* Team Grid - Left */}
             <div className="w-full lg:w-2/3 order-2 lg:order-1">
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-y-12 gap-x-8">
                    {TEAM_MEMBERS.map((member, idx) => (
                        <div key={idx} className="flex flex-col group cursor-pointer">
                            <div className="w-full aspect-[3/4] overflow-hidden mb-6 relative">
                                <div className="absolute inset-0 bg-rich-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay"></div>
                                <img src={member.image} alt={member.name} className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" />
                            </div>
                            <h4 className="font-serif text-xl text-white group-hover:text-rich-gold transition-colors duration-300">{member.name}</h4>
                            <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] mt-1 border-t border-white/20 pt-2 inline-block w-fit group-hover:border-rich-gold transition-colors">{member.role}</p>
                        </div>
                    ))}
                  </div>
             </div>

             {/* Text Content - Right */}
             <div className="w-full lg:w-1/3 text-right order-1 lg:order-2 sticky top-32">
                 <div className="inline-block ">
                    {/* <h3 className="text-rich-gold font-sans text-xs font-bold uppercase tracking-[0.4em] mb-2 absolute -top-6 right-0">Visionaries</h3> */}
                    <h2 className="text-white text-5xl md:text-7xl font-serif font-medium leading-none z-10">
                        The Team
                    </h2>
                 </div>
                 <p className="text-gray-400 mt-10 ml-auto leading-loose font-sans font-light text-sm md:text-base max-w-sm">
                     We are a collective of architects, designers, and thinkers who believe in the power of space to transform lives. Every member brings a unique perspective to the drawing board.
                 </p>
                 <div className="mt-8 flex justify-end">
                     <a href="mailto:hello@shrishti.arch" className="px-8 py-3 border border-white/20 text-white font-sans text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
                         Join Us
                     </a>
                 </div>
             </div>

        </div>
      </div>
    </section>
  );
};

export default TeamSection;