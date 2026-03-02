import React from "react";

const HeroImage = "/Photos/main-bg.jpg";
const HeroVideo = "/Hero-Section.mp4";

const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-rich-black">
      {/* Background Video with Grain Overlay */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <video
          className="w-full h-full object-cover"
          src={HeroVideo}
          autoPlay
          loop
          muted
          playsInline
          poster={HeroImage}
        />
        {/* Grain overlay for texture */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
          }}
        ></div>
      </div>

      {/* Vignette & Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-transparent to-rich-black/30"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-rich-black/50 via-transparent to-transparent"></div>

      {/* Content */}
      <div
        id="hero-content"
        className="relative z-10 flex items-center justify-center w-full h-full"
      >
        <div className="w-full px-6 md:px-12 opacity-0 animate-fade-in-up delay-100 text-center">
          <h1 className="text-white text-6xl md:text-9xl font-serif font-bold leading-[0.9] tracking-tight">
            Shrishti <span className="text-gray-100">Architects</span>
          </h1>

          <div className="flex items-center gap-4 justify-center">
            <div className="h-[1px] w-12 bg-rich-gold"></div>
            <h2 className="text-rich-gold text-lg md:text-3xl font-sans uppercase tracking-[0.3em] font-medium">
              Ar. Rupesh Patni
            </h2>
            <div className="h-[1px] w-12 bg-rich-gold"></div>
          </div>
          <div className="max-w-3xl">
            {/* <p className="text-gray-300 font-sans font-light text-sm md:text-base leading-relaxed tracking-wide border-l border-white/20 pl-6 animate-fade-in delay-500 mb-8">
              Crafting timeless structures that harmonize with nature and
              elevate the human spirit. Experience the synthesis of art and
              engineering.
            </p> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
