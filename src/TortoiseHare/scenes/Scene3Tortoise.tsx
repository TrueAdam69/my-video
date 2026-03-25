import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Tortoise } from "../characters/Tortoise";
import { Subtitle } from "../Subtitle";

export const Scene3Tortoise: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Very slow walk from off-left to center
  const x = interpolate(frame, [0, durationInFrames], [-300, 500], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gentle sway while walking
  const sway = Math.sin(frame * 0.12) * 6;
  const legAngle = frame * 0.08; // very slow leg swing

  // Path details – pebbles
  const pebbles = [100, 280, 450, 650, 820, 950];

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Background – warm green meadow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #6DB6FF 0%, #a8d8ea 60%, #7ec850 60%, #5a9e3a 100%)",
        }}
      />

      {/* Sun */}
      <div
        style={{
          position: "absolute",
          top: 80,
          right: 120,
          width: 140,
          height: 140,
          borderRadius: "50%",
          background: "radial-gradient(circle, #FFE066, #FFB800)",
          boxShadow: "0 0 60px rgba(255,200,0,0.6)",
        }}
      />
      {/* Sun rays */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: 138,
            right: 178,
            width: 6,
            height: 60,
            background: "rgba(255,220,0,0.6)",
            borderRadius: 3,
            transformOrigin: "top center",
            transform: `rotate(${i * 45}deg) translateY(80px)`,
          }}
        />
      ))}

      {/* Rolling hills */}
      <div style={{ position: "absolute", bottom: 96, left: -50, right: -50 }}>
        <div style={{ height: 180, borderRadius: "50% 40% 0 0", background: "#4a8a2a", marginLeft: 200, marginRight: -200 }} />
      </div>

      {/* Road / dirt path */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 0,
          right: 0,
          height: 55,
          background: "linear-gradient(180deg, #C8AA7A, #B8965A)",
          borderTop: "4px dashed rgba(255,255,255,0.4)",
        }}
      />

      {/* Pebbles on path */}
      {pebbles.map((px, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            bottom: 68 + (i % 3) * 8,
            left: px,
            width: 10 + (i % 3) * 6,
            height: 7 + (i % 3) * 4,
            borderRadius: "50%",
            background: "#999",
            opacity: 0.7,
          }}
        />
      ))}

      {/* Grass tufts */}
      {[80, 250, 450, 700, 900].map((gx, i) => (
        <div key={i} style={{ position: "absolute", bottom: 112, left: gx, display: "flex", gap: 3 }}>
          {[0, 1, 2].map((j) => (
            <div key={j} style={{ width: 5, height: 22 + j * 6, background: "#3a8a1a", borderRadius: "0 50% 50% 50%", transform: `rotate(${-15 + j * 15}deg)` }} />
          ))}
        </div>
      ))}

      {/* Tortoise character */}
      <div
        style={{
          position: "absolute",
          bottom: 104,
          left: x,
          transform: `rotate(${sway}deg)`,
          transformOrigin: "center bottom",
        }}
      >
        <Tortoise scale={1.6} legAngle={legAngle} headOut={0.8} />
      </div>

      {/* Butterflies */}
      {[0, 1].map((i) => {
        const bx = 200 + i * 400 + Math.sin(frame * 0.08 + i) * 60;
        const by = 700 + Math.sin(frame * 0.12 + i * 2) * 40;
        const bFlap = Math.sin(frame * 0.25 + i) > 0;
        return (
          <div key={i} style={{ position: "absolute", left: bx, top: by }}>
            <div style={{ display: "flex", gap: 2 }}>
              <div style={{ width: 20, height: bFlap ? 25 : 12, borderRadius: "50% 50% 0 50%", background: ["#FF6B9D", "#FFB347"][i], opacity: 0.8, transition: "height 0.05s" }} />
              <div style={{ width: 20, height: bFlap ? 25 : 12, borderRadius: "50% 50% 50% 0", background: ["#FF6B9D", "#FFB347"][i], opacity: 0.8, transition: "height 0.05s" }} />
            </div>
          </div>
        );
      })}

      <Subtitle text="The Tortoise was slow, but never gave up" />
    </AbsoluteFill>
  );
};
