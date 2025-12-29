import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { addShorthandRule, deleteShorthandRule } from '../../../utils/shorthandRulesManager';

const ShorthandRulesPanel = ({ rules, onUpdateRules, isExpanded, onToggle }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingRule, setEditingRule] = useState(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newRule, setNewRule] = useState({ original: '', shorthand: '', category: 'Common' });

  const filteredRules = rules?.filter(rule => 
    rule?.original?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    rule?.shorthand?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  const handleEditRule = (rule) => {
    setEditingRule({ ...rule });
  };

  const handleSaveRule = () => {
    if (editingRule) {
      const updatedRules = rules?.map(r => 
        r?.id === editingRule?.id ? editingRule : r
      );
      onUpdateRules(updatedRules);
      setEditingRule(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingRule(null);
  };

  const handleToggleRule = (ruleId) => {
    const updatedRules = rules?.map(r => 
      r?.id === ruleId ? { ...r, enabled: !r?.enabled } : r
    );
    onUpdateRules(updatedRules);
  };

  const handleDeleteRule = (ruleId) => {
    if (window.confirm('Are you sure you want to delete this rule?')) {
      deleteShorthandRule(ruleId);
      const updatedRules = rules?.filter(r => r?.id !== ruleId);
      onUpdateRules(updatedRules);
    }
  };

  const handleAddNewRule = () => {
    if (newRule?.original?.trim() && newRule?.shorthand?.trim()) {
      const addedRule = addShorthandRule(newRule);
      const updatedRules = [...rules, addedRule];
      onUpdateRules(updatedRules);
      setNewRule({ original: '', shorthand: '', category: 'Common' });
      setIsAddingNew(false);
    }
  };

  const handleCancelAdd = () => {
    setNewRule({ original: '', shorthand: '', category: 'Common' });
    setIsAddingNew(false);
  };

  if (!isExpanded) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-sm">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-between px-4 md:px-6 py-3 md:py-4 hover:bg-muted/50 transition-base"
          aria-label="Expand shorthand rules"
        >
          <div className="flex items-center space-x-2">
            <Icon name="BookOpen" size={20} color="var(--color-primary)" />
            <span className="text-sm md:text-base font-heading font-semibold text-foreground">
              Shorthand Rules ({rules?.filter(r => r?.enabled)?.length} active)
            </span>
          </div>
          <Icon name="ChevronDown" size={20} color="currentColor" />
        </button>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm">
      <div className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="BookOpen" size={20} color="var(--color-primary)" />
          <h2 className="text-base md:text-lg font-heading font-semibold text-foreground">
            Shorthand Rules
          </h2>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="ChevronUp"
          onClick={onToggle}
          aria-label="Collapse shorthand rules"
        />
      </div>
      <div className="p-4 md:p-6 space-y-4">
        <Input
          type="search"
          placeholder="Search rules..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e?.target?.value)}
          className="w-full"
        />

        <div className="space-y-2 max-h-64 md:max-h-96 overflow-y-auto">
          {isAddingNew && (
            <div className="p-3 bg-background border-2 border-primary rounded-md">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-2">
                <Input
                  type="text"
                  value={newRule?.original}
                  onChange={(e) => setNewRule({ ...newRule, original: e?.target?.value })}
                  placeholder="Original word"
                />
                <Input
                  type="text"
                  value={newRule?.shorthand}
                  onChange={(e) => setNewRule({ ...newRule, shorthand: e?.target?.value })}
                  placeholder="Shorthand"
                />
                <Input
                  type="text"
                  value={newRule?.category}
                  onChange={(e) => setNewRule({ ...newRule, category: e?.target?.value })}
                  placeholder="Category"
                />
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="default"
                  size="xs"
                  iconName="Check"
                  onClick={handleAddNewRule}
                >
                  Add
                </Button>
                <Button
                  variant="outline"
                  size="xs"
                  iconName="X"
                  onClick={handleCancelAdd}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
          {filteredRules?.map((rule) => (
            <div
              key={rule?.id}
              className="flex items-center justify-between p-3 bg-background border border-input rounded-md hover:border-ring transition-base"
            >
              {editingRule && editingRule?.id === rule?.id ? (
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <Input
                    type="text"
                    value={editingRule?.original}
                    onChange={(e) => setEditingRule({ ...editingRule, original: e?.target?.value })}
                    placeholder="Original"
                  />
                  <Input
                    type="text"
                    value={editingRule?.shorthand}
                    onChange={(e) => setEditingRule({ ...editingRule, shorthand: e?.target?.value })}
                    placeholder="Shorthand"
                  />
                  <div className="flex space-x-2 sm:col-span-2">
                    <Button
                      variant="default"
                      size="xs"
                      iconName="Check"
                      onClick={handleSaveRule}
                    >
                      Save
                    </Button>
                    <Button
                      variant="outline"
                      size="xs"
                      iconName="X"
                      onClick={handleCancelEdit}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <button
                      onClick={() => handleToggleRule(rule?.id)}
                      className={`flex-shrink-0 w-10 h-6 rounded-full transition-base ${
                        rule?.enabled ? 'bg-primary' : 'bg-muted'
                      }`}
                      aria-label={`Toggle ${rule?.original} rule`}
                    >
                      <div
                        className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${
                          rule?.enabled ? 'translate-x-5' : 'translate-x-1'
                        }`}
                      />
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 text-sm md:text-base">
                        <span className="font-medium text-foreground truncate">{rule?.original}</span>
                        <Icon name="ArrowRight" size={16} color="var(--color-muted-foreground)" />
                        <span className="font-semibold text-accent truncate">{rule?.shorthand}</span>
                      </div>
                      {rule?.category && (
                        <span className="text-xs text-muted-foreground">{rule?.category}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Button
                      variant="ghost"
                      size="xs"
                      iconName="Edit"
                      onClick={() => handleEditRule(rule)}
                      aria-label={`Edit ${rule?.original} rule`}
                    />
                    <Button
                      variant="ghost"
                      size="xs"
                      iconName="Trash2"
                      onClick={() => handleDeleteRule(rule?.id)}
                      aria-label={`Delete ${rule?.original} rule`}
                    />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-xs md:text-sm text-muted-foreground">
            {filteredRules?.length} rules {searchTerm && `(filtered from ${rules?.length})`}
          </span>
          <Button
            variant="outline"
            size="sm"
            iconName="Plus"
            iconPosition="left"
            onClick={() => setIsAddingNew(true)}
            disabled={isAddingNew}
          >
            Add Rule
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ShorthandRulesPanel;