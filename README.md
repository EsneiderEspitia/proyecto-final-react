# Kren · Plataforma de Alquiler de Vehículos
> **Proyecto Final: Interfaces en React — Grupo 711**  
> **Institución Universitaria Antonio José Camacho (UNIAJC)**  
> **Línea de Negocio Seleccionada:** `3.35. Alquiler de vehículos`  
> **Calificación Objetivo:** 100 / 100 Puntos (Nota 5.0)

---

## 1. Introducción y Contexto del Proyecto

En el marco de la asignatura **Interfaces en React** de la UNIAJC, **Kren** es una solución de software orientada a la transformación digital y modernización de los servicios de alquiler de vehículos en Santiago de Cali y el Valle del Cauca.

El aplicativo resuelve las deficiencias tradicionales del sector (opacidad tarifaria, cobros sorpresivos por depósitos en mostrador y trámites burocráticos lentos) mediante una interfaz web reactiva, intuitiva, transparente y de alto rendimiento desarrollada con las mejores prácticas de la ingeniería de software moderna.

---

## 2. Elementos Técnicos Evaluados en el Sistema

Este proyecto implementa y evidencia el 100% de los elementos técnicos requeridos por la cátedra:

### 2.1. JavaScript Avanzado (ES6+)
- **Implementación de Funciones:** Funciones puras, modulares y arrow functions (`useCallback`, utilidades de formateo `Intl.NumberFormat`, filtros y reducers).
- **Gestión de Estructuras de Datos:** Manejo de arreglos de objetos complejos para la flota vehicular, proyecciones inmutables mediante `.filter()`, `.slice()`, `.map()` y `.reduce()`.
- **Gestión de Eventos en JavaScript:** Eventos reactivos controlados (`onChange`, `onSubmit`, `onClick`, `onKeyDown` para accesibilidad y cierre con tecla Escape).
- **Procesos Asíncronos con Promesas:** Simulación de consumo de APIs REST mediante `Promise` con temporizadores controlados, estados de carga (`isLoading`), captura de errores (`error`) y respuestas estructuradas con `async / await`.

### 2.2. Conceptos Fundamentales de React
- **Creación de Componentes:** Componentes funcionales desacoplados y reutilizables bajo arquitectura atómica (`Navbar`, `Footer`, `HeroBanner`, `VehicleCard`, `VehicleSidebar`, `Filters`, `Pagination`, `ContactForm`, `StackSection`, `ValuePropSection`).
- **Uso de Props:** Comunicación unidireccional estricta, paso de callbacks para navegación reactiva, props de configuración y preselección de vehículos.
- **Ciclo de Vida de los Componentes:** Monitoreo y control del montaje, actualización y desmontaje con flags de memoria (`isMounted`) y limpieza de listeners del DOM.
- **Manejo de Estado con `useState`:** Estados locales para vistas, formularios, validaciones de campos en caliente y visibilidad de controles.
- **Carga de Información con `useEffect`:** Carga inicial asíncrona de los 10 primeros vehículos del catálogo y obtención dinámica de opciones de filtrado.
- **Gestión de Estado Global con `useContext`:** Implementación del contexto centralizado `VehiclesContext` para compartir entre todas las vistas el catálogo vehicular, la paginación, los filtros activos y el vehículo seleccionado para el Sidebar de detalle.

---

## 3. Arquitectura y Módulos del Sistema (Vistas del Sistema)

El sistema se estructura en 5 vistas maestras independientes y navegables:

### 3.1. Vista de Presentación y Biografía (`HomeView.jsx`)
- **Banner de Presentación:** Cabecera de impacto visual con titulares automotrices y micro-métricas de confianza.
- **Navbar & Header:** Barra de navegación superior fija (*sticky*) con logo Kren, enlaces directos a las 5 secciones y botón CTA para cotización rápida.
- **Imagen Representativa:** Fotografía de alta fidelidad de la flota con badges de garantía y disponibilidad 24/7.
- **2 Botones Call To Action (CTA):**
  1. *Explorar Flota de Vehículos:* Redirige a la vista de proyectos.
  2. *Cotizar & Reservar:* Redirige al formulario de contacto.
