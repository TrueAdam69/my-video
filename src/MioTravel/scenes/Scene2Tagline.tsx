import React from "react";
import { AbsoluteFill, interpolate, OffthreadVideo, useCurrentFrame } from "remotion";
import { montserrat } from "../fonts";

interface Scene2Props {
  startFrame: number;
}

export const Scene2Tagline: React.FC<Scene2Props> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  // Slide up from y+60 → y+0 and fade in
  const textY = interpolate(localFrame, [5, 28], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textOpacity = interpolate(localFrame, [5, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Background video */}
      <OffthreadVideo
        src={require("../../../public/beach2.mp4")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        muted
      />

      {/* Dark overlay */}
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.35)" }} />

      {/* Tagline */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 60px",
        }}
      >
        <span
          style={{
            fontFamily: montserrat,
            fontSize: 36,
            fontWeight: 300,
            fontStyle: "italic",
            color: "#FFFFFF",
            textAlign: "center",
            lineHeight: 1.4,
            transform: `translateY(${textY}px)`,
            opacity: textOpacity,
            textShadow: "0 2px 20px rgba(0,0,0,0.7)",
            maxWidth: 860,
          }}
        >
          The World is Calling. Answer It.
        </span>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
