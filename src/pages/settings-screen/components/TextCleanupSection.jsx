import React, { useState, useEffect } from 'react';
import { Checkbox } from '../../../components/ui/Checkbox';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const TEXT_CLEANUP_SETTINGS_KEY = 'clipshorthand_text_cleanup_settings';

export const getTextCleanupSettings = () => {
  try {
    const stored = localStorage.getItem(TEXT_CLEANUP_SETTINGS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading text cleanup settings:', error);
  }
  
  // Default settings
  return {
    removeParentheses: true,
    removeDegreeQuotes: true,
    shorthandLineLength: 45,
    uppercaseOutput: true
  };
};

const TextCleanupSection = ({ onSave, onError }) => {
  const [settings, setSettings] = useState({
    removeParentheses: true,
    removeDegreeQuotes: true,
    shorthandLineLength: 45,
    uppercaseOutput: true
  });

  useEffect(() => {
    const loadedSettings = getTextCleanupSettings();
    setSettings(loadedSettings);
  }, []);

  const handleSave = () => {
    try {
      localStorage.setItem(TEXT_CLEANUP_SETTINGS_KEY, JSON.stringify(settings));
      onSave('Text cleanup settings saved successfully');
      window.dispatchEvent(new Event('textCleanupSettingsUpdated'));
    } catch (error) {
      onError('Failed to save text cleanup settings');
    }
  };

  const handleReset = () => {
    const defaults = {
      removeParentheses: true,
      removeDegreeQuotes: true,
      shorthandLineLength: 45,
      uppercaseOutput: true
    };
    setSettings(defaults);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
          Text Cleanup Options
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Configure default text cleanup options applied during shorthand conversion.
        </p>

        <div className="space-y-4">
          <Checkbox
            checked={settings?.removeParentheses}
            onChange={(e) => setSettings(prev => ({ ...prev, removeParentheses: e?.target?.checked }))}
            label="Remove text between parentheses"
            description="Automatically remove text enclosed in parentheses from shorthand output"
          />
          <Checkbox
            checked={settings?.removeDegreeQuotes}
            onChange={(e) => setSettings(prev => ({ ...prev, removeDegreeQuotes: e?.target?.checked }))}
            label='Remove text between ° and "'
            description='Automatically remove text between degree symbol (°) and quotation mark (") from shorthand output'
          />
        </div>
      </div>

      <div className="border-t border-border pt-8">
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
          Output Formatting
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Configure how shorthand output is formatted and displayed.
        </p>

        <div className="space-y-4">
          <Checkbox
            checked={settings?.uppercaseOutput}
            onChange={(e) => setSettings(prev => ({ ...prev, uppercaseOutput: e?.target?.checked }))}
            label="Convert output to uppercase"
            description="Automatically convert all shorthand output to uppercase letters"
          />
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Shorthand Output Line Character Limit
            </label>
            <div className="flex items-center space-x-4">
              <Input
                type="number"
                min="20"
                max="200"
                value={settings?.shorthandLineLength}
                onChange={(e) => {
                  const value = parseInt(e?.target?.value) || 45;
                  setSettings(prev => ({ ...prev, shorthandLineLength: Math.max(20, Math.min(200, value)) }));
                }}
                className="w-32"
              />
              <span className="text-sm text-muted-foreground">characters per line</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Text will wrap to new lines when exceeding this character limit (20-200 characters)
            </p>
          </div>
        </div>
      </div>

      <div className="flex space-x-3 pt-4">
        <Button onClick={handleSave}>
          Save Settings
        </Button>
        <Button
          variant="outline"
          onClick={handleReset}
        >
          Reset to Defaults
        </Button>
      </div>
    </div>
  );
};

export default TextCleanupSection;