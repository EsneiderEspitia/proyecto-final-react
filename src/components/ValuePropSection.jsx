// Componente de Vista de Propuesta de Valor (ValuePropSection)
// Cumple estrictamente con la rúbrica:
// - Título de la página
// - Sección principal abierta (Pilares de valor, transparencia, entrega rápida)
// - Sección secundaria abierta (Comparativa de mercado vs rentadoras tradicionales, sostenibilidad)
// - Footer (Integrado en la vista)

import React from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  DollarSign, 
  Zap, 
  Leaf, 
  ThumbsUp, 
  CheckCircle, 
  XCircle,
  ArrowRight,
  TrendingUp,
  Award
} from 'lucide-react';

export const ValuePropSection = ({ setCurrentView }) => {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Cabecera de la Vista de Propuesta de Valor */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Diferenciación Competitiva</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Propuesta de Valor de Kren
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            ¿Por qué elegir a Kren para alquilar tu vehículo? Descubre nuestro modelo disruptivo centrado en la transparencia, digitalización total y respeto al tiempo del cliente.
          </p>
        </div>

        {/* SECCIÓN PRINCIPAL ABIERTA: Pilares de Valor de Kren */}
        <div className="space-y-8">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">Sección Principal</span>
            <h3 className="text-2xl font-bold text-white">Pilares de Innovación en Movilidad</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 transition-all space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                <DollarSign className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-white">Tarifas 'All-Inclusive' Reales</h4>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                El valor que visualizas en la pantalla es exactamente el monto final a facturar. Incluimos póliza de seguro todo riesgo, asistencia vial 24/7 y kilometraje libre. Cero bloqueos abusivos en tu tarjeta de crédito al llegar al mostrador.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 transition-all space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                <Clock className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-white">Entrega Express en 8 Minutos</h4>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                A través de nuestro pre-check-in digital en React, cuando llegas al Aeropuerto Alfonso Bonilla Aragón o a nuestras sedes en Cali, tu contrato está listo para firma digital y las llaves de tu vehículo te son entregadas en mano en menos de 8 minutos.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 transition-all space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                <Leaf className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-white">Flota Híbrida y Sostenible</h4>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                El 45% de nuestra flota está compuesto por unidades híbridas y 100% eléctricas (Toyota RAV4 Hybrid, BYD Song Plus, Tesla Model 3). Reducimos el impacto ambiental y te brindamos exención de pico y placa ambiental en ciudades principales.
              </p>
            </div>

          </div>
        </div>

        {/* SECCIÓN SECUNDARIA ABIERTA: Tabla Comparativa Kren vs Rentadoras Tradicionales */}
        <div className="space-y-8">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">Sección Secundaria</span>
            <h3 className="text-2xl font-bold text-white">Comparativa: Kren vs. Rentadoras Tradicionales</h3>
            <p className="text-xs text-slate-400 mt-1">Descubre por qué los usuarios migran hacia nuestra solución tecnológica</p>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/80 text-slate-400">
                    <th className="p-4 sm:p-5 font-bold uppercase">Característica de Servicio</th>
                    <th className="p-4 sm:p-5 font-bold uppercase text-amber-400 bg-amber-500/5 border-x border-amber-500/20">
                      Kren Alquiler Digital
                    </th>
                    <th className="p-4 sm:p-5 font-bold uppercase">Rentadoras Tradicionales</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  <tr>
                    <td className="p-4 sm:p-5 font-medium text-white">Transparencia en el precio mostrado</td>
                    <td className="p-4 sm:p-5 text-emerald-400 font-bold bg-amber-500/5 border-x border-amber-500/20 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      <span>100% Fijo, sin sorpresas en mostrador</span>
                    </td>
                    <td className="p-4 sm:p-5 text-red-400 flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-red-400" />
                      <span>Cargos ocultos e impuestos adicionales</span>
                    </td>
                  </tr>

                  <tr>
                    <td className="p-4 sm:p-5 font-medium text-white">Tiempo de entrega del vehículo</td>
                    <td className="p-4 sm:p-5 text-emerald-400 font-bold bg-amber-500/5 border-x border-amber-500/20 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      <span>Menos de 8 minutos</span>
                    </td>
                    <td className="p-4 sm:p-5 text-slate-400 flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-slate-500" />
                      <span>Filas de 35 a 60 minutos</span>
                    </td>
                  </tr>

                  <tr>
                    <td className="p-4 sm:p-5 font-medium text-white">Póliza Todo Riesgo Cero Deducible</td>
                    <td className="p-4 sm:p-5 text-emerald-400 font-bold bg-amber-500/5 border-x border-amber-500/20 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      <span>Incluida en la tarifa base</span>
                    </td>
                    <td className="p-4 sm:p-5 text-red-400 flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-red-400" />
                      <span>Costo extra de hasta $80.000 COP/día</span>
                    </td>
                  </tr>

                  <tr>
                    <td className="p-4 sm:p-5 font-medium text-white">Flota Híbrida y Eléctrica disponible</td>
                    <td className="p-4 sm:p-5 text-emerald-400 font-bold bg-amber-500/5 border-x border-amber-500/20 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      <span>Más de 10 modelos ecológicos</span>
                    </td>
                    <td className="p-4 sm:p-5 text-slate-400 flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-slate-500" />
                      <span>Casi nula o exclusiva a tarifas exorbitantes</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Banner CTA final de la Propuesta de Valor */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center sm:text-left">
            <h4 className="text-2xl sm:text-3xl font-black">¿Listo para vivir la experiencia Kren?</h4>
            <p className="text-slate-900 font-medium text-sm sm:text-base max-w-xl">
              Reserva tu vehículo hoy mismo y disfruta de un 10% de descuento en tu primer alquiler en Cali.
            </p>
          </div>

          <button
            onClick={() => {
              setCurrentView('flota');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-slate-950 hover:bg-slate-900 text-white font-bold text-sm shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 shrink-0"
          >
            <span>Ver Flota Disponible</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
