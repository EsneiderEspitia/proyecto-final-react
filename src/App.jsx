// Componente Principal de la Aplicación Kren - Alquiler de Vehículos
// UNIAJC - Interfaces en React - Proyecto Final

import React, { useState } from 'react';
import { VehiclesProvider } from './context/VehiclesContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { VehicleSidebar } from './components/VehicleSidebar';

// Vistas del Sistema
import { HomeView } from './views/HomeView';
import { VehiclesView } from './views/VehiclesView';
import { StackView } from './views/StackView';
import { ContactView } from './views/ContactView';
import { ValuePropView } from './views/ValuePropView';

export function App() {
  // Estado para la vista activa ('inicio', 'flota', 'stack', 'contacto', 'propuesta')
  const [currentView, setCurrentView] = useState('inicio');
  
  // Vehículo preseleccionado para el formulario de contacto al presionar "Reservar" en el Sidebar
  const [preselectedVehicle, setPreselectedVehicle] = useState('');

  // Renderizado dinámico de la vista según el estado
  const renderCurrentView = () => {
    switch (currentView) {
      case 'inicio':
        return <HomeView setCurrentView={setCurrentView} />;
      case 'flota':
        return <VehiclesView />;
      case 'stack':
        return <StackView />;
      case 'contacto':
        return <ContactView preselectedVehicle={preselectedVehicle} />;
      case 'propuesta':
        return <ValuePropView setCurrentView={setCurrentView} />;
      default:
        return <HomeView setCurrentView={setCurrentView} />;
    }
  };

  return (
    <VehiclesProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-amber-500 selection:text-slate-950">
        
        {/* Cabecera y Barra de Navegación */}
        <Navbar currentView={currentView} setCurrentView={setCurrentView} />

        {/* Contenedor Principal de la Vista Activa */}
        <main className="flex-1">
          {renderCurrentView()}
        </main>

        {/* Sidebar Lateral de Detalle con los 8 Atributos (Off-canvas) */}
        <VehicleSidebar 
          setCurrentView={setCurrentView} 
          setPreselectedVehicle={setPreselectedVehicle} 
        />

        {/* Pie de Página Común */}
        <Footer setCurrentView={setCurrentView} />

      </div>
    </VehiclesProvider>
  );
}

export default App;
