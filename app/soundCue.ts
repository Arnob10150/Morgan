"use client";

export type SoundCue = "tap" | "open" | "success";

type WebkitAudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

let audioContext: AudioContext | null = null;
let lastCueAt = 0;

export function playCue(cue: SoundCue): void {
  if (document.hidden) return;
  const now = performance.now();
  if (now - lastCueAt < 55) return;
  lastCueAt = now;

  const AudioContextClass = window.AudioContext ?? (window as WebkitAudioWindow).webkitAudioContext;
  if (!AudioContextClass) return;

  let context: AudioContext;
  try {
    context = audioContext ?? new AudioContextClass();
    audioContext = context;
    void context.resume().catch(() => undefined);
  } catch {
    return;
  }
  const now0 = context.currentTime;

  const tone = (frequency: number, endFrequency: number, delay: number, duration: number, volume: number) => {
    try {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, now0 + delay);
      oscillator.frequency.exponentialRampToValueAtTime(endFrequency, now0 + delay + duration);
      gain.gain.setValueAtTime(0.0001, now0 + delay);
      gain.gain.exponentialRampToValueAtTime(volume, now0 + delay + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now0 + delay + duration);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(now0 + delay);
      oscillator.stop(now0 + delay + duration + 0.02);
    } catch {
      // Sound is an enhancement; unsupported audio output must never block the UI.
    }
  };

  if (cue === "tap") tone(430, 320, 0, 0.075, 0.065);
  if (cue === "open") tone(310, 560, 0, 0.14, 0.075);
  if (cue === "success") {
    tone(520, 660, 0, 0.18, 0.08);
    tone(780, 980, 0.1, 0.24, 0.07);
  }
}
