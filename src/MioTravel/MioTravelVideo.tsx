import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

import { sceneOpacity } from "./CrossFade";
import { Scene1Logo } from "./scenes/Scene1Logo";
import { Scene2Tagline } from "./scenes/Scene2Tagline";
import { DestinationScene } from "./scenes/DestinationScene";
import { Scene6Story } from "./scenes/Scene6Story";
import { Scene7CTA } from "./scenes/Scene7CTA";
import { Scene8End } from "./scenes/Scene8End";

// ─── Timing (all in frames @ 30fps) ────────────────────────────────────────
// Scene 1:  0–3s   = frames 0–90
// Scene 2:  3–7s   = frames 90–210
// Scene 3:  7–11s  = frames 210–330
// Scene 4: 11–15s  = frames 330–450
// Scene 5: 15–19s  = frames 450–570
// Scene 6: 19–23s  = frames 570–690
// Scene 7: 23–27s  = frames 690–810
// Scene 8: 27–30s  = frames 810–900

const FADE = 15; // 0.5s crossfade @ 30fps

const scenes = [
  { start: 0,   end: 90  },  // Scene 1
  { start: 90,  end: 210 },  // Scene 2
  { start: 210, end: 330 },  // Scene 3
  { start: 330, end: 450 },  // Scene 4
  { start: 450, end: 570 },  // Scene 5
  { start: 570, end: 690 },  // Scene 6
  { start: 690, end: 810 },  // Scene 7
  { start: 810, end: 900 },  // Scene 8
] as const;

function opacity(frame: number, i: number) {
  return sceneOpacity(frame, scenes[i].start, scenes[i].end, FADE);
}

export const MioTravelVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // ─── Audio fade in / out ─────────────────────────────────────────────────
  // Fade in: 0 → 30 frames (1s)
  // Fade out: last 60 frames (2s)
  const audioVolume = interpolate(
    frame,
    [0, 30, durationInFrames - 60, durationInFrames],
    [0, 0.4, 0.4, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {/* ─── Background Music ────────────────────────────────────────────── */}
      <Audio src={require("../../public/music.mp3")} volume={audioVolume} />

      {/* ─── Scene layers stacked + cross-faded ─────────────────────────── */}

      {/* Scene 1 – MIO logo burst, beach1 */}
      <AbsoluteFill style={{ opacity: opacity(frame, 0) }}>
        <Scene1Logo startFrame={scenes[0].start} />
      </AbsoluteFill>

      {/* Scene 2 – Tagline, beach2 */}
      <AbsoluteFill style={{ opacity: opacity(frame, 1) }}>
        <Scene2Tagline startFrame={scenes[1].start} />
      </AbsoluteFill>

      {/* Scene 3 – Pristine Beaches, ocean */}
      <AbsoluteFill style={{ opacity: opacity(frame, 2) }}>
        <DestinationScene
          startFrame={scenes[2].start}
          videoSrc={require("../../public/ocean.mp4")}
          label="Pristine Beaches"
        />
      </AbsoluteFill>

      {/* Scene 4 – Breathtaking Peaks, mountain1 */}
      <AbsoluteFill style={{ opacity: opacity(frame, 3) }}>
        <DestinationScene
          startFrame={scenes[3].start}
          videoSrc={require("../../public/mountain1.mp4")}
          label="Breathtaking Peaks"
        />
      </AbsoluteFill>

      {/* Scene 5 – Real Adventures Await, mountain2 */}
      <AbsoluteFill style={{ opacity: opacity(frame, 4) }}>
        <DestinationScene
          startFrame={scenes[4].start}
          videoSrc={require("../../public/mountain2.mp4")}
          label="Real Adventures Await"
        />
      </AbsoluteFill>

      {/* Scene 6 – Your Story Starts Here, mountain3 */}
      <AbsoluteFill style={{ opacity: opacity(frame, 5) }}>
        <Scene6Story startFrame={scenes[5].start} />
      </AbsoluteFill>

      {/* Scene 7 – CTA, beach1 */}
      <AbsoluteFill style={{ opacity: opacity(frame, 6) }}>
        <Scene7CTA startFrame={scenes[6].start} />
      </AbsoluteFill>

      {/* Scene 8 – End card, black */}
      <AbsoluteFill style={{ opacity: opacity(frame, 7) }}>
        <Scene8End startFrame={scenes[7].start} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
