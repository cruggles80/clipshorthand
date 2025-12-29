import React, { useState, useMemo, useEffect } from 'react';
import TabNavigation from '../../components/ui/TabNavigation';
import ActiveStateIndicator from '../../components/ui/ActiveStateIndicator';
import KeyboardNavigationHandler from '../../components/ui/KeyboardNavigationHandler';
import Button from '../../components/ui/Button';
import SearchBar from './components/SearchBar';
import FilterControls from './components/FilterControls';
import DictionaryTable from './components/DictionaryTable';
import DictionaryCards from './components/DictionaryCards';
import AddEditModal from './components/AddEditModal';
import BulkActions from './components/BulkActions';
import ImportExportSection from './components/ImportExportSection';
import EmptyState from './components/EmptyState';

import { 
  getShorthandRules, 
  saveShorthandRules, 
  deleteShorthandRule,
  convertRulesToDictionaryFormat,
  convertDictionaryToRulesFormat,
  setAsDefaultRules
} from '../../utils/shorthandRulesManager';

const ShorthandDictionary = () => {
  const [dictionaryEntries, setDictionaryEntries] = useState([]);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    const rules = getShorthandRules();
    const entries = convertRulesToDictionaryFormat(rules);
    setDictionaryEntries(entries);
  }, []);

  // Listen for onboarding restart from settings
  useEffect(() => {
    const handleRestartOnboarding = () => {
      setShowOnboarding(true);
    };

    window.addEventListener('restartOnboarding', handleRestartOnboarding);
    return () => window.removeEventListener('restartOnboarding', handleRestartOnboarding);
  }, []);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('alphabetical');
  const [showCustomOnly, setShowCustomOnly] = useState(false);
  const [selectedEntries, setSelectedEntries] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 768);

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const filteredAndSortedEntries = useMemo(() => {
    let filtered = [...dictionaryEntries];

    if (searchQuery) {
      const query = searchQuery?.toLowerCase();
      filtered = filtered?.filter(entry => 
        entry?.original?.toLowerCase()?.includes(query) ||
        entry?.shorthand?.toLowerCase()?.includes(query) ||
        entry?.category?.toLowerCase()?.includes(query)
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered?.filter(entry => entry?.category === selectedCategory);
    }

    if (showCustomOnly) {
      filtered = filtered?.filter(entry => entry?.isCustom);
    }

    switch (sortOrder) {
      case 'alphabetical':
        filtered?.sort((a, b) => a?.original?.localeCompare(b?.original));
        break;
      case 'reverse':
        filtered?.sort((a, b) => b?.original?.localeCompare(a?.original));
        break;
      case 'frequency':
        filtered?.sort((a, b) => b?.usageCount - a?.usageCount);
        break;
      case 'recent':
        filtered?.sort((a, b) => b?.id - a?.id);
        break;
      default:
        break;
    }

    return filtered;
  }, [dictionaryEntries, searchQuery, selectedCategory, sortOrder, showCustomOnly]);

  const handleSelectEntry = (id) => {
    setSelectedEntries(prev => 
      prev?.includes(id) 
        ? prev?.filter(entryId => entryId !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedEntries?.length === filteredAndSortedEntries?.length) {
      setSelectedEntries([]);
    } else {
      setSelectedEntries(filteredAndSortedEntries?.map(entry => entry?.id));
    }
  };

  const handleEdit = (entry) => {
    setEditingEntry(entry);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this abbreviation?')) {
      deleteShorthandRule(id);
      setDictionaryEntries(prev => prev?.filter(entry => entry?.id !== id));
      setSelectedEntries(prev => prev?.filter(entryId => entryId !== id));
    }
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${selectedEntries?.length} abbreviation(s)?`)) {
      selectedEntries?.forEach(id => deleteShorthandRule(id));
      setDictionaryEntries(prev => 
        prev?.filter(entry => !selectedEntries?.includes(entry?.id))
      );
      setSelectedEntries([]);
    }
  };

  const handleSave = (entryData) => {
    if (editingEntry) {
      const updatedEntries = dictionaryEntries?.map(entry => 
        entry?.id === editingEntry?.id ? { ...entry, ...entryData } : entry
      );
      setDictionaryEntries(updatedEntries);
      const rules = convertDictionaryToRulesFormat(updatedEntries);
      saveShorthandRules(rules);
    } else {
      const rules = getShorthandRules();
      const maxId = Math.max(...rules?.map(r => r?.id), 0);
      const newEntry = {
        ...entryData,
        id: maxId + 1,
        usageCount: 0,
        isCustom: true,
        enabled: true
      };
      const updatedEntries = [...dictionaryEntries, newEntry];
      setDictionaryEntries(updatedEntries);
      const updatedRules = convertDictionaryToRulesFormat(updatedEntries);
      saveShorthandRules(updatedRules);
    }
    setEditingEntry(null);
  };

  const handleAddNew = () => {
    setEditingEntry(null);
    setIsModalOpen(true);
  };

  const handleExportSelected = () => {
    const selectedData = dictionaryEntries?.filter(entry => 
      selectedEntries?.includes(entry?.id)
    );
    const dataStr = JSON.stringify(selectedData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `shorthand-dictionary-selected-${new Date()?.toISOString()?.split('T')?.[0]}.json`;
    link?.click();
    URL.revokeObjectURL(url);
  };

  const handleExportAll = () => {
    const dataStr = JSON.stringify(dictionaryEntries, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `shorthand-dictionary-complete-${new Date()?.toISOString()?.split('T')?.[0]}.json`;
    link?.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveToCode = () => {
    const rules = convertDictionaryToRulesFormat(dictionaryEntries);
    const codeContent = `// Shorthand rules configuration
// Generated on ${new Date()?.toLocaleString()}
// Total rules: ${rules?.length}

const defaultRules = ${JSON.stringify(rules, null, 2)};

export default defaultRules;
`;
    
    const dataBlob = new Blob([codeContent], { type: 'text/javascript' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `shorthandRules-${new Date()?.toISOString()?.split('T')?.[0]}.js`;
    link?.click();
    URL.revokeObjectURL(url);
    alert('Dictionary saved to code file! Replace the defaultRules in shorthandRulesManager.js with this file content.');
  };

  const handleUpdateCode = () => {
    const rules = convertDictionaryToRulesFormat(dictionaryEntries);
    
    const confirmed = window.confirm(
      `Set ${rules?.length} current entries as permanent default?

` +
      `This will replace the existing default dictionary.

` +
      `Click OK to update.`
    );
    
    if (confirmed) {
      setAsDefaultRules(rules);
      alert(
        `✅ Default dictionary updated!

` +
        `Your ${rules?.length} current entries are now the default.

` +
        `These rules will be used as the starting point.`
      );
    }
  };

  const handleImport = (data) => {
    if (Array.isArray(data)) {
      const rules = getShorthandRules();
      const maxId = Math.max(...rules?.map(r => r?.id), 0);
      const importedEntries = data?.map((entry, index) => ({
        ...entry,
        id: maxId + index + 1,
        isCustom: true,
        enabled: true
      }));
      const updatedEntries = [...dictionaryEntries, ...importedEntries];
      setDictionaryEntries(updatedEntries);
      const updatedRules = convertDictionaryToRulesFormat(updatedEntries);
      saveShorthandRules(updatedRules);
      alert(`Successfully imported ${importedEntries?.length} abbreviation(s)`);
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortOrder('alphabetical');
    setShowCustomOnly(false);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-background">
      <TabNavigation />
      <ActiveStateIndicator />
      <KeyboardNavigationHandler />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="mb-6 lg:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                Shorthand Dictionary
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Manage your abbreviation rules and custom shorthand preferences
              </p>
            </div>
            <Button
              variant="default"
              size="default"
              onClick={handleAddNew}
              iconName="Plus"
              iconPosition="left"
            >
              Add Abbreviation
            </Button>
          </div>

          <div className="bg-card border border-border rounded-lg p-4 sm:p-6 space-y-4">
            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              resultCount={filteredAndSortedEntries?.length}
            />

            <FilterControls
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              sortOrder={sortOrder}
              onSortChange={setSortOrder}
              showCustomOnly={showCustomOnly}
              onCustomToggle={() => setShowCustomOnly(!showCustomOnly)}
              onClearFilters={handleClearFilters}
            />
          </div>
        </div>

        <div className="space-y-4 lg:space-y-6">
          <ImportExportSection
            onImport={handleImport}
            onExportAll={handleExportAll}
            onSaveToCode={handleSaveToCode}
            onUpdateCode={handleUpdateCode}
            totalEntries={dictionaryEntries?.length}
          />

          <BulkActions
            selectedCount={selectedEntries?.length}
            onExport={handleExportSelected}
            onDelete={handleBulkDelete}
            onClearSelection={() => setSelectedEntries([])}
          />

          <div className="bg-card border border-border rounded-lg overflow-hidden">
            {filteredAndSortedEntries?.length === 0 ? (
              <EmptyState
                searchQuery={searchQuery}
                onAddNew={handleAddNew}
                onClearSearch={handleClearSearch}
              />
            ) : (
              <>
                {isMobileView ? (
                  <div className="p-4">
                    <DictionaryCards
                      entries={filteredAndSortedEntries}
                      selectedEntries={selectedEntries}
                      onSelectEntry={handleSelectEntry}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  </div>
                ) : (
                  <DictionaryTable
                    entries={filteredAndSortedEntries}
                    selectedEntries={selectedEntries}
                    onSelectEntry={handleSelectEntry}
                    onSelectAll={handleSelectAll}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </main>
      <AddEditModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingEntry(null);
        }}
        entry={editingEntry}
        onSave={handleSave}
      />
    </div>
  );
};

export default ShorthandDictionary;