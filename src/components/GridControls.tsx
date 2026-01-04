import React from 'react';
import { useSequencer } from '../contexts/SequencerContext';

export const GridControls: React.FC = () => {
  const { state, dispatch } = useSequencer();

  const handleSubdivisionsChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const subdivisions = parseInt(e.target.value, 10);
    dispatch({ type: 'SET_SUBDIVISIONS', subdivisions });
  };

  const handleBarsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const bars = parseInt(e.target.value, 10);
    if (!isNaN(bars) && bars > 0 && bars <= 8) {
      dispatch({ type: 'SET_BARS', bars });
    }
  };

  return (
    <div className="grid-controls">
      <div className="control-group">
        <label htmlFor="subdivisions">Subdivisions:</label>
        <select
          id="subdivisions"
          value={state.subdivisions}
          onChange={handleSubdivisionsChange}
          className="subdivisions-select"
        >
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
        </select>
      </div>

      <div className="control-group">
        <label htmlFor="bars">Bars:</label>
        <input
          id="bars"
          type="number"
          min="1"
          max="8"
          value={state.bars}
          onChange={handleBarsChange}
          className="bars-input"
        />
      </div>
    </div>
  );
};
