import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'How You Earn', href: '#how-you-earn' },
    { name: 'Projects', href: '#projects' },
    { name: 'Returns', href: '#returns' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-lg border-b border-black/5 py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-brand-teal rounded flex items-center justify-center text-white font-bold text-xl">R</div>
          <span className="text-2xl font-display font-bold text-brand-teal tracking-tight">
            Roverbs<span className="text-brand-orange group-hover:text-brand-teal transition-colors">24</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors ${isScrolled ? 'text-body-text hover:text-brand-orange' : 'text-white/90 hover:text-brand-orange'}`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://wa.link/zdtji8"
            className="px-6 py-2.5 rounded-lg orange-gradient text-sm font-bold transition-all shadow-lg shadow-brand-orange/20"
          >
            Invest Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden transition-colors ${isScrolled ? 'text-brand-teal' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-black/5 py-6 px-6 flex flex-col space-y-4 md:hidden shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-body-text hover:text-brand-orange"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://wa.link/zdtji8"
            className="w-full py-3 rounded-lg orange-gradient text-center font-bold"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Invest Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
