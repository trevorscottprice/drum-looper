import { useState, useCallback } from 'react';
import { useSequencer } from '../contexts/SequencerContext';
import { useSampleLoader } from './useSampleLoader';
import { audioBufferToWav, downloadBlob } from '../utils/audioExport';
import { getSwingOffset } from '../utils/swing';

export interface UseExportResult {
  exportWav: (loopCount: number) => Promise<void>;
  isExporting: boolean;
  exportProgress: number; // 0-100
  exportError: string | null;
}

export const useExport = (): UseExportResult => {
  const { state } = useSequencer();
  const { samples } = useSampleLoader();
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportError, setExportError] = useState<string | null>(null);

  const exportWav = useCallback(async (loopCount: number) => {
    if (!samples) {
      setExportError('Samples not loaded');
      return;
    }

    if (loopCount < 1 || loopCount > 100) {
      setExportError('Loop count must be between 1 and 100');
      return;
    }

    setIsExporting(true);
    setExportProgress(0);
    setExportError(null);

    try {
      // Calculate timing
      const { bpm, subdivisions, bars, swing, tracks } = state;
      const totalSteps = subdivisions * bars;
      const stepDuration = 60 / (bpm * subdivisions); // BPM represents bars per minute
      const loopDuration = totalSteps * stepDuration;
      const totalDuration = loopDuration * loopCount;

      // Get sample rate from any loaded sample
      const firstSample = samples.values().next().value as AudioBuffer;
      const sampleRate = firstSample.sampleRate;

      // Create offline context
      const offlineContext = new OfflineAudioContext(
        2, // stereo
        Math.ceil(sampleRate * totalDuration),
        sampleRate
      );

      // Schedule all sounds
      for (let loop = 0; loop < loopCount; loop++) {
        const loopStartTime = loop * loopDuration;

        for (let step = 0; step < totalSteps; step++) {
          const stepTime = loopStartTime + (step * stepDuration) +
            getSwingOffset(step, subdivisions, swing, stepDuration);

          tracks.forEach(track => {
            const cell = track.cells[step];
            if (cell && cell.active) {
              // Create source and gain nodes
              const sampleKey = `${track.category}:${track.selectedVariant}`;
              const buffer = samples.get(sampleKey);

              if (buffer) {
                const source = offlineContext.createBufferSource();
                const gainNode = offlineContext.createGain();

                source.buffer = buffer;
                gainNode.gain.value = cell.velocity;

                source.connect(gainNode);
                gainNode.connect(offlineContext.destination);

                source.start(stepTime);
              }
            }
          });
        }

        // Update progress
        setExportProgress(Math.round(((loop + 1) / loopCount) * 50));
      }

      // Render the audio
      setExportProgress(50);
      const renderedBuffer = await offlineContext.startRendering();
      setExportProgress(75);

      // Convert to WAV
      const wavBlob = audioBufferToWav(renderedBuffer);
      setExportProgress(90);

      // Generate filename with timestamp
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
      const filename = `drum-loop-${timestamp}.wav`;

      // Download
      downloadBlob(wavBlob, filename);
      setExportProgress(100);

      // Reset after a short delay
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress(0);
      }, 1000);
    } catch (err) {
      console.error('Export error:', err);
      setExportError(err instanceof Error ? err.message : 'Failed to export audio');
      setIsExporting(false);
      setExportProgress(0);
    }
  }, [samples, state]);

  return {
    exportWav,
    isExporting,
    exportProgress,
    exportError
  };
};
