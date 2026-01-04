import { useState, useEffect } from 'react';
import { INSTRUMENTS } from '../utils/constants';
import { getAudioContext } from '../utils/audioContext';

export interface UseSampleLoaderResult {
  samples: Map<string, AudioBuffer> | null; // key: "category:variant"
  isLoading: boolean;
  error: string | null;
}

export const useSampleLoader = (): UseSampleLoaderResult => {
  const [samples, setSamples] = useState<Map<string, AudioBuffer> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadSamples = async () => {
      try {
        const audioContext = getAudioContext();
        const sampleMap = new Map<string, AudioBuffer>();

        // Load all samples from all categories in parallel
        const loadPromises: Promise<void>[] = [];

        Object.values(INSTRUMENTS).forEach((instrument) => {
          instrument.variants.forEach((variant) => {
            const promise = (async () => {
              try {
                const response = await fetch(variant.path);
                if (!response.ok) {
                  throw new Error(`Failed to fetch ${variant.path}: ${response.statusText}`);
                }
                const arrayBuffer = await response.arrayBuffer();
                const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
                const key = `${instrument.category}:${variant.name}`;
                sampleMap.set(key, audioBuffer);
              } catch (err) {
                console.error(`Error loading sample ${instrument.category}/${variant.name}:`, err);
                throw err;
              }
            })();
            loadPromises.push(promise);
          });
        });

        await Promise.all(loadPromises);
        console.log(`Loaded ${sampleMap.size} samples`);
        setSamples(sampleMap);
        setIsLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load samples');
        setIsLoading(false);
      }
    };

    loadSamples();
  }, []);

  return { samples, isLoading, error };
};
