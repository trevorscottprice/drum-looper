import { useRef, useCallback, useEffect } from 'react';
import { getAudioContext } from '../utils/audioContext';
import { LOOK_AHEAD_TIME, SCHEDULE_INTERVAL } from '../utils/constants';

export interface SchedulerCallbacks {
  onScheduleStep: (step: number, time: number) => void;
  onUIUpdate: (step: number) => void;
}

export interface UseSchedulerResult {
  play: () => void;
  pause: () => void;
  stop: () => void;
  isPlaying: boolean;
}

interface UseSchedulerProps {
  bpm: number;
  subdivisions: number;
  bars: number;
  callbacks: SchedulerCallbacks;
  isPlaying: boolean;
}

export const useScheduler = ({
  bpm,
  subdivisions,
  bars,
  callbacks,
  isPlaying
}: UseSchedulerProps): UseSchedulerResult => {
  const schedulerTimerRef = useRef<number | null>(null);
  const nextNoteTimeRef = useRef<number>(0);
  const currentStepRef = useRef<number>(0);

  // Calculate seconds per step based on BPM
  // BPM represents bars per minute
  const getSecondsPerStep = useCallback((): number => {
    return 60 / (bpm * subdivisions);
  }, [bpm, subdivisions]);

  const getTotalSteps = useCallback((): number => {
    return subdivisions * bars;
  }, [subdivisions, bars]);

  // Schedule notes that fall within the look-ahead window
  const scheduler = useCallback(() => {
    const audioContext = getAudioContext();
    const secondsPerStep = getSecondsPerStep();
    const totalSteps = getTotalSteps();

    while (nextNoteTimeRef.current < audioContext.currentTime + LOOK_AHEAD_TIME) {
      // Schedule audio for current step
      callbacks.onScheduleStep(currentStepRef.current, nextNoteTimeRef.current);

      // Advance to next step
      nextNoteTimeRef.current += secondsPerStep;
      currentStepRef.current = (currentStepRef.current + 1) % totalSteps;

      // Update UI (this will trigger less frequently)
      callbacks.onUIUpdate(currentStepRef.current);
    }

    // Continue scheduling
    schedulerTimerRef.current = window.setTimeout(scheduler, SCHEDULE_INTERVAL);
  }, [getSecondsPerStep, getTotalSteps, callbacks]);

  const play = useCallback(() => {
    const audioContext = getAudioContext();

    // Initialize timing
    if (nextNoteTimeRef.current === 0 || nextNoteTimeRef.current < audioContext.currentTime) {
      nextNoteTimeRef.current = audioContext.currentTime;
    }

    // Start scheduling
    scheduler();
  }, [scheduler]);

  const pause = useCallback(() => {
    if (schedulerTimerRef.current !== null) {
      clearTimeout(schedulerTimerRef.current);
      schedulerTimerRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    if (schedulerTimerRef.current !== null) {
      clearTimeout(schedulerTimerRef.current);
      schedulerTimerRef.current = null;
    }
    currentStepRef.current = 0;
    nextNoteTimeRef.current = 0;
    callbacks.onUIUpdate(0);
  }, [callbacks]);

  // Handle play/pause state changes
  useEffect(() => {
    if (isPlaying) {
      play();
    } else {
      pause();
    }

    return () => {
      if (schedulerTimerRef.current !== null) {
        clearTimeout(schedulerTimerRef.current);
      }
    };
  }, [isPlaying, play, pause]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (schedulerTimerRef.current !== null) {
        clearTimeout(schedulerTimerRef.current);
      }
    };
  }, []);

  return {
    play,
    pause,
    stop,
    isPlaying
  };
};
