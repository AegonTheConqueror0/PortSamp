
import React from 'react';
import { SKILLS } from '../constants';

interface SkillsProps {
  isPage?: boolean;
}

const Skills: React.FC<SkillsProps> = ({ isPage }) => {
  return (
    <section id="skills" className={`py-16 md:py-32 bg-white ${isPage ? 'min-h-[80vh]' : 'border-y border-zinc-100 bg-zinc-50'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 md:mb-20 gap-6 md:gap-8 animate-in fade-in">
          <div className="space-y-2 md:space-y-4">
            <h2 className="text-xs uppercase tracking-widest text-zinc-400 font-bold">Capabilities</h2>
            <h3 className="text-3xl md:text-6xl font-bold text-zinc-900 tracking-tighter">Stack & Tools</h3>
          </div>
          <div className="h-0.5 flex-grow bg-zinc-100 mx-10 hidden lg:block"></div>
          <p className="text-zinc-400 font-medium max-w-xs text-xs md:text-sm uppercase tracking-widest leading-relaxed">
            Constantly evolving, always learning.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {SKILLS.map((skill, idx) => (
            <div 
              key={idx}
              className="p-6 md:p-8 bg-zinc-50 border border-zinc-100 rounded-2xl md:rounded-3xl hover:-translate-y-1 md:hover:-translate-y-2 hover:shadow-xl hover:shadow-zinc-200/40 transition-all duration-500 group flex flex-col items-start text-left cursor-default animate-in slide-up-4"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <div className="w-12 h-12 md:w-14 md:h-14 bg-white text-zinc-900 rounded-xl md:rounded-2xl flex items-center justify-center shadow-sm font-bold text-lg md:text-xl mb-4 md:mb-6 transition-all group-hover:bg-zinc-900 group-hover:text-white group-hover:rotate-6">
                {skill.name.charAt(0)}
              </div>
              <div className="space-y-1">
                <h4 className="text-lg md:text-xl font-bold text-zinc-900 group-hover:text-zinc-900 transition-colors">{skill.name}</h4>
                <p className="text-[9px] md:text-[10px] text-zinc-400 font-bold uppercase tracking-[0.2em]">{skill.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
