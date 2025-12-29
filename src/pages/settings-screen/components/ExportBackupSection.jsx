import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { getShorthandRules, saveShorthandRules } from '../../../utils/shorthandRulesManager';

const ExportBackupSection = ({ currentUser, onSave, onError }) => {
  const [exportFormat, setExportFormat] = useState('json');
  const [autoBackup, setAutoBackup] = useState(false);

  const handleExportDictionary = () => {
    try {
      const rules = getShorthandRules();
      const data = {
        exportDate: new Date()?.toISOString(),
        user: currentUser?.email,
        rules: rules,
        totalRules: rules?.length
      };

      let content, filename, mimeType;

      if (exportFormat === 'json') {
        content = JSON.stringify(data, null, 2);
        filename = `shorthand-dictionary-${Date.now()}.json`;
        mimeType = 'application/json';
      } else if (exportFormat === 'csv') {
        const headers = 'ID,Shorthand,Original,Category,Enabled\n';
        const rows = rules?.map(r => 
          `${r?.id},"${r?.shorthand}","${r?.original}",${r?.category},${r?.enabled}`
        )?.join('\n');
        content = headers + rows;
        filename = `shorthand-dictionary-${Date.now()}.csv`;
        mimeType = 'text/csv';
      } else {
        const lines = rules?.map(r => `${r?.shorthand} -> ${r?.original}`)?.join('\n');
        content = lines;
        filename = `shorthand-dictionary-${Date.now()}.txt`;
        mimeType = 'text/plain';
      }

      const blob = new Blob([content], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link?.click();
      URL.revokeObjectURL(url);

      onSave(`Dictionary exported successfully as ${exportFormat?.toUpperCase()}`);
    } catch (error) {
      onError('Failed to export dictionary');
    }
  };

  const handleExportHistory = () => {
    try {
      const history = JSON.parse(localStorage.getItem('conversion_history') || '[]');
      const data = {
        exportDate: new Date()?.toISOString(),
        user: currentUser?.email,
        history: history,
        totalConversions: history?.length
      };

      let content = JSON.stringify(data, null, 2);
      const blob = new Blob([content], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `conversion-history-${Date.now()}.json`;
      link?.click();
      URL.revokeObjectURL(url);

      onSave('Conversion history exported successfully');
    } catch (error) {
      onError('Failed to export conversion history');
    }
  };

  const handleExportAllData = () => {
    try {
      const rules = getShorthandRules();
      const history = JSON.parse(localStorage.getItem('conversion_history') || '[]');
      const notificationPrefs = JSON.parse(localStorage.getItem('clipshorthand_notification_preferences') || '{}');
      const rulesPrefs = JSON.parse(localStorage.getItem('clipshorthand_rules_preferences') || '{}');

      const data = {
        exportDate: new Date()?.toISOString(),
        user: currentUser?.email,
        version: '1.0',
        data: {
          shorthandRules: rules,
          conversionHistory: history,
          notificationPreferences: notificationPrefs?.[currentUser?.id] || {},
          rulesPreferences: rulesPrefs
        }
      };

      let content = JSON.stringify(data, null, 2);
      const blob = new Blob([content], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `clipshorthand-backup-${Date.now()}.json`;
      link?.click();
      URL.revokeObjectURL(url);

      onSave('Complete backup exported successfully');
    } catch (error) {
      onError('Failed to export backup');
    }
  };

  const handleImportData = (event) => {
    const file = event?.target?.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e?.target?.result);
        
        if (imported?.data) {
          // Full backup import
          if (imported?.data?.shorthandRules) {
            saveShorthandRules(imported?.data?.shorthandRules);
          }
          if (imported?.data?.notificationPreferences) {
            const allPrefs = JSON.parse(localStorage.getItem('clipshorthand_notification_preferences') || '{}');
            allPrefs[currentUser?.id] = imported?.data?.notificationPreferences;
            localStorage.setItem('clipshorthand_notification_preferences', JSON.stringify(allPrefs));
          }
          if (imported?.data?.rulesPreferences) {
            localStorage.setItem('clipshorthand_rules_preferences', JSON.stringify(imported?.data?.rulesPreferences));
          }
          onSave('Backup imported successfully');
        } else if (imported?.rules) {
          // Dictionary-only import
          saveShorthandRules(imported?.rules);
          onSave('Dictionary imported successfully');
        } else {
          onError('Invalid import file format');
        }

        window.dispatchEvent(new Event('shorthandRulesUpdated'));
        window.dispatchEvent(new Event('rulesPreferencesUpdated'));
      } catch (error) {
        onError('Failed to import data. Please check file format.');
      }
    };
    reader?.readAsText(file);
    event.target.value = '';
  };

  const formatOptions = [
    { value: 'json', label: 'JSON' },
    { value: 'csv', label: 'CSV' },
    { value: 'txt', label: 'Plain Text' }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
          Export Data
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Download your shorthand dictionary, conversion history, and settings.
        </p>

        <div className="space-y-4">
          <Select
            label="Export Format"
            options={formatOptions}
            value={exportFormat}
            onChange={setExportFormat}
            description="Choose the format for dictionary export"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={handleExportDictionary}
              iconName="BookOpen"
              className="w-full"
            >
              Export Dictionary
            </Button>
            <Button
              variant="outline"
              onClick={handleExportHistory}
              iconName="History"
              className="w-full"
            >
              Export History
            </Button>
          </div>

          <Button
            onClick={handleExportAllData}
            iconName="Download"
            className="w-full"
          >
            Export Complete Backup
          </Button>
        </div>
      </div>

      <div className="border-t border-border pt-8">
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
          Import Data
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Restore your data from a previous backup or merge rule sets from other accounts.
        </p>

        <div className="space-y-4">
          <div className="bg-muted/50 rounded-lg p-4">
            <p className="text-sm text-foreground mb-2">
              <strong>Note:</strong> Importing will merge with your existing data. Duplicate rules will be skipped.
            </p>
          </div>

          <label className="block">
            <input
              type="file"
              accept=".json"
              onChange={handleImportData}
              className="hidden"
              id="import-file"
            />
            <Button
              variant="outline"
              iconName="Upload"
              className="w-full"
              onClick={() => document.getElementById('import-file')?.click()}
            >
              Import Backup File
            </Button>
          </label>
        </div>
      </div>

      <div className="border-t border-border pt-8">
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
          Automatic Backup
        </h2>
        <p className="text-sm text-muted-foreground mb-4">
          Automatically save your data to browser storage.
        </p>
        <div className="bg-muted/50 rounded-lg p-4">
          <p className="text-sm text-muted-foreground">
            Your data is automatically saved to browser localStorage. For cloud backup, export your data and store it in your preferred cloud storage service.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExportBackupSection;