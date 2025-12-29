import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from './AppIcon';
import Button from './ui/Button';


const OnboardingTutorial = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [highlightedElement, setHighlightedElement] = useState(null);

  const steps = [
    {
      id: 'welcome',
      title: 'Welcome to ClipShorthand!',
      description: 'Let\'s take a quick tour of the key features to help you get started with converting text to shorthand notation.',
      target: null,
      position: 'center',
      page: '/text-capture-dashboard',
      action: null
    },
    {
      id: 'input-panel',
      title: 'Text Input',
      description: 'Type or paste your text here. You can also use the Paste button to quickly insert clipboard content.',
      target: '[data-onboarding="input-panel"]',
      position: 'right',
      page: '/text-capture-dashboard',
      action: null
    },
    {
      id: 'convert-button',
      title: 'Convert to Shorthand',
      description: 'Click this button to convert your input text into shorthand notation using your active dictionary rules.',
      target: '[data-onboarding="convert-button"]',
      position: 'top',
      page: '/text-capture-dashboard',
      action: null
    },
    {
      id: 'output-panel',
      title: 'Shorthand Output',
      description: 'Your converted shorthand appears here. Use Copy to clipboard or Export to save your results.',
      target: '[data-onboarding="output-panel"]',
      position: 'left',
      page: '/text-capture-dashboard',
      action: null
    },
    {
      id: 'rules-panel',
      title: 'Shorthand Rules',
      description: 'View and manage your active shorthand conversion rules. Toggle rules on/off to customize your conversions.',
      target: '[data-onboarding="rules-panel"]',
      position: 'top',
      page: '/text-capture-dashboard',
      action: null
    },
    {
      id: 'dictionary-nav',
      title: 'Dictionary Management',
      description: 'Navigate to the Dictionary page to add, edit, or organize your shorthand rules and abbreviations.',
      target: '[data-onboarding="dictionary-nav"]',
      position: 'bottom',
      page: '/text-capture-dashboard',
      action: () => navigate('/shorthand-dictionary')
    },
    {
      id: 'dictionary-add',
      title: 'Add New Rules',
      description: 'Click here to add new shorthand abbreviations to your dictionary. Create custom rules for your specific needs.',
      target: '[data-onboarding="add-entry-button"]',
      position: 'bottom',
      page: '/shorthand-dictionary',
      action: null
    },
    {
      id: 'dictionary-search',
      title: 'Search & Filter',
      description: 'Use search and filters to quickly find specific rules in your dictionary. Filter by category or custom entries.',
      target: '[data-onboarding="search-bar"]',
      position: 'bottom',
      page: '/shorthand-dictionary',
      action: null
    },
    {
      id: 'complete',
      title: 'You\'re All Set!',
      description: 'You\'ve completed the tutorial. Start converting your text to shorthand notation. You can restart this tutorial anytime from Settings.',
      target: null,
      position: 'center',
      page: '/shorthand-dictionary',
      action: null
    }
  ];

  const currentStepData = steps?.[currentStep];

  useEffect(() => {
    if (!isOpen) return;

    // Navigate to the correct page for the current step
    if (currentStepData?.page && window.location?.pathname !== currentStepData?.page) {
      navigate(currentStepData?.page);
    }

    // Wait for navigation and DOM to update
    const timer = setTimeout(() => {
      if (currentStepData?.target) {
        const element = document.querySelector(currentStepData?.target);
        if (element) {
          setHighlightedElement(element);
          // Scroll element into view
          element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      } else {
        setHighlightedElement(null);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [currentStep, isOpen, currentStepData, navigate]);

  const handleNext = () => {
    if (currentStepData?.action) {
      currentStepData?.action();
    }
    
    if (currentStep < steps?.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    localStorage.setItem('onboardingCompleted', 'true');
    onClose();
  };

  const handleComplete = () => {
    localStorage.setItem('onboardingCompleted', 'true');
    onClose();
  };

  const getTooltipPosition = () => {
    if (!highlightedElement) return { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' };

    const rect = highlightedElement?.getBoundingClientRect();
    const position = currentStepData?.position || 'bottom';
    const offset = 20;

    switch (position) {
      case 'top':
        return {
          top: `${rect?.top - offset}px`,
          left: `${rect?.left + rect?.width / 2}px`,
          transform: 'translate(-50%, -100%)'
        };
      case 'bottom':
        return {
          top: `${rect?.bottom + offset}px`,
          left: `${rect?.left + rect?.width / 2}px`,
          transform: 'translate(-50%, 0)'
        };
      case 'left':
        return {
          top: `${rect?.top + rect?.height / 2}px`,
          left: `${rect?.left - offset}px`,
          transform: 'translate(-100%, -50%)'
        };
      case 'right':
        return {
          top: `${rect?.top + rect?.height / 2}px`,
          left: `${rect?.right + offset}px`,
          transform: 'translate(0, -50%)'
        };
      case 'center':
      default:
        return {
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)'
        };
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/60 z-[250] transition-opacity duration-300" />
      {/* Highlight spotlight */}
      {highlightedElement && (
        <div
          className="fixed z-[251] pointer-events-none transition-all duration-300"
          style={{
            top: `${highlightedElement?.getBoundingClientRect()?.top - 8}px`,
            left: `${highlightedElement?.getBoundingClientRect()?.left - 8}px`,
            width: `${highlightedElement?.getBoundingClientRect()?.width + 16}px`,
            height: `${highlightedElement?.getBoundingClientRect()?.height + 16}px`,
            boxShadow: '0 0 0 4px rgba(37, 99, 235, 0.5), 0 0 0 9999px rgba(0, 0, 0, 0.6)',
            borderRadius: '8px'
          }}
        />
      )}
      {/* Tooltip */}
      <div
        className="fixed z-[252] w-full max-w-md transition-all duration-300"
        style={getTooltipPosition()}
      >
        <div className="bg-card rounded-lg shadow-lg border border-border p-6 mx-4">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Icon name="Lightbulb" size={20} color="var(--color-primary)" />
              </div>
              <div>
                <h3 className="text-lg font-heading font-semibold text-foreground">
                  {currentStepData?.title}
                </h3>
                <p className="text-xs text-muted-foreground">
                  Step {currentStep + 1} of {steps?.length}
                </p>
              </div>
            </div>
            <button
              onClick={handleSkip}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Skip tutorial"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          {/* Content */}
          <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
            {currentStepData?.description}
          </p>

          {/* Progress bar */}
          <div className="mb-6">
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${((currentStep + 1) / steps?.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSkip}
            >
              Skip Tutorial
            </Button>
            <div className="flex space-x-2">
              {currentStep > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  iconName="ChevronLeft"
                  iconPosition="left"
                  onClick={handlePrevious}
                >
                  Previous
                </Button>
              )}
              <Button
                variant="default"
                size="sm"
                iconName={currentStep === steps?.length - 1 ? "Check" : "ChevronRight"}
                iconPosition="right"
                onClick={handleNext}
              >
                {currentStep === steps?.length - 1 ? 'Finish' : 'Next'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OnboardingTutorial;