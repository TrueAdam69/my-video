import React from "react";
import { AbsoluteFill, interpolate, OffthreadVideo, useCurrentFrame } from "remotion";
import { bebasNeue } from "../fonts";

// Reusable destination scene for Scenes 3-5
interface DestinationSceneProps {
  startFrame: number;
  videoSrc: string;
  label: string;
}

export const DestinationScene: React.FC<DestinationSceneProps> = ({
  startFrame,
  videoSrc,
  label,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  const textY = interpolate(localFrame, [5, 25], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textOpacity = interpolate(localFrame, [5, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Background video */}
      <OffthreadVideo
        src={videoSrc}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        muted
      />

      {/* Dark overlay */}
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.35)" }} />

      {/* Label text */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 50px",
        }}
      >
        <span
          style={{
            fontFamily: bebasNeue,
            fontSize: 80,
            fontWeight: 400,
            color: "#FF6B2B",
            textAlign: "center",
            letterSpacing: 4,
            transform: `translateY(${textY}px)`,
            opacity: textOpacity,
            textShadow: "0 4px 24px rgba(0,0,0,0.7)",
          }}
        >
          {label}
        </span>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
