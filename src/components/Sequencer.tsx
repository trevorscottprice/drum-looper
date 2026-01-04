import React from 'react';
import { useSequencer } from '../contexts/SequencerContext';
import { useAudioEngine } from '../hooks/useAudioEngine';
import { Controls } from './Controls';
import { GridControls } from './GridControls';
import { Track } from './Track';

export const Sequencer: React.FC = () => {
  const { state, dispatch } = useSequencer();
  const { isLoading, error, play, pause, stop } = useAudioEngine();

  const handleAddTrack = () => {
    dispatch({ type: 'ADD_TRACK' });
  };

  if (isLoading) {
    return <div className="loading">Loading audio samples...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="sequencer">
      <h1 className="title">Drum Loop Sequencer</h1>

      <Controls
        onPlay={play}
        onPause={pause}
        onStop={stop}
      />

      <GridControls />

      <div className="tracks-container">
        {state.tracks.map(track => (
          <Track
            key={track.id}
            track={track}
            currentStep={state.currentStep}
            subdivisions={state.subdivisions}
          />
        ))}
      </div>

      <button
        onClick={handleAddTrack}
        className="add-track-btn"
        disabled={state.tracks.length >= 10}
      >
        + Add Track
      </button>
    </div>
  );
};
