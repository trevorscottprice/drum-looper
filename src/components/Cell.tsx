import React, { useState } from 'react';
import { InstrumentCategory } from '../types';
import { INSTRUMENTS } from '../utils/constants';
import { VelocityControl } from './VelocityControl';

interface CellProps {
  active: boolean;
  velocity: number;
  isCurrent: boolean;
  instrument: InstrumentCategory;
  onToggle: () => void;
  onVelocityChange: (velocity: number) => void;
}

export const Cell: React.FC<CellProps> = ({
  active,
  velocity,
  isCurrent,
  instrument,
  onToggle,
  onVelocityChange
}) => {
  const [showVelocity, setShowVelocity] = useState(false);

  const backgroundColor = active ? INSTRUMENTS[instrument].color : '#374151';
  const opacity = active ? velocity : 0.5;

  const handleMouseEnter = () => {
    if (active) {
      setShowVelocity(true);
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only hide if we're actually leaving the container, not moving to the velocity control
    const relatedTarget = e.relatedTarget as HTMLElement;
    if (!relatedTarget || !e.currentTarget.contains(relatedTarget)) {
      setShowVelocity(false);
    }
  };

  return (
    <div
      className="cell-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        className={`cell ${isCurrent ? 'current' : ''}`}
        onClick={onToggle}
        style={{
          backgroundColor,
          opacity,
          border: isCurrent ? '2px solid #fff' : '1px solid #1f2937'
        }}
        aria-label={`Cell ${active ? 'active' : 'inactive'}`}
      />
      {active && showVelocity && (
        <VelocityControl
          velocity={velocity}
          onChange={onVelocityChange}
        />
      )}
    </div>
  );
};
