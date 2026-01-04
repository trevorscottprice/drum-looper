import React from 'react';
import { Track as TrackType, InstrumentCategory } from '../types';
import { Cell } from './Cell';
import { InstrumentSelector } from './InstrumentSelector';
import { useSequencer } from '../contexts/SequencerContext';

interface TrackProps {
  track: TrackType;
  currentStep: number;
  subdivisions: number;
}

export const Track: React.FC<TrackProps> = ({ track, currentStep, subdivisions }) => {
  const { dispatch } = useSequencer();

  const handleToggleCell = (cellIndex: number) => {
    dispatch({ type: 'TOGGLE_CELL', trackId: track.id, cellIndex });
  };

  const handleVelocityChange = (cellIndex: number, velocity: number) => {
    dispatch({ type: 'SET_VELOCITY', trackId: track.id, cellIndex, velocity });
  };

  const handleCategoryChange = (category: InstrumentCategory) => {
    dispatch({ type: 'CHANGE_INSTRUMENT', trackId: track.id, category });
  };

  const handleVariantChange = (variant: string) => {
    dispatch({ type: 'CHANGE_VARIANT', trackId: track.id, variant });
  };

  const handleRemoveTrack = () => {
    dispatch({ type: 'REMOVE_TRACK', trackId: track.id });
  };

  return (
    <div className="track">
      <div className="track-header">
        <InstrumentSelector
          category={track.category}
          selectedVariant={track.selectedVariant}
          onCategoryChange={handleCategoryChange}
          onVariantChange={handleVariantChange}
        />
        <button
          onClick={handleRemoveTrack}
          className="remove-track-btn"
          aria-label="Remove track"
        >
          ×
        </button>
      </div>
      <div className="track-cells">
        {track.cells.map((cell, index) => (
          <React.Fragment key={index}>
            {index > 0 && index % subdivisions === 0 && (
              <div className="bar-separator" />
            )}
            <Cell
              active={cell.active}
              velocity={cell.velocity}
              isCurrent={index === currentStep}
              instrument={track.category}
              onToggle={() => handleToggleCell(index)}
              onVelocityChange={(velocity) => handleVelocityChange(index, velocity)}
            />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
