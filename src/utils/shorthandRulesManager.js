// Shared shorthand rules management with localStorage persistence

const STORAGE_KEY = 'shorthand_rules';

// Default rules - updated to current dictionary
const defaultRules = [];

export const getShorthandRules = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    // If no stored rules, use current localStorage as default
    const currentRules = localStorage.getItem(STORAGE_KEY);
    if (currentRules) {
      return JSON.parse(currentRules);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultRules));
    return defaultRules;
  } catch (error) {
    console.error('Error loading shorthand rules:', error);
    return defaultRules;
  }
};

export const saveShorthandRules = (rules) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rules));
    window.dispatchEvent(new Event('shorthandRulesUpdated'));
    return true;
  } catch (error) {
    console.error('Error saving shorthand rules:', error);
    return false;
  }
};

export const addShorthandRule = (rule) => {
  const rules = getShorthandRules();
  const maxId = Math.max(...rules?.map(r => r?.id), 0);
  const newRule = {
    ...rule,
    id: maxId + 1,
    enabled: rule?.enabled !== undefined ? rule?.enabled : true
  };
  const updatedRules = [...rules, newRule];
  saveShorthandRules(updatedRules);
  return newRule;
};

export const updateShorthandRule = (id, updates) => {
  const rules = getShorthandRules();
  const updatedRules = rules?.map(rule => 
    rule?.id === id ? { ...rule, ...updates } : rule
  );
  saveShorthandRules(updatedRules);
  return updatedRules?.find(r => r?.id === id);
};

export const deleteShorthandRule = (id) => {
  const rules = getShorthandRules();
  const updatedRules = rules?.filter(rule => rule?.id !== id);
  saveShorthandRules(updatedRules);
  return true;
};

export const resetToDefaultRules = () => {
  const currentDefault = getDefaultRules();
  saveShorthandRules(currentDefault);
  return currentDefault;
};

export const getDefaultRules = () => {
  return [...defaultRules];
};

export const setAsDefaultRules = (rules) => {
  // Update the in-memory default rules
  defaultRules.length = 0;
  defaultRules?.push(...rules);
  // Also save to localStorage
  saveShorthandRules(rules);
  return true;
};

export const convertRulesToDictionaryFormat = (rules) => {
  return rules?.map(rule => ({
    id: rule?.id,
    original: rule?.original,
    shorthand: rule?.shorthand,
    category: rule?.category?.toLowerCase() || 'common',
    usageCount: 0,
    isCustom: false,
    enabled: rule?.enabled
  }));
};

export const convertDictionaryToRulesFormat = (entries) => {
  return entries?.map(entry => ({
    id: entry?.id,
    original: entry?.original,
    shorthand: entry?.shorthand,
    category: entry?.category?.charAt(0)?.toUpperCase() + entry?.category?.slice(1) || 'Common',
    enabled: entry?.enabled !== undefined ? entry?.enabled : true
  }));
};