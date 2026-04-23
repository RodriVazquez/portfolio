import { useState } from 'react';
import { Send } from 'lucide-react';
import { toast } from 'sonner';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulación de envío
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('¡Mensaje enviado con éxito!', {
        description: 'Me pondré en contacto contigo a la brevedad.',
      });
      e.target.reset();
    }, 1500);
  };

  return (
    <section id="contacto" className="py-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">¿Hablamos?</h2>
            <p className="text-slate-400 text-lg">
              Actualmente estoy en búsqueda de nuevas oportunidades. Si tienes un proyecto en mente
              o una oferta laboral, no dudes en escribirme.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="glass-card p-6 md:p-12 rounded-3xl space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="nombre" className="text-sm text-slate-300 font-medium">Nombre</label>
                <input
                  type="text"
                  id="nombre"
                  required
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder:text-slate-600"
                  placeholder="Juan"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="apellido" className="text-sm text-slate-300 font-medium">Apellido</label>
                <input
                  type="text"
                  id="apellido"
                  required
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder:text-slate-600"
                  placeholder="Pérez"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="empresa" className="text-sm text-slate-300 font-medium">Empresa / Oferta Laboral</label>
              <input
                type="text"
                id="empresa"
                required
                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder:text-slate-600"
                placeholder="Ej: TechCorp - Buscamos Frontend"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm text-slate-300 font-medium">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder:text-slate-600"
                  placeholder="juan@ejemplo.com"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="telefono" className="text-sm text-slate-300 font-medium">Teléfono (Opcional)</label>
                <input
                  type="tel"
                  id="telefono"
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder:text-slate-600"
                  placeholder="+54 9 11 ..."
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="mensaje" className="text-sm text-slate-300 font-medium">Mensaje</label>
              <textarea
                id="mensaje"
                required
                rows={5}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder:text-slate-600 resize-none"
                placeholder="Contame sobre tu proyecto o propuesta..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-brand-500 text-white font-bold px-6 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-brand-400 transition-colors mt-4 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-brand-500/25"
            >
              {isSubmitting ? 'Enviando...' : (
                <>
                  <Send size={20} />
                  Enviar Mensaje
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
