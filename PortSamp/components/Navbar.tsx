
import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '../constants';
import { PageView } from '../App';

interface NavbarProps {
  currentView: PageView;
  setView: (view: PageView) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const handleNavClick = (href: string) => {
    const viewName = href.replace('#', '') as PageView;
    setView(viewName);
    setIsOpen(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-xl py-4 border-b border-zinc-100 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <button 
          onClick={() => { setView('home'); setIsOpen(false); }} 
          className="text-lg md:text-xl font-bold tracking-tighter text-zinc-900 group whitespace-nowrap"
        >
          EDGARDO ROJAS<span className="text-zinc-400 group-hover:text-zinc-900 transition-colors">.</span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 lg:space-x-10">
          {NAV_ITEMS.map((item) => {
            const viewName = item.href.replace('#', '');
            const isActive = currentView === viewName;
            
            return (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`relative text-[11px] font-bold transition-colors uppercase tracking-[0.2em] group ${isActive ? 'text-zinc-900' : 'text-zinc-400 hover:text-zinc-900'}`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-[2px] bg-zinc-900 transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </button>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-zinc-900 p-2 relative z-50 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-6 h-5 flex flex-col justify-between items-end">
            <span className={`h-0.5 bg-zinc-900 transition-all duration-300 origin-right ${isOpen ? 'w-6 -rotate-45 -translate-y-[2px]' : 'w-6'}`}></span>
            <span className={`h-0.5 bg-zinc-900 transition-all duration-300 ${isOpen ? 'opacity-0' : 'w-4'}`}></span>
            <span className={`h-0.5 bg-zinc-900 transition-all duration-300 origin-right ${isOpen ? 'w-6 rotate-45 translate-y-[2px]' : 'w-5'}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden fixed inset-0 bg-white z-40 transition-all duration-500 ease-in-out ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8 px-6 text-center">
          <button 
            onClick={() => { setView('home'); setIsOpen(false); }}
            className={`text-4xl font-bold tracking-tighter transition-colors ${currentView === 'home' ? 'text-zinc-900' : 'text-zinc-400'}`}
          >
            Home
          </button>
          {NAV_ITEMS.map((item) => {
            const viewName = item.href.replace('#', '');
            return (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`text-4xl font-bold tracking-tighter transition-colors ${currentView === viewName ? 'text-zinc-900' : 'text-zinc-400'}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
