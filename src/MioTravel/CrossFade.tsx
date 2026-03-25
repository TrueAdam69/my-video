import React from "react";
import { AbsoluteFill, interpolate } from "remotion";

interface CrossFadeProps {
  /** 0 = fully hidden, 1 = fully visible */
  opacity: number;
  children: React.ReactNode;
}

/**
 * Wraps a scene in a layer that supports cross-fade by controlling opacity.
 */
export const CrossFadeLayer: React.FC<CrossFadeProps> = ({ opacity, children }) => (
  <AbsoluteFill style={{ opacity }}>
    {children}
  </AbsoluteFill>
);

/**
 * Given the current composition frame, returns the opacity for a scene
 * that lives between [startFrame, endFrame], with a crossfade of fadeDuration frames
 * at the start and end.
 */
export function sceneOpacity(
  frame: number,
  startFrame: number,
  endFrame: number,
  fadeDuration: number = 15 // 0.5s @ 30fps
): number {
  // Fade in
  if (frame < startFrame + fadeDuration) {
    return interpolate(frame, [startFrame, startFrame + fadeDuration], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }
  // Fade out
  if (frame > endFrame - fadeDuration) {
    return interpolate(frame, [endFrame - fadeDuration, endFrame], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }
  return 1;
}
