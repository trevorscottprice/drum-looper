import React from 'react';
import { useSequencer } from '../contexts/SequencerContext';
import { MIN_SWING, MAX_SWING, SWING_PRESETS } from '../utils/constants';
import { describeSwing } from '../utils/swing';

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

  const handleSwingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const swing = parseInt(e.target.value, 10);
    dispatch({ type: 'SET_SWING', swing });
  };

  const setSwing = (swing: number) => {
    dispatch({ type: 'SET_SWING', swing });
  };

  const swingDescription = describeSwing(state.swing);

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

      <div className="control-group">
        <label htmlFor="swing">Swing:</label>
        <div className="swing-slider-wrap">
          {SWING_PRESETS.map(preset => (
            <button
              key={preset}
              type="button"
              className={`swing-notch${preset === state.swing ? ' active' : ''}`}
              style={{ '--pos': (preset - MIN_SWING) / (MAX_SWING - MIN_SWING) } as React.CSSProperties}
              onClick={() => setSwing(preset)}
              title={`${preset}% · ${describeSwing(preset).name}`}
              aria-label={`Set swing to ${preset}%`}
            />
          ))}
          <input
            id="swing"
            type="range"
            min={MIN_SWING}
            max={MAX_SWING}
            value={state.swing}
            onChange={handleSwingChange}
            className="swing-slider"
          />
        </div>
        <span className="swing-value">{state.swing}%</span>
        <span
          className="swing-hint"
          title="Long:short ratio of each swung pair. Notation is written for swung 8ths; the same ratio applies to whatever note value one step represents."
        >
          {swingDescription.name} · {swingDescription.ratio}
          {swingDescription.notation && (
            <span className="swing-notation">{swingDescription.notation}</span>
          )}
        </span>
      </div>
    </div>
  );
};
