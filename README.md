# Drum Loop Sequencer

A modern drum loop sequencer webapp built with React, TypeScript, and the Web Audio API. Create precise, professional-quality drum patterns with flexible time signatures and per-note velocity control.

## Features

- **Precise Audio Timing**: Look-ahead scheduling algorithm prevents timing drift
- **Flexible Time Signatures**: Support for any time signature (4/4, 7/8, 5/4, etc.)
- **Multiple Tracks**: Add up to 10 instrument tracks
- **Per-Cell Velocity Control**: Adjust volume for each individual note
- **Flexible Sample System**: Add your own drum samples with automatic configuration
- **Tempo Control**: BPM range from 40 to 240
- **Continuous Looping**: Seamless pattern repetition
- **Modern UI**: Clean, responsive interface

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
cd drum-loop
```

2. Install dependencies:
```bash
npm install
```

3. Add your drum samples:
   - Add WAV files to `public/samples/`
   - **Option 1:** Categorized: `kick-808.wav`, `snare-tight.wav`, `bass-deep.wav`
   - **Option 2:** Simple: `kick.wav`, `snare.wav`, `hihat.wav`
   - See [public/samples/README.md](public/samples/README.md) for detailed instructions and free sample sources

4. Run the setup script to auto-generate the configuration:
```bash
npm run setup-samples
```

5. Start the development server:
```bash
npm run dev
```

6. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Usage

1. **Add Tracks**: Click "+ Add Track" to create new instrument tracks
2. **Select Instruments**:
   - Use the first dropdown to choose an instrument category (kick, snare, hihat, etc.)
   - Use the second dropdown to choose a sample variant (808, acoustic, analog, etc.)
3. **Create Pattern**: Click cells to toggle them on/off
4. **Adjust Velocity**: Hover over active cells to see velocity slider
5. **Configure Grid**:
   - Set subdivisions (4, 8, 16, or 32 steps per measure)
   - Set measures (1-8 measures)
   - Set swing (50% = straight, ~67% = triplet feel, 75% = hard swing)
6. **Set Tempo**: Adjust BPM (40-240)
7. **Play**: Click the play button to start the loop
8. **Edit Live**: Change patterns while playing (changes apply next loop)

## Flexible Sample Organization

The app supports two naming approaches:

### Categorized Samples (Recommended for larger collections)
Use `{category}-{variant}.wav` naming to organize samples:
- `kick-808.wav`, `kick-acoustic.wav`, `kick-heavy.wav`
- `bass-deep.wav`, `bass-distorted.wav`
- `fx-riser.wav`, `fx-woosh.wav`

Categories are **completely flexible** - use any names you want (kick, snare, bass, fx, synth, vocal, etc.). The app automatically discovers them from filenames.

### Simple Samples (Great for small collections)
Use `{name}.wav` for straightforward naming:
- `kick.wav`, `snare.wav`, `hihat.wav`, `crash.wav`

All samples will be available in a single "sample" category with easy selection.

## Architecture

### Key Components

- **useScheduler Hook**: Look-ahead scheduling for precise timing
  - Schedules audio events 100ms ahead
  - Uses Web Audio API's high-precision timer
  - Prevents JavaScript timing drift

- **useSampleLoader Hook**: Loads and manages audio samples
  - Fetches WAV files on mount
  - Decodes to AudioBuffers
  - Maps instruments to buffers

- **SequencerContext**: State management with useReducer
  - Handles tracks, cells, BPM, grid configuration
  - Immutable state updates

### Project Structure

```
src/
├── components/       # React components
│   ├── Sequencer.tsx        # Main container
│   ├── Controls.tsx         # Play/Pause/Stop/BPM
│   ├── GridControls.tsx     # Subdivisions/measures
│   ├── Track.tsx            # Track row
│   ├── Cell.tsx             # Individual step
│   ├── VelocityControl.tsx  # Volume slider
│   └── InstrumentSelector.tsx
├── hooks/            # Custom React hooks
│   ├── useAudioEngine.ts    # Audio integration
│   ├── useScheduler.ts      # Timing logic
│   └── useSampleLoader.ts   # Sample loading
├── contexts/         # React Context
│   └── SequencerContext.tsx # State management
├── types/            # TypeScript definitions
│   └── index.ts
├── utils/            # Utilities
│   ├── audioContext.ts      # AudioContext singleton
│   └── constants.ts         # Instrument definitions & constants
├── App.tsx
├── App.css
├── main.tsx
└── index.css

scripts/
└── setup-samples.js  # Auto-generate constants from samples

public/
└── samples/          # User's WAV drum samples go here
    └── README.md     # Sample documentation & sources
```

## Technical Details

### Look-Ahead Scheduling

The sequencer uses a sophisticated look-ahead scheduling algorithm:

1. **High-Precision Timer**: Uses `AudioContext.currentTime` (not JavaScript timers)
2. **Scheduled Ahead**: Audio events scheduled 100ms in advance
3. **Fast Scheduling Loop**: 25ms interval for audio scheduling
4. **Separate UI Updates**: Visual updates independent of audio timing
5. **No Drift**: Maintains perfect timing over extended playback

### Time Signature Support

Calculate arbitrary time signatures:
- Total steps = subdivisions × measures
- Example: 14 subdivisions × 1 measure = 7/8 time (14 sixteenth notes = 7 eighth notes)
- Example: 20 subdivisions × 1 measure = 5/4 time

Swing delays every second step within a bar. Pairs restart at each bar line, so with an odd subdivision count (e.g. 7 subdivisions for 7/8) the last step of the bar stays straight.

### Audio Pipeline

```
BufferSourceNode → GainNode → AudioContext.destination
                    (velocity)
```

Each note creates:
1. BufferSourceNode with the sample
2. GainNode for velocity control
3. Connection to audio output
4. Scheduled start at precise time

## Browser Compatibility

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support (requires user interaction to start audio)

**Note**: All browsers require user interaction (play button click) before audio can play due to autoplay policies.

## Known Limitations

- Maximum 10 tracks
- No pattern save/load (future feature)

## Future Enhancements

- Pattern save/load (localStorage + file export)
- Individual track volume/mute/solo
- Pattern presets
- MIDI input/output
- Audio recording/export
- Effects (reverb, delay)
- Web interface for uploading custom samples

## Credits

Built with:
- [React](https://react.dev/) - UI framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Vite](https://vite.dev/) - Build tool
- [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API) - Audio engine

## License

ISC

## Contributing

Contributions welcome! Please open an issue or submit a pull request.
