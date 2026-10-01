export type InstrumentCategory =
  | 'kick'
  | 'snare'
  | 'hihat'
  | 'openhat'
  | 'crash'
  | 'ride'
  | 'clap'
  | 'tom'
  | 'perc'
  | 'shaker'
  | 'cowbell';

export interface SampleVariant {
  name: string;
  displayName: string;
  path: string;
}

export interface InstrumentDefinition {
  category: InstrumentCategory;
  variants: SampleVariant[];
  defaultVariant: string;
  color: string;
  label: string;
}

export interface Cell {
  active: boolean;
  velocity: number; // 0-1 range
}

export interface Track {
  id: string;
  category: InstrumentCategory;
  selectedVariant: string; // variant name
  cells: Cell[];
}

export interface SequencerState {
  tracks: Track[];
  bpm: number;
  isPlaying: boolean;
  currentStep: number;
  subdivisions: number;  // Steps per bar
  bars: number;          // Total bars
  swing: number;         // 50 (straight) to 75 (hard swing)
}

export type SequencerAction =
  | { type: 'TOGGLE_CELL'; trackId: string; cellIndex: number }
  | { type: 'SET_VELOCITY'; trackId: string; cellIndex: number; velocity: number }
  | { type: 'ADD_TRACK' }
  | { type: 'REMOVE_TRACK'; trackId: string }
  | { type: 'CHANGE_INSTRUMENT'; trackId: string; category: InstrumentCategory }
  | { type: 'CHANGE_VARIANT'; trackId: string; variant: string }
  | { type: 'SET_BPM'; bpm: number }
  | { type: 'SET_SUBDIVISIONS'; subdivisions: number }
  | { type: 'SET_BARS'; bars: number }
  | { type: 'SET_SWING'; swing: number }
  | { type: 'SET_PLAYING'; isPlaying: boolean }
  | { type: 'SET_CURRENT_STEP'; step: number };
