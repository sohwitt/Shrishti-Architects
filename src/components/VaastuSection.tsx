import React from "react";

const Card1 = "/Photos/Card1.jpg";
const Card2 = "/Photos/Card2.jpg";
const Card3 = "/Photos/Card3.jpg";

const VaastuSection: React.FC = () => {
  return (
    <section className="bg-primary-bg py-24 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
            <h4 className="text-rich-gold font-sans font-bold text-xs md:text-sm uppercase tracking-[0.25em] mb-4">
                Design Intelligence
            </h4>
            <h2 className="text-white text-4xl md:text-5xl lg:text-6xl font-serif font-normal leading-tight">
                Principles That Shape Our Architecture
            </h2>
        </div>

        {/* Three Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            
            {/* Card 1 */}
            <div className="flex flex-col items-start text-left group">
                <div className="w-full h-[1px] bg-white/10 mb-8 group-hover:bg-rich-gold transition-colors duration-500"></div>
                <div className="w-full overflow-hidden mb-6">
                    <img 
                        src={Card1} 
                        alt="Spatial Orientation" 
                        className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100" 
                    />
                </div>
                <h3 className="text-white text-2xl font-serif mb-4">Spatial Orientation</h3>
                <p className="text-gray-400 font-sans font-light leading-relaxed text-base">
                    Design guided by light, movement, and natural flow. We study orientation, circulation, and spatial sequencing to ensure buildings feel intuitive, balanced, and purposeful.
                </p>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col items-start text-left group">
                <div className="w-full h-[1px] bg-white/10 mb-8 group-hover:bg-rich-gold transition-colors duration-500"></div>
                <div className="w-full overflow-hidden mb-6">
                    <img 
                        src={Card2} 
                        alt="Environmental Efficiency" 
                        className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100" 
                    />
                </div>
                <h3 className="text-white text-2xl font-serif mb-4">Environmental Efficiency</h3>
                <p className="text-gray-400 font-sans font-light leading-relaxed text-base">
                    Optimizing natural light, ventilation, and material choices to enhance comfort while reducing energy load and long-term operational costs.
                </p>
            </div>

             {/* Card 3 */}
             <div className="flex flex-col items-start text-left group">
                <div className="w-full h-[1px] bg-white/10 mb-8 group-hover:bg-rich-gold transition-colors duration-500"></div>
                <div className="w-full overflow-hidden mb-6">
                    <img 
                        src={Card3} 
                        alt="Human-Centered Experience" 
                        className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100" 
                    />
                </div>
                <h3 className="text-white text-2xl font-serif mb-4">Human-Centered Experience</h3>
                <p className="text-gray-400 font-sans font-light leading-relaxed text-base">
                    Spaces designed to support focus, calm, and everyday usability through proportion, clarity, and deliberate spatial relationships.
                </p>
            </div>

        </div>
      </div>
    </section>
  );
};

export default VaastuSection;
