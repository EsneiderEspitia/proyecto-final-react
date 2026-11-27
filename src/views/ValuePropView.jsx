// Vista de Propuesta de Valor (ValuePropView)
import React from 'react';
import { ValuePropSection } from '../components/ValuePropSection';

export const ValuePropView = ({ setCurrentView }) => {
  return (
    <div className="animate-in fade-in duration-300">
      <ValuePropSection setCurrentView={setCurrentView} />
    </div>
  );
};
