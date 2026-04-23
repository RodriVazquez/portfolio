import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { GithubIcon } from './Icons';

const projects = [
  {
    title: 'Stock Manager',
    description: 'Uno de mis mejores proyectos a nivel lógico. Conectado en tiempo real a una base de datos Firebase/Firestore. Permite realizar todas las operaciones CRUD (Crear, Leer, Actualizar, Borrar) directamente desde la plataforma de manera rápida y segura.',
    tech: ['ReactJS', 'Tailwind CSS', 'Vite', 'Firestore'],
    github: '#',
    demo: '#',
    images: [
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600&auto=format&fit=crop',
    ]
  },
  {
    title: 'Bootcamp Simulator',
    description: 'Un bootcamp simulado, moderno y hermoso visualmente. Carga dinámicamente diferentes cursos y carreras, cada uno con su página de información personalizada. Incluye un checkout funcional que simula un pago y devuelve un código de compra automáticamente.',
    tech: ['ReactJS', 'Tailwind CSS', 'Vite'],
    github: '#',
    demo: '#',
    images: [
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
    ]
  },
  {
    title: 'Modern Landing Page',
    description: 'Landing page tipo "One Page" moderna, que incluye secciones como Hero, Quienes Somos, Servicios, Galería, FAQ, Contacto (con formulario) y Reseñas. Destaca por incluir un simulador de carga de página muy atractivo al inicio.',
    tech: ['ReactJS', 'Tailwind CSS'],
    github: '#',
    demo: '#',
    images: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop',
    ]
  },
  {
    title: 'E-commerce Simulator',
    description: 'Plataforma de e-commerce que maneja stock localmente (ej: sólo deja agregar al carrito la cantidad disponible). Cuenta con modo claro/oscuro persistente, validaciones en el checkout, y un carrusel dinámico para ofertas destacadas.',
    tech: ['ReactJS', 'Tailwind CSS', 'Vite'],
    github: '#',
    demo: '#',
    images: [
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
    ]
  }
];

function ProjectCarousel({ images, title }) {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1));

  if (images.length === 1) {
    return (
      <img
        src={images[0]}
        alt={title}
        loading="lazy"
        className="w-full h-auto aspect-video object-cover rounded-2xl border border-white/10"
      />
    );
  }

  return (
    <div className="relative">
      {/* Image with fade transition */}
      <div className="relative aspect-video rounded-2xl border border-white/10 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={images[current]}
            alt={`${title} - imagen ${current + 1}`}
            loading="lazy"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="w-full h-full object-cover absolute inset-0"
          />
        </AnimatePresence>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/40 backdrop-blur-sm text-white/70 hover:text-white hover:bg-black/60 transition-all cursor-pointer z-20"
        aria-label="Imagen anterior"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/40 backdrop-blur-sm text-white/70 hover:text-white hover:bg-black/60 transition-all cursor-pointer z-20"
        aria-label="Siguiente imagen"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-2 h-2 rounded-full transition-all cursor-pointer ${idx === current
              ? 'bg-brand-500 w-5'
              : 'bg-white/40 hover:bg-white/60'
              }`}
            aria-label={`Ver imagen ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="proyectos" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Proyectos Destacados</h2>
          <p className="text-slate-400 mt-2">Lo que he construido hasta ahora</p>
        </div>

        <div className="flex flex-col gap-16">
          {projects.map((project, idx) => (
            <div key={idx}>
              {idx > 0 && (
                <div className="h-px bg-white/5 mb-16"></div>
              )}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`flex flex-col md:flex-row gap-8 items-center ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
              {/* Contenedor del Carrusel */}
              <div className="w-full md:w-1/2 relative group overflow-hidden rounded-2xl">
                <div className="absolute inset-0 bg-brand-500/20 md:group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none"></div>
                <div className="transition-transform duration-500 group-hover:scale-105">
                  <ProjectCarousel images={project.images} title={project.title} />
                </div>
              </div>

              <div className={`w-full md:w-1/2 flex flex-col justify-center ${idx % 2 !== 0 ? 'md:items-start' : 'md:items-end md:text-right'}`}>
                <span className="text-brand-400 font-mono text-sm mb-2">Proyecto Destacado</span>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{project.title}</h3>

                <div className="glass-card p-6 rounded-2xl mb-6 relative z-20 text-slate-300 text-sm md:text-base leading-relaxed text-left">
                  <p>{project.description}</p>
                </div>

                <ul className={`flex flex-wrap gap-3 mb-8 font-mono text-xs text-brand-400 ${idx % 2 !== 0 ? 'justify-start' : 'md:justify-end'}`}>
                  {project.tech.map((tech, i) => (
                    <li key={i} className="bg-brand-500/10 px-3 py-1 rounded-full">{tech}</li>
                  ))}
                </ul>

                <div className={`flex items-center gap-4 ${idx % 2 !== 0 ? 'justify-start' : 'md:justify-end'}`}>
                  <a href={project.github} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-brand-400 transition-colors">
                    <GithubIcon size={24} />
                    <span className="sr-only">Ver repositorio</span>
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-brand-400 transition-colors">
                    <ExternalLink size={24} />
                    <span className="sr-only">Ver proyecto en vivo</span>
                  </a>
                </div>
              </div>
            </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
