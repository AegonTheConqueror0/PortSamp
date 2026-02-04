
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export type PageView = 'home' | 'about' | 'skills' | 'projects' | 'contact';

const App: React.FC = () => {
  const [view, setView] = useState<PageView>('home');

  // Smooth scroll to top when changing views
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  const renderView = () => {
    switch (view) {
      case 'home':
        return <Hero setView={setView} />;
      case 'about':
        return <About isPage />;
      case 'skills':
        return <Skills isPage />;
      case 'projects':
        return <Projects isPage />;
      case 'contact':
        return <Contact isPage />;
      default:
        return <Hero setView={setView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-zinc-900 selection:text-white bg-white">
      <Navbar currentView={view} setView={setView} />
      <main className="flex-grow pt-20 animate-in fade-in duration-700">
        {renderView()}
      </main>
      <Footer setView={setView} />
    </div>
  );
};

export default App;