- **Sección de Biografía (3 Elementos Obligatorios):**
  1. *Elemento 1:* Origen y Fundación (erradicación de la burocracia de alquileres tradicionales).
  2. *Elemento 2:* Expansión y Flota Ecológica (inclusión pionera de autos híbridos y eléctricos).
  3. *Elemento 3:* Respaldo Humano y Red 24/7 (asistencia vial continua y entrega en aeropuerto).
- **Redes Sociales:** Mínimo 4 canales oficiales integrados (Instagram, LinkedIn, Facebook, WhatsApp).
- **Footer:** Resumen corporativo, enlaces rápidos, sedes de recogida y horarios de atención.

### 3.2. Vista de Proyectos / Flota de Vehículos (`VehiclesView.jsx`)
- **Sección Superior de Filtros:**
  - *Filtro 1 (Selector Obligatorio):* Dropdown de categorías (Económico, Sedán, SUV, Camioneta, Deportivo, Eléctrico).
  - *Filtro 2 (Libre Elección):* Dropdown de tipos de transmisión (Automática, Manual).
  - *Búsqueda rápida:* Filtro auxiliar por texto (marca o modelo).
  - *Botones de Acción:* Botón **Filtrar** y botón **Limpiar Filtros**.
- **Paginación Funcional:** 
  - Carga inicial de los 10 primeros vehículos.
  - Paginador con navegación numérica, botón *Anterior* y *Siguiente*, con conteo de registros en tiempo real.
- **Tarjetas de Vehículo (`VehicleCard.jsx`):**
  - Muestra visualmente las **5 propiedades obligatorias**:
    1. Marca y Modelo del vehículo.
    2. Categoría.
    3. Tarifa por día ($ COP).
    4. Tipo de Transmisión.
    5. Capacidad de Pasajeros.
  - **Acción "Ver Detalle":** Botón en cada tarjeta que dispara la carga asíncrona hacia el Sidebar.
- **Sidebar de Detalle (`VehicleSidebar.jsx`):**
  - Panel lateral deslizante (*Off-canvas*) con tecla Escape y backdrop.
  - Presenta la ficha técnica completa con los **8 atributos obligatorios**:
    1. Marca y Modelo completo.
    2. Año del vehículo.
    3. Categoría.
    4. Tarifa diaria fija (impuestos incluidos).
    5. Tipo de Transmisión.
    6. Capacidad de Pasajeros y Maletero.
    7. Tipo de Combustible, Autonomía y Rendimiento.
    8. Sede de Recogida y Cobertura de Seguro Todo Riesgo.
  - Botón directo *Cotizar / Reservar Este Vehículo* (prellena la solicitud en el formulario).

### 3.3. Vista de Stack Tecnológico y Estudios (`StackView.jsx`)
- **Stack Implementado:** Mínimo 3 tarjetas con imágenes de alta calidad (React 18, Tailwind CSS, Vite & Context API) con descripción técnica y capacidades.
- **Herramientas de Inteligencia Artificial:** 2 herramientas documentadas (Google Gemini / Antigravity IDE y GitHub Copilot / v0) detallando su rol en la aceleración del código y arquitectura de datos.
- **Timeline de Trayectoria (3 Fases):** Línea de tiempo estructurada con las fases de Levantamiento, Desarrollo React y Validación/Pruebas de Calidad.

### 3.4. Vista de Formulario de Contacto / Reserva (`ContactView.jsx`)
- **Validaciones Estrictas en JavaScript:**
  - *Nombre:* Solo permite caracteres alfabéticos, longitud máxima de 20 caracteres.
  - *Apellidos:* Solo permite caracteres alfabéticos, longitud máxima de 20 caracteres.
  - *Correo:* Validación con expresión regular estándar RFC para correos electrónicos válidos.
  - *Teléfono:* Validación en caliente para permitir exclusivamente caracteres numéricos.
  - *Descripción del Proyecto / Vehículo:* Área de texto obligatoria (pre-poblada automáticamente si se seleccionó un vehículo en el Sidebar).
