import { InstrumentCategory, InstrumentDefinition } from '../types';
import { SAMPLE_BASE_URL } from '../config';

// Default sequencer settings
export const DEFAULT_BPM = 120;
export const DEFAULT_SUBDIVISIONS = 4;
export const DEFAULT_BARS = 2;
export const DEFAULT_VELOCITY = 0.7;
export const DEFAULT_SWING = 50;

// Swing range (percent of a step pair taken by the first step)
export const MIN_SWING = 50;
export const MAX_SWING = 75;
// Classic MPC / Roger Linn swing settings, plus 75% for a dotted shuffle
export const SWING_PRESETS = [50, 54, 58, 62, 66, 71, 75];

// BPM range
export const MIN_BPM = 40;
export const MAX_BPM = 240;

// Scheduler timing constants
export const LOOK_AHEAD_TIME = 0.1;  // 100ms look-ahead
export const SCHEDULE_INTERVAL = 25; // 25ms scheduling interval

// Instrument definitions with full sample library
export const INSTRUMENTS: Record<InstrumentCategory, InstrumentDefinition> = {
  kick: {
    category: 'kick',
    label: 'Kick Drum',
    color: '#ef4444', // red
    defaultVariant: '808',
    variants: [
      { name: '808', displayName: '808', path: `${SAMPLE_BASE_URL}/kick-808.wav` },
      { name: 'acoustic01', displayName: 'Acoustic 1', path: `${SAMPLE_BASE_URL}/kick-acoustic01.wav` },
      { name: 'acoustic02', displayName: 'Acoustic 2', path: `${SAMPLE_BASE_URL}/kick-acoustic02.wav` },
      { name: 'big', displayName: 'Big', path: `${SAMPLE_BASE_URL}/kick-big.wav` },
      { name: 'classic', displayName: 'Classic', path: `${SAMPLE_BASE_URL}/kick-classic.wav` },
      { name: 'cultivator', displayName: 'Cultivator', path: `${SAMPLE_BASE_URL}/kick-cultivator.wav` },
      { name: 'deep', displayName: 'Deep', path: `${SAMPLE_BASE_URL}/kick-deep.wav` },
      { name: 'dry', displayName: 'Dry', path: `${SAMPLE_BASE_URL}/kick-dry.wav` },
      { name: 'electro01', displayName: 'Electro 1', path: `${SAMPLE_BASE_URL}/kick-electro01.wav` },
      { name: 'electro02', displayName: 'Electro 2', path: `${SAMPLE_BASE_URL}/kick-electro02.wav` },
      { name: 'floppy', displayName: 'Floppy', path: `${SAMPLE_BASE_URL}/kick-floppy.wav` },
      { name: 'gritty', displayName: 'Gritty', path: `${SAMPLE_BASE_URL}/kick-gritty.wav` },
      { name: 'heavy', displayName: 'Heavy', path: `${SAMPLE_BASE_URL}/kick-heavy.wav` },
      { name: 'newwave', displayName: 'New Wave', path: `${SAMPLE_BASE_URL}/kick-newwave.wav` },
      { name: 'oldschool', displayName: 'Old School', path: `${SAMPLE_BASE_URL}/kick-oldschool.wav` },
      { name: 'plain', displayName: 'Plain', path: `${SAMPLE_BASE_URL}/kick-plain.wav` },
      { name: 'slapback', displayName: 'Slapback', path: `${SAMPLE_BASE_URL}/kick-slapback.wav` },
      { name: 'softy', displayName: 'Softy', path: `${SAMPLE_BASE_URL}/kick-softy.wav` },
      { name: 'stomp', displayName: 'Stomp', path: `${SAMPLE_BASE_URL}/kick-stomp.wav` },
      { name: 'tape', displayName: 'Tape', path: `${SAMPLE_BASE_URL}/kick-tape.wav` },
      { name: 'thump', displayName: 'Thump', path: `${SAMPLE_BASE_URL}/kick-thump.wav` },
      { name: 'tight', displayName: 'Tight', path: `${SAMPLE_BASE_URL}/kick-tight.wav` },
      { name: 'tron', displayName: 'Tron', path: `${SAMPLE_BASE_URL}/kick-tron.wav` },
      { name: 'vinyl01', displayName: 'Vinyl 1', path: `${SAMPLE_BASE_URL}/kick-vinyl01.wav` },
      { name: 'vinyl02', displayName: 'Vinyl 2', path: `${SAMPLE_BASE_URL}/kick-vinyl02.wav` },
      { name: 'zapper', displayName: 'Zapper', path: `${SAMPLE_BASE_URL}/kick-zapper.wav` },
    ],
  },
  snare: {
    category: 'snare',
    label: 'Snare',
    color: '#34d399', // green
    defaultVariant: '808',
    variants: [
      { name: '808', displayName: '808', path: `${SAMPLE_BASE_URL}/snare-808.wav` },
      { name: 'acoustic01', displayName: 'Acoustic 1', path: `${SAMPLE_BASE_URL}/snare-acoustic01.wav` },
      { name: 'acoustic02', displayName: 'Acoustic 2', path: `${SAMPLE_BASE_URL}/snare-acoustic02.wav` },
      { name: 'analog', displayName: 'Analog', path: `${SAMPLE_BASE_URL}/snare-analog.wav` },
      { name: 'big', displayName: 'Big', path: `${SAMPLE_BASE_URL}/snare-big.wav` },
      { name: 'block', displayName: 'Block', path: `${SAMPLE_BASE_URL}/snare-block.wav` },
      { name: 'brute', displayName: 'Brute', path: `${SAMPLE_BASE_URL}/snare-brute.wav` },
      { name: 'dist01', displayName: 'Distorted 1', path: `${SAMPLE_BASE_URL}/snare-dist01.wav` },
      { name: 'dist02', displayName: 'Distorted 2', path: `${SAMPLE_BASE_URL}/snare-dist02.wav` },
      { name: 'dist03', displayName: 'Distorted 3', path: `${SAMPLE_BASE_URL}/snare-dist03.wav` },
      { name: 'electro', displayName: 'Electro', path: `${SAMPLE_BASE_URL}/snare-electro.wav` },
      { name: 'lofi01', displayName: 'Lo-Fi 1', path: `${SAMPLE_BASE_URL}/snare-lofi01.wav` },
      { name: 'lofi02', displayName: 'Lo-Fi 2', path: `${SAMPLE_BASE_URL}/snare-lofi02.wav` },
      { name: 'modular', displayName: 'Modular', path: `${SAMPLE_BASE_URL}/snare-modular.wav` },
      { name: 'noise', displayName: 'Noise', path: `${SAMPLE_BASE_URL}/snare-noise.wav` },
      { name: 'pinch', displayName: 'Pinch', path: `${SAMPLE_BASE_URL}/snare-pinch.wav` },
      { name: 'punch', displayName: 'Punch', path: `${SAMPLE_BASE_URL}/snare-punch.wav` },
      { name: 'smasher', displayName: 'Smasher', path: `${SAMPLE_BASE_URL}/snare-smasher.wav` },
      { name: 'sumo', displayName: 'Sumo', path: `${SAMPLE_BASE_URL}/snare-sumo.wav` },
      { name: 'tape', displayName: 'Tape', path: `${SAMPLE_BASE_URL}/snare-tape.wav` },
      { name: 'vinyl01', displayName: 'Vinyl 1', path: `${SAMPLE_BASE_URL}/snare-vinyl01.wav` },
      { name: 'vinyl02', displayName: 'Vinyl 2', path: `${SAMPLE_BASE_URL}/snare-vinyl02.wav` },
    ],
  },
  hihat: {
    category: 'hihat',
    label: 'Hi-Hat (Closed)',
    color: '#fbbf24', // amber
    defaultVariant: '808',
    variants: [
      { name: '808', displayName: '808', path: `${SAMPLE_BASE_URL}/hihat-808.wav` },
      { name: 'acoustic01', displayName: 'Acoustic 1', path: `${SAMPLE_BASE_URL}/hihat-acoustic01.wav` },
      { name: 'acoustic02', displayName: 'Acoustic 2', path: `${SAMPLE_BASE_URL}/hihat-acoustic02.wav` },
      { name: 'analog', displayName: 'Analog', path: `${SAMPLE_BASE_URL}/hihat-analog.wav` },
      { name: 'digital', displayName: 'Digital', path: `${SAMPLE_BASE_URL}/hihat-digital.wav` },
      { name: 'dist01', displayName: 'Distorted 1', path: `${SAMPLE_BASE_URL}/hihat-dist01.wav` },
      { name: 'dist02', displayName: 'Distorted 2', path: `${SAMPLE_BASE_URL}/hihat-dist02.wav` },
      { name: 'electro', displayName: 'Electro', path: `${SAMPLE_BASE_URL}/hihat-electro.wav` },
      { name: 'plain', displayName: 'Plain', path: `${SAMPLE_BASE_URL}/hihat-plain.wav` },
      { name: 'reso', displayName: 'Reso', path: `${SAMPLE_BASE_URL}/hihat-reso.wav` },
      { name: 'ring', displayName: 'Ring', path: `${SAMPLE_BASE_URL}/hihat-ring.wav` },
    ],
  },
  openhat: {
    category: 'openhat',
    label: 'Hi-Hat (Open)',
    color: '#f59e0b', // orange
    defaultVariant: '808',
    variants: [
      { name: '808', displayName: '808', path: `${SAMPLE_BASE_URL}/openhat-808.wav` },
      { name: 'acoustic01', displayName: 'Acoustic 1', path: `${SAMPLE_BASE_URL}/openhat-acoustic01.wav` },
      { name: 'analog', displayName: 'Analog', path: `${SAMPLE_BASE_URL}/openhat-analog.wav` },
      { name: 'slick', displayName: 'Slick', path: `${SAMPLE_BASE_URL}/openhat-slick.wav` },
      { name: 'tight', displayName: 'Tight', path: `${SAMPLE_BASE_URL}/openhat-tight.wav` },
    ],
  },
  crash: {
    category: 'crash',
    label: 'Crash Cymbal',
    color: '#60a5fa', // blue
    defaultVariant: '808',
    variants: [
      { name: '808', displayName: '808', path: `${SAMPLE_BASE_URL}/crash-808.wav` },
      { name: 'acoustic', displayName: 'Acoustic', path: `${SAMPLE_BASE_URL}/crash-acoustic.wav` },
      { name: 'noise', displayName: 'Noise', path: `${SAMPLE_BASE_URL}/crash-noise.wav` },
      { name: 'tape', displayName: 'Tape', path: `${SAMPLE_BASE_URL}/crash-tape.wav` },
    ],
  },
  ride: {
    category: 'ride',
    label: 'Ride Cymbal',
    color: '#06b6d4', // cyan
    defaultVariant: 'acoustic01',
    variants: [
      { name: 'acoustic01', displayName: 'Acoustic 1', path: `${SAMPLE_BASE_URL}/ride-acoustic01.wav` },
      { name: 'acoustic02', displayName: 'Acoustic 2', path: `${SAMPLE_BASE_URL}/ride-acoustic02.wav` },
    ],
  },
  clap: {
    category: 'clap',
    label: 'Clap',
    color: '#ec4899', // pink
    defaultVariant: '808',
    variants: [
      { name: '808', displayName: '808', path: `${SAMPLE_BASE_URL}/clap-808.wav` },
      { name: 'analog', displayName: 'Analog', path: `${SAMPLE_BASE_URL}/clap-analog.wav` },
      { name: 'crushed', displayName: 'Crushed', path: `${SAMPLE_BASE_URL}/clap-crushed.wav` },
      { name: 'fat', displayName: 'Fat', path: `${SAMPLE_BASE_URL}/clap-fat.wav` },
      { name: 'slapper', displayName: 'Slapper', path: `${SAMPLE_BASE_URL}/clap-slapper.wav` },
      { name: 'tape', displayName: 'Tape', path: `${SAMPLE_BASE_URL}/clap-tape.wav` },
    ],
  },
  tom: {
    category: 'tom',
    label: 'Tom',
    color: '#a78bfa', // purple
    defaultVariant: '808',
    variants: [
      { name: '808', displayName: '808', path: `${SAMPLE_BASE_URL}/tom-808.wav` },
      { name: 'acoustic01', displayName: 'Acoustic 1', path: `${SAMPLE_BASE_URL}/tom-acoustic01.wav` },
      { name: 'acoustic02', displayName: 'Acoustic 2', path: `${SAMPLE_BASE_URL}/tom-acoustic02.wav` },
      { name: 'analog', displayName: 'Analog', path: `${SAMPLE_BASE_URL}/tom-analog.wav` },
      { name: 'chiptune', displayName: 'Chiptune', path: `${SAMPLE_BASE_URL}/tom-chiptune.wav` },
      { name: 'fm', displayName: 'FM', path: `${SAMPLE_BASE_URL}/tom-fm.wav` },
      { name: 'lofi', displayName: 'Lo-Fi', path: `${SAMPLE_BASE_URL}/tom-lofi.wav` },
      { name: 'rototom', displayName: 'Rototom', path: `${SAMPLE_BASE_URL}/tom-rototom.wav` },
      { name: 'short', displayName: 'Short', path: `${SAMPLE_BASE_URL}/tom-short.wav` },
    ],
  },
  perc: {
    category: 'perc',
    label: 'Percussion',
    color: '#84cc16', // lime
    defaultVariant: '808',
    variants: [
      { name: '808', displayName: '808', path: `${SAMPLE_BASE_URL}/perc-808.wav` },
      { name: 'chirpy', displayName: 'Chirpy', path: `${SAMPLE_BASE_URL}/perc-chirpy.wav` },
      { name: 'hollow', displayName: 'Hollow', path: `${SAMPLE_BASE_URL}/perc-hollow.wav` },
      { name: 'laser', displayName: 'Laser', path: `${SAMPLE_BASE_URL}/perc-laser.wav` },
      { name: 'metal', displayName: 'Metal', path: `${SAMPLE_BASE_URL}/perc-metal.wav` },
      { name: 'nasty', displayName: 'Nasty', path: `${SAMPLE_BASE_URL}/perc-nasty.wav` },
      { name: 'short', displayName: 'Short', path: `${SAMPLE_BASE_URL}/perc-short.wav` },
      { name: 'tambo', displayName: 'Tambo', path: `${SAMPLE_BASE_URL}/perc-tambo.wav` },
      { name: 'tribal', displayName: 'Tribal', path: `${SAMPLE_BASE_URL}/perc-tribal.wav` },
      { name: 'weirdo', displayName: 'Weirdo', path: `${SAMPLE_BASE_URL}/perc-weirdo.wav` },
    ],
  },
  shaker: {
    category: 'shaker',
    label: 'Shaker',
    color: '#22d3ee', // cyan/teal
    defaultVariant: 'analog',
    variants: [
      { name: 'analog', displayName: 'Analog', path: `${SAMPLE_BASE_URL}/shaker-analog.wav` },
      { name: 'shuffle', displayName: 'Shuffle', path: `${SAMPLE_BASE_URL}/shaker-shuffle.wav` },
      { name: 'suckup', displayName: 'Suck Up', path: `${SAMPLE_BASE_URL}/shaker-suckup.wav` },
    ],
  },
  cowbell: {
    category: 'cowbell',
    label: 'Cowbell',
    color: '#f97316', // orange/red
    defaultVariant: '808',
    variants: [
      { name: '808', displayName: '808', path: `${SAMPLE_BASE_URL}/cowbell-808.wav` },
    ],
  },
};

// Default instrument categories for initial tracks
export const DEFAULT_CATEGORIES: InstrumentCategory[] = ['kick', 'snare', 'hihat', 'crash'];
