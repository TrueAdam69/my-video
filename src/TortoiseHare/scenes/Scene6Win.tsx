import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Tortoise } from "../characters/Tortoise";
import { Subtitle } from "../Subtitle";

const COLORS = ["#FF6B6B", "#FFD700", "#7FDBFF", "#2ECC40", "#FF69B4", "#FF851B", "#B10DC9", "#FFFFFF", "#01FF70", "#F012BE"];

interface ConfettiPiece {
  x: number;
  color: string;
  shape: "circle" | "square" | "rect";
  size: number;
  speedY: number;
  speedX: number;
  rotSpeed: number;
  startFrame: number;
}

// Generate confetti pieces deterministically
const confettiPieces: ConfettiPiece[] = Array.from({ length: 60 }, (_, i) => ({
  x: ((i * 173 + 37) % 1000),
  color: COLORS[i % COLORS.length],
  shape: (["circle", "square", "rect"] as const)[i % 3],
  size: 14 + (i % 4) * 8,
  speedY: 3 + (i % 5) * 1.2,
  speedX: ((i % 7) - 3) * 1.5,
  rotSpeed: ((i % 9) - 4) * 3,
  startFrame: (i * 3) % 20,
}));

export const Scene6Win: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Tortoise crosses from left
  const tortX = spring({ frame, fps, config: { damping: 20, stiffness: 90 }, from: -280, to: 260 });
  const tortSway = Math.sin(frame * 0.1) * 3;
  const tortLeg = frame * 0.07;

  // Finish line ribbon
  const ribbonScale = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 12, stiffness: 200 }, from: 0, to: 1 });

  // "YOU WIN" text
  const winScale = spring({ frame: Math.max(0, frame - 35), fps, config: { damping: 10, stiffness: 260 }, from: 0.2, to: 1 });
  const winOpacity = interpolate(frame, [35, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Trophy pop
  const trophyScale = spring({ frame: Math.max(0, frame - 50), fps, config: { damping: 8, stiffness: 300 }, from: 0, to: 1 });

  // Rainbow background animation
  const hue = (frame * 2) % 360;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Celebration gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(160deg, hsl(${hue}, 90%, 60%) 0%, hsl(${(hue + 60) % 360}, 90%, 55%) 50%, hsl(${(hue + 120) % 360}, 90%, 58%) 100%)`,
        }}
      />

      {/* Ground */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 140, background: "#5a9e3a" }} />
      {/* Track */}
      <div
        style={{
          position: "absolute",
          bottom: 75,
          left: 0,
          right: 0,
          height: 60,
          background: "rgba(220,180,100,0.9)",
          borderTop: "4px solid rgba(200,160,80,0.8)",
        }}
      />

      {/* Finish line poles */}
      <div style={{ position: "absolute", bottom: 95, left: 430, width: 16, height: 340, background: "linear-gradient(180deg, #cc0000, white)", borderRadius: 8 }}>
        {[...Array(7)].map((_, i) => (
          <div key={i} style={{ position: "absolute", top: i * 46, left: 0, right: 0, height: 22, background: i % 2 === 0 ? "#cc0000" : "white" }} />
        ))}
      </div>
      <div style={{ position: "absolute", bottom: 95, left: 590, width: 16, height: 340, background: "linear-gradient(180deg, white, #cc0000)", borderRadius: 8 }}>
        {[...Array(7)].map((_, i) => (
          <div key={i} style={{ position: "absolute", top: i * 46, left: 0, right: 0, height: 22, background: i % 2 === 0 ? "white" : "#cc0000" }} />
        ))}
      </div>

      {/* Finish ribbon */}
      <div
        style={{
          position: "absolute",
          bottom: 355,
          left: 433,
          width: 162,
          height: 22,
          background: "linear-gradient(90deg, #FFD700, #FF6B6B, #FFD700)",
          transformOrigin: "left center",
          transform: `scaleX(${ribbonScale})`,
          boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <span style={{ fontFamily: "Arial", fontWeight: 900, fontSize: 13, color: "#7B0000", whiteSpace: "nowrap" }}>FINISH</span>
      </div>

      {/* Confetti */}
      {confettiPieces.map((p, i) => {
        const elapsed = Math.max(0, frame - p.startFrame);
        const y = elapsed * p.speedY;
        const x = p.x + elapsed * p.speedX;
        const rot = elapsed * p.rotSpeed;
        if (y > 2100) return null;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: -p.size + y,
              left: x,
              width: p.shape === "rect" ? p.size * 2.2 : p.size,
              height: p.shape === "rect" ? p.size * 0.55 : p.size,
              borderRadius: p.shape === "circle" ? "50%" : p.shape === "rect" ? 3 : 4,
              background: p.color,
              transform: `rotate(${rot}deg)`,
              opacity: Math.max(0, 1 - y / 1800),
            }}
          />
        );
      })}

      {/* WIN text */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 0,
          right: 0,
          textAlign: "center",
          transform: `scale(${winScale})`,
          opacity: winOpacity,
        }}
      >
        <div
          style={{
            fontFamily: "'Arial Black', Impact, sans-serif",
            fontWeight: 900,
            fontSize: 130,
            color: "#FFE600",
            textShadow: "0 0 40px rgba(255,200,0,0.9), 0 6px 0 #cc8800, 0 10px 20px rgba(0,0,0,0.5)",
            letterSpacing: "-3px",
            lineHeight: 1,
          }}
        >
          🏆 WIN!
        </div>
      </div>

      {/* Trophy pop */}
      <div
        style={{
          position: "absolute",
          bottom: 280,
          right: 80,
          fontSize: 110,
          transform: `scale(${trophyScale}) rotate(${Math.sin(frame * 0.2) * 8}deg)`,
        }}
      >
        🥇
      </div>

      {/* Tortoise at finish */}
      <div
        style={{
          position: "absolute",
          bottom: 128,
          left: tortX,
          transform: `rotate(${tortSway}deg)`,
          transformOrigin: "center bottom",
          filter: "drop-shadow(0 0 20px rgba(100,255,100,0.8))",
        }}
      >
        <Tortoise scale={1.7} legAngle={tortLeg} headOut={1} />
      </div>

      <Subtitle text="The Tortoise won the race! 🎉" />
    </AbsoluteFill>
  );
};
