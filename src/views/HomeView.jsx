// Vista de Presentación y Biografía (HomeView)
import React from 'react';
import { HeroBanner } from '../components/HeroBanner';

export const HomeView = ({ setCurrentView }) => {
  return (
    <div className="animate-in fade-in duration-300">
      <HeroBanner setCurrentView={setCurrentView} />
    </div>
  );
};
