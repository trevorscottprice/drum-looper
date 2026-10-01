import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { SequencerState, SequencerAction, Track, Cell, InstrumentCategory } from '../types';
import { DEFAULT_BPM, DEFAULT_SUBDIVISIONS, DEFAULT_BARS, DEFAULT_SWING, DEFAULT_VELOCITY, DEFAULT_CATEGORIES, INSTRUMENTS } from '../utils/constants';

const createDefaultCells = (count: number): Cell[] => {
  return Array(count).fill(null).map(() => ({
    active: false,
    velocity: DEFAULT_VELOCITY
  }));
};

const createDefaultTrack = (id: string, category: InstrumentCategory, totalSteps: number): Track => ({
  id,
  category,
  selectedVariant: INSTRUMENTS[category].defaultVariant,
  cells: createDefaultCells(totalSteps)
});

const initialState: SequencerState = {
  tracks: [
    createDefaultTrack('track-1', DEFAULT_CATEGORIES[0], DEFAULT_SUBDIVISIONS * DEFAULT_BARS),
    createDefaultTrack('track-2', DEFAULT_CATEGORIES[1], DEFAULT_SUBDIVISIONS * DEFAULT_BARS),
    createDefaultTrack('track-3', DEFAULT_CATEGORIES[2], DEFAULT_SUBDIVISIONS * DEFAULT_BARS),
    createDefaultTrack('track-4', DEFAULT_CATEGORIES[3], DEFAULT_SUBDIVISIONS * DEFAULT_BARS),
  ],
  bpm: DEFAULT_BPM,
  isPlaying: false,
  currentStep: 0,
  subdivisions: DEFAULT_SUBDIVISIONS,
  bars: DEFAULT_BARS,
  swing: DEFAULT_SWING
};

// Utility to resize cells array when grid size changes
const resizeCells = (oldCells: Cell[], newLength: number): Cell[] => {
  if (newLength > oldCells.length) {
    // Growing: add new cells
    const newCells = createDefaultCells(newLength - oldCells.length);
    return [...oldCells, ...newCells];
  }
  // Shrinking: truncate
  return oldCells.slice(0, newLength);
};

const sequencerReducer = (state: SequencerState, action: SequencerAction): SequencerState => {
  switch (action.type) {
    case 'TOGGLE_CELL':
      return {
        ...state,
        tracks: state.tracks.map(track => {
          if (track.id === action.trackId) {
            return {
              ...track,
              cells: track.cells.map((cell, idx) => {
                if (idx === action.cellIndex) {
                  return { ...cell, active: !cell.active };
                }
                return cell;
              })
            };
          }
          return track;
        })
      };

    case 'SET_VELOCITY':
      return {
        ...state,
        tracks: state.tracks.map(track => {
          if (track.id === action.trackId) {
            return {
              ...track,
              cells: track.cells.map((cell, idx) => {
                if (idx === action.cellIndex) {
                  return { ...cell, velocity: action.velocity };
                }
                return cell;
              })
            };
          }
          return track;
        })
      };

    case 'ADD_TRACK': {
      const newTrackId = `track-${Date.now()}`;
      const totalSteps = state.subdivisions * state.bars;
      return {
        ...state,
        tracks: [...state.tracks, createDefaultTrack(newTrackId, 'kick', totalSteps)]
      };
    }

    case 'REMOVE_TRACK':
      return {
        ...state,
        tracks: state.tracks.filter(track => track.id !== action.trackId)
      };

    case 'CHANGE_INSTRUMENT':
      return {
        ...state,
        tracks: state.tracks.map(track => {
          if (track.id === action.trackId) {
            return {
              ...track,
              category: action.category,
              selectedVariant: INSTRUMENTS[action.category].defaultVariant
            };
          }
          return track;
        })
      };

    case 'CHANGE_VARIANT':
      return {
        ...state,
        tracks: state.tracks.map(track => {
          if (track.id === action.trackId) {
            return { ...track, selectedVariant: action.variant };
          }
          return track;
        })
      };

    case 'SET_BPM':
      return {
        ...state,
        bpm: action.bpm
      };

    case 'SET_SUBDIVISIONS': {
      const newTotalSteps = action.subdivisions * state.bars;
      return {
        ...state,
        subdivisions: action.subdivisions,
        tracks: state.tracks.map(track => ({
          ...track,
          cells: resizeCells(track.cells, newTotalSteps)
        })),
        currentStep: 0
      };
    }

    case 'SET_BARS': {
      const newTotalSteps = state.subdivisions * action.bars;
      return {
        ...state,
        bars: action.bars,
        tracks: state.tracks.map(track => ({
          ...track,
          cells: resizeCells(track.cells, newTotalSteps)
        })),
        currentStep: 0
      };
    }

    case 'SET_SWING':
      return {
        ...state,
        swing: action.swing
      };

    case 'SET_PLAYING':
      return {
        ...state,
        isPlaying: action.isPlaying
      };

    case 'SET_CURRENT_STEP':
      return {
        ...state,
        currentStep: action.step
      };

    default:
      return state;
  }
};

interface SequencerContextValue {
  state: SequencerState;
  dispatch: React.Dispatch<SequencerAction>;
}

const SequencerContext = createContext<SequencerContextValue | undefined>(undefined);

export const SequencerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(sequencerReducer, initialState);

  return (
    <SequencerContext.Provider value={{ state, dispatch }}>
      {children}
    </SequencerContext.Provider>
  );
};

export const useSequencer = (): SequencerContextValue => {
  const context = useContext(SequencerContext);
  if (!context) {
    throw new Error('useSequencer must be used within a SequencerProvider');
  }
  return context;
};
