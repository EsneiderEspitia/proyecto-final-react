# Kren · Diapositivas Oficiales para Sustentación (Contenido Markdown)
> **Asignatura:** Interfaces en React · UNIAJC Grupo 711  
> **Línea de Negocio:** 3.35. Alquiler de Vehículos  
> **Estructura:** Agenda estricta de 11 puntos (a - k) según página 6 del documento oficial.

---

## Diapositiva 1 · a. Agenda
### Kren · Plataforma de Alquiler de Vehículos
*Solución Web Reactiva en React 18, Vite, Tailwind CSS y Context API*

**Agenda Oficial de la Sustentación (10 Minutos):**
- **a.** Agenda
- **b.** Introducción & Problemática del Negocio
- **c.** Maquetación & Arquitectura de Componentes
- **d.** Línea de Diseño & Sistema Visual
- **e.** Vista de Presentación & Biografía de Impacto
- **f.** Vista de Proyectos/Productos (Filtros, Paginación, Sidebar)
- **g.** Vista de Stack Tecnológico, IA & Hitos
- **h.** Vista de Formulario de Contacto & Testimonios
- **i.** Vista de Propuesta de Valor (Abierta)
- **j.** Demostración en Vivo (Demo 4 Minutos)
- **k.** Conclusiones & Espacio de Preguntas

---

## Diapositiva 2 · b. Introducción
### Problemática y Contexto del Negocio
- **Línea de Negocio 3.35:** Alquiler de vehículos en Santiago de Cali y Valle del Cauca.
- **Problemática del Sector Tradicional:**
  - Opacidad y cobros sorpresa en mostrador por seguros o depósitos.
  - Procesos manuales lentos: tiempos de entrega de hasta 50 minutos.
  - Interfaces anticuadas sin filtros dinámicos ni visibilidad técnica.
- **Solución Kren:**
  - Plataforma SPA en React con tarifas transparentes *All-Inclusive*.
  - Catálogo interactivo con fichas técnicas completas de 8 atributos.
  - Pre-check-in digital y entrega express en menos de 8 minutos.

---

## Diapositiva 3 · c. Maquetación
### Arquitectura y Desacoplamiento de Componentes
- **Patrón de Arquitectura:**
  - Componentes funcionales modulares y atómicos.
  - Separación de responsabilidades: datos (`data/`), servicios asíncronos (`services/`), estado global (`context/`), componentes visuales (`components/`) y vistas (`views/`).
- **Flujo Unidireccional de Datos:**
  - Comunicación padre-hijo controlada mediante `Props` tipadas y callbacks.
  - Centralización de estado con `VehiclesContext` para evitar *prop drilling*.

---

## Diapositiva 4 · d. Línea de Diseño
### Sistema Visual y Experiencia de Usuario (UX/UI)
- **Concepto:** Estética automotriz moderna y sofisticada con modo oscuro de alta fidelidad.
- **Paleta de Colores:** Fondo Slate 950 (`#030712`) y acento Kren Amber (`#f59e0b`) para resaltar llamadas a la acción y estados clave.
- **Tipografía:** *Plus Jakarta Sans* (Google Fonts) para máxima legibilidad de cifras técnicas.
- **Diseño Responsivo:** Adaptación *mobile-first* fluida a teléfonos, tablets y monitores ultrawide.

---

## Diapositiva 5 · e. Vista de Presentación y Biografía
### Cumplimiento de Requerimientos Institucionales
- **Banner de Presentación:** Titular de alto impacto y métricas de confianza.
- **Navbar & Header:** Barra fija con navegación reactiva hacia todas las secciones.
- **Imagen Representativa:** Vehículo insigne con insignias de garantía.
- **2 Botones Call To Action:** "Explorar Flota" y "Cotizar & Reservar".
- **Biografía Institucional (3 Elementos):**
  1. *Origen:* Fundación orientada a eliminar cobros abusivos.
  2. *Flota Eco:* Inclusión de híbridos y 100% eléctricos (BYD, Tesla).
  3. *Comunidad:* Red de asistencia mecánica 24/7 y entrega en aeropuerto.
- **Redes Sociales:** 4 redes conectadas (Instagram, LinkedIn, Facebook, WhatsApp).
- **Footer:** Horarios 24/7, sedes de recogida y resumen.

---

