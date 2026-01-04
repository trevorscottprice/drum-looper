# Audio Samples

This directory is where you add your drum sample files in WAV format. **The app doesn't include any samples by default** - you'll need to add your own.

## Quick Start

1. Download or create WAV drum samples
2. **Optional:** Rename files to organize by category
   - With categories: `kick-808.wav`, `snare-tight.wav`, `bass-deep.wav`
   - Without categories: `kick.wav`, `snare.wav`, `hihat.wav`
3. Copy files to this directory
4. Run `npm run setup-samples` from the project root
5. Start the app with `npm run dev`

## Adding Samples

### Naming Options

You have two flexible options for naming your samples:

**Option 1: Categorized samples** (recommended for larger collections)
```
{category}-{variant}.wav
```
Examples:
- `kick-808.wav`
- `snare-acoustic01.wav`
- `hihat-digital.wav`
- `bass-deep.wav`

**Option 2: Simple samples** (for smaller collections)
```
{name}.wav
```
Examples:
- `kick.wav`
- `snare.wav`
- `hihat.wav`
- `crash.wav`

All samples will be available in a single "sample" category.

**You can mix both styles** - the script will automatically detect and handle them appropriately!

### Categories (for Option 1)

If using categorized naming, categories are completely flexible! Use any category name you want:

**Common drum categories:**
- `kick` - Kick drums
- `snare` - Snare drums
- `hihat` - Closed hi-hats
- `openhat` - Open hi-hats
- `crash` - Crash cymbals
- `ride` - Ride cymbals
- `clap` - Hand claps
- `tom` - Tom drums

**Or create your own:**
- `bass` - Bass sounds
- `fx` - Sound effects
- `synth` - Synthesizer sounds
- `vocal` - Vocal samples
- `perc` - Percussion
- `pad` - Pad sounds
- Literally anything you want!

The category names will be automatically discovered from your filenames.

### Variant Names (for Option 1)

The variant name should be descriptive and lowercase:
- Use numbers for multiple similar sounds: `acoustic01`, `acoustic02`
- Use descriptive names: `heavy`, `tight`, `crushed`, `analog`
- Keep it simple: `808`, `big`, `short`

### Setup Process

1. Copy your WAV files to this directory (use either naming option)
2. Run the setup script:
   ```bash
   npm run setup-samples
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

Your samples are now integrated into the app!

## File Format Requirements

- **Format**: WAV (uncompressed)
- **Sample Rate**: 44.1kHz or 48kHz recommended
- **Bit Depth**: 16-bit or 24-bit
- **Duration**: Short samples (100-500ms) work best for rhythm sequencing
- **Naming**: Choose either:
  - Categorized: `{category}-{variant}.wav` (e.g., `kick-808.wav`)
  - Simple: `{name}.wav` (e.g., `kick.wav`)

## Where to Get Drum Samples

### Free Sample Sources:
1. **Freesound.org** - https://freesound.org
   - Search for "drum", "kick", "snare", "hihat", "crash"
   - Filter by license (look for CC0 or Creative Commons)

2. **99Sounds** - https://99sounds.org
   - Free sample packs for producers

3. **Splice Free Samples** - https://splice.com/sounds/free
   - Free tier includes sample downloads

4. **Sample Focus** - https://samplefocus.com
   - Free drum samples available

### Recording Your Own:
- Use a microphone to record real drums
- Use a drum machine or electronic drums
- Use software drum VST plugins and bounce to audio

## Examples

**Example 1: Simple naming (no categories)**
```bash
# Add your files
cp ~/my-samples/*.wav public/samples/
# Files: kick.wav, snare.wav, hihat.wav, crash.wav

# Run setup
npm run setup-samples

# All samples will be in a single "sample" category
```

**Example 2: Categorized naming**
```bash
# Add categorized files
cp ~/my-samples/heavy-kick.wav public/samples/kick-heavy.wav
cp ~/my-samples/808-kick.wav public/samples/kick-808.wav
cp ~/my-samples/tight-snare.wav public/samples/snare-tight.wav

# Run setup
npm run setup-samples

# Samples organized by category: kick (heavy, 808), snare (tight)
```

**Example 3: Mixed naming**
```bash
# You can even mix both styles
# public/samples/kick-808.wav      <- categorized
# public/samples/kick-acoustic.wav <- categorized
# public/samples/crash.wav         <- simple (goes to "sample" category)

npm run setup-samples
```

## Troubleshooting

**Samples not showing up**
- Verify files are in the correct directory: `public/samples/`
- Make sure files are `.wav` format
- For categorized naming, use only lowercase letters/numbers and single dash: `kick-808.wav` ✅
- Invalid categorized examples: `Kick-808.wav` ❌ (uppercase), `kick_808.wav` ❌ (underscore), `my-kick-drum.wav` ❌ (multiple dashes)
- For simple naming, any valid filename works: `kick.wav`, `mysnare.wav`, `hat1.wav`
- Run `npm run setup-samples` again
- Restart the dev server with `npm run dev`
