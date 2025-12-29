import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const AddEditModal = ({ isOpen, onClose, entry, onSave }) => {
  const [formData, setFormData] = useState({
    original: '',
    shorthand: '',
    category: 'personal'
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (entry) {
      setFormData({
        original: entry?.original,
        shorthand: entry?.shorthand,
        category: entry?.category
      });
    } else {
      setFormData({
        original: '',
        shorthand: '',
        category: 'personal'
      });
    }
    setErrors({});
  }, [entry, isOpen]);

  const categoryOptions = [
    { value: 'common', label: 'Common' },
    { value: 'professional', label: 'Professional' },
    { value: 'personal', label: 'Personal' },
    { value: 'symbols', label: 'Symbols' }
  ];

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.original?.trim()) {
      newErrors.original = 'Original text is required';
    }
    
    if (!formData?.shorthand?.trim()) {
      newErrors.shorthand = 'Shorthand is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    
    if (validateForm()) {
      onSave({
        ...entry,
        ...formData,
        isCustom: true,
        usageCount: entry ? entry?.usageCount : 0
      });
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-card rounded-lg shadow-lg w-full max-w-md"
        onClick={(e) => e?.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-heading font-semibold text-foreground">
            {entry ? 'Edit Abbreviation' : 'Add New Abbreviation'}
          </h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-base"
            aria-label="Close modal"
          >
            <Icon name="X" size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input
            label="Original Text"
            type="text"
            placeholder="e.g., because"
            value={formData?.original}
            onChange={(e) => setFormData({ ...formData, original: e?.target?.value })}
            error={errors?.original}
            required
          />

          <Input
            label="Shorthand"
            type="text"
            placeholder="e.g., bc"
            value={formData?.shorthand}
            onChange={(e) => setFormData({ ...formData, shorthand: e?.target?.value })}
            error={errors?.shorthand}
            required
          />

          <Select
            label="Category"
            options={categoryOptions}
            value={formData?.category}
            onChange={(value) => setFormData({ ...formData, category: value })}
          />

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              fullWidth
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="default"
              fullWidth
            >
              {entry ? 'Update' : 'Add'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditModal;