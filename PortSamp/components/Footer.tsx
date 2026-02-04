
import React from 'react';
import { PageView } from '../App';

interface FooterProps {
  setView: (view: PageView) => void;
}

const Footer: React.FC<FooterProps> = ({ setView }) => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-zinc-900 text-zinc-600 py-12 md:py-16 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="text-center md:text-left text-sm font-medium tracking-tight order-2 md:order-1 flex flex-col items-center md:items-start gap-3 md:gap-4">
          <button 
            onClick={() => setView('home')} 
            className="text-lg md:text-xl font-bold tracking-tighter text-zinc-100 group"
          >
            EDGARDO ROJAS<span className="text-zinc-600 group-hover:text-zinc-100 transition-colors">.</span>
          </button>
          <div className="uppercase tracking-[0.2em] text-[9px] md:text-[10px] font-bold">
            &copy; {currentYear} EDGARDO ROJAS DESIGN. ALL RIGHTS RESERVED.
          </div>
        </div>
        
        <div className="order-1 md:order-2 flex flex-col items-center md:items-end gap-6">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex flex-col items-center gap-3 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400 hover:text-white transition-all"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-zinc-800 flex items-center justify-center group-hover:border-zinc-500 group-hover:-translate-y-1 transition-all">
               <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
            </div>
            <span>Back to Top</span>
          </button>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-12 md:mt-16 flex flex-col md:flex-row justify-between items-center pt-8 border-t border-zinc-800/50 gap-6">
        <div className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest flex flex-wrap justify-center gap-4 sm:gap-8">
          <button onClick={() => setView('about')} className="hover:text-white transition-colors">About</button>
          <button onClick={() => setView('skills')} className="hover:text-white transition-colors">Skills</button>
          <button onClick={() => setView('projects')} className="hover:text-white transition-colors">Projects</button>
          <button onClick={() => setView('contact')} className="hover:text-white transition-colors">Contact</button>
        </div>
        <div className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-zinc-700 hidden sm:block">
          V. 2.6.0 | DESIGNED WITH INTENTION
        </div>
      </div>
    </footer>
  );
};

export default Footer;
