import React, { useState, useEffect } from 'react';
import { Menu, X, HeartHandshake } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Conceito', href: '#conceito' },
    { name: 'Princípios', href: '#principios' },
    { name: 'Equipe', href: '#equipe' },
    { name: 'Enfermagem', href: '#enfermagem' },
    { name: 'Família', href: '#familia' },
    { name: 'Mitos', href: '#mitos' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-lg shadow-md py-3' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Brand */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className={`p-2.5 rounded-xl transition-all duration-300 ${isScrolled ? 'bg-brand-600 text-white' : 'bg-white text-brand-600 shadow-lg'}`}>
              <HeartHandshake size={28} />
            </div>
            <div className="flex flex-col">
              <h1 className={`text-xl font-serif font-bold leading-tight transition-colors ${isScrolled ? 'text-slate-900' : 'text-slate-800'}`}>
                Hospital Santa Mônica
              </h1>
              <span className={`text-xs font-bold tracking-widest uppercase transition-colors ${isScrolled ? 'text-brand-600' : 'text-brand-700'}`}>
                Cuidados Paliativos
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${
                   isScrolled 
                   ? 'text-slate-600 hover:text-brand-700 hover:bg-brand-50' 
                   : 'text-slate-700 hover:text-brand-800 hover:bg-white/50'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contato"
              className="ml-4 px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold rounded-full shadow-lg hover:shadow-brand-600/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Contato
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-slate-700 hover:text-brand-600 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      <div 
        className={`lg:hidden bg-white/95 backdrop-blur-xl border-t border-slate-100 overflow-hidden transition-all duration-300 ease-in-out absolute w-full ${
          isMobileMenuOpen ? 'max-h-96 opacity-100 shadow-xl' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-4 py-3 text-base font-medium text-slate-700 hover:text-brand-700 hover:bg-brand-50 rounded-xl transition-all border border-transparent hover:border-brand-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};