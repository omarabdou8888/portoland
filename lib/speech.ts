"use client";

import manifest from "@/lib/audio-manifest.json";

const audioManifest = manifest as Record<string, string>;

type Listener = () => void;

let currentAudio: HTMLAudioElement | null = null;
let currentText: string | null = null;
const listeners = new Set<Listener>();

function emit() {
  for (const listener of listeners) listener();
}

export function subscribeSpeech(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getPlayingPhrase(): string | null {
  return currentText;
}

export function audioUrlFor(text: string): string | null {
  return audioManifest[text] ?? null;
}

export function stopSpeech(): void {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  currentAudio = null;
  currentText = null;
  emit();
}

export function playPhrase(text: string): boolean {
  if (typeof window === "undefined") return false;
  const url = audioUrlFor(text);
  if (!url) {
    console.warn(`No audio manifest entry for: ${text}`);
    return false;
  }

  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }

  const audio = new Audio(url);
  audio.preload = "auto";
  currentAudio = audio;
  currentText = text;
  emit();

  const finish = () => {
    if (currentAudio === audio) {
      currentAudio = null;
      currentText = null;
      emit();
    }
  };
  audio.addEventListener("ended", finish);
  audio.addEventListener("error", finish);

  void audio.play().catch(finish);
  return true;
}

export function togglePhrase(text: string): void {
  if (currentText === text) {
    stopSpeech();
  } else {
    playPhrase(text);
  }
}