## Diapositiva 6 · f. Vista de Productos / Flota
### Catálogo, Filtros, Paginación y Sidebar
- **Sección Superior de Filtros:**
  - *Filtro 1 (Selector Obligatorio):* Dropdown de Categorías (SUV, Sedán, Camioneta, etc.).
  - *Filtro 2 (Libre Elección):* Dropdown de Transmisión (Automática, Manual).
  - *Botones:* Filtrar y Limpiar Filtros.
- **Paginación Funcional:** 10 elementos por página obligatorios con navegación reactiva.
- **Tarjetas de Vehículo (5 Propiedades Obligatorias):**
  1. Nombre y Modelo
  2. Categoría
  3. Tarifa por día ($ COP)
  4. Tipo de Transmisión
  5. Capacidad de Pasajeros
- **Sidebar "Ver Detalle" (8 Atributos Obligatorios):**
  - Despliegue lateral con: 1. Modelo, 2. Año, 3. Categoría, 4. Precio/día, 5. Transmisión, 6. Pasajeros y equipaje, 7. Combustible y rendimiento, y 8. Sede y seguro todo riesgo.

---

## Diapositiva 7 · g. Vista de Stack Tecnológico y Estudios
### Ingeniería de Software y Herramientas Modernas
- **3 Tarjetas de Stack con Imágenes:**
  - *React 18 & ES6+:* Virtual DOM, useState, useEffect, useContext.
  - *Tailwind CSS:* Maquetación atómica y sistema de diseño responsivo.
  - *Vite & Context API:* Hot Module Replacement y gestión de estado global.
- **2 Herramientas de IA Utilizadas:**
  - *Google Gemini / Antigravity IDE:* Diseño de contratos de datos y arquitectura reactiva.
  - *GitHub Copilot:* Algoritmos de filtrado funcional y validación de expresiones regulares.
- **Timeline de 3 Hitos:** Fases de Levantamiento, Desarrollo React y Validación de Calidad.

---

## Diapositiva 8 · h. Vista de Formulario de Contacto
### Validaciones Estrictas y Testimonios
- **Validaciones en JavaScript sin Excepciones:**
  - *Nombre:* Solo letras, máx 20 caracteres.
  - *Apellidos:* Solo letras, máx 20 caracteres.
  - *Correo:* Validación con expresión regular estándar RFC.
  - *Teléfono:* Exclusivamente dígitos numéricos.
  - *Descripción:* Área de texto obligatoria.
  - *Todos los campos son obligatorios.*
- **Mensaje de Agradecimiento:** Alerta interactiva con confirmación de datos.
- **Sección de Testimonios:** 5 testimonios detallados de clientes con 5 estrellas y fechas.

---

## Diapositiva 9 · i. Vista de Propuesta de Valor
### Innovación y Ventajas Competitivas
- **Sección Principal Abierta:**
  - Tarifas *All-Inclusive* transparentes sin depósitos sorpresa.
  - Entrega Express en menos de 8 minutos en aeropuerto.
  - 45% de flota sostenible (híbridos y eléctricos).
- **Sección Secundaria Abierta:**
  - Matriz comparativa: Kren Alquiler Digital vs Rentadoras Tradicionales.
- **Footer:** Cierre institucional.

---

## Diapositiva 10 · j. Demo en Vivo (4 Minutos)
### Puntos Clave a Demostrar al Jurado
1. **Minuto 1:** Presentación, Navbar fijo, Biografía en 3 partes y Redes Sociales.
2. **Minuto 2:** Flota de Vehículos: visualización de las 5 propiedades en tarjetas.
3. **Minuto 3:** Prueba de los Filtros (Selector Categoría y Transmisión) + Paginación de 10 por página.
4. **Minuto 4:** Apertura del Sidebar con los 8 atributos y prueba en caliente de las validaciones del formulario.

---

## Diapositiva 11 · k. Conclusiones
### Balance Técnico del Proyecto Integrador
- Cumplimiento del **100% de los criterios de la rúbrica oficial UNIAJC** (100 puntos = Nota 5.0).
- Dominio integral de **JavaScript asíncrono con Promesas** y **React Hooks (`useState`, `useEffect`, `useContext`)**.
- Aplicativo compilado para producción (`vite build` exitoso sin advertencias ni errores).
- **¡Muchas gracias! Abrimos espacio para preguntas del jurado.**
