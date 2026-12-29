"use client";

import { useSyncExternalStore } from "react";
import { cx } from "@/lib/cx";
import { audioUrlFor, getPlayingPhrase, subscribeSpeech, togglePhrase } from "@/lib/speech";
import { StopIcon, VolumeIcon } from "./icons";
import styles from "./SpeakerButton.module.css";

interface SpeakerButtonProps {
  text: string;
  size?: "sm" | "md" | "lg";
  label?: string;
  tone?: "soft" | "bare" | "light";
  className?: string;
}

export function SpeakerButton({ text, size = "md", label, tone = "soft", className }: SpeakerButtonProps) {
  const playing = useSyncExternalStore(
    subscribeSpeech,
    () => getPlayingPhrase() === text,
    () => false,
  );
  const available = Boolean(audioUrlFor(text));

  return (
    <button
      type="button"
      className={cx(styles.speaker, styles[size], styles[tone], playing && styles.playing, className)}
      onClick={(event) => {
        event.stopPropagation();
        // Return focus to the page so Enter moves the lesson forward after listening.
        event.currentTarget.blur();
        togglePhrase(text);
      }}
      disabled={!available}
      aria-label={playing ? `Stop audio: ${label ?? text}` : `Play audio: ${label ?? text}`}
      title={available ? (playing ? "Stop" : "Listen") : "Audio not available"}
    >
      {playing ? <StopIcon size={size === "sm" ? 15 : size === "lg" ? 22 : 18} /> : <VolumeIcon size={size === "sm" ? 16 : size === "lg" ? 24 : 19} />}
      <span className="srOnly">{playing ? "Stop" : "Listen"}</span>
    </button>
  );
}
