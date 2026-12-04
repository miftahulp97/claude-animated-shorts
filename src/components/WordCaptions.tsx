import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";

export type WordCue = {
  word: string;
  s: number;
  e: number;
};

type WordCaptionsProps = {
  words: WordCue[];
  startFromSeconds?: number;
};

export const WordCaptions: React.FC<WordCaptionsProps> = ({ words, startFromSeconds = 0 }) => {
  const frame = useCurrentFrame();
  const seconds = frame / 30 + startFromSeconds;
  const activeIndex = words.findIndex((cue) => seconds >= cue.s && seconds < cue.e);
  const safeIndex = activeIndex < 0
    ? words.findIndex((cue) => cue.s > seconds)
    : activeIndex;
  const index = safeIndex < 0 ? words.length - 1 : safeIndex;
  const visible = words.slice(Math.max(0, index - 3), Math.min(words.length, index + 4));

  if (activeIndex < 0 || words.length === 0) return null;

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", padding: "0 100px 360px", pointerEvents: "none" }}>
      <div style={{
        maxWidth: 1200,
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
        fontSize: 66,
        fontWeight: 800,
        lineHeight: 1.18,
        letterSpacing: 0.5,
        textTransform: "uppercase",
        color: "white",
        textShadow: "0 3px 12px rgba(0,0,0,0.85), 0 0 3px rgba(0,0,0,0.9)",
      }}>
        {visible.map((cue, i) => {
          const cueIndex = Math.max(0, index - 3) + i;
          const isActive = cueIndex === activeIndex;
          return (
            <React.Fragment key={cueIndex}>
              <span style={{ color: isActive ? "#FFE36E" : "#FFFFFF", opacity: isActive ? 1 : 0.82 }}>
                {cue.word}
              </span>
              {i < visible.length - 1 ? " " : ""}
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

type NarrationTrackProps = {
  src: string;
  volume?: number;
};

export const NarrationTrack: React.FC<NarrationTrackProps> = ({ src, volume = 1 }) => (
  <Audio src={staticFile(src)} volume={volume} />
);
