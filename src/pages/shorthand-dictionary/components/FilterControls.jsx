import React from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';


const FilterControls = ({ 
  selectedCategory, 
  onCategoryChange, 
  sortOrder, 
  onSortChange,
  showCustomOnly,
  onCustomToggle,
  onClearFilters 
}) => {
  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'common', label: 'Common' },
    { value: 'professional', label: 'Professional' },
    { value: 'personal', label: 'Personal' },
    { value: 'symbols', label: 'Symbols' }
  ];

  const sortOptions = [
    { value: 'alphabetical', label: 'Alphabetical (A-Z)' },
    { value: 'reverse', label: 'Alphabetical (Z-A)' },
    { value: 'frequency', label: 'Most Used' },
    { value: 'recent', label: 'Recently Added' }
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-end">
      <div className="w-full lg:w-64">
        <Select
          label="Category"
          options={categoryOptions}
          value={selectedCategory}
          onChange={onCategoryChange}
        />
      </div>

      <div className="w-full lg:w-64">
        <Select
          label="Sort By"
          options={sortOptions}
          value={sortOrder}
          onChange={onSortChange}
        />
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        <Button
          variant={showCustomOnly ? 'default' : 'outline'}
          size="default"
          onClick={onCustomToggle}
          iconName="Star"
          iconPosition="left"
        >
          Custom Only
        </Button>

        <Button
          variant="ghost"
          size="default"
          onClick={onClearFilters}
          iconName="X"
          iconPosition="left"
        >
          Clear Filters
        </Button>
      </div>
    </div>
  );
};

export default FilterControls;