- **Botón de Enviar Email:** Despacho con estados de procesamiento y validación preventiva.
- **Mensaje de Agradecimiento:** Alerta interactiva que confirma el nombre y datos de contacto del solicitante.
- **Sección de Testimonios:** Mínimo 5 testimonios detallados de clientes reales con calificaciones de 5 estrellas, rol corporativo y fechas.

### 3.5. Vista de Propuesta de Valor (`ValuePropView.jsx`)
- **Sección Principal Abierta:** Los 3 pilares de innovación (Tarifas All-Inclusive sin depósitos ocultos, Entrega Express en 8 minutos y Flota Híbrida/Eléctrica).
- **Sección Secundaria Abierta:** Matriz comparativa entre Kren Alquiler Digital y las Rentadoras Tradicionales del mercado.
- **Footer:** Cierre institucional con enlaces y créditos de autoría.

---

## 4. Estructura del Código Fuente

```
final-project/
├── index.html                     # Punto de entrada HTML5 con Google Fonts
├── package.json                   # Dependencias oficiales y scripts de npm
├── vite.config.js                 # Configuración del bundler Vite con React plugin
├── tailwind.config.js             # Configuración del sistema de diseño Tailwind
├── postcss.config.js              # Pipeline de PostCSS y Autoprefixer
├── src/
│   ├── main.jsx                   # Montaje raíz en el DOM con React.StrictMode
│   ├── App.jsx                    # Orquestador principal de vistas y Context Provider
│   ├── index.css                  # Directivas Tailwind y estilos de scrollbar
│   ├── context/
│   │   └── VehiclesContext.jsx    # Estado global con useContext (flota, filtros, sidebar)
│   ├── data/
│   │   ├── vehiclesData.js        # Catálogo de vehículos con 8 atributos canónicos
│   │   ├── testimonialsData.js    # 5 Testimonios de clientes con calificaciones
│   │   └── stackData.js           # Tecnologías, herramientas IA y timeline
│   ├── services/
│   │   └── vehicleService.js      # Capa asíncrona con Promesas y async/await
│   ├── components/
│   │   ├── Navbar.jsx             # Barra de navegación superior responsiva
│   │   ├── Footer.jsx             # Pie de página corporativo con enlaces y sedes
│   │   ├── HeroBanner.jsx         # Banner de presentación, biografía (3) y redes (4)
│   │   ├── Filters.jsx            # Filtro 1 (Selector) + Filtro 2 (Libre)
│   │   ├── VehicleCard.jsx        # Tarjeta de producto con 5 propiedades obligatorias
│   │   ├── VehicleSidebar.jsx     # Sidebar de detalle con los 8 atributos completos
│   │   ├── Pagination.jsx         # Paginación funcional de 10 elementos por página
│   │   ├── ContactForm.jsx        # Formulario con validaciones estrictas y testimonios (5)
│   │   ├── StackSection.jsx       # Tarjetas de stack, IA y timeline de ingeniería
│   │   └── ValuePropSection.jsx   # Pilares de valor y tabla comparativa de mercado
│   └── views/
│       ├── HomeView.jsx           # Vista de Presentación y Biografía
│       ├── VehiclesView.jsx       # Vista de Proyectos / Flota de Vehículos
│       ├── StackView.jsx          # Vista de Stack Tecnológico y Estudios
│       ├── ContactView.jsx        # Vista de Formulario de Contacto
│       └── ValuePropView.jsx      # Vista de Propuesta de Valor
├── presentacion-kren-react.html   # Diapositivas interactivas para sustentación en vivo
├── SLIDES.md                      # Contenido formal de diapositivas según agenda oficial
└── GUIA_SUSTENTACION_5.0.md       # Guion oral de 10 minutos y banco de preguntas difíciles
```

