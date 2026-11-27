// Footer con información de resumen, sedes, enlaces y copyright para Kren
import React from 'react';
import { Car, MapPin, Phone, Mail, Clock, ShieldCheck, Heart } from 'lucide-react';

export const Footer = ({ setCurrentView }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 text-sm mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Columna 1: Identidad Kren */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-500 flex items-center justify-center text-slate-950 font-black">
                <Car className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">KREN</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-sm">
              Líderes en alquiler de vehículos modernos, camionetas 4x4, SUVs e híbridos en Cali y el Valle del Cauca. Movilidad transparente, tarifas fijas y respaldo integral 24/7.
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-lg w-fit">
              <ShieldCheck className="w-4 h-4" />
              <span>Seguro Todo Riesgo Garantizado</span>
            </div>
          </div>

          {/* Columna 2: Navegación Rápida */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 tracking-wide">Navegación</h4>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => { setCurrentView('inicio'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-amber-400 transition-colors">
                  Inicio & Nosotros
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentView('flota'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-amber-400 transition-colors">
                  Flota de Vehículos
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentView('stack'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-amber-400 transition-colors">
                  Stack Tecnológico & IA
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentView('contacto'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-amber-400 transition-colors">
                  Contacto & Reservas
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentView('propuesta'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-amber-400 transition-colors">
                  Propuesta de Valor
                </button>
              </li>
            </ul>
          </div>

          {/* Columna 3: Sedes de Atención */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 tracking-wide">Sedes de Recogida</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Aeropuerto Alfonso Bonilla Aragón (Muelle Nacional e Internacional)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Sede Principal Sur: Cra 98 # 16-200 (Jardín Plaza, Cali)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Sede Norte & Centro: Av. Roosevelt # 34-12, Cali</span>
              </li>
            </ul>
          </div>

          {/* Columna 4: Contacto & Horarios */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 tracking-wide">Atención 24/7</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>+57 (602) 889-4500 / (+57) 316 555-KREN</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>reservas@kren-rentals.com.co</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Lunes a Domingo: 24 Horas continuas</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Barra Inferior de Copyright */}
        <div className="border-t border-slate-850 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Kren - Alquiler de Vehículos S.A.S. Todos los derechos reservados.</p>
          <div className="flex items-center gap-2">
            <span>Proyecto Final Interfaces en React · UNIAJC Grupo 711</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
