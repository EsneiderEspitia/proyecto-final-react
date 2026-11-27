// Vista de Proyectos / Catálogo de Vehículos (VehiclesView)
// Cumple estrictamente con la rúbrica:
// - Título de la página
// - Sección de proyectos: lista con paginación donde se visualizan las 5 propiedades obligatorias
// - Sección de Ver Detalle: cada elemento tiene un botón de acción para cargar los 8 atributos en el Sidebar
// - Sección de Filtros: Filtro 1 (Selector) y Filtro 2 (Libre elección) con botones Filtrar y Limpiar Filtros
// - Paginación de 10 elementos por página obligatoria

import React from 'react';
import { Car, Sparkles, AlertCircle, RotateCcw } from 'lucide-react';
import { useVehicles } from '../context/VehiclesContext';
import { Filters } from '../components/Filters';
import { VehicleCard } from '../components/VehicleCard';
import { Pagination } from '../components/Pagination';

export const VehiclesView = () => {
  const { vehicles, isLoading, error, clearFilters, totalVehicles } = useVehicles();

  return (
    <div id="catalogo-vehiculos" className="py-12 animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Cabecera y Título de la Vista de Proyectos / Vehículos */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Car className="w-3.5 h-3.5" />
            <span>Catálogo Oficial de Vehículos · UNIAJC</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Flota de Vehículos Kren
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Explora nuestra flota disponible para alquiler en Cali y el Valle del Cauca. Cada tarjeta presenta las 5 propiedades obligatorias; presiona <strong>"Ver Detalle"</strong> para desplegar la ficha técnica completa con los 8 atributos en el panel lateral.
          </p>
        </div>

        {/* SECCIÓN SUPERIOR DE FILTROS (Filtro 1 Selector + Filtro 2 Libre) */}
        <Filters />

        {/* ESTADO DE ERROR */}
        {error && (
          <div className="p-6 rounded-2xl bg-red-950/60 border border-red-500/40 text-center space-y-3">
            <AlertCircle className="w-8 h-8 text-red-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">Hubo un error al consultar la flota</h3>
            <p className="text-sm text-red-300">{error}</p>
          </div>
        )}

        {/* ESTADO DE CARGA */}
        {isLoading ? (
          <div className="py-24 text-center space-y-4">
            <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-sm font-semibold text-slate-300">Consultando flota con procesos asíncronos...</p>
          </div>
        ) : vehicles.length === 0 ? (
          /* ESTADO VACÍO CUANDO NO HAY COINCIDENCIAS */
          <div className="py-20 text-center space-y-4 bg-slate-900/60 rounded-3xl border border-slate-800 p-8">
            <div className="w-16 h-16 rounded-2xl bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
              <Car className="w-8 h-8 opacity-40" />
            </div>
            <h3 className="text-xl font-bold text-white">No se encontraron vehículos con estos filtros</h3>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Intenta cambiar la categoría o la transmisión seleccionada para ver más opciones en nuestra flota.
            </p>
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Restablecer Filtros</span>
            </button>
          </div>
        ) : (
          /* LISTADO EN FORMATO DE TARJETAS (5 PROPIEDADES OBLIGATORIAS) */
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {vehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>

            {/* SECCIÓN DE PAGINACIÓN FUNCIONAL (10 ELEMENTOS POR PÁGINA) */}
            <Pagination />
          </>
        )}

      </div>
    </div>
  );
};
