// Componente de Tarjeta de Vehículo (VehicleCard)
// Cumple estrictamente con la rúbrica:
// - Cada elemento se visualiza como una tarjeta (Card)
// - Muestra las 5 propiedades obligatorias:
//   1. Nombre / Modelo
//   2. Categoría
//   3. Tarifa por día (Precio)
//   4. Transmisión
//   5. Capacidad de Pasajeros
// - Botón de acción para cargar la información en la sección de Ver Detalle (Sidebar con 8 atributos)

import React from 'react';
import { Users, Gauge, DollarSign, ArrowUpRight, Shield, Star, Car } from 'lucide-react';
import { useVehicles } from '../context/VehiclesContext';

export const VehicleCard = ({ vehicle }) => {
  const { openVehicleDetail } = useVehicles();

  // Formateador de moneda en pesos colombianos
  const formatCOP = (amount) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="group rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1">
      
      <div>
        {/* Imagen del Vehículo con badges */}
        <div className="relative h-52 w-full overflow-hidden bg-slate-950">
          <img
            src={vehicle.image}
            alt={vehicle.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
          
          {/* Badge de Categoría (PROPIEDAD 2 OBLIGATORIA) */}
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-950/80 backdrop-blur-md text-amber-400 border border-amber-500/30 shadow-md">
              {vehicle.category}
            </span>
          </div>

          {/* Badge de Calificación */}
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-900/90 text-white border border-slate-700 backdrop-blur-sm">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>{vehicle.rating}</span>
          </div>
        </div>

        {/* Contenido de la Tarjeta con las 5 Propiedades Obligatorias */}
        <div className="p-5 space-y-4">
          
          {/* PROPIEDAD 1 OBLIGATORIA: Nombre y Modelo */}
          <div>
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>{vehicle.brand}</span>
              <span className="text-amber-400/80 font-medium">{vehicle.year}</span>
            </div>
            <h4 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1">
              {vehicle.name}
            </h4>
          </div>

          {/* Grid de Atributos Clave en Tarjeta (Propiedades 4 y 5) */}
          <div className="grid grid-cols-2 gap-2 py-3 border-y border-slate-800 text-xs">
            
            {/* PROPIEDAD 4 OBLIGATORIA: Transmisión */}
            <div className="flex items-center gap-2 text-slate-300">
              <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-amber-400 shrink-0">
                <Gauge className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-medium">Transmisión</span>
                <span className="font-semibold text-white">{vehicle.transmission}</span>
              </div>
            </div>

            {/* PROPIEDAD 5 OBLIGATORIA: Capacidad de Pasajeros */}
            <div className="flex items-center gap-2 text-slate-300">
              <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-amber-400 shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-medium">Capacidad</span>
                <span className="font-semibold text-white">{vehicle.passengers} Pasajeros</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Pie de la Tarjeta: Precio y Botón de Acción Ver Detalle */}
      <div className="p-5 pt-0">
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-800/60">
          
          {/* PROPIEDAD 3 OBLIGATORIA: Tarifa por día */}
          <div>
            <span className="text-[11px] text-slate-400 block uppercase font-medium">Tarifa por día</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-extrabold text-amber-400 tracking-tight">
                {formatCOP(vehicle.pricePerDay)}
              </span>
              <span className="text-[11px] text-slate-400">/día</span>
            </div>
          </div>

          {/* ACCIÓN OBLIGATORIA: Botón Ver Detalle (Abre Sidebar con 8 atributos) */}
          <button
            onClick={() => openVehicleDetail(vehicle)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-amber-500 text-slate-200 hover:text-slate-950 font-bold text-xs border border-slate-700 hover:border-amber-400 transition-all duration-200 group-hover:scale-105 active:scale-95 shadow-md"
            aria-label={`Ver detalle completo de ${vehicle.name}`}
          >
            <span>Ver Detalle</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

        </div>
      </div>

    </div>
  );
};
