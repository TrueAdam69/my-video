import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Hare } from "../characters/Hare";
import { Subtitle } from "../Subtitle";

export const Scene2Hare: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Hare runs from right side to center-right
  const x = interpolate(frame, [0, durationInFrames], [1400, -200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Bouncy vertical – fast frequency
  const bounceY = Math.sin(frame * 0.45) * 22;
  const legAngle = frame * 0.35; // leg swing speed

  // Speed lines visible on fast frames
  const speedLineOpacity = 0.7;

  // Clouds in background
  const cloud1X = interpolate(frame, [0, durationInFrames], [900, 600], { extrapolateRight: "clamp" });
  const cloud2X = interpolate(frame, [0, durationInFrames], [500, 200], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Sky */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #87CEEB 0%, #B0E2FF 70%, #c8f0c8 70%, #5a9e3a 100%)" }} />

      {/* Clouds */}
      <div style={{ position: "absolute", top: 160, left: cloud1X }}>
        <div style={{ display: "flex", gap: -20, alignItems: "flex-end" }}>
          <div style={{ width: 100, height: 60, borderRadius: "50%", background: "white", opacity: 0.9 }} />
          <div style={{ width: 130, height: 80, borderRadius: "50%", background: "white", opacity: 0.95, marginLeft: -30 }} />
          <div style={{ width: 90, height: 55, borderRadius: "50%", background: "white", opacity: 0.85, marginLeft: -25 }} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 280, left: cloud2X }}>
        <div style={{ display: "flex" }}>
          <div style={{ width: 80, height: 50, borderRadius: "50%", background: "rgba(255,255,255,0.8)" }} />
          <div style={{ width: 110, height: 65, borderRadius: "50%", background: "rgba(255,255,255,0.85)", marginLeft: -20 }} />
        </div>
      </div>

      {/* Ground details - flowers */}
      {[50, 200, 400, 600, 800].map((flx, i) => (
        <div key={i} style={{ position: "absolute", bottom: 88, left: flx }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: ["#FF6B6B", "#FFD700", "#FF69B4", "#7FDBFF", "#FF8C00"][i] }} />
          <div style={{ width: 4, height: 20, background: "#3a6e1a", margin: "0 auto" }} />
        </div>
      ))}

      {/* Speed lines behind hare */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: 920 + i * 35 - 80,
            left: x + 130,
            width: 160 + i * 20,
            height: 5,
            background: `linear-gradient(to right, rgba(255,255,255,0), rgba(255,255,255,${speedLineOpacity - i * 0.08}))`,
            borderRadius: 3,
            transform: `translateX(${i * 8}px)`,
          }}
        />
      ))}

      {/* Hare character */}
      <div
        style={{
          position: "absolute",
          bottom: 96,
          left: x,
          transform: `translateY(${bounceY}px)`,
        }}
      >
        <Hare scale={1.7} legAngle={legAngle} tilt={-5} />
      </div>

      {/* Dust puffs */}
      {[0, 1, 2].map((i) => {
        const dustOpacity = interpolate((frame + i * 4) % 12, [0, 4, 12], [0, 0.6, 0], { extrapolateRight: "clamp" });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              bottom: 100 + i * 12,
              left: x + 240 + i * 30,
              width: 28 + i * 10,
              height: 28 + i * 10,
              borderRadius: "50%",
              background: "rgba(180,160,100,0.5)",
              opacity: dustOpacity,
            }}
          />
        );
      })}

      <Subtitle text="The Hare was the fastest animal in the forest" />
    </AbsoluteFill>
  );
};
