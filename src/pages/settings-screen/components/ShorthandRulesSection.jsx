import React, { useState, useEffect } from 'react';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';
import { getShorthandRules } from '../../../utils/shorthandRulesManager';

const RULES_PREFERENCES_KEY = 'clipshorthand_rules_preferences';

const ShorthandRulesSection = ({ onSave, onError }) => {
  const [preferences, setPreferences] = useState({
    autoCorrection: true,
    caseSensitive: false,
    conversionSpeed: 'balanced',
    enabledCategories: {
      common: true,
      technical: true,
      legal: true,
      medical: true,
      custom: true
    }
  });

  const [ruleStats, setRuleStats] = useState({
    total: 0,
    enabled: 0,
    byCategory: {}
  });

  useEffect(() => {
    try {
      const stored = localStorage.getItem(RULES_PREFERENCES_KEY);
      if (stored) {
        setPreferences(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading rules preferences:', error);
    }

    // Calculate rule statistics
    const rules = getShorthandRules();
    const stats = {
      total: rules?.length || 0,
      enabled: rules?.filter(r => r?.enabled)?.length || 0,
      byCategory: {}
    };

    rules?.forEach(rule => {
      const category = rule?.category?.toLowerCase() || 'common';
      stats.byCategory[category] = (stats?.byCategory?.[category] || 0) + 1;
    });

    setRuleStats(stats);
  }, []);

  const handleSave = () => {
    try {
      localStorage.setItem(RULES_PREFERENCES_KEY, JSON.stringify(preferences));
      onSave('Shorthand rules preferences saved successfully');
      window.dispatchEvent(new Event('rulesPreferencesUpdated'));
    } catch (error) {
      onError('Failed to save rules preferences');
    }
  };

  const handleCategoryToggle = (category, checked) => {
    setPreferences(prev => ({
      ...prev,
      enabledCategories: {
        ...prev?.enabledCategories,
        [category]: checked
      }
    }));
  };

  const categories = [
    { id: 'common', label: 'Common Phrases', description: 'Frequently used abbreviations and phrases' },
    { id: 'technical', label: 'Technical Terms', description: 'Programming and technical terminology' },
    { id: 'legal', label: 'Legal Terms', description: 'Legal and contractual abbreviations' },
    { id: 'medical', label: 'Medical Terms', description: 'Medical and healthcare terminology' },
    { id: 'custom', label: 'Custom Rules', description: 'Your personally created shorthand rules' }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
          Default Rule Engine Settings
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Configure how shorthand rules are processed during conversion.
        </p>

        <div className="bg-muted/50 rounded-lg p-4 mb-6">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Total Rules:</span>
              <span className="ml-2 font-semibold text-foreground">{ruleStats?.total}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Enabled Rules:</span>
              <span className="ml-2 font-semibold text-foreground">{ruleStats?.enabled}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <Checkbox
            checked={preferences?.autoCorrection}
            onChange={(e) => setPreferences(prev => ({ ...prev, autoCorrection: e?.target?.checked }))}
            label="Auto-Correction"
            description="Automatically correct common typing mistakes during conversion"
          />
          <Checkbox
            checked={preferences?.caseSensitive}
            onChange={(e) => setPreferences(prev => ({ ...prev, caseSensitive: e?.target?.checked }))}
            label="Case Sensitive Matching"
            description="Distinguish between uppercase and lowercase in shorthand patterns"
          />
        </div>
      </div>

      <div className="border-t border-border pt-8">
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
          Conversion Speed vs Accuracy
        </h2>
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="conversionSpeed"
                value="fast"
                checked={preferences?.conversionSpeed === 'fast'}
                onChange={(e) => setPreferences(prev => ({ ...prev, conversionSpeed: e?.target?.value }))}
                className="w-4 h-4 text-primary focus:ring-2 focus:ring-primary"
              />
              <span className="text-sm font-medium text-foreground">Fast</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="conversionSpeed"
                value="balanced"
                checked={preferences?.conversionSpeed === 'balanced'}
                onChange={(e) => setPreferences(prev => ({ ...prev, conversionSpeed: e?.target?.value }))}
                className="w-4 h-4 text-primary focus:ring-2 focus:ring-primary"
              />
              <span className="text-sm font-medium text-foreground">Balanced</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="conversionSpeed"
                value="accurate"
                checked={preferences?.conversionSpeed === 'accurate'}
                onChange={(e) => setPreferences(prev => ({ ...prev, conversionSpeed: e?.target?.value }))}
                className="w-4 h-4 text-primary focus:ring-2 focus:ring-primary"
              />
              <span className="text-sm font-medium text-foreground">Accurate</span>
            </label>
          </div>
          <p className="text-sm text-muted-foreground">
            Fast mode prioritizes speed, Accurate mode ensures precise matching, Balanced provides optimal performance.
          </p>
        </div>
      </div>

      <div className="border-t border-border pt-8">
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
          Rule Categories
        </h2>
        <p className="text-sm text-muted-foreground mb-4">
          Enable or disable specific rule categories to customize your conversion experience.
        </p>
        <div className="space-y-4">
          {categories?.map(category => (
            <div key={category?.id} className="flex items-start space-x-3">
              <Checkbox
                checked={preferences?.enabledCategories?.[category?.id] ?? true}
                onChange={(e) => handleCategoryToggle(category?.id, e?.target?.checked)}
                label={category?.label}
                description={`${category?.description} (${ruleStats?.byCategory?.[category?.id] || 0} rules)`}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex space-x-3 pt-4">
        <Button onClick={handleSave}>
          Save Preferences
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            setPreferences({
              autoCorrection: true,
              caseSensitive: false,
              conversionSpeed: 'balanced',
              enabledCategories: {
                common: true,
                technical: true,
                legal: true,
                medical: true,
                custom: true
              }
            });
          }}
        >
          Reset to Defaults
        </Button>
      </div>
    </div>
  );
};

export default ShorthandRulesSection;