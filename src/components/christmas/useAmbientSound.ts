"use client";

import { useEffect, useRef } from "react";

const MASTER_GAIN = 0.06; // ≈ −24 dBFS peak: quiet background, never competes with the page.
const FADE_S = 0.4;
const BELL_NOTES = [784, 880, 988, 1175, 1319, 1568]; // G major pentatonic, upper octave.

type Engine = { ctx: AudioContext; master: GainNode; stop: () => void };

/** Soft wind: looping filtered noise whose cutoff drifts on a slow LFO. */
function startWind(ctx: AudioContext, out: AudioNode) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; data[i] = last * 3.5; } // brown-ish noise
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 420;
  filter.Q.value = 0.7;
  const lfo = ctx.createOscillator();
  const lfoDepth = ctx.createGain();
  lfo.frequency.value = 0.07;
  lfoDepth.gain.value = 220;
  lfo.connect(lfoDepth).connect(filter.frequency);
  const level = ctx.createGain();
  level.gain.value = 0.55;
  noise.connect(filter).connect(level).connect(out);
  noise.start();
  lfo.start();
  return () => { noise.stop(); lfo.stop(); };
}

/** One bell strike: a fundamental plus two inharmonic partials with exponential decay. */
function strikeBell(ctx: AudioContext, out: AudioNode) {
  const base = BELL_NOTES[Math.floor(Math.random() * BELL_NOTES.length)];
  const now = ctx.currentTime;
  for (const [ratio, amp, decay] of [[1, 0.22, 2.6], [2.76, 0.07, 1.2], [5.4, 0.03, 0.6]] as const) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = base * ratio;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(amp, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);
    osc.connect(gain).connect(out);
    osc.start(now);
    osc.stop(now + decay + 0.05);
  }
}

function createEngine(): Engine | null {
  const AudioCtor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  const ctx = new AudioCtor();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);
  const stopWind = startWind(ctx, master);
  let timer = 0;
  const loop = () => {
    if (ctx.state === "running") strikeBell(ctx, master);
    timer = window.setTimeout(loop, 2500 + Math.random() * 3500);
  };
  timer = window.setTimeout(loop, 900);
  return { ctx, master, stop: () => { window.clearTimeout(timer); stopWind(); } };
}

/**
 * Ambient winter sound, off by default. The AudioContext is created on the first
 * "on" (a user click), faded in/out over 400 ms, suspended while off, closed on unmount.
 */
export function useAmbientSound(enabled: boolean) {
  const engine = useRef<Engine | null>(null);

  useEffect(() => {
    if (enabled && !engine.current) engine.current = createEngine();
    const current = engine.current;
    if (!current) return;
    const { ctx, master } = current;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    if (enabled) {
      void ctx.resume();
      master.gain.linearRampToValueAtTime(MASTER_GAIN, now + FADE_S);
      return;
    }
    master.gain.linearRampToValueAtTime(0, now + FADE_S);
    const suspend = window.setTimeout(() => { if (ctx.state === "running") void ctx.suspend(); }, FADE_S * 1000 + 50);
    return () => window.clearTimeout(suspend);
  }, [enabled]);

  useEffect(() => () => {
    engine.current?.stop();
    void engine.current?.ctx.close();
    engine.current = null;
  }, []);
}
