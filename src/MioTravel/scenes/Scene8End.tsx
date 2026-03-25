import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { bebasNeue, montserrat } from "../fonts";

interface Scene8Props {
  startFrame: number;
}

export const Scene8End: React.FC<Scene8Props> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  // MIO fades in slowly
  const mioOpacity = interpolate(localFrame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tagline fades after MIO
  const taglineOpacity = interpolate(localFrame, [20, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const taglineY = interpolate(localFrame, [20, 48], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "#0A0A0A",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
      }}
    >
      {/* MIO */}
      <span
        style={{
          fontFamily: bebasNeue,
          fontSize: 120,
          fontWeight: 400,
          color: "#FFFFFF",
          letterSpacing: 20,
          opacity: mioOpacity,
          textShadow: "0 0 60px rgba(255,255,255,0.15)",
        }}
      >
        MIO
      </span>

      {/* Tagline */}
      <span
        style={{
          fontFamily: montserrat,
          fontSize: 28,
          fontWeight: 300,
          fontStyle: "italic",
          color: "#FF6B2B",
          textAlign: "center",
          letterSpacing: 1,
          opacity: taglineOpacity,
          transform: `translateY(${taglineY}px)`,
          padding: "0 60px",
        }}
      >
        The World is Calling. Answer It.
      </span>

      {/* Subtle decorative line */}
      <div
        style={{
          width: interpolate(localFrame, [30, 60], [0, 200], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          height: 2,
          background: "linear-gradient(90deg, transparent, #FF6B2B, transparent)",
          opacity: taglineOpacity,
          marginTop: 16,
        }}
      />
    </AbsoluteFill>
  );
};
