import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const navLinks = [
  { name: 'Inicio', href: '#inicio' },
  { name: 'Sobre Mí', href: '#sobre-mi' },
  { name: 'Habilidades', href: '#habilidades' },
  { name: 'Proyectos', href: '#proyectos' },
  { name: 'Contacto', href: '#contacto' },
];

export default function Footer() {
  return (
    <footer className="glass-nav py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand + Copyright */}
          <div className="text-center md:text-left">
            <a href="#inicio" className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-500 to-brand-100">
              RV.
            </a>
            <p className="text-slate-500 text-sm mt-1">
              &copy; {new Date().getFullYear()} Rodrigo Vazquez. Todos los derechos reservados.
            </p>
          </div>

          {/* Nav Links */}
          <nav>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-brand-400 transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div className="flex items-center gap-5">
            <a href="https://github.com/rodrigovazquez" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-brand-500 transition-colors">
              <GithubIcon size={20} />
              <span className="sr-only">GitHub</span>
            </a>
            <a href="https://linkedin.com/in/rodrigovazquez" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-brand-500 transition-colors">
              <LinkedinIcon size={20} />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href="mailto:hola@rodrigovazquez.com" className="text-slate-400 hover:text-brand-500 transition-colors">
              <Mail size={20} />
              <span className="sr-only">Email</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
