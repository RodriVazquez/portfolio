import { motion } from 'framer-motion';
import { MonitorPlay, Database, Terminal, Wrench } from 'lucide-react';

const skillsGroups = [
  {
    title: 'Front-End',
    icon: <MonitorPlay className="text-brand-500 mb-4" size={32} />,
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'ReactJS', 'Tailwind CSS', 'Vite']
  },
  {
    title: 'Back-End & DB',
    icon: <Database className="text-brand-500 mb-4" size={32} />,
    skills: ['Firebase / Firestore', 'C', 'C++', 'SQL', 'PL/SQL', 'Conocimientos base backend']
  },
  {
    title: 'Estructuras & Lógica',
    icon: <Terminal className="text-brand-500 mb-4" size={32} />,
    skills: ['Estructuras de Datos', 'Punteros', 'Manejo de Memoria', 'Archivos en C/C++']
  },
  {
    title: 'Herramientas',
    icon: <Wrench className="text-brand-500 mb-4" size={32} />,
    skills: ['Docker (Básico)', 'Linux (Ubuntu)', 'Git & GitHub', 'Prompt Engineering (IA)']
  }
];

export default function Skills() {
  return (
    <section id="habilidades" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Mi Stack & Habilidades</h2>
          <p className="text-slate-400 mt-2">Tecnologías y herramientas con las que trabajo</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsGroups.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-8 rounded-2xl hover:border-brand-500/30 hover:shadow-brand-500/10 hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 cursor-default"
            >
              {group.icon}
              <h3 className="text-xl font-semibold text-white mb-4">{group.title}</h3>
              <ul className="space-y-1">
                {group.skills.map((skill, i) => (
                  <li key={i} className="flex items-center gap-2 text-slate-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-500/50"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
