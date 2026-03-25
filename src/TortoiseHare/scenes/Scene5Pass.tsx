import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Hare } from "../characters/Hare";
import { Tortoise } from "../characters/Tortoise";
import { Subtitle } from "../Subtitle";

export const Scene5Pass: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Tortoise slowly walks from left toward center/right
  const tortX = interpolate(frame, [0, durationInFrames], [-260, 680], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tortSway = Math.sin(frame * 0.1) * 4;
  const tortLeg = frame * 0.09;

  // Hare is sleeping on the right, stays put
  const hareX = 680;

  // Tortoise determination glow effect
  const glowIntensity = Math.sin(frame * 0.15) * 0.3 + 0.7;

  // Footprint trail behind tortoise
  const prints: { x: number; y: number; opacity: number }[] = [];
  for (let i = 0; i < 6; i++) {
    const printX = tortX - 60 - i * 80;
    if (printX > -100 && printX < 1200) {
      prints.push({
        x: printX,
        y: 0,
        opacity: Math.max(0, 1 - i * 0.18),
      });
    }
  }

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Dawn / early morning sky */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #1a1a2e 0%, #e94560 30%, #f5a623 55%, #90d26d 55%, #4a7c2a 100%)",
        }}
      />

      {/* Moon still visible */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 80,
          width: 90,
          height: 90,
          borderRadius: "50%",
          background: "#FFF8DC",
          boxShadow: "0 0 30px rgba(255,248,220,0.5)",
          opacity: 0.8,
        }}
      />

      {/* Stars fading */}
      {[[900, 80], [820, 150], [760, 50], [930, 200]].map(([sx, sy], i) => (
        <div key={i} style={{ position: "absolute", top: sy, left: sx, color: "white", fontSize: 18, opacity: 0.4 }}>★</div>
      ))}

      {/* Ground / race track */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 140, background: "#4a7c2a" }} />
      {/* Track lane */}
      <div style={{ position: "absolute", bottom: 75, left: 0, right: 0, height: 60, background: "rgba(180,140,60,0.75)" }}>
        <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 4, background: "rgba(255,255,255,0.4)", borderTop: "3px dashed rgba(255,255,255,0.5)" }} />
      </div>

      {/* Footprints */}
      {prints.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            bottom: 110 + (i % 2 === 0 ? 0 : 12),
            left: p.x,
            width: 18,
            height: 12,
            borderRadius: "50%",
            background: "rgba(50,100,30,0.45)",
            opacity: p.opacity,
          }}
        />
      ))}

      {/* Sleeping Hare (tilted) */}
      <div
        style={{
          position: "absolute",
          bottom: 130,
          left: hareX,
          transform: "rotate(85deg)",
          transformOrigin: "center bottom",
          opacity: 0.9,
        }}
      >
        <Hare scale={1.3} sleeping earDroop={1} legAngle={0} />
      </div>

      {/* ZZZ above hare */}
      {[0, 1].map((i) => {
        const zt = (frame * 0.8 + i * 18) % 40;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              bottom: 370 + i * 30,
              left: hareX + 180 + i * 30,
              fontFamily: "'Arial Black', sans-serif",
              fontWeight: 900,
              fontSize: 38 + i * 8,
              color: "#7EC8E3",
              opacity: interpolate(zt, [0, 8, 32, 40], [0, 0.8, 0.5, 0], { extrapolateRight: "clamp" }),
              transform: `translateY(${interpolate(zt, [0, 40], [0, -80], { extrapolateRight: "clamp" })}px)`,
            }}
          >
            Z
          </div>
        );
      })}

      {/* Tortoise walking with determination glow */}
      <div
        style={{
          position: "absolute",
          bottom: 128,
          left: tortX,
          transform: `rotate(${tortSway}deg)`,
          transformOrigin: "center bottom",
          filter: `drop-shadow(0 0 ${14 * glowIntensity}px rgba(100,220,100,${0.5 * glowIntensity}))`,
        }}
      >
        <Tortoise scale={1.5} legAngle={tortLeg} headOut={0.9} />
      </div>

      {/* "Keep going!" thought bubble above tortoise */}
      {frame > 30 && (
        <div
          style={{
            position: "absolute",
            bottom: 440,
            left: Math.max(30, tortX - 40),
            background: "white",
            borderRadius: 20,
            padding: "12px 22px",
            fontFamily: "'Arial Black', sans-serif",
            fontSize: 34,
            fontWeight: 900,
            color: "#2E7D32",
            boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
            opacity: interpolate(frame, [30, 42], [0, 1], { extrapolateRight: "clamp" }),
            whiteSpace: "nowrap",
          }}
        >
          💪 Keep going!
        </div>
      )}

      <Subtitle text="Slowly, the Tortoise passed him by" />
    </AbsoluteFill>
  );
};
