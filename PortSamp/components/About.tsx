
import React from 'react';

interface AboutProps {
  isPage?: boolean;
}

const About: React.FC<AboutProps> = ({ isPage }) => {
  return (
    <section id="about" className={`py-16 md:py-32 bg-white ${isPage ? 'min-h-[80vh] flex items-center' : ''}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative group animate-in slide-in-from-left-8">
            <div className="absolute inset-0 bg-zinc-900 rounded-2xl transform translate-x-2 translate-y-2 md:translate-x-3 md:translate-y-3 -z-10 transition-transform group-hover:translate-x-1 group-hover:translate-y-1"></div>
            <img 
              src="https://picsum.photos/seed/portrait/800/1000" 
              alt="Profile" 
              className="w-full aspect-[4/5] object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 border border-zinc-100 shadow-sm"
            />
          </div>
          <div className="space-y-6 md:space-y-8 animate-in slide-in-from-right-8">
            <div className="space-y-3 md:space-y-4">
              <h2 className="text-xs uppercase tracking-widest text-zinc-400 font-bold">About Me</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-zinc-900 leading-tight tracking-tighter">
                Passion for clean code <br className="hidden md:block" /> and intentional design.
              </h3>
            </div>
            <div className="space-y-5 text-zinc-600 text-base md:text-lg leading-relaxed font-light">
              <p>
                Hello! I'm <span className="font-semibold text-zinc-900">Edgardo, Jr. B. Rojas</span>, a software engineer who finds beauty in simplicity. With years of experience in the tech industry, I've had the privilege of working to bring complex ideas to life through elegant code.
              </p>
              <p>
                My approach is centered around the user. I believe that every pixel should serve a purpose and every interaction should feel natural. I specialize in the React ecosystem, focusing on performance and accessibility.
              </p>
              <p>
                When I'm not coding, you can find me exploring design trends, experimenting with minimalist aesthetics, or contributing to projects that matter.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
