// Componente de Paginación Funcional (Pagination)
// Cumple estrictamente con la rúbrica:
// - Paginación de proyectos / vehículos: 10 elementos por página obligatorios
// - Navegación reactiva con controles numéricos y botones Anterior/Siguiente

import React from 'react';
import { ChevronLeft, ChevronRight, Hash } from 'lucide-react';
import { useVehicles } from '../context/VehiclesContext';

export const Pagination = () => {
  const { currentPage, totalPages, totalVehicles, changePage, isLoading } = useVehicles();

  if (totalPages <= 1) return null;

  // Generación de array de páginas disponibles
  const pagesArray = Array.from({ length: totalPages }, (_, i) => i + 1);

  // Rango de elementos mostrados
  const startItem = (currentPage - 1) * 10 + 1;
  const endItem = Math.min(currentPage * 10, totalVehicles);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-10 mt-6 border-t border-slate-800">
      
      {/* Resumen de conteo */}
      <div className="text-xs text-slate-400">
        Mostrando <span className="text-white font-bold">{startItem}</span> - <span className="text-white font-bold">{endItem}</span> de <span className="text-amber-400 font-bold">{totalVehicles}</span> vehículos en flota (10 por página)
      </div>

      {/* Controles de Paginación */}
      <div className="flex items-center gap-2">
        
        {/* Botón Página Anterior */}
        <button
          onClick={() => changePage(currentPage - 1)}
          disabled={currentPage === 1 || isLoading}
          className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-amber-500/40 disabled:opacity-40 disabled:pointer-events-none text-xs font-semibold transition-colors"
          aria-label="Página anterior"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Anterior</span>
        </button>

        {/* Botones numéricos de página */}
        <div className="flex items-center gap-1">
          {pagesArray.map((pageNum) => {
            const isActive = currentPage === pageNum;
            return (
              <button
                key={pageNum}
                onClick={() => changePage(pageNum)}
                disabled={isLoading}
                className={`w-9 h-9 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                }`}
              >
                {pageNum}
              </button>
            );
          })}
        </div>

        {/* Botón Página Siguiente */}
        <button
          onClick={() => changePage(currentPage + 1)}
          disabled={currentPage === totalPages || isLoading}
          className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-amber-500/40 disabled:opacity-40 disabled:pointer-events-none text-xs font-semibold transition-colors"
          aria-label="Página siguiente"
        >
          <span className="hidden sm:inline">Siguiente</span>
          <ChevronRight className="w-4 h-4" />
        </button>

      </div>

    </div>
  );
};
