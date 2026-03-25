import "./index.css";
import React from "react";
import { Composition } from "remotion";
import { HelloWorld, myCompSchema } from "./HelloWorld";
import { Logo, myCompSchema2 } from "./HelloWorld/Logo";
import { LyricsVideo } from "./LyricsVideo/LyricsVideo";
import { TortoiseHareVideo } from "./TortoiseHare/TortoiseHareVideo";
import { MioTravelVideo } from "./MioTravel/MioTravelVideo";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ─── MIO Travel Agency ───────────────────────────────── */}
      <Composition
        id="MioTravel"
        component={MioTravelVideo}
        durationInFrames={900} // 30 seconds × 30fps
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />

      {/* ─── Tortoise & Hare ────────────────────────────────────── */}
      <Composition
        id="TortoiseAndHare"
        component={TortoiseHareVideo}
        durationInFrames={750} // 25 seconds × 30fps
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />

      {/* ─── Lyrics Video ─────────────────────────────────────── */}
      <Composition
        id="LyricsVideo"
        component={LyricsVideo}
        durationInFrames={300} // 10 seconds × 30fps
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />

      {/* ─── Default HelloWorld examples ──────────────────────── */}
      <Composition
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={myCompSchema}
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
          logoColor1: "#91EAE4",
          logoColor2: "#86A8E7",
        }}
      />

      <Composition
        id="OnlyLogo"
        component={Logo}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={myCompSchema2}
        defaultProps={{
          logoColor1: "#91dAE2" as const,
          logoColor2: "#86A8E7" as const,
        }}
      />
    </>
  );
};
