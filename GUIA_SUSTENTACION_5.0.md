# Guía Maestra de Sustentación Oral (Nota 5.0 / 100 Puntos)
## Proyecto Final: Interfaces en React — Grupo 711 (UNIAJC)
### Línea de Negocio: 3.35. Alquiler de Vehículos — Kren

---

> **Ponderación de la Sustentación:**  
> - **Slides de Presentación:** 10 puntos  
> - **Conocimiento Demostrado:** 20 puntos  
> - **Respuestas a Preguntas del Jurado:** 30 puntos  
> **Total en juego en la sustentación:** **60 Puntos (60% de la nota final)**

---

## 1. Cronograma y Distribución del Tiempo (10 Minutos Estrictos)

Los profesores de la UNIAJC son muy rigurosos con el cronómetro. La distribución ideal para obtener la calificación perfecta es:

| Minuto | Actividad | Objetivo Técnico |
| :---: | :--- | :--- |
| **0:00 - 1:30** | Diapositivas 1 a 4 (Introducción, Negocio Kren, Arquitectura) | Establecer la problemática del alquiler de autos y la arquitectura de componentes React. |
| **1:30 - 3:00** | Diapositivas 5 a 8 (Vistas del Sistema y Rúbrica) | Demostrar cómo se cumplió cada uno de los requisitos del producto empresarial. |
| **3:00 - 7:00** | **DEMO EN VIVO (4 Minutos Obligatorios)** | Mostrar el aplicativo 100% operativo en el navegador sin fallos. |
| **7:00 - 10:00** | Preguntas y Respuestas Técnicas de los Docentes | Responder con dominio técnico de JavaScript y React. |

---

## 2. Guion Paso a Paso para los 4 Minutos de Demo en Vivo

Abre la aplicación en el navegador (`http://localhost:5173`) antes de empezar a hablar.

### Minuto 1 de Demo: Vista de Presentación y Biografía
1. **Muestra el Hero Banner:**  
   *"Profesores, aquí observamos la Vista de Presentación de Kren. Tenemos una barra de navegación fija (sticky) con acceso a todas las vistas y un banner de presentación con dos botones Call To Action obligatorios: uno para ir a la flota de vehículos y otro para cotizar."*
2. **Señala la Biografía de la Empresa:**  
   *"Cumpliendo con la rúbrica, aquí está la sección de biografía dividida en 3 elementos claros: Origen de Kren erradicando cobros abusivos, Expansión hacia vehículos eléctricos, y Respaldo 24/7. Además, en la parte inferior disponemos de 4 redes sociales funcionales (Instagram, LinkedIn, Facebook, WhatsApp) y el Footer resumen."*

### Minuto 2 de Demo: Catálogo de Vehículos y las 5 Propiedades
1. **Navega a la Vista de Flota (haz clic en el Navbar o en el botón CTA):**  
   *"Pasamos a la vista de proyectos/vehículos. La lista carga inicialmente los 10 primeros vehículos con paginación funcional. Cada tarjeta muestra las 5 propiedades obligatorias exigidas por la rúbrica: 1. Marca y Modelo, 2. Categoría en badge, 3. Tarifa diaria en pesos colombianos, 4. Tipo de transmisión y 5. Capacidad de pasajeros."*

### Minuto 3 de Demo: Filtros y Paginación
1. **Interactúa con el Filtro 1 (Selector Obligatorio de Categoría):**  
   *Selecciona por ejemplo "SUV" y haz clic en "Filtrar".*  
   *"El Filtro 1 es un selector obligatorio por Categoría. Al aplicar el filtro, el sistema procesa de forma asíncrona mediante Promesas en JavaScript y actualiza el arreglo inmutable de vehículos."*
2. **Interactúa con el Filtro 2 (Libre Elección - Transmisión):**  
   *Selecciona "Automática". Luego haz clic en "Limpiar Filtros" para mostrar que todo vuelve al estado inicial.*
3. **Muestra la Paginación:**  
   *Haz clic en la página 2 y página 3.*  
   *"La paginación está configurada a 10 elementos estrictos por página, calculando dinámicamente el total de páginas y permitiendo navegación reactiva."*

### Minuto 4 de Demo: Sidebar con 8 Atributos y Formulario con Validaciones
1. **Haz clic en el botón "Ver Detalle" de cualquier tarjeta (ej. Toyota RAV4 o Tesla Model 3):**  
   *"Al presionar 'Ver Detalle', se despliega este Sidebar lateral (off-canvas). El servicio asíncrono carga la totalidad de los 8 atributos obligatorios: 1. Modelo, 2. Año, 3. Categoría, 4. Tarifa por día, 5. Transmisión, 6. Pasajeros y equipaje, 7. Combustible y rendimiento, y 8. Sede de recogida con seguro todo riesgo incluido. Si presiono Escape o el botón cerrar, el sidebar se oculta fluidamente."*
2. **Haz clic en "Cotizar / Reservar Este Vehículo" en el Sidebar:**  
   *Esto te lleva automáticamente a la vista de Contacto con la descripción del auto ya prellenada.*
3. **Muestra las Validaciones Estrictas del Formulario:**  
   - Intenta escribir números en el campo Nombre: demuestra que la validación en caliente no lo permite y que tiene un límite de 20 caracteres.
   - Escribe letras en el campo Teléfono: demuestra que solo admite números.
   - Escribe un correo inválido como `prueba` y presiona Enviar: muestra el mensaje de error de formato.
   - Llena el formulario correctamente y envía: muestra el **mensaje de agradecimiento interactivo** que confirma los datos del usuario.
