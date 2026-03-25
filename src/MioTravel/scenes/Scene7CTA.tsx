import React from "react";
import { AbsoluteFill, interpolate, OffthreadVideo, useCurrentFrame } from "remotion";
import { montserrat } from "../fonts";

interface Scene7Props {
  startFrame: number;
}

export const Scene7CTA: React.FC<Scene7Props> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  // Slide-up + fade in
  const textY = interpolate(localFrame, [5, 25], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textOpacity = interpolate(localFrame, [5, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulsing glow effect: oscillates between low and high glow
  const glowIntensity = interpolate(
    Math.sin(localFrame * 0.12),
    [-1, 1],
    [0, 1]
  );
  const glowOpacity = 0.4 + glowIntensity * 0.6;
  const glowRadius = 10 + glowIntensity * 20;

  return (
    <AbsoluteFill>
      <OffthreadVideo
        src={require("../../../public/beach1.mp4")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        muted
      />

      <AbsoluteFill style={{ background: "rgba(0,0,0,0.35)" }} />

      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 60px",
        }}
      >
        <div
          style={{
            background: "rgba(0,0,0,0.60)",
            borderRadius: 12,
            padding: "12px 24px",
            transform: `translateY(${textY}px)`,
            opacity: textOpacity,
          }}
        >
          <span
            style={{
              fontFamily: montserrat,
              fontSize: 32,
              fontWeight: 700,
              color: "#FFFFFF",
              textAlign: "center",
              display: "block",
              textShadow: `0 0 ${glowRadius}px rgba(255,107,43,${glowOpacity}), 0 2px 10px rgba(0,0,0,0.8)`,
              letterSpacing: 0.5,
            }}
          >
            Book Now — miotravel.com
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
