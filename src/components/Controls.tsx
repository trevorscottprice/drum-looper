import React, { useState } from 'react';
import { useSequencer } from '../contexts/SequencerContext';
import { MIN_BPM, MAX_BPM } from '../utils/constants';
import { useExport } from '../hooks/useExport';

interface ControlsProps {
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
}

export const Controls: React.FC<ControlsProps> = ({ onPlay, onPause, onStop }) => {
  const { state, dispatch } = useSequencer();
  const { exportWav, isExporting, exportProgress, exportError } = useExport();
  const [loopCount, setLoopCount] = useState(4);

  const handleBpmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const bpm = parseInt(e.target.value, 10);
    if (!isNaN(bpm) && bpm >= MIN_BPM && bpm <= MAX_BPM) {
      dispatch({ type: 'SET_BPM', bpm });
    }
  };

  const handleLoopCountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const count = parseInt(e.target.value, 10);
    if (!isNaN(count) && count >= 1 && count <= 100) {
      setLoopCount(count);
    }
  };

  const handleExport = async () => {
    await exportWav(loopCount);
  };

  const handlePlayPause = () => {
    if (state.isPlaying) {
      onPause();
    } else {
      onPlay();
    }
  };

  const totalSteps = state.subdivisions * state.bars;

  return (
    <div className="controls">
      <div className="playback-controls">
        <button
          onClick={handlePlayPause}
          className="control-btn play-pause"
          aria-label={state.isPlaying ? 'Pause' : 'Play'}
        >
          {state.isPlaying ? '⏸' : '▶'}
        </button>
        <button
          onClick={onStop}
          className="control-btn stop"
          aria-label="Stop"
        >
          ⏹
        </button>
      </div>

      <div className="bpm-control">
        <label htmlFor="bpm">BPM:</label>
        <input
          id="bpm"
          type="number"
          min={MIN_BPM}
          max={MAX_BPM}
          value={state.bpm}
          onChange={handleBpmChange}
          className="bpm-input"
        />
      </div>

      <div className="step-indicator">
        Step: {state.currentStep + 1}/{totalSteps}
      </div>

      <div className="export-controls">
        <div className="export-input-group">
          <label htmlFor="loop-count">Loops:</label>
          <input
            id="loop-count"
            type="number"
            min={1}
            max={100}
            value={loopCount}
            onChange={handleLoopCountChange}
            className="loop-input"
            disabled={isExporting}
          />
        </div>
        <button
          onClick={handleExport}
          className="control-btn export-btn"
          disabled={isExporting}
          aria-label="Export as WAV"
        >
          {isExporting ? `${exportProgress}%` : 'Export WAV'}
        </button>
      </div>

      {exportError && (
        <div className="export-error">
          {exportError}
        </div>
      )}
    </div>
  );
};
