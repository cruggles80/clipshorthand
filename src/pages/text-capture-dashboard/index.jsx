import React, { useState, useEffect } from 'react';
import TabNavigation from '../../components/ui/TabNavigation';
import ActiveStateIndicator from '../../components/ui/ActiveStateIndicator';
import KeyboardNavigationHandler from '../../components/ui/KeyboardNavigationHandler';
import InputPanel from './components/InputPanel';
import OutputPanel from './components/OutputPanel';
import ShorthandRulesPanel from './components/ShorthandRulesPanel';
import BatchProcessingPanel from './components/BatchProcessingPanel';
import ConversionStats from './components/ConversionStats';
import OnboardingTutorial from '../../components/OnboardingTutorial';

import { getShorthandRules, saveShorthandRules } from '../../utils/shorthandRulesManager';
import { getTextCleanupSettings } from '../settings-screen/components/TextCleanupSection';

const TextCaptureDashboard = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [rulesExpanded, setRulesExpanded] = useState(false);
  const [conversionHistory, setConversionHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [removePunctuation, setRemovePunctuation] = useState(true);
  const [removeParentheses, setRemoveParentheses] = useState(true);
  const [removeDegreeQuotes, setRemoveDegreeQuotes] = useState(true);
  const [shorthandLineLength, setShorthandLineLength] = useState(45);
  const [uppercaseOutput, setUppercaseOutput] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);

  const [shorthandRules, setShorthandRules] = useState([]);

  useEffect(() => {
    const rules = getShorthandRules();
    setShorthandRules(rules);

    const handleRulesUpdate = () => {
      const updatedRules = getShorthandRules();
      setShorthandRules(updatedRules);
    };

    window.addEventListener('shorthandRulesUpdated', handleRulesUpdate);
    return () => window.removeEventListener('shorthandRulesUpdated', handleRulesUpdate);
  }, []);

  // Load text cleanup settings from localStorage
  useEffect(() => {
    const settings = getTextCleanupSettings();
    setRemoveParentheses(settings?.removeParentheses ?? true);
    setRemoveDegreeQuotes(settings?.removeDegreeQuotes ?? true);
    setShorthandLineLength(settings?.shorthandLineLength ?? 45);
    setUppercaseOutput(settings?.uppercaseOutput ?? true);

    const handleSettingsUpdate = () => {
      const updatedSettings = getTextCleanupSettings();
      setRemoveParentheses(updatedSettings?.removeParentheses ?? true);
      setRemoveDegreeQuotes(updatedSettings?.removeDegreeQuotes ?? true);
      setShorthandLineLength(updatedSettings?.shorthandLineLength ?? 45);
      setUppercaseOutput(updatedSettings?.uppercaseOutput ?? true);
    };

    window.addEventListener('textCleanupSettingsUpdated', handleSettingsUpdate);
    return () => window.removeEventListener('textCleanupSettingsUpdated', handleSettingsUpdate);
  }, []);

  // Check if onboarding should be shown
  useEffect(() => {
    const onboardingCompleted = localStorage.getItem('onboardingCompleted');
    if (!onboardingCompleted) {
      // Delay to allow page to render first
      const timer = setTimeout(() => {
        setShowOnboarding(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []);

  // Listen for onboarding restart from settings
  useEffect(() => {
    const handleRestartOnboarding = () => {
      setShowOnboarding(true);
    };

    window.addEventListener('restartOnboarding', handleRestartOnboarding);
    return () => window.removeEventListener('restartOnboarding', handleRestartOnboarding);
  }, []);

  const [stats, setStats] = useState({
    totalConversions: 0,
    charactersSaved: 0,
    activeRules: 0,
    avgReduction: 0
  });

  useEffect(() => {
    setStats((prev) => ({
      ...prev,
      activeRules: shorthandRules?.filter((r) => r?.enabled)?.length
    }));
  }, [shorthandRules]);

  const applyShorthandRules = (text) => {
    let converted = text;
    const enabledRules = shorthandRules?.filter((rule) => rule?.enabled);

    enabledRules?.forEach((rule) => {
      const regex = new RegExp(`\\b${rule.original}\\b`, 'gi');
      converted = converted?.replace(regex, rule?.shorthand);
    });

    return converted;
  };

  const applyTextCleanup = (text) => {
    let cleaned = text;

    // Remove text between parentheses (including the parentheses)
    if (removeParentheses) {
      cleaned = cleaned?.replace(/\s*\([^)]*\)/g, '');
    }

    // Remove text between ° and " (including the symbols)
    if (removeDegreeQuotes) {
      cleaned = cleaned?.replace(/°[^"]*"/g, '');
    }

    return cleaned;
  };

  const wrapTextToWidth = (text, maxWidth = 45) => {
    if (!text) return '';

    // Remove all newlines and join into single text
    const singleLineText = text?.replace(/\n/g, ' ')?.replace(/\s+/g, ' ')?.trim();

    const lines = [];
    const words = singleLineText?.split(' ');
    let currentLine = '';

    words?.forEach((word) => {
      if (currentLine?.length === 0) {
        currentLine = word;
      } else if ((currentLine + ' ' + word)?.length <= maxWidth) {
        currentLine += ' ' + word;
      } else {
        lines?.push(currentLine);
        currentLine = word;
      }
    });

    if (currentLine?.length > 0) {
      lines?.push(currentLine);
    }

    // Remove spaces before forward slashes
    return lines?.join('\n')?.replace(/\s+\//g, '/');
  };

  const handleConvert = () => {
    if (!inputText?.trim()) return;

    setIsProcessing(true);

    setTimeout(() => {
      let converted = applyShorthandRules(inputText);
      converted = applyTextCleanup(converted);
      converted = wrapTextToWidth(converted, shorthandLineLength);

      // Apply uppercase transformation if enabled
      if (uppercaseOutput) {
        converted = converted?.toUpperCase();
      }

      setOutputText(converted);

      const newHistory = conversionHistory?.slice(0, historyIndex + 1);
      newHistory?.push({ original: inputText, converted });
      setConversionHistory(newHistory);
      setHistoryIndex(newHistory?.length - 1);

      const charsSaved = inputText?.length - converted?.length;
      const reduction = Math.round(charsSaved / inputText?.length * 100);

      setStats((prev) => ({
        totalConversions: prev?.totalConversions + 1,
        charactersSaved: prev?.charactersSaved + charsSaved,
        activeRules: shorthandRules?.filter((r) => r?.enabled)?.length,
        avgReduction: Math.round((prev?.avgReduction * prev?.totalConversions + reduction) / (prev?.totalConversions + 1))
      }));

      setIsProcessing(false);
    }, 500);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setInputText(conversionHistory?.[newIndex]?.original);
      setOutputText(conversionHistory?.[newIndex]?.converted);
    }
  };

  const handleRedo = () => {
    if (historyIndex < conversionHistory?.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setInputText(conversionHistory?.[newIndex]?.original);
      setOutputText(conversionHistory?.[newIndex]?.converted);
    }
  };

  const handleCopy = () => {
    alert('Copied to clipboard!');
  };

  const handleExport = (format) => {
    alert(`Exporting as ${format?.toUpperCase()}...`);
  };

  const handleBatchProcess = (files) => {
    alert(`Processed ${files?.length} files successfully!`);
  };

  const handlePasteFromClipboard = () => {
    console.log('Text pasted from clipboard');
  };

  const handleClearInput = () => {
    setOutputText('');
  };

  const handleUpdateRules = (updatedRules) => {
    setShorthandRules(updatedRules);
    saveShorthandRules(updatedRules);
  };

  const handleToggleRemovePunctuation = () => {
    setRemovePunctuation(!removePunctuation);
  };

  const handleToggleRemoveParentheses = () => {
    setRemoveParentheses(!removeParentheses);
  };

  const handleToggleRemoveDegreeQuotes = () => {
    setRemoveDegreeQuotes(!removeDegreeQuotes);
  };

  return (
    <div className="min-h-screen bg-background">
      <TabNavigation />
      <ActiveStateIndicator />
      <KeyboardNavigationHandler />
      <OnboardingTutorial
        isOpen={showOnboarding}
        onClose={() => setShowOnboarding(false)} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">LEGAL DESCRIPTION TO SHORTHAND

          </h1>
          <p className="text-sm md:text-base text-muted-foreground">
            Convert your text into standardized shorthand notation instantly
          </p>
        </div>

        <div className="mb-6 md:mb-8">
          <ConversionStats stats={stats} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
          <div className="h-[500px] md:h-[600px]" data-onboarding="input-panel">
            <InputPanel
              inputText={inputText}
              setInputText={setInputText}
              onConvert={handleConvert}
              isProcessing={isProcessing}
              onPasteFromClipboard={handlePasteFromClipboard}
              onClearInput={handleClearInput}
              removePunctuation={removePunctuation}
              onToggleRemovePunctuation={handleToggleRemovePunctuation}
              removeParentheses={removeParentheses}
              onToggleRemoveParentheses={handleToggleRemoveParentheses}
              removeDegreeQuotes={removeDegreeQuotes}
              onToggleRemoveDegreeQuotes={handleToggleRemoveDegreeQuotes} />

          </div>

          <div className="h-[500px] md:h-[600px]" data-onboarding="output-panel">
            <OutputPanel
              outputText={outputText}
              onCopy={handleCopy}
              onExport={handleExport}
              onUndo={handleUndo}
              onRedo={handleRedo}
              canUndo={historyIndex > 0}
              canRedo={historyIndex < conversionHistory?.length - 1}
              conversionHistory={conversionHistory}
              removePunctuation={removePunctuation}
              onToggleRemovePunctuation={handleToggleRemovePunctuation} />

          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          <div className="lg:col-span-2" data-onboarding="rules-panel">
            <ShorthandRulesPanel
              rules={shorthandRules}
              onUpdateRules={handleUpdateRules}
              isExpanded={rulesExpanded}
              onToggle={() => setRulesExpanded(!rulesExpanded)} />

          </div>

          




        </div>
      </main>
    </div>);

};

export default TextCaptureDashboard;