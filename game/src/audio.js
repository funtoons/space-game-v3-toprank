// audio.js — small synthesized bleeps; no audio files to load.
let context = null;
export function unlockAudio() {
  try {
    if (!context) context = new (window.AudioContext || window.webkitAudioContext)();
    if (context.state === 'suspended') context.resume();
  } catch (err) { context = null; }
}
export function blip(frequency, seconds) {
  if (!context) return;
  const osc = context.createOscillator();
  const gain = context.createGain();
  osc.frequency.value = frequency;
  osc.type = 'sine';
  gain.gain.setValueAtTime(0.08, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + seconds);
  osc.connect(gain); gain.connect(context.destination);
  osc.start(); osc.stop(context.currentTime + seconds);
}
export function scanSound() { blip(880, 0.18); }
export function landSound() { blip(392, 0.3); }
export function failSound() { blip(146, 0.45); }
