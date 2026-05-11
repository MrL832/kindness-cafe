let ctx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext();
  return ctx;
}

function bell(
  frequency: number,
  startTime: number,
  duration: number,
  gain: number,
  ac: AudioContext
) {
  const osc = ac.createOscillator();
  const env = ac.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(frequency, startTime);
  // Slight pitch drop gives it a real bell quality
  osc.frequency.exponentialRampToValueAtTime(frequency * 0.98, startTime + duration);

  env.gain.setValueAtTime(0, startTime);
  env.gain.linearRampToValueAtTime(gain, startTime + 0.008);
  env.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(env);
  env.connect(ac.destination);

  osc.start(startTime);
  osc.stop(startTime + duration);
}

function addHarmonic(
  fundamental: number,
  ratio: number,
  startTime: number,
  duration: number,
  gain: number,
  ac: AudioContext
) {
  bell(fundamental * ratio, startTime, duration * 0.7, gain, ac);
}

/** Warm 3-note ascending chime — played when the correct drink is served */
export function playCorrectDrinkSound() {
  const ac = getCtx();
  if (ac.state === 'suspended') ac.resume();

  const now = ac.currentTime;

  // C5 → E5 → G5  (major chord ascending, staggered)
  const notes = [523.25, 659.25, 783.99];
  const delays = [0, 0.13, 0.26];
  const gains  = [0.22,  0.2,   0.24];
  const durs   = [1.0,   1.1,   1.3];

  notes.forEach((freq, i) => {
    const t = now + delays[i];
    bell(freq, t, durs[i], gains[i], ac);
    // Add a soft 2nd harmonic for warmth
    addHarmonic(freq, 2, t, durs[i], gains[i] * 0.12, ac);
  });
}

/** Single soft bell tone — played for any drink served */
export function playServeDrinkSound() {
  const ac = getCtx();
  if (ac.state === 'suspended') ac.resume();

  const now = ac.currentTime;
  bell(783.99, now, 1.0, 0.2, ac);
  addHarmonic(783.99, 2, now, 0.7, 0.08, ac);
}
