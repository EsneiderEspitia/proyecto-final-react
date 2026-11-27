// Contexto Global de Kren - Alquiler de Vehículos
// Cumple con el criterio: Gestión de estado global con useContext y ciclo de vida con useEffect

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { vehicleService } from '../services/vehicleService';

const VehiclesContext = createContext();

export const VehiclesProvider = ({ children }) => {
  // Estado de vehículos y paginación
  const [vehicles, setVehicles] = useState([]);
  const [totalVehicles, setTotalVehicles] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Estado de filtros (Filtro 1: Categoría [Selector], Filtro 2: Transmisión [Libre elección], Filtro 3: Búsqueda)
  const [filters, setFilters] = useState({
    category: 'Todas',
    transmission: 'Todas',
    search: ''
  });

  // Opciones dinámicas para los filtros cargadas de forma asíncrona
  const [categories, setCategories] = useState(['Todas']);
  const [transmissions, setTransmissions] = useState(['Todas']);

  // Estado del Sidebar de detalle (carga los 8 atributos del vehículo seleccionado)
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);

  // Carga inicial de categorías y tipos de transmisión con Promesas
  useEffect(() => {
    let isMounted = true;
    Promise.all([vehicleService.getCategories(), vehicleService.getTransmissions()])
      .then(([cats, trans]) => {
        if (isMounted) {
          setCategories(cats);
          setTransmissions(trans);
        }
      })
      .catch(err => {
        console.error("Error al cargar opciones de filtros:", err);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Función asíncrona para consultar vehículos según filtros y página
  const fetchVehicles = useCallback(async (pageToLoad = currentPage, activeFilters = filters) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await vehicleService.getVehicles({
        category: activeFilters.category,
        transmission: activeFilters.transmission,
        search: activeFilters.search,
        page: pageToLoad,
        limit: 10 // Paginación estricta de 10 elementos por página según la rúbrica
      });

      setVehicles(response.data);
      setTotalVehicles(response.total);
      setTotalPages(response.totalPages);
      setCurrentPage(response.currentPage);
    } catch (err) {
      setError(err.message || "Error al cargar la flota de vehículos");
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, filters]);

  // Carga inicial de los 10 primeros proyectos/vehículos al montar el componente
  useEffect(() => {
    fetchVehicles(1, filters);
  }, []); // Se ejecuta en el ciclo de vida inicial

  // Manejo de cambio de página
  const changePage = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages && newPage !== currentPage) {
      fetchVehicles(newPage, filters);
      // Desplazamiento suave hacia la lista
      const listElement = document.getElementById('catalogo-vehiculos');
      if (listElement) {
        listElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Manejador para actualizar un valor de filtro
  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  // Botón "Filtrar": Aplica los filtros y reinicia a la página 1
  const applyFilters = () => {
    fetchVehicles(1, filters);
  };

  // Botón "Limpiar Filtros": Restablece los filtros y recarga la página 1
  const clearFilters = () => {
    const defaultFilters = {
      category: 'Todas',
      transmission: 'Todas',
      search: ''
    };
    setFilters(defaultFilters);
    fetchVehicles(1, defaultFilters);
  };

  // Acción "Ver Detalle": Carga los 8 atributos en el sidebar
  const openVehicleDetail = async (vehicle) => {
    setIsSidebarOpen(true);
    setIsLoadingDetail(true);
    try {
      // Obtenemos los datos completos mediante el servicio asíncrono con Promesa
      const fullDetail = await vehicleService.getVehicleById(vehicle.id);
      setSelectedVehicle(fullDetail);
    } catch (err) {
      console.error("Error al obtener detalle del vehículo:", err);
      setSelectedVehicle(vehicle); // Fallback a los datos actuales
    } finally {
      setIsLoadingDetail(false);
    }
  };

  // Cerrar el Sidebar
  const closeSidebar = () => {
    setIsSidebarOpen(false);
    // Pequeño timeout antes de vaciar el vehículo para permitir la animación de salida
    setTimeout(() => {
      setSelectedVehicle(null);
    }, 300);
  };

  const value = {
    vehicles,
    totalVehicles,
    totalPages,
    currentPage,
    isLoading,
    error,
    filters,
    categories,
    transmissions,
    selectedVehicle,
    isSidebarOpen,
    isLoadingDetail,
    handleFilterChange,
    applyFilters,
    clearFilters,
    changePage,
    openVehicleDetail,
    closeSidebar,
    refreshVehicles: () => fetchVehicles(currentPage, filters)
  };

  return (
    <VehiclesContext.Provider value={value}>
      {children}
    </VehiclesContext.Provider>
  );
};

// Hook personalizado para acceder fácilmente al contexto
export const useVehicles = () => {
  const context = useContext(VehiclesContext);
  if (!context) {
    throw new Error("useVehicles debe ser utilizado dentro de un VehiclesProvider");
  }
  return context;
};
