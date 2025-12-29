import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const DictionaryTable = ({ 
  entries, 
  selectedEntries, 
  onSelectEntry, 
  onSelectAll, 
  onEdit, 
  onDelete 
}) => {
  const allSelected = entries?.length > 0 && selectedEntries?.length === entries?.length;
  const someSelected = selectedEntries?.length > 0 && selectedEntries?.length < entries?.length;

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-muted border-b border-border">
            <th className="p-4 text-left w-12">
              <Checkbox
                checked={allSelected}
                indeterminate={someSelected}
                onChange={onSelectAll}
                aria-label="Select all entries"
              />
            </th>
            <th className="p-4 text-left font-heading font-semibold text-sm text-foreground">
              Original Text
            </th>
            <th className="p-4 text-left font-heading font-semibold text-sm text-foreground">
              Shorthand
            </th>
            <th className="p-4 text-left font-heading font-semibold text-sm text-foreground">
              Category
            </th>
            <th className="p-4 text-left font-heading font-semibold text-sm text-foreground">
              Usage Count
            </th>
            <th className="p-4 text-left font-heading font-semibold text-sm text-foreground">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {entries?.map((entry) => (
            <tr 
              key={entry?.id} 
              className="border-b border-border hover:bg-muted/50 transition-base"
            >
              <td className="p-4">
                <Checkbox
                  checked={selectedEntries?.includes(entry?.id)}
                  onChange={() => onSelectEntry(entry?.id)}
                  aria-label={`Select ${entry?.original}`}
                />
              </td>
              <td className="p-4">
                <div className="flex items-center gap-2">
                  <span className="font-body text-sm text-foreground">
                    {entry?.original}
                  </span>
                  {entry?.isCustom && (
                    <Icon name="Star" size={14} color="var(--color-warning)" />
                  )}
                </div>
              </td>
              <td className="p-4">
                <span className="font-data text-sm text-primary font-semibold">
                  {entry?.shorthand}
                </span>
              </td>
              <td className="p-4">
                <span className={`
                  inline-flex items-center px-2 py-1 rounded-md text-xs font-medium
                  ${entry?.category === 'common' ? 'bg-primary/10 text-primary' : ''}
                  ${entry?.category === 'professional' ? 'bg-accent/10 text-accent' : ''}
                  ${entry?.category === 'personal' ? 'bg-success/10 text-success' : ''}
                  ${entry?.category === 'symbols' ? 'bg-warning/10 text-warning' : ''}
                `}>
                  {entry?.category}
                </span>
              </td>
              <td className="p-4">
                <span className="font-body text-sm text-muted-foreground">
                  {entry?.usageCount?.toLocaleString()}
                </span>
              </td>
              <td className="p-4">
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(entry)}
                    iconName="Edit"
                    aria-label={`Edit ${entry?.original}`}
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(entry?.id)}
                    iconName="Trash2"
                    aria-label={`Delete ${entry?.original}`}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DictionaryTable;