
import React from 'react';
import { PageView } from '../App';

interface HeroProps {
  setView: (view: PageView) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center bg-white overflow-hidden px-4">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 md:w-96 h-72 md:h-96 bg-zinc-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 md:w-96 h-72 md:h-96 bg-zinc-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse delay-700"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <p className="text-zinc-400 uppercase tracking-[0.4em] font-bold text-[9px] md:text-[10px] mb-6 md:mb-8 animate-in slide-in-from-bottom-4">
          Frontend Engineer & Interface Architect
        </p>
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold text-zinc-900 tracking-tighter mb-8 md:mb-10 leading-[1.1] md:leading-[0.9] animate-in slide-in-from-bottom-8">
          Crafting digital <br />
          <span className="text-zinc-400 italic font-serif font-light">experiences</span> <br />
          with precision.
        </h1>
        <p className="text-base md:text-xl text-zinc-500 mb-10 md:mb-14 max-w-2xl mx-auto leading-relaxed animate-in slide-in-from-bottom-12">
          I build high-performance web applications that bridge the gap between design and functionality.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-5 animate-in slide-in-from-bottom-16">
          <button
            onClick={() => setView('projects')}
            className="group relative w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 bg-zinc-900 text-white font-bold rounded-full overflow-hidden transition-all hover:pr-14 active:scale-95 shadow-xl shadow-zinc-900/10"
          >
            <span className="relative z-10">View Projects</span>
            <span className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </span>
          </button>
          <button
            onClick={() => setView('contact')}
            className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 bg-white text-zinc-900 border border-zinc-200 font-bold rounded-full hover:bg-zinc-900 hover:text-white transition-all hover:border-zinc-900 active:scale-95"
          >
            Let's Talk
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
