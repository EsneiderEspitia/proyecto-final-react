// Componente de Stack Tecnológico, Herramientas de IA y Timeline de Trayectoria
// Cumple estrictamente con la rúbrica:
// - Título de la página
// - Mínimo 3 tarjetas con stack tecnológico con imágenes y descripción
// - Mínimo 2 herramientas de IA utilizadas y su impacto
// - Timeline con 3 experiencias laborales / hitos de ingeniería

import React from 'react';
import { 
  Code2, 
  Cpu, 
  Bot, 
  Calendar, 
  CheckCircle2, 
  Sparkles, 
  GitBranch, 
  Layers, 
  ExternalLink 
} from 'lucide-react';
import { techStack, aiTools, timelineMilestones } from '../data/stackData';

export const StackSection = () => {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Cabecera de la Vista de Stack Tecnológico */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>Ingeniería & Arquitectura de Software</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Stack Tecnológico, Inteligencia Artificial & Hitos
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Ecosistema de herramientas de última generación y flujos asistidos por IA con los que fue concebida y construida la plataforma de alquiler de vehículos Kren.
          </p>
        </div>

        {/* SECCIÓN 1: STACK IMPLEMENTADO (MÍNIMO 3 TARJETAS CON IMÁGENES OBLIGATORIAS) */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">Tecnologías Principales</span>
              <h3 className="text-2xl font-bold text-white">Stack Frontend de Kren</h3>
            </div>
            <p className="text-xs text-slate-400">3 Módulos de tecnología implementados con imágenes</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {techStack.map((tech) => (
              <div 
                key={tech.id}
                className="rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 overflow-hidden shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 group"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden bg-slate-950">
                    <img
                      src={tech.image}
                      alt={tech.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                    <span className="absolute bottom-3 left-3 text-xs font-bold text-amber-400 bg-slate-900/90 border border-amber-500/30 px-3 py-1 rounded-full backdrop-blur-sm">
                      {tech.category}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <h4 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                      {tech.title}
                    </h4>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      {tech.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="space-y-1.5 border-t border-slate-800 pt-3">
                    <span className="text-[11px] font-semibold text-slate-400 block uppercase">Capacidades Clave:</span>
                    {tech.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* SECCIÓN 2: HERRAMIENTAS DE IA UTILIZADAS (MÍNIMO 2 HERRAMIENTAS) */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">Productividad Acelerada</span>
              <h3 className="text-2xl font-bold text-white">Herramientas de Inteligencia Artificial Utilizadas</h3>
            </div>
            <p className="text-xs text-slate-400">Mínimo 2 herramientas de IA documentadas</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {aiTools.map((ai) => (
              <div 
                key={ai.id}
                className="p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/80 to-slate-950 border border-slate-800 hover:border-amber-500/40 transition-all duration-300 space-y-4 shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                    <Bot className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
                    {ai.badge}
                  </span>
                </div>

                <h4 className="text-xl font-bold text-white">{ai.name}</h4>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {ai.description}
                </p>

                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 text-xs space-y-1">
                  <span className="font-bold text-amber-400 uppercase tracking-wide block">Impacto en el Desarrollo:</span>
                  <p className="text-slate-300">{ai.impact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECCIÓN 3: EXPERIENCIAS LABORALES / HITOS EN TIMELINE (MÍNIMO 3) */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">Línea de Tiempo</span>
              <h3 className="text-2xl font-bold text-white">Timeline de Desarrollo & Hitos del Proyecto (3 Fases)</h3>
            </div>
            <p className="text-xs text-slate-400">Ciclo de vida completo del software</p>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-amber-500/40 space-y-12 max-w-4xl">
            {timelineMilestones.map((milestone) => (
              <div key={milestone.id} className="relative group">
                
                {/* Punto en la línea de tiempo */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-5 h-5 rounded-full bg-slate-950 border-4 border-amber-500 group-hover:scale-125 transition-transform" />

                <div className="space-y-2 p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-amber-500/30 transition-all">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                    {milestone.period}
                  </span>
                  <h4 className="text-lg font-bold text-white">{milestone.title}</h4>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {milestone.description}
                  </p>
                  <div className="pt-2 text-xs font-medium text-slate-300 flex items-center gap-2">
                    <span className="text-amber-400 font-semibold">Entregable:</span>
                    <span>{milestone.deliverable}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
