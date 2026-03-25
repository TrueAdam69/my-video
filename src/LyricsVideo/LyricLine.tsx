import React from "react";
import { useCurrentFrame, spring, interpolate, useVideoConfig } from "remotion";

interface LyricLineProps {
  text: string;
  color?: "white" | "neon-yellow";
}

export const LyricLine: React.FC<LyricLineProps> = ({
  text,
  color = "neon-yellow",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Spring-based scale burst: starts big, settles to 1
  const scale = spring({
    frame,
    fps,
    config: {
      damping: 14,
      stiffness: 220,
      mass: 0.6,
    },
    from: 1.45,
    to: 1,
  });

  // Fade in
  const opacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Subtle vertical slide-in from below
  const translateY = spring({
    frame,
    fps,
    config: {
      damping: 18,
      stiffness: 260,
      mass: 0.5,
    },
    from: 60,
    to: 0,
  });

  // Chromatic aberration / glitch offset at the burst moment
  const glitchIntensity = interpolate(frame, [0, 3, 8], [12, 6, 0], {
    extrapolateRight: "clamp",
  });

  const textColor = color === "neon-yellow" ? "#FFE600" : "#FFFFFF";
  const shadowColor =
    color === "neon-yellow"
      ? "rgba(255,230,0,0.6)"
      : "rgba(255,255,255,0.5)";

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale}) translateY(${translateY}px)`,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        padding: "0 60px",
        boxSizing: "border-box",
        position: "relative",
      }}
    >
      {/* Glitch red channel offset */}
      <span
        style={{
          position: "absolute",
          fontFamily: "'Arial Black', 'Impact', sans-serif",
          fontWeight: 900,
          fontSize: 88,
          lineHeight: 1.1,
          textAlign: "center",
          color: "rgba(255,0,80,0.35)",
          transform: `translate(${glitchIntensity}px, -${glitchIntensity * 0.4}px)`,
          width: "calc(100% - 120px)",
          userSelect: "none",
          letterSpacing: "-1px",
        }}
      >
        {text}
      </span>

      {/* Glitch blue channel offset */}
      <span
        style={{
          position: "absolute",
          fontFamily: "'Arial Black', 'Impact', sans-serif",
          fontWeight: 900,
          fontSize: 88,
          lineHeight: 1.1,
          textAlign: "center",
          color: "rgba(0,200,255,0.3)",
          transform: `translate(-${glitchIntensity}px, ${glitchIntensity * 0.3}px)`,
          width: "calc(100% - 120px)",
          userSelect: "none",
          letterSpacing: "-1px",
        }}
      >
        {text}
      </span>

      {/* Main text */}
      <span
        style={{
          fontFamily: "'Arial Black', 'Impact', sans-serif",
          fontWeight: 900,
          fontSize: 88,
          lineHeight: 1.1,
          textAlign: "center",
          color: textColor,
          textShadow: `
            0 0 20px ${shadowColor},
            0 0 60px ${shadowColor},
            0 4px 0 rgba(0,0,0,0.5)
          `,
          position: "relative",
          zIndex: 1,
          letterSpacing: "-1px",
          textTransform: "uppercase",
          wordBreak: "break-word",
        }}
      >
        {text}
      </span>
    </div>
  );
};