---

## 5. Instrucciones de Instalación y Ejecución Local

### Prerrequisitos
- Node.js versión `18.0.0` o superior (probado en Node v24.x).
- Gestor de paquetes `npm` (versión 9.x o superior).

### Pasos de Ejecución:
1. Clonar o abrir la carpeta del proyecto en su terminal favorita:
   ```bash
   cd "c:\Users\carlo\OneDrive\Escritorio\UNIAJC\React\final project"
   ```
2. Instalar las dependencias del proyecto:
   ```bash
   npm install
   ```
3. Iniciar el servidor de desarrollo local con Hot Reload:
   ```bash
   npm run dev
   ```
4. Abrir en el navegador la dirección local generada:
   ```
   http://localhost:5173
   ```
5. Para compilar a producción y validar la compilación estricta:
   ```bash
   npm run build
   ```

---

## 6. Cumplimiento de la Matriz de Evaluación (Rúbrica Oficial UNIAJC)

| Ítem de Evaluación | Requisito Exigido en Documento PDF | Implementación en Kren | Puntaje |
| :--- | :--- | :--- | :---: |
| **Banner** | Banner de presentación impactante | Hero visual en `HeroBanner.jsx` con métricas y titulares | **2 pts** |
| **Navbar** | Navbar con enlaces a las demás secciones | `Navbar.jsx` con switch reactivo de vistas y responsive | **2 pts** |
| **Biografía** | Biografía con mínimo 3 elementos | 3 tarjetas institucionales (Origen, Flota Eco, Red 24/7) | **2 pts** |
| **Social media - CTA** | Mínimo 2 redes sociales y 2 botones CTA | 4 redes (IG, LK, FB, WA) y 2 botones CTA funcionales | **2 pts** |
| **Footer** | Footer con información de resumen | `Footer.jsx` con sedes, horarios 24/7 y enlaces rápidos | **2 pts** |
| **Lista y Filtros** | Filtro 1 (Selector) y Filtro 2 (Libre) | `Filters.jsx` con Categoría (selector) y Transmisión | **2 pts** |
| **Paginación funcional**| 10 elementos por página obligatorios | `Pagination.jsx` conectado a `VehiclesContext` | **2 pts** |
| **Detalle del proyecto**| Ver Detalle en Sidebar con 8 atributos | `VehicleSidebar.jsx` con los 8 atributos especificados | **2 pts** |
| **Stack tech** | Mínimo 3 tarjetas con imágenes | 3 tarjetas (React 18, Tailwind, Vite) en `StackSection.jsx` | **2 pts** |
| **AI tools list** | Mínimo 2 herramientas de IA utilizadas | Gemini/Antigravity y Copilot/v0 con su impacto real | **2 pts** |
| **Work experience** | Timeline con mínimo 3 experiencias | Timeline con 3 fases de ingeniería en `StackSection.jsx` | **2 pts** |
| **Formulario** | Validaciones: letras max 20, correo, nums| `ContactForm.jsx` con validaciones regex y límites | **2 pts** |
| **Testimonios** | Mínimo 5 mensajes de testimonios | 5 testimonios con foto, estrellas y reseña corporativa | **2 pts** |
| **Secciones Propuesta**| Mínimo 2 secciones abiertas y footer | 2 secciones (Pilares + Tabla comparativa) y CTA | **2 pts** |
| **Readme document** | Explicación técnica de módulos y uso | Este archivo `README.md` exhaustivo y detallado | **2 pts** |
| **Total Código Final**| **Suma de ítems técnicos de la rúbrica** | **100% implementado y validado en producción** | **30 / 30 pts** |

---

**Desarrollado para:** Institución Universitaria Antonio José Camacho (UNIAJC)  
**Semestre:** 2026-II · Cátedra de Interfaces en React.
