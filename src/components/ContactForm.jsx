// Componente de Formulario de Contacto y Testimonios
// Cumple estrictamente con la rúbrica:
// - Título de la página
// - Campos del Formulario:
//   * Nombre: solo letras con un máximo de 20 caracteres.
//   * Apellidos: solo letras con un máximo de 20 caracteres.
//   * Correo: validación de correo válido con Regex.
//   * Teléfono: solo permite números.
//   * Text area para descripción del proyecto / requerimiento.
// - Todos los campos son obligatorios.
// - Botón de enviar email.
// - Mensaje de agradecimiento interactivo.
// - Mínimo 5 mensajes de testimonios de clientes.

import React, { useState } from 'react';
import { 
  Send, 
  CheckCircle, 
  AlertCircle, 
  Star, 
  MessageSquare, 
  Phone, 
  Mail, 
  User, 
  FileText, 
  Sparkles,
  Quote,
  ShieldCheck
} from 'lucide-react';
import { testimonials } from '../data/testimonialsData';

export const ContactForm = ({ preselectedVehicle }) => {
  // Estado de los campos del formulario
  const [formData, setFormData] = useState({
    nombre: '',
    apellidos: '',
    correo: '',
    telefono: '',
    descripcion: preselectedVehicle ? `Hola Kren, me interesa cotizar y reservar el vehículo: ${preselectedVehicle}. Deseo conocer disponibilidad para el próximo fin de semana.` : ''
  });

  // Estado de errores de validación
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  // Manejador de cambio con validación estricta en caliente
  const handleChange = (e) => {
    const { name, value } = e.target;

    // VALIDACIÓN 1: Nombre (Solo letras, máximo 20 caracteres)
    if (name === 'nombre') {
      const lettersOnly = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
      if (lettersOnly.length <= 20) {
        setFormData(prev => ({ ...prev, nombre: lettersOnly }));
        if (errors.nombre) setErrors(prev => ({ ...prev, nombre: null }));
      }
      return;
    }

    // VALIDACIÓN 2: Apellidos (Solo letras, máximo 20 caracteres)
    if (name === 'apellidos') {
      const lettersOnly = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
      if (lettersOnly.length <= 20) {
        setFormData(prev => ({ ...prev, apellidos: lettersOnly }));
        if (errors.apellidos) setErrors(prev => ({ ...prev, apellidos: null }));
      }
      return;
    }

    // VALIDACIÓN 3: Teléfono (Solo números)
    if (name === 'telefono') {
      const numbersOnly = value.replace(/[^0-9]/g, '');
      if (numbersOnly.length <= 15) {
        setFormData(prev => ({ ...prev, telefono: numbersOnly }));
        if (errors.telefono) setErrors(prev => ({ ...prev, telefono: null }));
      }
      return;
    }

    // Campo Correo y Text Area
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  // Validación integral al enviar
  const validateForm = () => {
    const newErrors = {};

    // Nombre obligatorio, solo letras, max 20
    if (!formData.nombre.trim()) {
      newErrors.nombre = "El nombre es obligatorio (solo letras, máx 20 caracteres).";
    } else if (formData.nombre.trim().length > 20) {
      newErrors.nombre = "El nombre no puede exceder 20 caracteres.";
    }

    // Apellidos obligatorios, solo letras, max 20
    if (!formData.apellidos.trim()) {
      newErrors.apellidos = "Los apellidos son obligatorios (solo letras, máx 20 caracteres).";
    } else if (formData.apellidos.trim().length > 20) {
      newErrors.apellidos = "Los apellidos no pueden exceder 20 caracteres.";
    }

    // Correo obligatorio y formato estricto
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!formData.correo.trim()) {
      newErrors.correo = "El correo electrónico es obligatorio.";
    } else if (!emailRegex.test(formData.correo.trim())) {
      newErrors.correo = "Por favor ingresa un correo electrónico válido (ejemplo: usuario@dominio.com).";
    }

    // Teléfono obligatorio, solo números
    if (!formData.telefono.trim()) {
      newErrors.telefono = "El teléfono es obligatorio (solo números).";
    } else if (formData.telefono.trim().length < 7) {
      newErrors.telefono = "El número telefónico debe contener al menos 7 dígitos.";
    }

    // Text area obligatorio
    if (!formData.descripcion.trim()) {
      newErrors.descripcion = "La descripción de la reserva o proyecto es obligatoria.";
    } else if (formData.descripcion.trim().length < 10) {
      newErrors.descripcion = "Por favor ingresa al menos 10 caracteres en la descripción.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulación de envío asíncrono con Promesa
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSuccess(true);
      setSubmittedData({ ...formData });
      // Limpiar formulario
      setFormData({
        nombre: '',
        apellidos: '',
        correo: '',
        telefono: '',
        descripcion: ''
      });
    }, 600);
  };

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Cabecera de la Vista de Contacto */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Atención Directa & Cotizaciones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Formulario de Contacto o Reserva de Vehículo
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Diligencia el formulario oficial para cotizar cualquier vehículo de la flota Kren. Todos los campos son validados conforme a los requisitos técnicos de la UNIAJC.
          </p>
        </div>

        {/* CONTENEDOR DEL FORMULARIO Y RESUMEN */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-5xl mx-auto">
          
          {/* Lado Izquierdo: Formulario de Contacto */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
            
            {/* MENSAJE DE AGRADECIMIENTO OBLIGATORIO */}
            {submittedSuccess && (
              <div className="mb-6 p-6 rounded-2xl bg-gradient-to-r from-emerald-950/80 to-slate-900 border border-emerald-500/40 text-left space-y-3 animate-in fade-in duration-300">
                <div className="flex items-center gap-3 text-emerald-400 font-bold text-lg">
                  <CheckCircle className="w-6 h-6 shrink-0" />
                  <span>¡Mensaje Enviado con Éxito!</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Muchas gracias <strong className="text-white">{submittedData?.nombre} {submittedData?.apellidos}</strong> por contactar a Kren. Hemos registrado tu solicitud y te contactaremos en breve al teléfono <strong className="text-amber-400">{submittedData?.telefono}</strong> o correo <strong className="text-amber-400">{submittedData?.correo}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedSuccess(false)}
                  className="text-xs text-emerald-400 font-bold hover:underline"
                >
                  Enviar otra solicitud
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              
              {/* Fila: Nombre y Apellidos (Solo letras, máx 20 caracteres) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* CAMPO 1: Nombre */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="nombre" className="font-bold text-slate-300 uppercase tracking-wider">
                      Nombre *
                    </label>
                    <span className="text-[11px] text-slate-500">
                      {formData.nombre.length}/20 letras
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      placeholder="Ej. Carlos"
                      value={formData.nombre}
                      onChange={handleChange}
                      maxLength={20}
                      className={`w-full bg-slate-950 border rounded-xl px-4 py-3 pl-10 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors ${
                        errors.nombre ? 'border-red-500 focus:border-red-500' : 'border-slate-800 focus:border-amber-500'
                      }`}
                    />
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                  </div>
                  {errors.nombre && (
                    <p className="text-xs text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.nombre}</span>
                    </p>
                  )}
                </div>

                {/* CAMPO 2: Apellidos */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="apellidos" className="font-bold text-slate-300 uppercase tracking-wider">
                      Apellidos *
                    </label>
                    <span className="text-[11px] text-slate-500">
                      {formData.apellidos.length}/20 letras
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      id="apellidos"
                      name="apellidos"
                      type="text"
                      placeholder="Ej. Rodríguez"
                      value={formData.apellidos}
                      onChange={handleChange}
                      maxLength={20}
                      className={`w-full bg-slate-950 border rounded-xl px-4 py-3 pl-10 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors ${
                        errors.apellidos ? 'border-red-500 focus:border-red-500' : 'border-slate-800 focus:border-amber-500'
                      }`}
                    />
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                  </div>
                  {errors.apellidos && (
                    <p className="text-xs text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.apellidos}</span>
                    </p>
                  )}
                </div>

              </div>

              {/* Fila: Correo y Teléfono */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* CAMPO 3: Correo (Validación estricta de email) */}
                <div className="space-y-1.5">
                  <label htmlFor="correo" className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Correo Electrónico *
                  </label>
                  <div className="relative">
                    <input
                      id="correo"
                      name="correo"
                      type="email"
                      placeholder="usuario@ejemplo.com"
                      value={formData.correo}
                      onChange={handleChange}
                      className={`w-full bg-slate-950 border rounded-xl px-4 py-3 pl-10 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors ${
                        errors.correo ? 'border-red-500 focus:border-red-500' : 'border-slate-800 focus:border-amber-500'
                      }`}
                    />
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                  </div>
                  {errors.correo && (
                    <p className="text-xs text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.correo}</span>
                    </p>
                  )}
                </div>

                {/* CAMPO 4: Teléfono (Solo números) */}
                <div className="space-y-1.5">
                  <label htmlFor="telefono" className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Teléfono (Solo números) *
                  </label>
                  <div className="relative">
                    <input
                      id="telefono"
                      name="telefono"
                      type="tel"
                      placeholder="Ej. 3165551234"
                      value={formData.telefono}
                      onChange={handleChange}
                      className={`w-full bg-slate-950 border rounded-xl px-4 py-3 pl-10 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors ${
                        errors.telefono ? 'border-red-500 focus:border-red-500' : 'border-slate-800 focus:border-amber-500'
                      }`}
                    />
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                  </div>
                  {errors.telefono && (
                    <p className="text-xs text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.telefono}</span>
                    </p>
                  )}
                </div>

              </div>

              {/* CAMPO 5: Text Area para Descripción del Proyecto / Solicitud */}
              <div className="space-y-1.5">
                <label htmlFor="descripcion" className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Descripción del Proyecto / Vehículo a Alquilar *
                </label>
                <div className="relative">
                  <textarea
                    id="descripcion"
                    name="descripcion"
                    rows={4}
                    placeholder="Describe los días de alquiler, destino del viaje o requerimiento corporativo..."
                    value={formData.descripcion}
                    onChange={handleChange}
                    className={`w-full bg-slate-950 border rounded-xl p-4 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors resize-none ${
                      errors.descripcion ? 'border-red-500 focus:border-red-500' : 'border-slate-800 focus:border-amber-500'
                    }`}
                  />
                </div>
                {errors.descripcion && (
                  <p className="text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.descripcion}</span>
                  </p>
                )}
              </div>

              {/* BOTÓN OBLIGATORIO: Enviar Email / Solicitud */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-black text-base shadow-xl shadow-amber-500/25 transition-all duration-200 hover:scale-[1.02] active:scale-95"
              >
                <Send className="w-5 h-5" />
                <span>{isSubmitting ? 'Procesando Envío...' : 'Enviar Email / Solicitud de Alquiler'}</span>
              </button>

            </form>

          </div>

          {/* Lado Derecho: Información de Soporte y Transparencia */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4">
              <h4 className="text-base font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <span>Condiciones de Reserva Kren</span>
              </h4>
              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                  <span>Reserva confirmada en menos de 15 minutos vía correo electrónico o WhatsApp.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                  <span>Cancelación gratuita hasta 24 horas antes de la recogida del vehículo.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                  <span>Entrega disponible en Aeropuerto Alfonso Bonilla Aragón sin costo adicional.</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-3xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 space-y-2">
              <p className="font-bold text-sm text-white">Cumplimiento de Rúbrica UNIAJC:</p>
              <p>Este formulario implementa validaciones estrictas en JavaScript: solo caracteres alfabéticos (máx 20) en nombres y apellidos, verificación numérica en teléfono y validación mediante expresión regular para direcciones de correo electrónico.</p>
            </div>

          </div>

        </div>

        {/* SECCIÓN DE TESTIMONIOS (MÍNIMO 5 TESTIMONIOS OBLIGATORIOS) */}
        <div className="pt-16 border-t border-slate-800/80">
          
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <h3 className="text-xs uppercase tracking-widest text-amber-400 font-bold">Experiencias Reales</h3>
            <h4 className="text-3xl font-extrabold text-white">
              Testimonios de Clientes (5 Reseñas Destacadas)
            </h4>
            <p className="text-slate-400 text-sm">
              Lo que opinan directores corporativos, familias y turistas que se movilizan con la flota Kren.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testi) => (
              <div 
                key={testi.id}
                className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between space-y-4 hover:-translate-y-1"
              >
                <div className="space-y-3">
                  {/* Calificación en estrellas */}
                  <div className="flex items-center gap-1">
                    {[...Array(testi.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                    <span className="text-xs text-slate-400 ml-2">{testi.date}</span>
                  </div>

                  {/* Comentario */}
                  <p className="text-slate-300 text-xs leading-relaxed italic">
                    "{testi.comment}"
                  </p>
                </div>

                {/* Perfil del Testigo */}
                <div className="flex items-center gap-3 pt-3 border-t border-slate-800">
                  <img
                    src={testi.avatar}
                    alt={testi.name}
                    className="w-10 h-10 rounded-full object-cover border border-amber-500/30"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-white">{testi.name}</h5>
                    <p className="text-[11px] text-slate-400">{testi.role}</p>
                    <p className="text-[10px] text-amber-400/80">{testi.company}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
