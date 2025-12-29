import React, { useRef } from 'react';
import Button from '../../../components/ui/Button';

const ImportExportSection = ({ onImport, onExportAll, totalEntries, onSaveToCode, onUpdateCode }) => {
  const fileInputRef = useRef(null);

  const handleImportClick = () => {
    fileInputRef?.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e?.target?.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event?.target?.result);
          onImport(data);
        } catch (error) {
          alert('Invalid file format. Please upload a valid JSON file.');
        }
      };
      reader?.readAsText(file);
    }
  };

  return (
    <div className="bg-muted/50 border border-border rounded-lg p-4 sm:p-6">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h3 className="font-heading font-semibold text-base text-foreground mb-1">
            Dictionary Management
          </h3>
          <p className="text-sm text-muted-foreground">
            Import, export, or save your custom abbreviations to code
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleFileChange}
            className="hidden"
            aria-label="Import dictionary file"
          />
          
          <Button
            variant="outline"
            size="default"
            onClick={handleImportClick}
            iconName="Upload"
            iconPosition="left"
          >
            Import Dictionary
          </Button>
          
          <Button
            variant="default"
            size="default"
            onClick={onUpdateCode}
            iconName="Code"
            iconPosition="left"
          >
            Update Code
          </Button>
          
          <Button
            variant="outline"
            size="default"
            onClick={onSaveToCode}
            iconName="Download"
            iconPosition="left"
          >
            Save to File
          </Button>
          
          <Button
            variant="outline"
            size="default"
            onClick={onExportAll}
            iconName="Download"
            iconPosition="left"
          >
            Export All ({totalEntries})
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ImportExportSection;