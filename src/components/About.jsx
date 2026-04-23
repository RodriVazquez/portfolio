import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: 3, suffix: '+', label: 'Años de experiencia' },
  { value: 4, suffix: '', label: 'Proyectos completados' },
  { value: 10, suffix: '+', label: 'Tecnologías dominadas' },
];

function AnimatedCounter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    let current = 0;
    const duration = 1500;
    const steps = 30;
    const increment = target / steps;
    const stepTime = duration / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [hasStarted, target]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="sobre-mi" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Sobre Mí</h2>
          <p className="text-slate-400 mt-2">Mi camino en el desarrollo web</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
            <p>
              Empecé mi viaje en el desarrollo web en el año 2022. Desde entonces, he estado enfocado
              plenamente en aprender y construir aplicaciones web modernas que resuelvan problemas
              reales y ofrezcan una excelente experiencia a los usuarios.
            </p>
            <p>
              Lo que realmente impulsó mi carrera fue{' '}
              <span className="text-brand-400 font-medium">
                la frustración de navegar por sitios web con diseños confusos e interfaces poco amigables
              </span>.
              Esas malas experiencias (UX/UI) que he encontrado a lo largo de mi vida se convirtieron en mi mayor motivación para
              estar donde estoy hoy: creando plataformas fluidas, intuitivas y visualmente impactantes.
            </p>
            <p>
              Además de programar, utilizo inteligencia artificial en mi día a día para aumentar mi productividad,
              localizando errores y perfeccionando código a través de Prompt Engineering.
            </p>

            {/* Mini Stats con counters animados */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.15 }}
                  className="text-center glass-card rounded-xl py-4 px-2"
                >
                  <span className="text-2xl md:text-3xl font-extrabold text-white block">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="text-xs md:text-sm text-slate-400 mt-1 block">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative group">
            <div className="aspect-square rounded-2xl glass-card p-2 relative z-10 overflow-hidden transform transition-transform group-hover:scale-[1.02] duration-500">
              <div className="w-full h-full bg-slate-800/50 rounded-xl flex items-center justify-center">
                <span className="text-slate-500 font-medium">Tu Foto Aquí</span>
              </div>
            </div>
            <div className="absolute inset-0 border-2 border-brand-500/50 rounded-2xl translate-x-4 translate-y-4 -z-10 transition-transform group-hover:translate-x-6 group-hover:translate-y-6 duration-500"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
