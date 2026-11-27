// Vista de Formulario de Contacto o Reserva (ContactView)
import React from 'react';
import { ContactForm } from '../components/ContactForm';

export const ContactView = ({ preselectedVehicle }) => {
  return (
    <div className="animate-in fade-in duration-300">
      <ContactForm preselectedVehicle={preselectedVehicle} />
    </div>
  );
};
