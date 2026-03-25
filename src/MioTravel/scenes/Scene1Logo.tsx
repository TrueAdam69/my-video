import React from "react";
import { AbsoluteFill, interpolate, OffthreadVideo, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { bebasNeue } from "../fonts";

interface Scene1Props {
  startFrame: number;
}

export const Scene1Logo: React.FC<Scene1Props> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;

  // "MIO" burst: scale 0 → 1 with spring
  const mioScale = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.8 },
    from: 0,
    to: 1,
  });

  // Fade in opacity
  const mioOpacity = interpolate(localFrame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Background video */}
      <OffthreadVideo
        src={require("../../../public/beach1.mp4")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        muted
      />

      {/* Dark overlay */}
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.35)" }} />

      {/* MIO Logo */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: bebasNeue,
            fontSize: 120,
            fontWeight: 400,
            color: "#FFFFFF",
            letterSpacing: 20,
            transform: `scale(${mioScale})`,
            opacity: mioOpacity,
            textShadow: "0 4px 30px rgba(0,0,0,0.6)",
          }}
        >
          MIO
        </span>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
