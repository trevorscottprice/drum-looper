import { useCallback, useMemo } from 'react';
import { useSampleLoader } from './useSampleLoader';
import { useScheduler, SchedulerCallbacks } from './useScheduler';
import { useSequencer } from '../contexts/SequencerContext';
import { getAudioContext } from '../utils/audioContext';
import { InstrumentCategory } from '../types';

export interface UseAudioEngineResult {
  isLoading: boolean;
  error: string | null;
  play: () => void;
  pause: () => void;
  stop: () => void;
}

export const useAudioEngine = (): UseAudioEngineResult => {
  const { state, dispatch } = useSequencer();
  const { samples, isLoading, error } = useSampleLoader();

  // Play a sound with specific velocity
  const playSound = useCallback((
    category: InstrumentCategory,
    variant: string,
    velocity: number,
    time: number
  ) => {
    if (!samples) return;

    const audioContext = getAudioContext();
    const sampleKey = `${category}:${variant}`;
    const buffer = samples.get(sampleKey);

    if (!buffer) {
      console.warn(`No sample found for: ${sampleKey}`);
      return;
    }

    // Create nodes
    const source = audioContext.createBufferSource();
    const gainNode = audioContext.createGain();

    // Configure
    source.buffer = buffer;
    gainNode.gain.value = velocity;

    // Connect
    source.connect(gainNode);
    gainNode.connect(audioContext.destination);

    // Play
    source.start(time);
  }, [samples]);

  // Schedule notes for a specific step
  const onScheduleStep = useCallback((step: number, time: number) => {
    state.tracks.forEach(track => {
      const cell = track.cells[step];
      if (cell && cell.active) {
        playSound(track.category, track.selectedVariant, cell.velocity, time);
      }
    });
  }, [state.tracks, playSound]);

  // Update UI with current step
  const onUIUpdate = useCallback((step: number) => {
    dispatch({ type: 'SET_CURRENT_STEP', step });
  }, [dispatch]);

  const schedulerCallbacks: SchedulerCallbacks = useMemo(() => ({
    onScheduleStep,
    onUIUpdate
  }), [onScheduleStep, onUIUpdate]);

  const { play, pause, stop } = useScheduler({
    bpm: state.bpm,
    subdivisions: state.subdivisions,
    bars: state.bars,
    swing: state.swing,
    callbacks: schedulerCallbacks,
    isPlaying: state.isPlaying
  });

  const handlePlay = useCallback(() => {
    dispatch({ type: 'SET_PLAYING', isPlaying: true });
    play();
  }, [dispatch, play]);

  const handlePause = useCallback(() => {
    dispatch({ type: 'SET_PLAYING', isPlaying: false });
    pause();
  }, [dispatch, pause]);

  const handleStop = useCallback(() => {
    dispatch({ type: 'SET_PLAYING', isPlaying: false });
    stop();
  }, [dispatch, stop]);

  return {
    isLoading,
    error,
    play: handlePlay,
    pause: handlePause,
    stop: handleStop
  };
};
