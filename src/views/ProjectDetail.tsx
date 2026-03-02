import React, { useState, useEffect } from 'react';
import type { Project } from '../types';

interface ProjectDetailProps {
  project: Project;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden'; // Prevent scrolling when lightbox is open
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto'; // Restore scrolling
  };

  const nextImage = () => {
    if (project?.gallery) {
      setCurrentImageIndex((prev) => (prev + 1) % project.gallery!.length);
    }
  };

  const prevImage = () => {
    if (project?.gallery) {
      setCurrentImageIndex((prev) => (prev - 1 + project.gallery!.length) % project.gallery!.length);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, project?.gallery]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-primary-bg text-white">
        <div className="text-center">
          <h1 className="text-4xl font-serif mb-4">Project Not Found</h1>
          <a href="/projects" className="text-rich-gold hover:underline uppercase tracking-widest text-sm">Back to Projects</a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-primary-bg min-h-screen text-white pb-24">
      {/* Hero Section */}
      <section className="w-full h-[60vh] md:h-[80vh] relative">
        <div className="absolute inset-0 bg-black/20 z-10"></div>
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 w-full z-20 p-6 md:p-12 lg:p-24 bg-gradient-to-t from-black/60 to-transparent">
          <div className="max-w-[1400px] mx-auto">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-normal leading-tight mb-4">
              {project.title}
            </h1>
            <p className="font-sans text-sm md:text-base tracking-widest uppercase text-gray-300">
              {project.location} {project.status && `— ${project.status}`}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 pt-16 md:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          
          {/* Project Introduction */}
          <div className="lg:col-span-8">
            <p className="font-serif text-xl md:text-2xl leading-relaxed text-gray-200 font-light">
              {project.description || project.title}
            </p>
            {project.tags && project.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 border border-white/20 text-xs uppercase tracking-widest text-gray-400">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Project Information */}
          <div className="lg:col-span-4">
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-y-8 gap-x-4 border-t border-white/10 pt-8 lg:pt-0 lg:border-t-0">
              <div>
                <h4 className="font-sans text-[10px] uppercase tracking-widest text-rich-gold mb-2">Location</h4>
                <p className="font-serif text-lg text-gray-300">{project.location}</p>
              </div>
              <div>
                <h4 className="font-sans text-[10px] uppercase tracking-widest text-rich-gold mb-2">Category</h4>
                <p className="font-serif text-lg text-gray-300">{project.category}</p>
              </div>
              <div>
                <h4 className="font-sans text-[10px] uppercase tracking-widest text-rich-gold mb-2">Status</h4>
                <p className="font-serif text-lg text-gray-300">{project.status}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Image Gallery (Bento Grid) */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="mt-24 md:mt-32">
            <h3 className="text-2xl font-serif mb-8 text-white/80 uppercase tracking-widest text-sm">Project Gallery</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[250px] grid-flow-dense">
              {project.gallery.map((image, index) => (
                <div 
                  key={index} 
                  className={`relative overflow-hidden group cursor-pointer rounded-sm ${
                    index === 0 ? 'md:col-span-2 md:row-span-2' : 
                    index % 6 === 3 ? 'md:col-span-2' :
                    index % 6 === 4 ? 'md:row-span-2' : ''
                  }`}
                  onClick={() => openLightbox(index)}
                >
                  <img 
                    src={image} 
                    alt={`${project.title} - View ${index + 1}`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white scale-75 group-hover:scale-100 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Lightbox Modal */}
        {lightboxOpen && project.gallery && (
          <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200" onClick={closeLightbox}>
            {/* Close Button */}
            <button 
              className="absolute top-6 right-6 text-white/50 hover:text-white z-50 p-2 transition-colors"
              onClick={closeLightbox}
              aria-label="Close gallery"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Previous Button */}
            <button 
              className="absolute left-2 md:left-8 text-white/50 hover:text-white p-2 md:p-4 transition-all hover:scale-110 z-50"
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              aria-label="Previous image"
            >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-10 md:w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Main Image Container */}
            <div className="relative max-w-7xl max-h-[90vh] w-full h-full flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <img 
                src={project.gallery[currentImageIndex]} 
                alt={`View ${currentImageIndex + 1}`} 
                className="max-h-[80vh] md:max-h-[85vh] max-w-full object-contain shadow-2xl rounded-sm"
              />
              <div className="mt-4 text-center">
                <p className="text-white/80 text-sm font-sans tracking-widest uppercase">
                  {project.title} <span className="text-rich-gold mx-2">•</span> {currentImageIndex + 1} / {project.gallery.length}
                </p>
              </div>
            </div>

            {/* Next Button */}
            <button 
              className="absolute right-2 md:right-8 text-white/50 hover:text-white p-2 md:p-4 transition-all hover:scale-110 z-50"
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              aria-label="Next image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-10 md:w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-24 md:mt-32 border-t border-white/10 pt-12 text-center">
          <a 
            href="/projects" 
            className="inline-block font-sans text-xs uppercase tracking-[0.2em] text-gray-400 hover:text-rich-gold transition-colors duration-300 border-b border-transparent hover:border-rich-gold pb-1"
          >
            Back to Projects
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;