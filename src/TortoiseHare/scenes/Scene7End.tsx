import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Scene7End: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Each text element springs in
  const turtleScale = spring({ frame, fps, config: { damping: 12, stiffness: 180 }, from: 0, to: 1 });
  const line1Y = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14, stiffness: 160 }, from: 80, to: 0 });
  const line1Op = interpolate(frame, [10, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const line2Y = spring({ frame: Math.max(0, frame - 25), fps, config: { damping: 14, stiffness: 160 }, from: 80, to: 0 });
  const line2Op = interpolate(frame, [25, 37], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const line3Y = spring({ frame: Math.max(0, frame - 40), fps, config: { damping: 14, stiffness: 160 }, from: 80, to: 0 });
  const line3Op = interpolate(frame, [40, 52], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ctaOp = interpolate(frame, [55, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ctaScale = spring({ frame: Math.max(0, frame - 55), fps, config: { damping: 12, stiffness: 200 }, from: 0.5, to: 1 });

  // Pulsing glow on emoji
  const glowPulse = Math.sin(frame * 0.12) * 0.3 + 0.7;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(160deg, #1a1a2e 0%, #16213e 30%, #0f3460 70%, #533483 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "80px 60px",
        gap: 0,
      }}
    >
      {/* Shimmer stars */}
      {[...Array(20)].map((_, i) => {
        const px = (i * 137 + 50) % 1000;
        const py = (i * 89 + 30) % 1800;
        const twinkle = Math.sin(frame * 0.08 + i) * 0.4 + 0.6;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: px,
              top: py,
              color: "#FFD700",
              fontSize: 10 + (i % 3) * 8,
              opacity: twinkle * 0.5,
              textShadow: "0 0 8px rgba(255,215,0,0.8)",
            }}
          >
            ✦
          </div>
        );
      })}

      {/* Big turtle emoji */}
      <div
        style={{
          fontSize: 220,
          transform: `scale(${turtleScale})`,
          filter: `drop-shadow(0 0 ${30 * glowPulse}px rgba(100,255,100,${0.7 * glowPulse}))`,
          marginBottom: 30,
        }}
      >
        🐢
      </div>

      {/* Moral text lines */}
      <div
        style={{
          transform: `translateY(${line1Y}px)`,
          opacity: line1Op,
          textAlign: "center",
          marginBottom: 10,
        }}
      >
        <span
          style={{
            fontFamily: "'Arial Black', Impact, sans-serif",
            fontWeight: 900,
            fontSize: 80,
            color: "#FFE600",
            textShadow: "0 0 30px rgba(255,230,0,0.7), 0 4px 0 rgba(0,0,0,0.4)",
            letterSpacing: "-1px",
          }}
        >
          Slow &amp; Steady
        </span>
      </div>

      <div
        style={{
          transform: `translateY(${line2Y}px)`,
          opacity: line2Op,
          textAlign: "center",
          marginBottom: 10,
        }}
      >
        <span
          style={{
            fontFamily: "'Arial Black', Impact, sans-serif",
            fontWeight: 900,
            fontSize: 80,
            color: "#FFFFFF",
            textShadow: "0 4px 20px rgba(0,0,0,0.6)",
            letterSpacing: "-1px",
          }}
        >
          Wins the Race
        </span>
      </div>

      <div
        style={{
          transform: `translateY(${line3Y}px)`,
          opacity: line3Op,
          textAlign: "center",
          marginBottom: 50,
        }}
      >
        <span style={{ fontSize: 90 }}>🏆</span>
      </div>

      {/* Follow CTA */}
      <div
        style={{
          opacity: ctaOp,
          transform: `scale(${ctaScale})`,
          background: "linear-gradient(135deg, #FF6B6B, #FF8E53)",
          borderRadius: 30,
          padding: "22px 55px",
          boxShadow: "0 8px 30px rgba(255,100,80,0.5)",
        }}
      >
        <p
          style={{
            fontFamily: "'Arial Black', Impact, sans-serif",
            fontWeight: 900,
            fontSize: 44,
            color: "white",
            margin: 0,
            textAlign: "center",
            textShadow: "0 2px 8px rgba(0,0,0,0.3)",
          }}
        >
          🔔 Follow for more stories!
        </p>
      </div>

      {/* Subtle motto below */}
      <p
        style={{
          fontFamily: "Arial, sans-serif",
          fontSize: 32,
          color: "rgba(255,255,255,0.5)",
          marginTop: 35,
          textAlign: "center",
          opacity: ctaOp,
        }}
      >
        — Aesop's Fables
      </p>
    </AbsoluteFill>
  );
};
