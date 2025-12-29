import React from 'react';
import { useLocation } from 'react-router-dom';

const ActiveStateIndicator = () => {
  const location = useLocation();

  const getActiveLabel = () => {
    switch (location?.pathname) {
      case '/text-capture-dashboard':
        return 'Dashboard';
      case '/shorthand-dictionary':
        return 'Dictionary';
      default:
        return 'Dashboard';
    }
  };

  return (
    <div 
      className="sr-only" 
      role="status" 
      aria-live="polite" 
      aria-atomic="true"
    >
      Currently viewing: {getActiveLabel()}
    </div>
  );
};

export default ActiveStateIndicator;