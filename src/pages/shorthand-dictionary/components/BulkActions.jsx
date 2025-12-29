import React from 'react';
import Button from '../../../components/ui/Button';

const BulkActions = ({ selectedCount, onExport, onDelete, onClearSelection }) => {
  if (selectedCount === 0) return null;

  return (
    <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-sm font-medium text-foreground">
          {selectedCount} {selectedCount === 1 ? 'entry' : 'entries'} selected
        </p>
        
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onExport}
            iconName="Download"
            iconPosition="left"
          >
            Export Selected
          </Button>
          
          <Button
            variant="destructive"
            size="sm"
            onClick={onDelete}
            iconName="Trash2"
            iconPosition="left"
          >
            Delete Selected
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearSelection}
            iconName="X"
            iconPosition="left"
          >
            Clear
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BulkActions;