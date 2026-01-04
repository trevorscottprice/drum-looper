import React from 'react';

interface VelocityControlProps {
  velocity: number;
  onChange: (velocity: number) => void;
}

export const VelocityControl: React.FC<VelocityControlProps> = ({ velocity, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    onChange(value);
  };

  return (
    <div className="velocity-control">
      <input
        type="range"
        min="0"
        max="1"
        step="0.1"
        value={velocity}
        onChange={handleChange}
        className="velocity-slider"
        aria-label="Velocity"
      />
      <span className="velocity-value">{Math.round(velocity * 100)}%</span>
    </div>
  );
};
