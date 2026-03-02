import React from 'react';

const Big = '/Photos/Holistic-HH.jpg';
const Com = '/Photos/Holistic-Com.jpg';
const Rest = '/Photos/Holistic-Rest.jpg';
const Res = '/Photos/Holistic-Res.jpg';

const HolisticSection: React.FC = () => {
  return (
    <section className="py-24 px-4 md:px-12 bg-primary-bg text-white">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-5xl md:text-7xl font-serif font-normal tracking-tight text-white">
            An Integrated Design Approach
          </h2>
          <div className="flex items-center gap-4 justify-center mt-3">
            <div className="h-[1px] w-8 bg-rich-gold"></div>
            <h4 className="text-rich-gold font-sans font-bold text-base uppercase tracking-[0.25em]">
              Our Philosophy
            </h4>
            <div className="h-[1px] w-8 bg-rich-gold"></div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Main large visual */}
          <a href="/projects?category=Hotel%20%26%20Hospitality" className="block w-full h-[300px] md:h-[600px] mb-8 overflow-hidden shadow-2xl group cursor-pointer">
            <img
              src={
                typeof Big === "object" && Big !== null && "src" in Big
                  ? (Big as any).src
                  : Big
              }
              alt="Hotel & Hospitality"
              className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            />
          </a>

          {/* Detail Strip */}
          <div className="mb-4">
            <div className="flex items-center gap-4 mb-6">
              <h3 className="text-white bg-rich-charcoal inline-block px-6 py-2 text-xs uppercase tracking-[0.2em]">
                Modern Exterior and Asthetics
              </h3>
              <div className="h-[1px] flex-1 bg-gray-300"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <a href="/projects?category=Commercial" className="h-72 relative group overflow-hidden cursor-pointer block">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img
                  src={
                    typeof Com === "object" && Com !== null && "src" in Com
                      ? (Com as any).src
                      : Com
                  }
                  alt="Commercial"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-6 left-6 z-20 overflow-hidden">
                  <div className="bg-white text-rich-black px-4 py-2 text-xs font-bold uppercase tracking-widest translate-y-0 group-hover:-translate-y-1 transition-transform">
                    Commercial
                  </div>
                </div>
              </a>

              <a href="/projects?category=Hotel%20%26%20Hospitality&tag=Restaurent" className="h-72 relative group overflow-hidden cursor-pointer block">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img
                  src={
                    typeof Rest === "object" && Rest !== null && "src" in Rest
                      ? (Rest as any).src
                      : Rest
                  }
                  alt="Hotel & Hospitality"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-6 left-6 z-20">
                  <div className="bg-white text-rich-black px-4 py-2 text-xs font-bold uppercase tracking-widest translate-y-0 group-hover:-translate-y-1 transition-transform">
                    Restaurants
                  </div>
                </div>
              </a>
              <a href="/projects?category=Residential" className="h-72 relative group overflow-hidden cursor-pointer block">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img
                  src={
                    typeof Res === "object" && Res !== null && "src" in Res
                      ? (Res as any).src
                      : Res
                  }
                  alt="Residential"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-6 left-6 z-20">
                  <div className="bg-white text-rich-black px-4 py-2 text-xs font-bold uppercase tracking-widest translate-y-0 group-hover:-translate-y-1 transition-transform">
                    Residential
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HolisticSection;