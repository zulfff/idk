"use client";

import { useEffect, useRef, useState } from "react";

// A soft electric-piano loop. No audio context or timers until the user opts in.
function play(ctx: AudioContext) {
  const bus = ctx.createGain();
  bus.gain.value = 0.23;
  bus.connect(ctx.destination);
  const delay = ctx.createDelay(1);
  delay.delayTime.value = 0.44;
  const echo = ctx.createGain();
  echo.gain.value = 0.21;
  bus.connect(delay).connect(echo).connect(ctx.destination);
  echo.connect(delay);
  const chords = [[50,57,61,64,66,69],[45,52,59,61,64,71],[47,54,57,62,66,73],[43,50,57,59,62,69]];
  const motif = [4,5,3,2,5,4,2,4];
  let bar = 0;
  function note(key: number, when: number, volume: number, duration: number) {
    const osc = ctx.createOscillator();
    const envelope = ctx.createGain();
    osc.frequency.value = 440 * 2 ** ((key - 69) / 12);
    envelope.gain.setValueAtTime(0, when);
    envelope.gain.linearRampToValueAtTime(volume, when + 0.06);
    envelope.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    osc.connect(envelope).connect(bus);
    osc.start(when);
    osc.stop(when + duration);
  }
  let next = ctx.currentTime + 0.03;
  function schedule() {
    if (next > ctx.currentTime + 0.35) return;
    next = Math.max(next, ctx.currentTime);
    const chord = chords[bar % chords.length];
    chord.slice(0, 4).forEach((key, i) => note(key, next + i * 0.075, 0.22 - i * 0.03, 4.7));
    note(chord[motif[bar % 8]], next + 0.44, 0.12, 2.7);
    note(chord[3], next + 1.76, 0.09, 2.2);
    if (bar % 2 === 0) note(chord[4], next + 2.64, 0.09, 2);
    bar++;
    next += 3.52;
  }
  schedule();
  const timer = window.setInterval(schedule, 180);
  return () => {
    window.clearInterval(timer);
    bus.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
    window.setTimeout(() => void ctx.close(), 140);
  };
}

export function Sound() {
  const stop = useRef<null | (() => void)>(null);
  const [on, setOn] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => () => stop.current?.(), []);
  async function toggle() {
    if (stop.current) {
      stop.current();
      stop.current = null;
      setOn(false);
      return;
    }
    try {
      const audio = new AudioContext();
      await audio.resume();
      stop.current = play(audio);
      setOn(true);
    } catch { setFailed(true); }
  }
  return <button className="sound" type="button" aria-label="Ambient sound" aria-pressed={on} disabled={failed} onClick={toggle}>
    <span className="wave" aria-hidden="true"><i/><i/><i/><i/><i/></span>
    {failed ? "Unavailable" : on ? "Sound on" : "Sound off"}
  </button>;
}
