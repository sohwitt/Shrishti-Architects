import React from "react";
import { PROJECTS } from "../constants";

const ProjectsSection: React.FC = () => {
  const displayedProjects = PROJECTS.slice(0, 5);
  const getBentoClass = (index: number) => {
    switch (index) {
      case 0:
        return "md:col-span-2 md:row-span-2";
      case 1:
        return "md:col-span-1 md:row-span-1";
      case 2:
        return "md:col-span-1 md:row-span-2";
      case 3:
        return "md:col-span-1 md:row-span-1";
      case 4:
        return "md:col-span-2 md:row-span-1";
      default:
        return "md:col-span-1 md:row-span-1";
    }
  };

  return (
    <section className="py-24 bg-primary-bg text-white" id="projects-teaser">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Heading Top */}
        <div className="mb-8 flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-8 gap-12 md:gap-0">
          <div className="relative w-full md:w-auto">
            <h2 className="text-white text-5xl md:text-7xl font-serif font-medium leading-none select-none mb-4">
              Projects
            </h2>
            <h4 className="font-sans text-base font-bold text-rich-gold uppercase z-10 ">
              Selected Works
            </h4>
          </div>
          <div className="w-full md:w-auto flex justify-end">
            <a
              href="/projects"
              className="group flex items-center gap-2 text-white font-sans text-xs uppercase tracking-widest hover:text-rich-gold transition-colors"
            >
              View Full Portfolio
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </a>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[280px]">
          {displayedProjects.map((project, idx) => (
            <a
              href={`/project/${project.slug}`}
              key={project.slug}
              className={`relative overflow-hidden group ${getBentoClass(idx)}`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 filter grayscale-[0.3] group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>

              <div className="absolute bottom-6 left-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <span className="block text-rich-gold font-sans text-[10px] uppercase tracking-widest mb-1">
                  {project.category}
                </span>
                <span className="text-white font-serif text-2xl tracking-wide">
                  {project.title}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
