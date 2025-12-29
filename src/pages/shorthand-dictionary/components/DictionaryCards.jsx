import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const DictionaryCards = ({ 
  entries, 
  selectedEntries, 
  onSelectEntry, 
  onEdit, 
  onDelete 
}) => {
  return (
    <div className="grid grid-cols-1 gap-4">
      {entries?.map((entry) => (
        <div 
          key={entry?.id} 
          className="bg-card border border-border rounded-lg p-4 shadow-sm hover:shadow-md transition-base"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3 flex-1">
              <Checkbox
                checked={selectedEntries?.includes(entry?.id)}
                onChange={() => onSelectEntry(entry?.id)}
                aria-label={`Select ${entry?.original}`}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-body font-semibold text-base text-foreground truncate">
                    {entry?.original}
                  </h3>
                  {entry?.isCustom && (
                    <Icon name="Star" size={14} color="var(--color-warning)" />
                  )}
                </div>
                <p className="font-data text-lg text-primary font-semibold">
                  {entry?.shorthand}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mb-3">
            <span className={`
              inline-flex items-center px-2 py-1 rounded-md text-xs font-medium
              ${entry?.category === 'common' ? 'bg-primary/10 text-primary' : ''}
              ${entry?.category === 'professional' ? 'bg-accent/10 text-accent' : ''}
              ${entry?.category === 'personal' ? 'bg-success/10 text-success' : ''}
              ${entry?.category === 'symbols' ? 'bg-warning/10 text-warning' : ''}
            `}>
              {entry?.category}
            </span>
            <span className="text-sm text-muted-foreground">
              Used {entry?.usageCount?.toLocaleString()} times
            </span>
          </div>

          <div className="flex items-center gap-2 pt-3 border-t border-border">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(entry)}
              iconName="Edit"
              iconPosition="left"
              fullWidth
            >
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDelete(entry?.id)}
              iconName="Trash2"
              iconPosition="left"
              fullWidth
            >
              Delete
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DictionaryCards;