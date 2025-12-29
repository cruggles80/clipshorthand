import React from 'react';
import Icon from '../../../components/AppIcon';

const AcreageCalculator = ({ inputText }) => {
  const calculateAcreage = (text) => {
    if (!text) return [];

    const results = [];
    const patterns = [
      // Matches: "100 feet by 200 feet", "100 ft by 200 ft", "100' by 200'"
      /([0-9]+(?:\.[0-9]+)?)\s*(?:feet|foot|ft|')\s*(?:by|x|×)\s*([0-9]+(?:\.[0-9]+)?)\s*(?:feet|foot|ft|')/gi,
      // Matches: "100x200 feet", "100 x 200 ft"
      /([0-9]+(?:\.[0-9]+)?)\s*(?:x|×)\s*([0-9]+(?:\.[0-9]+)?)\s*(?:feet|foot|ft|')/gi,
      // Matches: "100 by 200", "100x200" (assumes feet)
      /([0-9]+(?:\.[0-9]+)?)\s*(?:by|x|×)\s*([0-9]+(?:\.[0-9]+)?)/gi
    ];

    patterns?.forEach((pattern) => {
      const matches = text?.matchAll(pattern);
      for (const match of matches) {
        const length = parseFloat(match?.[1]);
        const width = parseFloat(match?.[2]);
        
        if (length && width) {
          const squareFeet = length * width;
          const acres = squareFeet / 43560; // 1 acre = 43,560 square feet
          
          results?.push({
            measurement: match?.[0],
            length,
            width,
            squareFeet,
            acres: acres?.toFixed(4)
          });
        }
      }
    });

    // Remove duplicates based on similar measurements
    const uniqueResults = results?.filter((result, index, self) =>
      index === self?.findIndex((r) => 
        Math.abs(r?.squareFeet - result?.squareFeet) < 1
      )
    );

    return uniqueResults;
  };

  const calculations = calculateAcreage(inputText);

  if (calculations?.length === 0) {
    return (
      <div className="bg-card rounded-lg border border-border shadow-sm p-4 md:p-6">
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="Calculator" size={20} color="var(--color-primary)" />
          <h2 className="text-base md:text-lg font-heading font-semibold text-foreground">
            Acreage Calculator
          </h2>
        </div>
        <div className="text-sm text-muted-foreground">
          <p>No measurements detected in input text.</p>
          <p className="mt-2 text-xs">
            Supported formats: "100 feet by 200 feet", "100 ft x 200 ft", "100' × 200'", "100x200"
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border shadow-sm p-4 md:p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="Calculator" size={20} color="var(--color-primary)" />
        <h2 className="text-base md:text-lg font-heading font-semibold text-foreground">
          Acreage Calculator
        </h2>
      </div>
      <div className="space-y-3">
        {calculations?.map((calc, index) => (
          <div 
            key={index} 
            className="bg-background border border-input rounded-md p-3 md:p-4"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="text-sm text-muted-foreground">
                <span className="font-medium">Measurement:</span> {calc?.measurement}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-muted-foreground">Dimensions:</span>
                <p className="font-medium text-foreground">
                  {calc?.length}' × {calc?.width}'
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Square Feet:</span>
                <p className="font-medium text-foreground">
                  {calc?.squareFeet?.toLocaleString()} sq ft
                </p>
              </div>
            </div>
            
            <div className="mt-3 pt-3 border-t border-border">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total Acreage:</span>
                <span className="text-lg md:text-xl font-bold text-accent">
                  {calc?.acres} acres
                </span>
              </div>
            </div>
          </div>
        ))}
        
        {calculations?.length > 1 && (
          <div className="bg-accent/10 border border-accent/20 rounded-md p-3 md:p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Combined Total:</span>
              <span className="text-xl md:text-2xl font-bold text-accent">
                {calculations?.reduce((sum, calc) => sum + parseFloat(calc?.acres), 0)?.toFixed(4)} acres
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AcreageCalculator;