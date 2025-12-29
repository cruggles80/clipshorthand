import React, { useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InputPanel = ({ 
  inputText, 
  setInputText, 
  onConvert, 
  isProcessing,
  onPasteFromClipboard,
  onClearInput,
  removePunctuation,
  onToggleRemovePunctuation,
  removeParentheses,
  onToggleRemoveParentheses,
  removeDegreeQuotes,
  onToggleRemoveDegreeQuotes
}) => {
  const textareaRef = useRef(null);

  const removeNewlines = (text) => {
    return text?.replace(/\n|\r\n|\r/g, ' ');
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard?.readText();
      setInputText(removeNewlines(text));
      onPasteFromClipboard();
    } catch (err) {
      console.error('Failed to read clipboard:', err);
    }
  };

  const handleClear = () => {
    setInputText('');
    onClearInput();
    if (textareaRef?.current) {
      textareaRef?.current?.focus();
    }
  };

  const handleScreenCapture = () => {
    alert('Screen capture would integrate with browser APIs. For demo, use paste or manual input.');
  };

  return (
    <div className="flex flex-col h-full bg-card rounded-lg border border-border shadow-sm">
      <div className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="FileText" size={20} color="var(--color-primary)" />
          <h2 className="text-base md:text-lg font-heading font-semibold text-foreground">
            Input Text
          </h2>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="Clipboard"
            iconPosition="left"
            onClick={handlePaste}
            disabled={isProcessing}
            aria-label="Paste from clipboard"
          >
            <span className="hidden sm:inline">Paste</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Monitor"
            iconPosition="left"
            onClick={handleScreenCapture}
            disabled={isProcessing}
            aria-label="Capture from screen"
          >
            <span className="hidden sm:inline">Capture</span>
          </Button>
        </div>
      </div>

      {/* Text Cleanup Options */}
      <div className="space-y-2 mb-4">
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={removeParentheses}
            onChange={onToggleRemoveParentheses}
            className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
          />
          Remove text between parentheses
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={removeDegreeQuotes}
            onChange={onToggleRemoveDegreeQuotes}
            className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
          />
          Remove text between ° and "
        </label>
      </div>

      <div className="px-4 md:px-6 py-3 md:py-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-center">
          <Button
            variant="default"
            size="sm"
            iconName="Zap"
            iconPosition="left"
            onClick={onConvert}
            disabled={!inputText || isProcessing}
            loading={isProcessing}
            className="w-full sm:w-auto"
            data-onboarding="convert-button"
          >
            Convert
          </Button>
        </div>
      </div>
      <div className="flex-1 p-4 md:p-6 overflow-hidden">
        <textarea
          ref={textareaRef}
          value={inputText}
          onChange={(e) => setInputText(removeNewlines(e?.target?.value))}
          placeholder="Type or paste your text here, or use the capture button to grab text from your screen..."
          className="w-full h-full resize-none bg-background border border-input rounded-md px-3 md:px-4 py-2 md:py-3 text-sm md:text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-base font-body"
          disabled={isProcessing}
          aria-label="Input text area"
        />
      </div>
      <div className="px-4 md:px-6 py-3 md:py-4 border-t border-border bg-muted/30">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between space-y-2 sm:space-y-0 sm:space-x-3">
          <div className="flex items-center space-x-2 text-xs md:text-sm text-muted-foreground">
            <Icon name="Type" size={16} color="currentColor" />
            <span>{inputText?.length} characters</span>
          </div>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="X"
              onClick={handleClear}
              disabled={!inputText || isProcessing}
              fullWidth
              className="sm:w-auto"
            >
              Clear
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InputPanel;