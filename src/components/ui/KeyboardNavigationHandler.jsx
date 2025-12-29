import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const KeyboardNavigationHandler = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e?.altKey && !e?.shiftKey && !e?.ctrlKey && !e?.metaKey) {
        switch (e?.key) {
          case '1':
            e?.preventDefault();
            if (location?.pathname !== '/text-capture-dashboard') {
              navigate('/text-capture-dashboard');
              announceNavigation('Dashboard');
            }
            break;
          case '2':
            e?.preventDefault();
            if (location?.pathname !== '/shorthand-dictionary') {
              navigate('/shorthand-dictionary');
              announceNavigation('Dictionary');
            }
            break;
          default:
            break;
        }
      }

      if (e?.key === 'Tab' && !e?.shiftKey && !e?.ctrlKey && !e?.metaKey) {
        const focusableElements = document.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabIndex="-1"])'
        );
        
        if (focusableElements?.length > 0) {
          const firstElement = focusableElements?.[0];
          const lastElement = focusableElements?.[focusableElements?.length - 1];
          
          if (document.activeElement === lastElement) {
            e?.preventDefault();
            firstElement?.focus();
          }
        }
      }

      if (e?.key === 'Tab' && e?.shiftKey && !e?.ctrlKey && !e?.metaKey) {
        const focusableElements = document.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabIndex="-1"])'
        );
        
        if (focusableElements?.length > 0) {
          const firstElement = focusableElements?.[0];
          const lastElement = focusableElements?.[focusableElements?.length - 1];
          
          if (document.activeElement === firstElement) {
            e?.preventDefault();
            lastElement?.focus();
          }
        }
      }
    };

    const announceNavigation = (destination) => {
      const announcement = document.createElement('div');
      announcement?.setAttribute('role', 'status');
      announcement?.setAttribute('aria-live', 'polite');
      announcement.className = 'sr-only';
      announcement.textContent = `Navigated to ${destination}`;
      document.body?.appendChild(announcement);
      
      setTimeout(() => {
        document.body?.removeChild(announcement);
      }, 1000);
    };

    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [navigate, location]);

  return null;
};

export default KeyboardNavigationHandler;