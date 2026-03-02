import React, { useState, useRef, useEffect } from 'react';
import { ComparisonData } from '../../types';

interface BeforeAfterSliderProps {
  data: ComparisonData;
}

const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ data }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const startDrag = () => { isDragging.current = true; };
  const stopDrag = () => { isDragging.current = false; };

  // Helper to handle both string URLs and Astro image imports
  const getImgSrc = (img: any) => {
    if (typeof img === 'object' && img !== null && 'src' in img) {
      return img.src;
    }
    return img;
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => { isDragging.current = false; };
    window.addEventListener('mouseup', handleGlobalMouseUp);
    window.addEventListener('touchend', handleGlobalMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
      window.removeEventListener('touchend', handleGlobalMouseUp);
    };
  }, []);

  return (
    <div className="flex flex-col gap-4 group">
      <div 
        ref={containerRef}
        className="relative w-full aspect-[4/3] overflow-hidden cursor-ew-resize select-none border border-white/10"
        onMouseDown={startDrag}
        onMouseMove={onMouseMove}
        onTouchStart={startDrag}
        onTouchMove={onTouchMove}
      >
        {/* After Image (Background) */}
        <img 
          src={getImgSrc(data.afterImage)} 
          alt="After" 
          className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none filter brightness-75 group-hover:brightness-100 transition-all duration-500"
        />
        <div className="absolute top-4 right-4 text-white/70 px-2 py-1 text-[10px] font-sans font-bold uppercase tracking-widest border border-white/20 backdrop-blur-sm">
          Finished Build
        </div>

        {/* Before Image (Foreground) */}
        <div 
          className="absolute top-0 left-0 h-full w-full pointer-events-none overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img 
            src={getImgSrc(data.beforeImage)} 
            alt="Before" 
            className="absolute top-0 left-0 w-full h-full object-cover max-w-none filter sepia-[0.3] grayscale-[0.5]" 
            style={{ width: '100%' }}
          />
           <div className="absolute top-4 left-4 text-rich-gold bg-black/40 backdrop-blur-sm px-2 py-1 text-[10px] font-sans font-bold uppercase tracking-widest border border-rich-gold/30">
            3D Design
          </div>
        </div>

        {/* Slider Handle */}
        <div 
          className="absolute top-0 bottom-0 w-[1px] bg-rich-gold cursor-ew-resize z-10 shadow-[0_0_10px_rgba(212,175,55,0.5)] pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-rich-black border border-rich-gold rounded-full flex items-center justify-center text-rich-gold font-serif text-xs">
            ↔
          </div>
        </div>
      </div>
      <p className="text-left font-serif text-gray-400 italic text-lg tracking-wide group-hover:text-rich-gold transition-colors">{data.label}</p>
    </div>
  );
};

export default BeforeAfterSlider;