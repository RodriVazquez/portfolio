import { Mail, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const fullText = 'Desarrollador Front-End.';

function SocialLink({ href, label, children, ...props }) {
  return (
    <a
      href={href}
      className="relative group hover:text-brand-500 hover:-translate-y-1 transition-all"
      {...props}
    >
      {children}
      <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs rounded bg-slate-800 text-slate-200 border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        {label}
      </span>
    </a>
  );
}

export default function Hero({ isLoading }) {
  const [text, setText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [ready, setReady] = useState(false);

  // Wait for loader to finish before starting animations
  useEffect(() => {
    if (!isLoading) {
      const delay = setTimeout(() => setReady(true), 100);
      return () => clearTimeout(delay);
    }
  }, [isLoading]);

  // Typing effect — only starts when ready
  useEffect(() => {
    if (!ready) return;
    if (text.length < fullText.length) {
      const timeout = setTimeout(() => {
        setText(fullText.substring(0, text.length + 1));
      }, 80);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => setShowCursor(false), 1500);
      return () => clearTimeout(timeout);
    }
  }, [text, ready]);

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section id="inicio" className="min-h-[80vh] flex items-center pt-32 pb-24 relative overflow-hidden">
      {/* Hero-specific glow */}
      <div className="absolute top-[10%] right-[-5%] w-[500px] h-[500px] bg-brand-500 opacity-15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[10%] w-[400px] h-[400px] bg-blue-500 opacity-10 rounded-full blur-[100px] pointer-events-none" />
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
        <div className="max-w-3xl">
          {ready && (
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
            >
              <motion.span variants={fadeUp} className="text-brand-400 font-medium tracking-wider text-sm mb-4 block">
                HOLA, SOY
              </motion.span>
              <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tight">
                Rodrigo Vazquez
              </motion.h1>
              <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-brand-400 to-brand-500 animate-gradient mb-6 min-h-[2.5rem] md:min-h-[3.5rem]">
                {text}
                {showCursor && (
                  <span className="inline-block w-[3px] h-[0.9em] bg-brand-500 ml-1 align-middle animate-pulse" />
                )}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
                Me encanta desarrollar páginas web modernas, interactivas y con una UI altamente intuitiva. Construyo experiencias digitales buscando siempre la excelencia funcional y visual.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 mb-12">
                <a
                  href="#proyectos"
                  className="px-8 py-4 rounded-full bg-brand-500 text-white font-semibold hover:bg-brand-400 transition-colors text-center shadow-lg shadow-brand-500/25 animate-pulse-glow"
                >
                  Ver mis proyectos
                </a>
                <a
                  href="/cv.pdf"
                  download
                  className="px-8 py-4 rounded-full border border-white/10 hover:border-brand-500/40 hover:bg-brand-500/5 hover:shadow-lg hover:shadow-brand-500/10 transition-all flex items-center justify-center gap-2 font-medium"
                >
                  <Download size={20} />
                  Descargar CV
                </a>
              </motion.div>

              <motion.div variants={fadeUp} className="flex items-center gap-6 text-slate-400">
                <SocialLink href="https://github.com/rodrigovazquez" label="GitHub" target="_blank" rel="noreferrer">
                  <GithubIcon size={28} />
                  <span className="sr-only">GitHub</span>
                </SocialLink>
                <SocialLink href="https://linkedin.com/in/rodrigovazquez" label="LinkedIn" target="_blank" rel="noreferrer">
                  <LinkedinIcon size={28} />
                  <span className="sr-only">LinkedIn</span>
                </SocialLink>
                <SocialLink href="mailto:hola@rodrigovazquez.com" label="Email">
                  <Mail size={28} />
                  <span className="sr-only">Email</span>
                </SocialLink>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
