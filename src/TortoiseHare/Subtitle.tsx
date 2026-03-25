import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

interface SubtitleProps {
  text: string;
  delayFrames?: number;
}

export const Subtitle: React.FC<SubtitleProps> = ({ text, delayFrames = 6 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delayFrames, delayFrames + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(frame, [delayFrames, delayFrames + 10], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: "30px 50px 50px",
        background: "linear-gradient(transparent, rgba(0,0,0,0.82) 40%)",
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      <p
        style={{
          fontFamily: "'Arial Black', Impact, sans-serif",
          fontWeight: 900,
          fontSize: 52,
          color: "#FFFFFF",
          textAlign: "center",
          lineHeight: 1.2,
          margin: 0,
          textShadow: "0 2px 8px rgba(0,0,0,0.9)",
          letterSpacing: "-0.5px",
        }}
      >
        {text}
      </p>
    </div>
  );
};
