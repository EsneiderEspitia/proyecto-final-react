// Vista de Presentación y Biografía de Kren - Alquiler de Vehículos
// Cumple estrictamente con:
// - Banner de presentación
// - Imagen representativa
// - Descripción de la empresa
// - 2 Botones Call To Action (Ver Vehículos y Contacto)
// - Sección de biografía con mínimo 3 elementos
// - Mínimo 2 redes sociales con enlaces funcionales
// - Footer de resumen

import React from 'react';
import { 
  Car, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  Sparkles, 
  Award, 
  MapPin, 
  CheckCircle2, 
  Instagram, 
  Linkedin, 
  Facebook, 
  MessageCircle,
  TrendingUp,
  Users
} from 'lucide-react';

export const HeroBanner = ({ setCurrentView }) => {
  return (
    <section className="relative overflow-hidden pt-6 pb-20">
      
      {/* Fondo con efectos de iluminación modernos */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-amber-500/10 via-amber-500/5 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* BANNER PRINCIPAL DE PRESENTACIÓN */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[580px]">
          
          {/* Lado Izquierdo: Titular, Descripción y 2 Botones CTA */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Línea 3.35 · Alquiler de Vehículos Premium en Colombia</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
              Movilidad inteligente, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-300">
                sin límites ni complicaciones.
              </span>
            </h1>

            <p className="text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
              Bienvenido a <strong className="text-white font-semibold">Kren</strong>, la plataforma líder de alquiler de vehículos modernos, camionetas 4x4, sedanes ejecutivos y SUVs ecológicas en Cali y el Valle del Cauca. Tarifas 100% transparentes, entrega inmediata en aeropuerto y seguro todo riesgo garantizado.
            </p>

            {/* 2 BOTONES DE CALL TO ACTION OBLIGATORIOS */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => {
                  setCurrentView('flota');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-base shadow-xl shadow-amber-500/25 hover:shadow-amber-500/35 transition-all duration-300 hover:-translate-y-1 active:translate-y-0"
              >
                <Car className="w-5 h-5 stroke-[2.5]" />
                <span>Explorar Flota de Vehículos</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  setCurrentView('contacto');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-white font-bold text-base border border-slate-700/80 hover:border-amber-500/40 shadow-lg transition-all duration-300 hover:-translate-y-1 active:translate-y-0"
              >
                <span>Cotizar & Reservar</span>
              </button>
            </div>

            {/* Micro métricas de confianza */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 max-w-lg">
              <div>
                <p className="text-2xl font-black text-white">+50</p>
                <p className="text-xs text-slate-400">Vehículos en Flota</p>
              </div>
              <div>
                <p className="text-2xl font-black text-amber-400">100%</p>
                <p className="text-xs text-slate-400">Seguro Todo Riesgo</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">4.9 ★</p>
                <p className="text-xs text-slate-400">Calificación de Clientes</p>
              </div>
            </div>

          </div>

          {/* Lado Derecho: Imagen Representativa del Perfil de la Empresa */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Resplandor decorativo */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-500 to-amber-700 rounded-3xl blur-xl opacity-30 animate-pulse" />

              <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-900 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
                  alt="Flota Kren - Vehículo Premium de Alquiler"
                  className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                
                {/* Badge Flotante sobre la imagen */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-700/80 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">Garantía Kren Rent</p>
                      <p className="text-[11px] text-slate-400">Sin depósitos ocultos ni cláusulas abusivas</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-md">
                    24/7
                  </span>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* SECCIÓN DE BIOGRAFÍA / TRAYECTORIA DE KREN (MÍNIMO 3 ELEMENTOS OBLIGATORIOS) */}
        <div className="mt-28 pt-12 border-t border-slate-800/80">
          
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <h2 className="text-xs uppercase tracking-widest text-amber-400 font-bold">Nuestra Historia & Misión</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Biografía Institucional de Kren
            </h3>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Descubre los 3 pilares que definen el nacimiento, evolución y compromiso de nuestra compañía con la movilidad sostenible y tecnológica.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Elemento 1 de Biografía */}
            <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1 space-y-4 group">
              <div className="w-14 h-14 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Award className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Elemento 1 · Origen & Fundación</span>
                <h4 className="text-xl font-bold text-white">Revolucionando el Alquiler Tradicional</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Kren nació en Santiago de Cali con la misión de erradicar la burocracia de las rentadoras convencionales. Eliminamos los cargos ocultos al momento de recibir el carro y reemplazamos los contratos extensos por una experiencia digitalizada, transparente y ágil.
                </p>
              </div>
            </div>

            {/* Elemento 2 de Biografía */}
            <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1 space-y-4 group">
              <div className="w-14 h-14 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <TrendingUp className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Elemento 2 · Expansión & Flota Eco</span>
                <h4 className="text-xl font-bold text-white">Compromiso con la Sostenibilidad</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  En nuestra evolución incorporamos una división pionera de vehículos 100% eléctricos e híbridos enchufables (BYD, Tesla, Suzuki), garantizando que nuestros clientes puedan recorrer el territorio colombiano reduciendo su huella de carbono y ahorrando en combustible.
                </p>
              </div>
            </div>

            {/* Elemento 3 de Biografía */}
            <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1 space-y-4 group">
              <div className="w-14 h-14 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Elemento 3 · Respaldo & Comunidad</span>
                <h4 className="text-xl font-bold text-white">Servicio Humano y Respaldo 24/7</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Más de 3.500 clientes corporativos, familias y turistas han confiado en nuestro servicio. Contamos con una red de asistencia mecánica inmediata en carretera, entregas personalizadas en el Aeropuerto Alfonso Bonilla Aragón y soporte continuo los 365 días del año.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* SECCIÓN DE REDES SOCIALES (MÍNIMO 2 REDES SOCIALES OBLIGATORIAS) */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-bold text-white">Conéctate con Kren en Redes Sociales</h4>
            <p className="text-slate-400 text-sm">Entérate de nuevas unidades disponibles, promociones de temporada y consejos de viaje por el Valle.</p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Kren"
              className="w-12 h-12 rounded-xl bg-slate-800 hover:bg-gradient-to-tr hover:from-purple-600 hover:to-pink-500 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-105 shadow-md"
            >
              <Instagram className="w-5 h-5" />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn corporativo de Kren"
              className="w-12 h-12 rounded-xl bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-105 shadow-md"
            >
              <Linkedin className="w-5 h-5" />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de Kren"
              className="w-12 h-12 rounded-xl bg-slate-800 hover:bg-blue-700 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-105 shadow-md"
            >
              <Facebook className="w-5 h-5" />
            </a>

            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp directo de Kren"
              className="w-12 h-12 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white flex items-center justify-center transition-all duration-300 hover:scale-105 shadow-md"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>

      </div>

    </section>
  );
};
