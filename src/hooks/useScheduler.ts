import { useRef, useCallback, useEffect } from 'react';
import { getAudioContext } from '../utils/audioContext';
import { LOOK_AHEAD_TIME, SCHEDULE_INTERVAL } from '../utils/constants';
import { getSwingOffset } from '../utils/swing';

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
  swing: number;
  callbacks: SchedulerCallbacks;
  isPlaying: boolean;
}

export const useScheduler = ({
  bpm,
  subdivisions,
  bars,
  swing,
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
      const stepToSchedule = currentStepRef.current;
      // nextNoteTimeRef stays on the straight grid; swing only shifts the played time
      const timeToSchedule = nextNoteTimeRef.current +
        getSwingOffset(stepToSchedule, subdivisions, swing, secondsPerStep);

      // Schedule audio for current step
      callbacks.onScheduleStep(stepToSchedule, timeToSchedule);

      // Schedule UI update to happen at the exact time the audio plays
      const msUntilPlay = (timeToSchedule - audioContext.currentTime) * 1000;
      window.setTimeout(() => {
        callbacks.onUIUpdate(stepToSchedule);
      }, Math.max(0, msUntilPlay));

      // Advance to next step
      nextNoteTimeRef.current += secondsPerStep;
      currentStepRef.current = (currentStepRef.current + 1) % totalSteps;
    }

    // Continue scheduling
    schedulerTimerRef.current = window.setTimeout(scheduler, SCHEDULE_INTERVAL);
  }, [getSecondsPerStep, getTotalSteps, subdivisions, swing, callbacks]);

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
