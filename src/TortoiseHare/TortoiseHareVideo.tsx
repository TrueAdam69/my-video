import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Scene1Title } from "./scenes/Scene1Title";
import { Scene2Hare } from "./scenes/Scene2Hare";
import { Scene3Tortoise } from "./scenes/Scene3Tortoise";
import { Scene4Sleep } from "./scenes/Scene4Sleep";
import { Scene5Pass } from "./scenes/Scene5Pass";
import { Scene6Win } from "./scenes/Scene6Win";
import { Scene7End } from "./scenes/Scene7End";

// Scene timing (in frames at 30fps)
// 0-2s   → frames 0-60    Scene 1: Title
// 2-6s   → frames 60-180  Scene 2: Hare running
// 6-10s  → frames 180-300 Scene 3: Tortoise walking
// 10-14s → frames 300-420 Scene 4: Hare sleeping
// 14-18s → frames 420-540 Scene 5: Tortoise passes
// 18-22s → frames 540-660 Scene 6: Tortoise wins
// 22-25s → frames 660-750 Scene 7: End card

export const TortoiseHareVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Sequence from={0} durationInFrames={60}>
        <Scene1Title />
      </Sequence>

      <Sequence from={60} durationInFrames={120}>
        <Scene2Hare />
      </Sequence>

      <Sequence from={180} durationInFrames={120}>
        <Scene3Tortoise />
      </Sequence>

      <Sequence from={300} durationInFrames={120}>
        <Scene4Sleep />
      </Sequence>

      <Sequence from={420} durationInFrames={120}>
        <Scene5Pass />
      </Sequence>

      <Sequence from={540} durationInFrames={120}>
        <Scene6Win />
      </Sequence>

      <Sequence from={660} durationInFrames={90}>
        <Scene7End />
      </Sequence>
    </AbsoluteFill>
  );
};
