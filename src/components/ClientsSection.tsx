import React from 'react';
import { CLIENTS } from '../constants';

const ClientsSection: React.FC = () => {
  return (
    <section className="py-24 bg-primary-bg text-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-20 items-stretch">
            
            {/* Text - Left */}
            <div className="w-full lg:w-1/3 flex flex-col justify-center">
                <h2 className="text-rich-gold text-5xl md:text-6xl font-serif italic mb-8">Trusted by<br/>Visionaries</h2>
                <p className="text-gray-400 font-sans font-light text-lg leading-relaxed border-l border-white/10 pl-6">
                    We value the long-term relationships we build with our partners. Excellence recognizes excellence.
                </p>
            </div>

            {/* Cards - Right */}
            <div className="w-full lg:w-2/3 grid grid-cols-1 gap-6">
                {CLIENTS.map((client, idx) => (
                    <div key={idx} className="group border-b border-white/10 py-8 hover:bg-white/5 transition-colors px-6 relative overflow-hidden">
                        <div className="absolute left-0 top-0 w-[2px] h-0 bg-rich-gold transition-all duration-500 group-hover:h-full"></div>
                        <p className="text-2xl md:text-3xl font-serif text-gray-300 group-hover:text-white transition-colors leading-relaxed mb-6">"{client.quote}"</p>
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-[1px] bg-rich-gold"></div>
                            <div>
                                <h3 className="text-sm font-sans uppercase tracking-widest text-rich-gold">{client.projectName}</h3>
                                <p className="text-[10px] text-gray-500 font-sans mt-1">{client.name}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </div>
      </div>
    </section>
  );
};

export default ClientsSection;