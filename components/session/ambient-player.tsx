"use client";

import { useEffect, useRef, useState } from "react";
import type { MusicTrack } from "@/lib/db/schema";
import { cn } from "@/lib/utils";

type EngineHandle = {
  master: GainNode;
  stop: () => void;
};

function createNoiseBuffer(ctx: AudioContext) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;

  for (let index = 0; index < data.length; index += 1) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.04 * white) / 1.04;
    data[index] = last * 3.5;
  }

  return buffer;
}

function createPad(ctx: AudioContext, master: GainNode, frequencies: number[], gainValue: number) {
  const nodes: AudioNode[] = [];

  frequencies.forEach((frequency, index) => {
    const oscillator = ctx.createOscillator();
    oscillator.type = index % 2 === 0 ? "sine" : "triangle";
    oscillator.frequency.value = frequency;
    oscillator.detune.value = index * 4;

    const gain = ctx.createGain();
    gain.gain.value = gainValue;

    oscillator.connect(gain);
    gain.connect(master);
    oscillator.start();

    nodes.push(oscillator, gain);
  });

  return () => {
    nodes.forEach((node) => {
      if (node instanceof OscillatorNode) {
        node.stop();
      }
      node.disconnect();
    });
  };
}

function createNoiseBed(ctx: AudioContext, master: GainNode, frequency: number, gainValue: number) {
  const source = ctx.createBufferSource();
  source.buffer = createNoiseBuffer(ctx);
  source.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = frequency;

  const gain = ctx.createGain();
  gain.gain.value = gainValue;

  source.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  source.start();

  return () => {
    source.stop();
    source.disconnect();
    filter.disconnect();
    gain.disconnect();
  };
}

function createBellLoop(ctx: AudioContext, master: GainNode, baseFrequency: number, intervalMs: number) {
  const interval = window.setInterval(() => {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = baseFrequency + Math.random() * 30;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.4);

    oscillator.connect(gain);
    gain.connect(master);
    oscillator.start();
    oscillator.stop(ctx.currentTime + 2.5);
  }, intervalMs);

  return () => window.clearInterval(interval);
}

function createAmbientEngine(ctx: AudioContext, preset: MusicTrack["enginePreset"]): EngineHandle {
  const master = ctx.createGain();
  master.gain.value = 0.42;
  master.connect(ctx.destination);

  const stops: Array<() => void> = [];

  if (preset === "dew") {
    stops.push(createPad(ctx, master, [196, 261.63, 392], 0.03));
    stops.push(createNoiseBed(ctx, master, 1400, 0.035));
  }

  if (preset === "rain") {
    stops.push(createNoiseBed(ctx, master, 900, 0.09));
    stops.push(createPad(ctx, master, [174.61, 233.08], 0.016));
  }

  if (preset === "chapel") {
    stops.push(createPad(ctx, master, [130.81, 196, 261.63], 0.028));
    stops.push(createBellLoop(ctx, master, 523.25, 6200));
  }

  return {
    master,
    stop: () => {
      stops.forEach((stop) => stop());
      master.disconnect();
    }
  };
}

export function AmbientPlayer({ tracks }: { tracks: MusicTrack[] }) {
  const [selectedId, setSelectedId] = useState(tracks[0]?.id ?? "");
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(42);
  const contextRef = useRef<AudioContext | null>(null);
  const engineRef = useRef<EngineHandle | null>(null);

  const selectedTrack = tracks.find((track) => track.id === selectedId) ?? tracks[0];

  async function ensureContext() {
    if (!contextRef.current) {
      const AudioCtx = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      contextRef.current = new AudioCtx();
    }

    return contextRef.current;
  }

  async function rebuildEngine(nextPreset = selectedTrack.enginePreset) {
    const ctx = await ensureContext();
    engineRef.current?.stop();
    engineRef.current = createAmbientEngine(ctx, nextPreset);
    engineRef.current.master.gain.value = volume / 100;
    if (isPlaying) {
      await ctx.resume();
    } else {
      await ctx.suspend();
    }
  }

  async function handleToggle() {
    const ctx = await ensureContext();

    if (!engineRef.current) {
      await rebuildEngine(selectedTrack.enginePreset);
    }

    if (isPlaying) {
      await ctx.suspend();
      setIsPlaying(false);
      return;
    }

    await ctx.resume();
    setIsPlaying(true);
  }

  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.master.gain.value = volume / 100;
    }
  }, [volume]);

  useEffect(() => {
    if (contextRef.current) {
      void rebuildEngine(selectedTrack.enginePreset);
    }
  }, [selectedTrack.enginePreset]);

  useEffect(() => {
    return () => {
      engineRef.current?.stop();
      void contextRef.current?.close();
    };
  }, []);

  return (
    <div className="panel-strong rounded-card p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Focus audio</p>
          <div>
            <h3 className="display-font text-3xl text-slate-900">{selectedTrack.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{selectedTrack.subtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleToggle}
            className="rounded-full bg-pine px-5 py-3 text-sm font-semibold text-white"
          >
            {isPlaying ? "Pause" : "Play"}
          </button>
          <span className="rounded-full border border-white/80 bg-white/70 px-4 py-3 text-sm text-slate-600">Loop enabled</span>
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        {tracks.map((track) => {
          const active = track.id === selectedTrack.id;
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => setSelectedId(track.id)}
              className={cn(
                "rounded-3xl border px-4 py-4 text-left transition",
                active ? "border-pine bg-pine text-white" : "border-white/80 bg-white/75 text-slate-700"
              )}
            >
              <p className="font-semibold">{track.title}</p>
              <p className={cn("mt-1 text-sm", active ? "text-white/80" : "text-slate-500")}>{track.subtitle}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>Volume</span>
          <span>{volume}%</span>
        </div>
        <input
          aria-label="Volume"
          type="range"
          min={10}
          max={100}
          value={volume}
          onChange={(event) => setVolume(Number(event.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200"
        />
      </div>
    </div>
  );
}
