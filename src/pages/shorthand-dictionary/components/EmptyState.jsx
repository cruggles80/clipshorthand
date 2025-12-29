import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ searchQuery, onAddNew, onClearSearch }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
        <Icon name="BookOpen" size={32} color="var(--color-muted-foreground)" />
      </div>
      
      <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
        {searchQuery ? 'No Results Found' : 'No Abbreviations Yet'}
      </h3>
      
      <p className="text-sm text-muted-foreground text-center max-w-md mb-6">
        {searchQuery 
          ? `No abbreviations match "${searchQuery}". Try adjusting your search or filters.`
          : 'Start building your shorthand dictionary by adding custom abbreviations.'
        }
      </p>
      
      <div className="flex gap-3">
        {searchQuery && (
          <Button
            variant="outline"
            onClick={onClearSearch}
            iconName="X"
            iconPosition="left"
          >
            Clear Search
          </Button>
        )}
        
        <Button
          variant="default"
          onClick={onAddNew}
          iconName="Plus"
          iconPosition="left"
        >
          Add Abbreviation
        </Button>
      </div>
    </div>
  );
};

export default EmptyState;