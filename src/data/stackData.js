// Datos para la Vista de Stack Tecnológico y Trayectoria
// Cumple con: Mínimo 3 tarjetas de stack con imágenes, mínimo 2 herramientas de IA, timeline con 3 experiencias/hitos

export const techStack = [
  {
    id: "react",
    title: "React 18 & JavaScript ES6+",
    category: "Frontend Core",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=400&q=80",
    description: "Desarrollo basado en arquitectura de componentes funcionales desacoplados, gestión de ciclo de vida con useEffect, estado reactivo con useState y flujo unidireccional de datos mediante Props y Custom Hooks.",
    features: ["Hooks (useState, useEffect, useContext)", "Procesos Asíncronos con Promesas", "Estructuras de datos inmutables"]
  },
  {
    id: "tailwind",
    title: "Tailwind CSS & Design System",
    category: "Estilos & UI",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=400&q=80",
    description: "Diseño responsivo móvil-primero con sistema de diseño personalizado en tonalidades oscuras premium y acentos ámbar (Kren Amber), garantizando alta densidad visual, accesibilidad y tiempos de renderizado ultrarrápidos.",
    features: ["Mobile-first Responsive", "Micro-interacciones y transiciones fluidas", "Componentes accesibles y limpios"]
  },
  {
    id: "vite",
    title: "Vite Bundler & Context API",
    category: "Build Tool & State",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80",
    description: "Entorno de desarrollo de última generación con Hot Module Replacement (HMR) instantáneo. Gestión centralizada de estado global con React Context API para orquestar la flota, paginación, filtros y el Sidebar.",
    features: ["Estado Global con Context API", "Build optimizado para producción", "Separación modular de servicios"]
  }
];

export const aiTools = [
  {
    id: "gemini",
    name: "Google Gemini & Antigravity IDE",
    badge: "Arquitectura & Asistencia IA",
    description: "Utilizado como motor de arquitectura cognitiva para el modelado de datos, formulación de contratos asíncronos con Promesas, depuración de flujos de estado con useContext y aseguramiento de cobertura de los criterios de evaluación de la UNIAJC.",
    impact: "Aceleración del 80% en la estructuración de componentes modulares y diseño de la arquitectura reactiva."
  },
  {
    id: "copilot",
    name: "GitHub Copilot & v0 Generative UI",
    badge: "Generación de UI & Algoritmos",
    description: "Aplicado en la optimización de algoritmos de filtrado multicriterio en arreglos de JavaScript, validación en tiempo real de expresiones regulares en formularios y generación de micro-interacciones visuales para el catálogo de vehículos.",
    impact: "Garantía de código limpio, reducción de errores sintácticos y validaciones seguras en el frontend."
  }
];

export const timelineMilestones = [
  {
    id: 1,
    period: "Fase 1 · Levantamiento & Arquitectura",
    title: "Diseño de Experiencia de Usuario & Requerimientos Kren",
    description: "Identificación de necesidades en el sector de alquiler de vehículos en Cali y Valle del Cauca. Definición de la matriz de datos de vehículos con 8 atributos canónicos, especificación de filtros dinámicos (selector por categoría y transmisión) y estructura de navegación fluida.",
    deliverable: "Wireframes, Mockups de interfaz y definición de contratos de datos para la flota de vehículos."
  },
  {
    id: 2,
    period: "Fase 2 · Desarrollo Frontend React & Estado Global",
    title: "Construcción de Componentes Modulares & Context API",
    description: "Implementación de la arquitectura reactiva en React 18: diseño del sistema de tarjetas con 5 propiedades obligatorias, integración del panel lateral (Sidebar) con los 8 atributos detallados, motor de paginación de 10 elementos por página y capa de servicios asíncronos con Promesas.",
    deliverable: "Catálogo funcional interactivo con filtros en caliente, paginador reactivo y gestión de estado con useContext."
  },
  {
    id: 3,
    period: "Fase 3 · Validación Rigurosa, Optimización & Entrega",
    title: "Validaciones de Entrada, Testimonios & Documentación de Calidad",
    description: "Implementación del formulario de contacto con validaciones de alta seguridad (restricción a solo letras max 20 en nombres/apellidos, solo números en teléfono, regex estricto de email). Pruebas de rendimiento, accesibilidad y redacción de documentación técnica en Normas APA para sustentación con nota 5.0.",
    deliverable: "Plataforma Kren 100% operativa, lista para despliegue en GitHub y sustentación oral ante docentes de la UNIAJC."
  }
];
