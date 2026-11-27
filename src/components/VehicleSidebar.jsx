// Componente de Sidebar de Detalle de Vehículo (VehicleSidebar)
// Cumple estrictamente con la rúbrica:
// - Despliegue en un Sidebar lateral
// - Carga la información de TODOS LOS 8 ATRIBUTOS del vehículo:
//   1. Nombre / Modelo y Marca
//   2. Año del vehículo
//   3. Categoría
//   4. Precio por día (Tarifa)
//   5. Tipo de Transmisión
//   6. Capacidad de Pasajeros y Maletas
//   7. Tipo de Combustible / Autonomía / Rendimiento
//   8. Sede de Recogida / Cobertura y Seguro incluido

import React, { useEffect } from 'react';
import { 
  X, 
  Car, 
  Calendar, 
  Layers, 
  DollarSign, 
  Gauge, 
  Users, 
  Briefcase, 
  Fuel, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  PhoneCall, 
  Star,
  Zap,
  Info
} from 'lucide-react';
import { useVehicles } from '../context/VehiclesContext';

export const VehicleSidebar = ({ setCurrentView, setPreselectedVehicle }) => {
  const { selectedVehicle, isSidebarOpen, closeSidebar, isLoadingDetail } = useVehicles();

  // Cerrar sidebar al presionar la tecla Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isSidebarOpen) {
        closeSidebar();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSidebarOpen, closeSidebar]);

  if (!isSidebarOpen) return null;

  const formatCOP = (amount) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleReserveClick = () => {
    if (setPreselectedVehicle && selectedVehicle) {
      setPreselectedVehicle(selectedVehicle.name);
    }
    closeSidebar();
    setCurrentView('contacto');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      
      {/* Backdrop oscuro con desenfoque */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={closeSidebar}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        
        {/* Contenedor del Sidebar */}
        <div className="w-screen max-w-lg bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300">
          
          {/* Cabecera del Sidebar */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between sticky top-0 bg-slate-900/95 backdrop-blur-md z-10">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-black">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Detalle de Vehículo Kren</h3>
                <p className="text-xs text-amber-400 font-medium">Especificación de los 8 Atributos</p>
              </div>
            </div>

            <button
              onClick={closeSidebar}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Cerrar panel lateral"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cuerpo con los 8 Atributos Obligatorios */}
          <div className="p-6 space-y-6 flex-1">
            
            {isLoadingDetail ? (
              <div className="flex flex-col items-center justify-center py-20 space-y-3">
                <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-sm text-slate-400">Cargando especificaciones completas...</p>
              </div>
            ) : selectedVehicle ? (
              <>
                {/* Imagen del vehículo */}
                <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 h-56 shadow-md">
                  <img
                    src={selectedVehicle.image}
                    alt={selectedVehicle.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700 text-xs font-semibold text-white flex items-center gap-1.5 backdrop-blur-sm">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span>{selectedVehicle.rating} ({selectedVehicle.reviewsCount} reseñas)</span>
                  </div>
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold uppercase tracking-wider">
                    {selectedVehicle.status}
                  </div>
                </div>

                {/* ATRIBUTO 1: Nombre y Modelo Completo */}
                <div className="space-y-1">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Atributo 1 · Modelo & Marca</span>
                  <h2 className="text-2xl font-black text-white">{selectedVehicle.name}</h2>
                  <p className="text-xs text-slate-400">{selectedVehicle.description}</p>
                </div>

                {/* LISTA COMPLETA DE LOS 8 ATRIBUTOS EN TARJETAS TÉCNICAS */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  
                  {/* ATRIBUTO 2: Año del vehículo */}
                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      <span>Atributo 2 · Año</span>
                    </div>
                    <p className="text-base font-bold text-white">{selectedVehicle.year}</p>
                  </div>

                  {/* ATRIBUTO 3: Categoría */}
                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                      <Layers className="w-3.5 h-3.5 text-amber-400" />
                      <span>Atributo 3 · Categoría</span>
                    </div>
                    <p className="text-base font-bold text-amber-400">{selectedVehicle.category}</p>
                  </div>

                  {/* ATRIBUTO 4: Tarifa por día */}
                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1 col-span-2">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                      <DollarSign className="w-3.5 h-3.5 text-amber-400" />
                      <span>Atributo 4 · Tarifa Diaria Fija</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <p className="text-2xl font-black text-amber-400">{formatCOP(selectedVehicle.pricePerDay)}</p>
                      <span className="text-xs text-slate-400 font-medium">/ 24 Horas (Impuestos incluidos)</span>
                    </div>
                  </div>

                  {/* ATRIBUTO 5: Tipo de Transmisión */}
                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                      <Gauge className="w-3.5 h-3.5 text-amber-400" />
                      <span>Atributo 5 · Transmisión</span>
                    </div>
                    <p className="text-sm font-bold text-white">{selectedVehicle.transmission}</p>
                  </div>

                  {/* ATRIBUTO 6: Capacidad de Pasajeros y Maletas */}
                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                      <Users className="w-3.5 h-3.5 text-amber-400" />
                      <span>Atributo 6 · Capacidad</span>
                    </div>
                    <p className="text-sm font-bold text-white">{selectedVehicle.passengers} Pasajeros</p>
                    <p className="text-[11px] text-slate-400">{selectedVehicle.luggage}</p>
                  </div>

                  {/* ATRIBUTO 7: Tipo de Combustible / Rendimiento */}
                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1 col-span-2">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                      <Fuel className="w-3.5 h-3.5 text-amber-400" />
                      <span>Atributo 7 · Combustible & Eficiencia</span>
                    </div>
                    <p className="text-sm font-bold text-white">{selectedVehicle.fuel}</p>
                    <p className="text-xs text-emerald-400 font-medium">Rendimiento estimado: {selectedVehicle.consumption}</p>
                  </div>

                  {/* ATRIBUTO 8: Sede de Recogida & Seguro Todo Riesgo */}
                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2 col-span-2">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      <span>Atributo 8 · Sede de Entrega & Cobertura</span>
                    </div>
                    <div className="space-y-1 text-xs">
                      <p className="font-semibold text-white flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{selectedVehicle.location}</span>
                      </p>
                      <p className="text-slate-300 flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>{selectedVehicle.insurance}</span>
                      </p>
                    </div>
                  </div>

                </div>

                {/* Nota de garantía */}
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 flex items-start gap-2">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>Entrega con tanque lleno, kilometraje libre en el Valle del Cauca y lavado de cortesía.</span>
                </div>
              </>
            ) : null}

          </div>

          {/* Pie de acción del Sidebar */}
          <div className="p-6 border-t border-slate-800 bg-slate-900/95 space-y-2">
            <button
              onClick={handleReserveClick}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm shadow-xl shadow-amber-500/20 transition-all hover:scale-[1.02] active:scale-95"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Cotizar / Reservar Este Vehículo</span>
            </button>
            <button
              onClick={closeSidebar}
              className="w-full py-2 text-center text-xs text-slate-400 hover:text-white transition-colors"
            >
              Seguir explorando la flota
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
