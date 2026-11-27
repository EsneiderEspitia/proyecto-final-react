// Componente de Filtros para la Flota de Vehículos
// Cumple estrictamente con:
// - Sección superior de filtros
// - Filtro 1: Selector obligatorio (Categoría)
// - Filtro 2: Libre elección (Tipo de Transmisión)
// - Botón de Filtrar
// - Botón de Limpiar Filtros

import React from 'react';
import { Filter, RotateCcw, Search, Sparkles, Layers, SlidersHorizontal } from 'lucide-react';
import { useVehicles } from '../context/VehiclesContext';

export const Filters = () => {
  const { 
    filters, 
    categories, 
    transmissions, 
    handleFilterChange, 
    applyFilters, 
    clearFilters,
    totalVehicles,
    isLoading
  } = useVehicles();

  const handleSubmit = (e) => {
    e.preventDefault();
    applyFilters();
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl mb-10">
      
      {/* Cabecera de la sección de filtros */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
            <SlidersHorizontal className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              Filtros de Búsqueda Avanzada
              <span className="text-xs font-normal text-slate-400">({totalVehicles} disponibles)</span>
            </h3>
            <p className="text-xs text-slate-400">Filtra por categoría obligatoria y tipo de transmisión</p>
          </div>
        </div>

        {/* Indicador de estado */}
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>Catálogo actualizado en tiempo real</span>
        </div>
      </div>

      {/* Formulario de Filtros */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        
        {/* FILTRO 1 (SELECTOR OBLIGATORIO): Categoría del vehículo */}
        <div className="md:col-span-4 space-y-2">
          <label htmlFor="filter-category" className="block text-xs font-bold uppercase tracking-wider text-amber-400">
            Filtro 1 · Categoría (Selector) *
          </label>
          <div className="relative">
            <select
              id="filter-category"
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 appearance-none cursor-pointer transition-colors"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat} className="bg-slate-900 text-white">
                  {cat === 'Todas' ? 'Todas las Categorías' : `Categoría: ${cat}`}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
              <Layers className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* FILTRO 2 (LIBRE ELECCIÓN): Tipo de Transmisión */}
        <div className="md:col-span-3 space-y-2">
          <label htmlFor="filter-transmission" className="block text-xs font-bold uppercase tracking-wider text-amber-400">
            Filtro 2 · Transmisión (Libre) *
          </label>
          <div className="relative">
            <select
              id="filter-transmission"
              value={filters.transmission}
              onChange={(e) => handleFilterChange('transmission', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 appearance-none cursor-pointer transition-colors"
            >
              {transmissions.map((trans) => (
                <option key={trans} value={trans} className="bg-slate-900 text-white">
                  {trans === 'Todas' ? 'Cualquier Transmisión' : `Transmisión: ${trans}`}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
              <Filter className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Búsqueda rápida por nombre o marca */}
        <div className="md:col-span-2 space-y-2">
          <label htmlFor="filter-search" className="block text-xs font-bold uppercase tracking-wider text-slate-300">
            Buscar Modelo
          </label>
          <div className="relative">
            <input
              id="filter-search"
              type="text"
              placeholder="Ej. Toyota, Mazda..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 pl-10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
          </div>
        </div>

        {/* BOTONES OBLIGATORIOS: Filtrar y Limpiar Filtros */}
        <div className="md:col-span-3 flex items-center gap-2">
          
          {/* Botón de Filtrar */}
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-bold text-sm shadow-md shadow-amber-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Filter className="w-4 h-4" />
            <span>{isLoading ? 'Filtrando...' : 'Filtrar'}</span>
          </button>

          {/* Botón de Limpiar Filtros */}
          <button
            type="button"
            onClick={clearFilters}
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-medium text-sm border border-slate-700 transition-all hover:scale-[1.02] active:scale-[0.98]"
            title="Restablecer todos los filtros"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">Limpiar</span>
          </button>

        </div>

      </form>

    </div>
  );
};
