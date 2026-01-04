import React from 'react';
import { InstrumentCategory } from '../types';
import { INSTRUMENTS } from '../utils/constants';

interface InstrumentSelectorProps {
  category: InstrumentCategory;
  selectedVariant: string;
  onCategoryChange: (category: InstrumentCategory) => void;
  onVariantChange: (variant: string) => void;
}

export const InstrumentSelector: React.FC<InstrumentSelectorProps> = ({
  category,
  selectedVariant,
  onCategoryChange,
  onVariantChange
}) => {
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onCategoryChange(e.target.value as InstrumentCategory);
  };

  const handleVariantChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onVariantChange(e.target.value);
  };

  const currentInstrument = INSTRUMENTS[category];
  const variants = currentInstrument.variants;

  return (
    <div className="instrument-selector-wrapper">
      <select
        value={category}
        onChange={handleCategoryChange}
        className="instrument-selector category-selector"
        aria-label="Select instrument category"
      >
        {Object.values(INSTRUMENTS).map(instrument => (
          <option key={instrument.category} value={instrument.category}>
            {instrument.label}
          </option>
        ))}
      </select>

      <select
        value={selectedVariant}
        onChange={handleVariantChange}
        className="instrument-selector variant-selector"
        aria-label="Select sound variant"
      >
        {variants.map(variant => (
          <option key={variant.name} value={variant.name}>
            {variant.displayName}
          </option>
        ))}
      </select>
    </div>
  );
};
