import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Footer from './components/Footer';
import { Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Force dark mode for sports theme
    document.documentElement.classList.add('dark');
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
  
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const navLinks = [
    { name: 'Cockpit', href: 'about' },
    { name: 'Specs', href: 'skills' },
    { name: 'Track Record', href: 'experience' },
    { name: 'Garage', href: 'projects' },
  ];

  return (
    <div className="min-h-screen bg-carbon text-white font-sans selection:bg-raceRed selection:text-white">
      {/* HUD Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 border-b border-slate-800 py-3 backdrop-blur-md' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          
          {/* Logo */}
          <div className="text-2xl font-display italic tracking-tighter text-white z-50 flex items-center gap-1 group cursor-pointer">
            <div className="w-3 h-8 bg-raceRed -skew-x-12 group-hover:bg-white transition-colors"></div>
            MS<span className="text-raceRed">.</span>GT
          </div>
          
          {/* Desktop Nav (Dashboard Buttons) */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={`#${link.href}`} 
                onClick={(e) => scrollToSection(e, link.href)}
                className="relative px-6 py-2 text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors overflow-hidden group"
              >
                <span className="relative z-10">{link.name}</span>
                {/* Hover Background */}
                <div className="absolute inset-0 bg-slate-800 -skew-x-12 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
              </a>
            ))}
            
            <a href="mailto:manthansharma154@gmail.com" className="ml-6 px-6 py-2 bg-raceRed text-white font-display uppercase text-sm -skew-x-12 hover:bg-red-600 transition-all hover:scale-105 shadow-[0_0_15px_rgba(239,68,68,0.5)]">
               <span className="skew-x-12 block">Hire Me</span>
            </a>
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center gap-4 z-50">
            <button 
              className="text-white hover:text-raceRed"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Nav Overlay */}
          {mobileMenuOpen && (
            <div className="fixed inset-0 bg-carbon z-40 flex flex-col items-center justify-center space-y-8 animate-in fade-in duration-200">
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
              {navLinks.map((link) => (
                <a 
                  key={link.name}
                  href={`#${link.href}`} 
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-3xl font-display italic uppercase text-white hover:text-raceRed transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
      </main>

      {/* <Footer /> */}
    </div>
  );
};

export default App;