4. **Muestra los Testimonios:**  
   *"Inmediatamente abajo encontramos los 5 testimonios de clientes con sus 5 estrellas y reseñas institucionales."*

---

## 3. Banco de Preguntas Típicas de los Docentes y Respuestas Ganadoras

Los profesores evaluarán tu conocimiento de **JavaScript** y **React**. Aquí están las preguntas más frecuentes que hacen en la sustentación y cómo responderlas para sacar la nota máxima:

---

### Pregunta 1: *"¿Dónde y cómo implementaste el hook `useContext` y qué ventaja aporta al proyecto?"*
> **Respuesta Ganadora:**  
> *"Creamos el contexto centralizado en `src/context/VehiclesContext.jsx`. La gran ventaja técnica es que elimina el problema de 'prop drilling' (pasar propiedades manualmente a través de múltiples niveles de componentes intermedios). Gracias a `useContext`, cualquier componente —como `Filters`, `Pagination`, `VehicleCard` o el `VehicleSidebar`— puede acceder y modificar el estado de la flota, los filtros activos o el vehículo seleccionado para el detalle, de manera limpia, centralizada y reactiva."*

---

### Pregunta 2: *"¿Cómo gestionaste los procesos asíncronos y las Promesas en JavaScript?"*
> **Respuesta Ganadora:**  
> *"Lo implementamos en la capa de servicios en `src/services/vehicleService.js`. En lugar de manipular los datos estáticamente en la vista, creamos funciones que retornan una `new Promise((resolve, reject) => { ... })`. Simulamos una llamada asíncrona real con `setTimeout`, gestionando estados de carga (`isLoading`), captura de errores con bloques `try-catch` y consumiendo las respuestas de manera síncrona visualmente mediante la sintaxis moderna de `async / await` dentro de un hook `useEffect` en el contexto."*

---

### Pregunta 3: *"¿Qué ocurre con el ciclo de vida del componente en React y cómo lo controlaste con `useEffect`?"*
> **Respuesta Ganadora:**  
> *"El ciclo de vida en componentes funcionales de React se controla a través de `useEffect`. Por ejemplo:  
> 1. **Fase de Montaje:** Usamos un `useEffect` con arreglo de dependencias vacío `[]` para ejecutar la carga inicial de los 10 primeros vehículos una sola vez cuando la aplicación se monta en el DOM.  
> 2. **Fase de Actualización:** En funciones como `fetchVehicles` usamos `useCallback` con dependencias explícitas para evitar re-renderizados innecesarios.  
> 3. **Fase de Desmontaje / Limpieza:** En componentes como el `VehicleSidebar`, usamos una función de retorno en el `useEffect` para limpiar los event listeners del teclado (`window.removeEventListener('keydown')`) y una bandera `isMounted` en promesas para prevenir fugas de memoria (memory leaks)."*

---

### Pregunta 4: *"Explícame cómo hiciste para que el formulario no permita números en el nombre ni letras en el teléfono."*
> **Respuesta Ganadora:**  
> *"Implementamos validación preventiva y controlada en tiempo real en el manejador `handleChange` de JavaScript:  
> - Para los campos **Nombre** y **Apellidos**, capturamos el evento `e.target.value` y aplicamos una expresión regular `.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '')` que elimina automáticamente cualquier carácter que no sea una letra o espacio, restringiendo además la longitud con `.length <= 20`.  
> - Para el campo **Teléfono**, aplicamos `.replace(/[^0-9]/g, '')`, permitiendo únicamente dígitos numéricos.  
> - Además, en el `onSubmit`, ejecutamos una función `validateForm()` que comprueba la presencia de todos los campos obligatorios y valida el correo con un Regex estándar RFC antes de permitir el envío."*

---

### Pregunta 5: *"¿Por qué la arquitectura del proyecto separa los datos, los servicios, los componentes y las vistas?"*
> **Respuesta Ganadora:**  
> *"Aplicamos el principio de **Separación de Responsabilidades** (SoC). La carpeta `data/` almacena la fuente única de verdad; `services/` aísla la lógica asíncrona y consultas de red; `context/` gestiona el estado global de la aplicación; `components/` contiene elementos reutilizables de interfaz (UI); y `views/` orquesta la composición de las pantallas principales. Esto hace que el código sea testeable, mantenible, escalable y previene que la vista contenga lógica de negocio pesada."*

---

### Pregunta 6: *"¿Cómo garantizaste que se cargaran exactamente 10 elementos por página en el catálogo?"*
> **Respuesta Ganadora:**  
> *"En el servicio `getVehicles`, recibimos los parámetros `page` y `limit = 10`. Aplicamos los métodos funcionales de arreglos en JavaScript: primero `.filter()` para aplicar las condiciones de categoría y transmisión, y luego `.slice(startIndex, startIndex + limit)`, donde `startIndex = (currentPage - 1) * limit`. De este modo, la vista siempre recibe una porción exacta de 10 elementos, y calculamos el total de páginas mediante `Math.ceil(total / limit)`."*

---

## 4. Consejos Clave para Asegurar el 5.0
1. **Viste formal:** La rúbrica evalúa la presentación personal y el lenguaje técnico de ingeniería de software.
2. **Habla con seguridad:** Usa términos precisos: *Hooks, Props, Inmutabilidad, Asincronismo, Promesas, Context API, Virtual DOM, Renderizado Condicional*.
3. **No te apresures en el demo:** Tienes 4 minutos completos; muéstralo con calma y fluidez.
4. **Entrega a tiempo:** Asegúrate de enviar las diapositivas y el enlace de GitHub el domingo previo a la sustentación tal como exige la página 6 del documento oficial.
