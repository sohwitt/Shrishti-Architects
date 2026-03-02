import React, { useState, useEffect, useMemo } from 'react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    const tag = params.get('tag');
    
    if (cat) setActiveCategory(cat);
    // Use a timeout to ensure tag setting happens after category state update if needed, 
    // though React batching might handle it. 
    // But importantly, since we removed the effect that clears tags, 
    // we can just set it here.
    if (tag) setActiveTag(tag);
  }, []);

  // Derive unique categories from PROJECTS
  const categories = useMemo(() => {
    const cats = Array.from(new Set(PROJECTS.map(p => p.category)));
    return ['All', ...cats];
  }, []);

  // Filter projects by category first
  const projectsByCategory = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  // Derive tags from projects in the current category
  const tags = useMemo(() => {
    const allTags = projectsByCategory.flatMap(p => p.tags || []);
    return Array.from(new Set(allTags)).sort();
  }, [projectsByCategory]);

  // Filter projects by tag
  const displayedProjects = useMemo(() => {
    if (!activeTag) return projectsByCategory;
    return projectsByCategory.filter(p => p.tags?.includes(activeTag));
  }, [projectsByCategory, activeTag]);



  return (
    <div className="pt-24 bg-primary-bg min-h-screen text-white">
      {/* Header */}
      <div className="py-8 px-6 md:px-12 border-b border-white/10">
         <div className="max-w-[1400px] mx-auto">
             <h1 className="text-5xl md:text-7xl font-serif">Selected Works</h1>
         </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-4">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-8 mb-8 border-b border-white/10 pb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setActiveTag(null);
              }}
              className={`text-lg font-serif transition-colors ${
                activeCategory === cat ? 'text-rich-gold' : 'text-gray-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tags Filter */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-4 mb-12">
            <button
              onClick={() => setActiveTag(null)}
              className={`px-4 py-2 text-xs uppercase tracking-widest border transition-all ${
                activeTag === null 
                  ? 'border-rich-gold text-rich-gold' 
                  : 'border-white/20 text-gray-400 hover:border-white hover:text-white'
              }`}
            >
              All Tags
            </button>
            {tags.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-4 py-2 text-xs uppercase tracking-widest border transition-all ${
                  activeTag === tag
                    ? 'border-rich-gold text-rich-gold'
                    : 'border-white/20 text-gray-400 hover:border-white hover:text-white'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedProjects.map((project) => (
            <a href={`/project/${project.slug}`} key={project.id} className="group cursor-pointer block">
              <div className="overflow-hidden mb-4 relative aspect-[4/3]">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale-[0.2] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white border border-white/50 px-6 py-2 uppercase tracking-widest text-xs font-sans hover:bg-white hover:text-black transition-colors">View Project</span>
                </div>
              </div>
              <h3 className="text-xl font-serif text-white group-hover:text-rich-gold transition-colors">{project.title}</h3>
              <p className="text-gray-500 text-xs uppercase tracking-widest mt-1">{project.location}</p>
            </a>
          ))}
        </div>
        
        {displayedProjects.length === 0 && (
            <div className="text-center py-24 text-gray-500">
                No projects found with the selected filters.
            </div>
        )}
      </div>
    </div>
  );
};

export default Projects;