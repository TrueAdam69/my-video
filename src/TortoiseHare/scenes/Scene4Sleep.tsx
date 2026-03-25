import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Hare } from "../characters/Hare";
import { Tree } from "../characters/Tree";
import { Subtitle } from "../Subtitle";

export const Scene4Sleep: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Hare slides in from right, stops center
  const hareX = spring({ frame, fps, config: { damping: 18, stiffness: 120 }, from: 900, to: 220 });
  // Tilts to sleeping position
  const hareTilt = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 14, stiffness: 100 }, from: 0, to: 85 });

  // Z Z Z floats up

  const zOpacity = (i: number) => {
    const cycleLen = 50;
    const offset = i * 17;
    const t = (frame + offset) % cycleLen;
    return interpolate(t, [0, 10, 35, cycleLen], [0, 0.9, 0.6, 0], { extrapolateRight: "clamp" });
  };
  const zY = (i: number) => {
    const cycleLen = 50;
    const offset = i * 17;
    const t = (frame + offset) % cycleLen;
    return interpolate(t, [0, cycleLen], [0, -120], { extrapolateRight: "clamp" });
  };
  const zX = (i: number) => Math.sin((frame + i * 20) * 0.05) * 20 + i * 25;
  const zScale = (i: number) => 0.6 + i * 0.2;

  // Slow tree sway in wind
  const treeSway = Math.sin(frame * 0.04) * 0.4;

  // Stars appear (it's implied late / hare is lazy)
  const starOpacity = interpolate(frame, [10, 25], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Warm afternoon / lazy sky */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #FF7043 0%, #FFAB40 40%, #FFD54F 65%, #8BC34A 65%, #558B2F 100%)",
        }}
      />

      {/* Lazy large sun */}
      <div
        style={{
          position: "absolute",
          top: 100,
          left: 80,
          width: 180,
          height: 180,
          borderRadius: "50%",
          background: "radial-gradient(circle, #FFE066, #FF8C00)",
          boxShadow: "0 0 80px rgba(255,180,0,0.5)",
          opacity: 0.85,
        }}
      />

      {/* A couple of stars peeking out */}
      {[[800, 130], [900, 200], [750, 80], [600, 160]].map(([sx, sy], i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: sy,
            left: sx,
            color: "#FFE,",
            fontSize: 28 + i * 4,
            opacity: starOpacity * (0.5 + i * 0.1),
            textShadow: "0 0 10px rgba(255,220,0,0.8)",
          }}
        >
          ★
        </div>
      ))}

      {/* Trees */}
      <div style={{ position: "absolute", bottom: 95, left: 50 }}>
        <Tree scale={1.1} sway={treeSway} />
      </div>
      <div style={{ position: "absolute", bottom: 95, right: 30 }}>
        <Tree scale={0.8} sway={-treeSway} />
      </div>

      {/* Ground */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 115, background: "#558B2F" }} />
      <div style={{ position: "absolute", bottom: 110, left: 0, right: 0, height: 20, borderRadius: "50%", background: "rgba(0,0,0,0.1)", filter: "blur(4px)" }} />

      {/* Hare sleeping under tree */}
      <div
        style={{
          position: "absolute",
          bottom: 110,
          left: hareX,
          transformOrigin: "center bottom",
          transform: `rotate(${hareTilt}deg)`,
        }}
      >
        <Hare scale={1.5} sleeping={hareTilt > 60} earDroop={Math.min(1, hareTilt / 80)} legAngle={0} />
      </div>

      {/* Z Z Z floating */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            bottom: 320 + i * 30,
            left: 350 + zX(i),
            transform: `translateY(${zY(i)}px) scale(${zScale(i)})`,
            opacity: zOpacity(i),
            fontFamily: "'Arial Black', Impact, sans-serif",
            fontWeight: 900,
            fontSize: 55 + i * 10,
            color: "#7EC8E3",
            textShadow: "0 2px 8px rgba(0,100,180,0.4)",
          }}
        >
          Z
        </div>
      ))}

      <Subtitle text="The Hare took a nap, too confident to worry" />
    </AbsoluteFill>
  );
};
