
import React from 'react';
import { PROJECTS } from '../constants';

interface ProjectsProps {
  isPage?: boolean;
}

const Projects: React.FC<ProjectsProps> = ({ isPage }) => {
  return (
    <section id="projects" className={`py-16 md:py-32 bg-white ${isPage ? 'min-h-[80vh]' : ''}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-20 gap-6 md:gap-8 animate-in fade-in">
          <div className="space-y-2 md:space-y-4">
            <h2 className="text-xs uppercase tracking-widest text-zinc-400 font-bold">Selected Work</h2>
            <h3 className="text-3xl md:text-6xl font-bold text-zinc-900 tracking-tighter">Focus & Precision</h3>
          </div>
          <p className="max-w-md text-zinc-500 text-base md:text-lg leading-relaxed font-light">
            A curated selection of digital solutions built with a focus on performance and minimalist aesthetics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-16 md:gap-y-20">
          {PROJECTS.map((project, idx) => (
            <div key={project.id} className="group relative animate-in slide-in-from-bottom-8" style={{ animationDelay: `${idx * 100}ms` }}>
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-zinc-50 aspect-[16/10] mb-6 md:mb-8 shadow-sm border border-zinc-100">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 lg:group-hover:blur-[2px]"
                />
                
                {/* Interactive Overlay - Always partially visible or accessible on mobile via card tap if needed */}
                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="flex gap-3 md:gap-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <button className="px-4 md:px-6 py-2 md:py-3 bg-white text-zinc-900 text-sm md:text-base font-bold rounded-full hover:bg-zinc-200 transition-colors flex items-center gap-2 shadow-lg">
                      <span>Live</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </button>
                    <button className="px-4 md:px-6 py-2 md:py-3 bg-zinc-900 text-white text-sm md:text-base font-bold rounded-full border border-zinc-700 hover:bg-zinc-800 transition-colors flex items-center gap-2 shadow-lg">
                      <span>Details</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Text Content */}
              <div className="space-y-3 md:space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-2 md:px-3 py-1 bg-zinc-50 border border-zinc-100 text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-zinc-400 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between items-start group/title">
                  <h4 className="text-2xl md:text-3xl font-bold text-zinc-900 group-hover/title:translate-x-1 transition-transform duration-300">
                    {project.title}
                  </h4>
                  <div className="hidden md:flex w-10 h-10 rounded-full border border-zinc-200 items-center justify-center group-hover:bg-zinc-900 group-hover:text-white transition-all duration-300 opacity-0 group-hover:opacity-100">
                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </div>
                </div>
                <p className="text-zinc-500 text-base md:text-lg leading-relaxed line-clamp-2 md:pr-10 font-light">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
