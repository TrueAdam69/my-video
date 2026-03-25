import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Scene1Title: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({ frame, fps, config: { damping: 14, stiffness: 200 }, from: 0.3, to: 1 });
  const titleOpacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  const subtitleY = interpolate(frame, [15, 28], [40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const subtitleOp = interpolate(frame, [15, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const emojiScale = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 10, stiffness: 180 }, from: 0, to: 1 });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(160deg, #6a11cb 0%, #2575fc 50%, #11998e 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "60px 70px",
      }}
    >
      {/* Stars decoration */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 6 + (i % 3) * 4,
            height: 6 + (i % 3) * 4,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.6)",
            top: `${10 + ((i * 73) % 80)}%`,
            left: `${5 + ((i * 83) % 90)}%`,
            animation: "none",
            opacity: 0.3 + (i % 4) * 0.15,
          }}
        />
      ))}

      {/* Emojis */}
      <div
        style={{
          display: "flex",
          gap: 30,
          marginBottom: 40,
          transform: `scale(${emojiScale})`,
          opacity: emojiScale,
        }}
      >
        <span style={{ fontSize: 120 }}>🐢</span>
        <span style={{ fontSize: 80, alignSelf: "center" }}>vs</span>
        <span style={{ fontSize: 120 }}>🐰</span>
      </div>

      {/* Title */}
      <div
        style={{
          transform: `scale(${titleScale})`,
          opacity: titleOpacity,
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontFamily: "'Arial Black', Impact, sans-serif",
            fontWeight: 900,
            fontSize: 110,
            color: "#FFFFFF",
            lineHeight: 1.05,
            margin: 0,
            textShadow: "0 6px 30px rgba(0,0,0,0.5)",
            letterSpacing: "-2px",
          }}
        >
          The Tortoise
        </h1>
        <h1
          style={{
            fontFamily: "'Arial Black', Impact, sans-serif",
            fontWeight: 900,
            fontSize: 110,
            color: "#FFE600",
            lineHeight: 1.05,
            margin: 0,
            textShadow: "0 0 30px rgba(255,230,0,0.7), 0 6px 20px rgba(0,0,0,0.5)",
            letterSpacing: "-2px",
          }}
        >
          &amp; The Hare
        </h1>
      </div>

      {/* Subtitle */}
      <div
        style={{
          opacity: subtitleOp,
          transform: `translateY(${subtitleY}px)`,
          marginTop: 50,
          background: "rgba(255,255,255,0.15)",
          borderRadius: 20,
          padding: "18px 40px",
          backdropFilter: "blur(4px)",
          border: "2px solid rgba(255,255,255,0.3)",
        }}
      >
        <p
          style={{
            fontFamily: "Arial, sans-serif",
            fontSize: 40,
            color: "#fff",
            margin: 0,
            textAlign: "center",
            letterSpacing: 1,
          }}
        >
          ✨ An Aesop's Fable ✨
        </p>
      </div>
    </AbsoluteFill>
  );
};
