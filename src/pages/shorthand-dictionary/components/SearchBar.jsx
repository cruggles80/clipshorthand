import React from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';


const SearchBar = ({ searchQuery, onSearchChange }) => {
  return (
    <div className="relative" data-onboarding="search-bar">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
        <Icon name="Search" size={20} color="var(--color-muted-foreground)" />
      </div>
      <Input
        type="search"
        placeholder="Search abbreviations, original text, or categories..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e?.target?.value)}
        className="pl-10"
      />
    </div>
  );
};

export default SearchBar;