import React from "react";
import { AbsoluteFill, interpolate, OffthreadVideo, useCurrentFrame } from "remotion";
import { montserrat } from "../fonts";

interface Scene6Props {
  startFrame: number;
}

export const Scene6Story: React.FC<Scene6Props> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  const textY = interpolate(localFrame, [5, 27], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textOpacity = interpolate(localFrame, [5, 27], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <OffthreadVideo
        src={require("../../../public/mountain3.mp4")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        muted
      />

      <AbsoluteFill style={{ background: "rgba(0,0,0,0.35)" }} />

      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 70px",
        }}
      >
        <span
          style={{
            fontFamily: montserrat,
            fontSize: 40,
            fontWeight: 400,
            fontStyle: "italic",
            color: "#FFFFFF",
            textAlign: "center",
            lineHeight: 1.4,
            transform: `translateY(${textY}px)`,
            opacity: textOpacity,
            textShadow: "0 2px 20px rgba(0,0,0,0.7)",
          }}
        >
          Your Story Starts Here
        </span>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
