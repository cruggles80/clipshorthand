import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OutputPanel = ({ 
  outputText, 
  onCopy, 
  onExport, 
  onUndo, 
  onRedo,
  canUndo,
  canRedo,
  conversionHistory,
  removePunctuation,
  onToggleRemovePunctuation
}) => {
  const [viewMode, setViewMode] = useState('shorthand');
  const [exportMenuOpen, setExportMenuOpen] = useState(false);

  const processedOutputText = removePunctuation 
    ? outputText?.replace(/[,;]/g, '') 
    : outputText;

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(processedOutputText);
      onCopy();
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleExport = (format) => {
    onExport(format);
    setExportMenuOpen(false);
  };

  return (
    <div className="flex flex-col h-full bg-card rounded-lg border border-border shadow-sm">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 md:px-6 py-3 md:py-4 border-b border-border space-y-2 sm:space-y-0">
        <div className="flex items-center space-x-2">
          <Icon name="Sparkles" size={20} color="var(--color-accent)" />
          <h2 className="text-base md:text-lg font-heading font-semibold text-foreground">
            Shorthand Output
          </h2>
        </div>
        
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <div className="flex items-center space-x-1 bg-muted rounded-md p-1">
            <button
              onClick={() => setViewMode('shorthand')}
              className={`px-2 md:px-3 py-1 rounded text-xs md:text-sm font-medium transition-base ${
                viewMode === 'shorthand' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
              aria-label="Shorthand view"
            >
              Shorthand
            </button>
            <button
              onClick={() => setViewMode('comparison')}
              className={`px-2 md:px-3 py-1 rounded text-xs md:text-sm font-medium transition-base ${
                viewMode === 'comparison' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
              aria-label="Comparison view"
            >
              Compare
            </button>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between px-4 md:px-6 py-2 border-b border-border bg-muted/30">
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="xs"
            iconName="Undo"
            onClick={onUndo}
            disabled={!canUndo}
            aria-label="Undo"
          />
          <Button
            variant="ghost"
            size="xs"
            iconName="Redo"
            onClick={onRedo}
            disabled={!canRedo}
            aria-label="Redo"
          />
          <div className="h-4 w-px bg-border mx-1" />
          <button
            onClick={onToggleRemovePunctuation}
            className={`flex items-center space-x-1 px-2 py-1 rounded text-xs font-medium transition-base ${
              removePunctuation 
                ? 'bg-accent/10 text-accent hover:bg-accent/20' :'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
            aria-label="Toggle remove punctuation"
            title="Remove commas and semicolons"
          >
            <Icon name="Filter" size={14} color="currentColor" />
            <span className="hidden sm:inline">No , ;</span>
          </button>
        </div>

        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="xs"
            iconName="Copy"
            onClick={handleCopy}
            disabled={!outputText}
            aria-label="Copy to clipboard"
          >
            <span className="hidden sm:inline">Copy</span>
          </Button>
          
          <div className="relative">
            <Button
              variant="ghost"
              size="xs"
              iconName="Download"
              onClick={() => setExportMenuOpen(!exportMenuOpen)}
              disabled={!outputText}
              aria-label="Export options"
            >
              <span className="hidden sm:inline">Export</span>
            </Button>
            
            {exportMenuOpen && (
              <div className="absolute right-0 top-full mt-1 w-32 bg-popover border border-border rounded-md shadow-lg z-10">
                <button
                  onClick={() => handleExport('txt')}
                  className="w-full px-3 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-base"
                >
                  Export as TXT
                </button>
                <button
                  onClick={() => handleExport('pdf')}
                  className="w-full px-3 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-base"
                >
                  Export as PDF
                </button>
                <button
                  onClick={() => handleExport('doc')}
                  className="w-full px-3 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-base"
                >
                  Export as DOC
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="flex-1 p-4 md:p-6 overflow-auto">
        {viewMode === 'shorthand' ? (
          <div className="w-full h-full bg-background border border-input rounded-md px-3 md:px-4 py-2 md:py-3">
            <div className="text-sm md:text-base text-foreground font-body whitespace-pre-wrap">
              {processedOutputText || 'Converted shorthand will appear here...'}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
            <div className="bg-background border border-input rounded-md px-3 md:px-4 py-2 md:py-3 overflow-auto">
              <h3 className="text-xs md:text-sm font-semibold text-muted-foreground mb-2">Original</h3>
              <div className="text-sm md:text-base text-foreground font-body whitespace-pre-wrap">
                {conversionHistory?.length > 0 ? conversionHistory?.[conversionHistory?.length - 1]?.original : 'Original text...'}
              </div>
            </div>
            <div className="bg-background border border-input rounded-md px-3 md:px-4 py-2 md:py-3 overflow-auto">
              <h3 className="text-xs md:text-sm font-semibold text-muted-foreground mb-2">Shorthand</h3>
              <div className="text-sm md:text-base text-foreground font-body whitespace-pre-wrap">
                {processedOutputText || 'Shorthand output...'}
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="px-4 md:px-6 py-3 border-t border-border bg-muted/30">
        <div className="flex items-center justify-between text-xs md:text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <Icon name="Zap" size={16} color="currentColor" />
            <span>{processedOutputText?.length} characters</span>
          </div>
          {conversionHistory?.length > 0 && (
            <span>
              {Math.round((1 - processedOutputText?.length / conversionHistory?.[conversionHistory?.length - 1]?.original?.length) * 100)}% shorter
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default OutputPanel;