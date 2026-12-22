/**
 * Original generative ambient cinema score using the Web Audio API.
 * - Zero copyrighted external tracks
 * - Zero network requests
 * - Never autoplays before explicit user interaction
 * - Smoothly fades volume between chapters and lowers softly during Chapter 7 (The Confession)
 */

export type ScoreMood = 'intro' | 'story' | 'apology' | 'confession' | 'invitation';

const MOOD_VOLUME: Record<ScoreMood, number> = {
  intro: 0.24,
  story: 0.22,
  apology: 0.18,
  confession: 0.11, // Lower music volume during the confession
  invitation: 0.23,
};

// Warm sentimental progression in D major / B minor (Hz)
const CHORD_PROGRESSION: number[][] = [
  [146.83, 220.0, 293.66, 369.99, 440.0], // Dmaj9
  [123.47, 185.0, 246.94, 293.66, 369.99], // Bm7
  [98.0, 146.83, 196.0, 293.66, 369.99],   // Gmaj7
  [110.0, 164.81, 220.0, 277.18, 329.63],  // A6
];

// Gentle sparse piano-like melody notes (D major pentatonic / lyrical intervals)
const MELODY_POOL = [587.33, 659.25, 739.99, 554.37, 493.88, 440.0, 369.99];

class CinematicScoreEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private isPlaying = false;
  private currentMood: ScoreMood = 'intro';
  private chordIndex = 0;
  private stepTimer: number | null = null;
  private listeners = new Set<(playing: boolean) => void>();

  public subscribe(listener: (playing: boolean) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((fn) => fn(this.isPlaying));
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  private createImpulseResponse(ctx: AudioContext, duration = 3.2, decay = 2.4): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const envelope = Math.pow(1 - i / length, decay);
        data[i] = (Math.random() * 2 - 1) * envelope * 0.45;
      }
    }
    return impulse;
  }

  private initContext() {
    if (this.ctx) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, ctx.currentTime);
    filter.Q.setValueAtTime(0.7, ctx.currentTime);

    const reverb = ctx.createConvolver();
    reverb.buffer = this.createImpulseResponse(ctx);

    const dryGain = ctx.createGain();
    dryGain.gain.value = 0.55;
    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.45;

    filter.connect(dryGain);
    filter.connect(reverb);
    reverb.connect(wetGain);
    dryGain.connect(masterGain);
    wetGain.connect(masterGain);
    masterGain.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.filterNode = filter;
    this.reverbNode = reverb;
  }

  private playWarmPadChord(freqs: number[], durationSec: number) {
    if (!this.ctx || !this.filterNode) return;
    const now = this.ctx.currentTime;

    freqs.forEach((freq, idx) => {
      if (!this.ctx || !this.filterNode) return;
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      // Subtle detune for warmth
      osc.detune.setValueAtTime((idx - 2) * 2.5, now);

      const peak = idx === 0 ? 0.085 : 0.042;
      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(peak, now + 1.8);
      noteGain.gain.setValueAtTime(peak, now + durationSec - 2.0);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.4);

      osc.connect(noteGain);
      noteGain.connect(this.filterNode);

      osc.start(now);
      osc.stop(now + durationSec + 0.6);
    });
  }

  private playSoftFeltNote(freq: number, delaySec: number) {
    if (!this.ctx || !this.filterNode) return;
    const start = this.ctx.currentTime + delaySec;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, start);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.08, start);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, start + 0.8);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.095, start + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 3.6);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.filterNode);

    osc.start(start);
    overtone.start(start);
    osc.stop(start + 3.8);
    overtone.stop(start + 3.8);
  }

  private schedulePhrase = () => {
    if (!this.isPlaying || !this.ctx) return;

    const chord = CHORD_PROGRESSION[this.chordIndex % CHORD_PROGRESSION.length];
    const barDuration = 5.6;
    this.playWarmPadChord(chord, barDuration);

    // Pick 2 or 3 gentle felt-piano notes over the chord
    const baseNoteIdx = this.chordIndex % MELODY_POOL.length;
    const secondNoteIdx = (this.chordIndex + 2) % MELODY_POOL.length;
    this.playSoftFeltNote(MELODY_POOL[baseNoteIdx], 0.6);
    this.playSoftFeltNote(MELODY_POOL[secondNoteIdx], 2.9);
    if (this.chordIndex % 2 === 1) {
      const thirdNoteIdx = (this.chordIndex + 4) % MELODY_POOL.length;
      this.playSoftFeltNote(MELODY_POOL[thirdNoteIdx], 4.2);
    }

    this.chordIndex += 1;
    this.stepTimer = window.setTimeout(this.schedulePhrase, barDuration * 1000);
  };

  public async start(): Promise<void> {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (this.isPlaying) return;
    this.isPlaying = true;
    this.notify();

    const now = this.ctx.currentTime;
    const targetVol = MOOD_VOLUME[this.currentMood];
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(targetVol, now + 1.4);

    this.schedulePhrase();
  }

  public stop(): void {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    this.notify();

    if (this.stepTimer !== null) {
      window.clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.9);
    }
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    await this.start();
    return true;
  }

  public setMood(mood: ScoreMood): void {
    if (this.currentMood === mood) return;
    this.currentMood = mood;

    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const targetVol = MOOD_VOLUME[mood];
    // Smooth cross-chapter fade
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(targetVol, now + 1.8);

    if (this.filterNode) {
      const cutoff = mood === 'confession' ? 920 : mood === 'invitation' ? 1650 : 1400;
      this.filterNode.frequency.setTargetAtTime(cutoff, now, 0.9);
    }
  }

  public dispose(): void {
    this.stop();
    if (this.reverbNode) {
      this.reverbNode.disconnect();
    }
  }
}

export const cinematicScore = new CinematicScoreEngine();
