import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { name: 'Inicio', href: '#inicio' },
  { name: 'Sobre Mí', href: '#sobre-mi' },
  { name: 'Habilidades', href: '#habilidades' },
  { name: 'Proyectos', href: '#proyectos' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const isClickScrolling = useRef(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll spy: detectar sección activa (pausado durante click-scroll)
  useEffect(() => {
    const sectionIds = ['inicio', 'sobre-mi', 'habilidades', 'proyectos', 'contacto'];

    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrolling.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href) => {
    const targetId = href.slice(1);
    isClickScrolling.current = true;
    setActiveSection(targetId);
    setIsOpen(false);

    // Re-enable scroll spy only when scroll actually stops
    let scrollTimer;
    const onScroll = () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        isClickScrolling.current = false;
        window.removeEventListener('scroll', onScroll);
      }, 150);
    };
    // Small delay to skip the initial click event
    setTimeout(() => window.addEventListener('scroll', onScroll), 50);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 backdrop-blur-md ${
        scrolled
          ? 'bg-[#020617]/70 py-3 shadow-lg shadow-black/10'
          : 'bg-[#020617]/20 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center w-full">
        <a href="#inicio" className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-500 to-brand-100">
          RV.
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex gap-6 text-sm font-medium text-slate-300">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`relative py-1 transition-colors ${
                    activeSection === link.href.slice(1)
                      ? 'text-brand-500'
                      : 'hover:text-brand-500'
                  }`}
                >
                  {link.name}
                  <span className={`absolute bottom-0 left-0 h-[2px] bg-brand-500 rounded-full transition-all duration-300 ${
                    activeSection === link.href.slice(1) ? 'w-full' : 'w-0'
                  }`} />
                </a>
              </li>
            ))}
          </ul>
          <a 
            href="#contacto"
            onClick={() => handleNavClick('#contacto')}
            className={`px-5 py-2 text-sm font-medium rounded-full border transition-all ${
              activeSection === 'contacto'
                ? 'bg-brand-500 text-slate-950 border-brand-500'
                : 'bg-brand-500/10 text-brand-500 border-brand-500/20 hover:bg-brand-500 hover:text-slate-950'
            }`}
          >
            Contacto
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-300 hover:text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass-nav border-t border-white/5 md:hidden"
          >
            <ul className="flex flex-col p-4 gap-4">
              {links.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className={`block ${
                      activeSection === link.href.slice(1)
                        ? 'text-brand-500'
                        : 'text-slate-300 hover:text-brand-500'
                    }`}
                    onClick={() => handleNavClick(link.href)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <a 
                  href="#contacto" 
                  className="block w-full text-center px-4 py-2 mt-2 font-medium rounded-lg bg-brand-500 text-slate-950"
                  onClick={() => handleNavClick('#contacto')}
                >
                  Contactarme
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
