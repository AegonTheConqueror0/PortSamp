
import React, { useState } from 'react';

interface ContactProps {
  isPage?: boolean;
}

const Contact: React.FC<ContactProps> = ({ isPage }) => {
  const [copied, setCopied] = useState(false);
  const email = "hello@edgardorojas.design";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className={`py-20 md:py-40 bg-zinc-900 text-white overflow-hidden relative ${isPage ? 'min-h-[85vh] flex items-center' : 'rounded-t-[2.5rem] md:rounded-t-[6rem]'}`}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10 w-full animate-in zoom-in-95">
        <div className="space-y-8 md:space-y-10 max-w-4xl mx-auto">
          <div className="space-y-3 md:space-y-4">
            <h2 className="text-xs uppercase tracking-[0.4em] text-zinc-500 font-bold">Available for Hire</h2>
            <h3 className="text-4xl sm:text-5xl md:text-8xl font-bold tracking-tighter leading-[1.1] md:leading-[0.9] text-zinc-100">
              Let's create <br className="hidden sm:block" />
              <span className="text-zinc-600">something iconic.</span>
            </h3>
          </div>
          
          <div className="pt-10 md:pt-16 flex flex-col items-center gap-10 md:gap-12">
            <div className="relative group w-full flex justify-center">
              <button 
                onClick={handleCopy}
                className="text-xl sm:text-3xl md:text-6xl font-medium border-b-2 border-zinc-800 pb-3 md:pb-4 transition-all hover:border-white group-hover:text-zinc-400 flex flex-wrap justify-center items-center gap-3 md:gap-4 active:scale-95 break-all max-w-full"
              >
                <span className="tracking-tight">{email}</span>
                <div className={`text-[10px] md:text-xs px-2 md:px-3 py-1 bg-white text-zinc-900 rounded-full font-bold uppercase transition-all duration-300 ${copied ? 'opacity-100 scale-100' : 'opacity-0 scale-75 pointer-events-none'}`}>
                  Copied!
                </div>
              </button>
              <div className="hidden md:block absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-zinc-600 font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Click to copy email
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 sm:gap-10 md:gap-16">
              {['LinkedIn', 'GitHub', 'Twitter', 'Dribbble'].map((platform) => (
                <a 
                  key={platform} 
                  href="#" 
                  className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-zinc-500 hover:text-white transition-all hover:-translate-y-1"
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
