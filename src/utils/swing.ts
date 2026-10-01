// Swing is expressed as the percentage of a step pair taken by the first step:
// 50 = straight, ~67 = triplet feel, 75 = hard (dotted) swing.
// Pairs restart at every bar line, so with an odd number of subdivisions
// (e.g. 7 for 7/8) the last step of each bar has no partner and stays straight.
export const getSwingOffset = (
  step: number,
  subdivisions: number,
  swing: number,
  secondsPerStep: number
): number => {
  const posInBar = step % subdivisions;
  const isOffbeat = posInBar % 2 === 1;
  if (!isOffbeat) return 0;
  return secondsPerStep * (2 * swing / 100 - 1);
};

export interface SwingDescription {
  name: string;
  ratio: string;      // long:short duration ratio of each swung pair
  notation?: string;  // conventional swing marking, written for swung 8ths
}

// Translate the swing percentage into the terms a chart or teacher would use.
export const describeSwing = (swing: number): SwingDescription => {
  const ratio = `${+(swing / (100 - swing)).toFixed(1)}:1`;
  if (swing === 50) return { name: 'Straight 8ths', ratio: '1:1' };
  if (swing === 60) return { name: 'Quintuplet swing', ratio: '3:2' };
  if (swing === 66 || swing === 67) return { name: 'Triplet swing', ratio: '2:1', notation: '♫ = ♩♪ (³)' };
  if (swing === 75) return { name: 'Dotted / shuffle', ratio: '3:1', notation: '♫ = ♪. 𝅘𝅥𝅯' };
  if (swing < 60) return { name: 'Light swing', ratio };
  if (swing < 66) return { name: 'Medium swing', ratio };
  return { name: 'Hard swing', ratio };
};
