import React from 'react';
import { cn } from 'utils/cn';

const PasswordStrengthIndicator = ({ strength }) => {
  const getStrengthConfig = () => {
    switch (strength) {
      case 'weak':
        return {
          label: 'Weak',
          color: 'bg-destructive',
          width: 'w-1/3',
          textColor: 'text-destructive',
        };
      case 'medium':
        return {
          label: 'Medium',
          color: 'bg-warning',
          width: 'w-2/3',
          textColor: 'text-warning',
        };
      case 'strong':
        return {
          label: 'Strong',
          color: 'bg-success',
          width: 'w-full',
          textColor: 'text-success',
        };
      default:
        return {
          label: 'Weak',
          color: 'bg-muted',
          width: 'w-0',
          textColor: 'text-muted-foreground',
        };
    }
  };

  const config = getStrengthConfig();

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Password Strength:</span>
        <span className={cn('text-xs font-medium', config?.textColor)}>
          {config?.label}
        </span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={cn(
            'h-full transition-all duration-300 ease-out',
            config?.color,
            config?.width
          )}
        />
      </div>
    </div>
  );
};

export default PasswordStrengthIndicator;