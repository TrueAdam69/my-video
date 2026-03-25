import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
  useVideoConfig,
} from "remotion";
import { LyricLine } from "./LyricLine";

// Each lyric: start time and end time in seconds
const LYRICS = [
  {
    text: "Running through the city lights",
    startSec: 0,
    endSec: 2.5,
    color: "neon-yellow" as const,
  },
  {
    text: "You said my name but it don't feel right",
    startSec: 2.5,
    endSec: 5,
    color: "white" as const,
  },
  {
    text: "I gave you everything, you took it all",
    startSec: 5,
    endSec: 7.5,
    color: "neon-yellow" as const,
  },
  {
    text: "Now I'm standing tall while you watch me fall",
    startSec: 7.5,
    endSec: 10,
    color: "white" as const,
  },
];

const BeatPulse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Simulate a 120bpm pulse every 15 frames at 30fps
  const beatPhase = frame % 15;
  const pulseScale = interpolate(beatPhase, [0, 3, 15], [1.04, 1, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transform: `scale(${pulseScale})`,
        borderRadius: "inherit",
      }}
    />
  );
};

const BackgroundVignette: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background:
        "radial-gradient(ellipse at center, rgba(25,25,25,0) 40%, rgba(0,0,0,0.85) 100%)",
      zIndex: 0,
      pointerEvents: "none",
    }}
  />
);

const ScanLine: React.FC = () => {
  const frame = useCurrentFrame();
  const top = ((frame * 2) % 110) - 5; // scrolls 0 → 105% looping

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: `${top}%`,
        height: 2,
        background:
          "linear-gradient(to right, transparent, rgba(255,230,0,0.08), transparent)",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
};

export const LyricsVideo: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000000",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Ambient background glow layer */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 40% at 50% 55%, rgba(255,230,0,0.04) 0%, transparent 70%)",
          zIndex: 0,
        }}
      />

      <BackgroundVignette />
      <ScanLine />
      <BeatPulse />

      {/* Lyric sequences */}
      {LYRICS.map((lyric, i) => {
        const fromFrame = Math.round(lyric.startSec * fps);
        const toFrame = Math.round(lyric.endSec * fps);
        const durationInFrames = toFrame - fromFrame;

        return (
          <Sequence
            key={i}
            from={fromFrame}
            durationInFrames={durationInFrames}
            layout="none"
          >
            <AbsoluteFill
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 1,
              }}
            >
              <LyricLine text={lyric.text} color={lyric.color} />
            </AbsoluteFill>
          </Sequence>
        );
      })}

      {/* Line counter dots at bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 12,
          zIndex: 2,
        }}
      >
        {LYRICS.map((_, i) => (
          <Sequence
            key={`dot-${i}`}
            from={Math.round(LYRICS[i].startSec * fps)}
            durationInFrames={Math.round(
              (LYRICS[i].endSec - LYRICS[i].startSec) * fps
            )}
            layout="none"
          >
            <AbsoluteFill style={{ position: "static" }}>
              <div style={{ display: "flex", gap: 12, position: "relative" }}>
                {LYRICS.map((__, j) => (
                  <div
                    key={j}
                    style={{
                      width: j === i ? 28 : 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: j === i ? "#FFE600" : "rgba(255,255,255,0.25)",
                      transition: "all 0.3s",
                    }}
                  />
                ))}
              </div>
            </AbsoluteFill>
          </Sequence>
        ))}
      </div>
    </AbsoluteFill>
  );
};
