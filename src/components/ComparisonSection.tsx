import React from 'react';
import BeforeAfterSlider from './ui/BeforeAfterSlider';
import { COMPARISONS } from '../constants';

const ComparisonSection: React.FC = () => {
  return (
    <section className="py-32 bg-primary-bg relative">
      {/* Decorative Lines */}
      <div className="absolute top-0 left-12 w-[1px] h-full bg-white/5 hidden md:block"></div>
      <div className="absolute top-0 right-12 w-[1px] h-full bg-white/5 hidden md:block"></div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Text Column - Left */}
          <div className="lg:w-1/3 text-left lg:sticky lg:top-32 h-fit">
            <div className="opacity-0 animate-fade-in-up">
              <h2 className="text-white text-5xl md:text-7xl font-serif leading-tight mb-8">
                From Vision to Reality. <br />
              </h2>
              <div className="w-12 h-[1px] bg-rich-gold mb-8"></div>
              <h4 className="text-rich-gold font-sans text-s uppercase tracking-[0.25em] mb-4">
                No surprises between drawing and delivery.
              </h4>
              <p className="text-gray-400 font-sans font-light leading-relaxed text-lg mb-8">
                We translate concepts into precise 3D models before construction
                begins, eliminating ambiguity at every stage. Each detail is
                resolved early, approved clearly, and executed faithfully. The
                finished structure reflects the approved design with accuracy
                and intent, ensuring confidence, clarity, and complete alignment
                between vision and reality.
              </p>

            </div>
          </div>

          {/* Sliders Grid - Right */}
          <div className="lg:w-2/3 w-full">
            <div className="grid grid-cols-1  gap-8">
              {COMPARISONS.map((comp, idx) => (
                <div
                  key={comp.id}
                  className="opacity-0 animate-fade-in-up"
                  style={{ animationDelay: `${idx * 150}ms` }}
                >
                  <BeforeAfterSlider data={comp} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;