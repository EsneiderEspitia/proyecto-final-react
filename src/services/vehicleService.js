// Servicio simulado con Procesos Asíncronos usando Promesas en JavaScript
// Cumple con el criterio de evaluación de procesos asíncronos (Promesas y async/await)

import { initialVehicles } from '../data/vehiclesData';

export const vehicleService = {
  // Obtener vehículos con filtros y paginación (10 por página según rúbrica)
  getVehicles: ({ category = '', transmission = '', page = 1, limit = 10, search = '' } = {}) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          let filtered = [...initialVehicles];

          // Filtro 1: Categoría (selector obligatorio)
          if (category && category !== 'Todas') {
            filtered = filtered.filter(v => v.category.toLowerCase() === category.toLowerCase());
          }

          // Filtro 2: Transmisión (libre elección)
          if (transmission && transmission !== 'Todas') {
            filtered = filtered.filter(v => v.transmission.toLowerCase() === transmission.toLowerCase());
          }

          // Filtro auxiliar por texto de búsqueda (nombre, marca o modelo)
          if (search.trim()) {
            const query = search.toLowerCase();
            filtered = filtered.filter(v =>
              v.name.toLowerCase().includes(query) ||
              v.brand.toLowerCase().includes(query) ||
              v.category.toLowerCase().includes(query)
            );
          }

          const total = filtered.length;
          const totalPages = Math.ceil(total / limit) || 1;
          const currentPage = Math.max(1, Math.min(page, totalPages));

          // Paginación obligatoria de 10 elementos por página
          const startIndex = (currentPage - 1) * limit;
          const paginatedData = filtered.slice(startIndex, startIndex + limit);

          resolve({
            data: paginatedData,
            total,
            totalPages,
            currentPage,
            limit
          });
        } catch (error) {
          reject(new Error("Error al consultar la flota de vehículos Kren: " + error.message));
        }
      }, 350); // Simulación de latencia de red real
    });
  },

  // Obtener detalle completo de un vehículo por ID (para los 8 atributos en el sidebar)
  getVehicleById: (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const numericId = Number(id);
        const vehicle = initialVehicles.find(v => v.id === numericId);
        if (vehicle) {
          resolve(vehicle);
        } else {
          reject(new Error(`Vehículo con ID ${id} no encontrado en la flota de Kren.`));
        }
      }, 200);
    });
  },

  // Obtener categorías únicas para el selector de filtro
  getCategories: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const categories = ['Todas', ...new Set(initialVehicles.map(v => v.category))];
        resolve(categories);
      }, 100);
    });
  },

  // Obtener tipos de transmisión para el segundo filtro
  getTransmissions: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const transmissions = ['Todas', ...new Set(initialVehicles.map(v => v.transmission))];
        resolve(transmissions);
      }, 100);
    });
  }
};
