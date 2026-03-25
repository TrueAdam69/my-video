import React from "react";

interface TortoiseProps {
  scale?: number;
  /** leg swing phase in radians */
  legAngle?: number;
  /** head extension 0-1 */
  headOut?: number;
}

export const Tortoise: React.FC<TortoiseProps> = ({
  scale = 1,
  legAngle = 0,
  headOut = 0.6,
}) => {
  const leg1 = Math.sin(legAngle) * 20;
  const leg2 = Math.sin(legAngle + Math.PI) * 20;
  const leg3 = Math.sin(legAngle + Math.PI * 0.5) * 20;
  const leg4 = Math.sin(legAngle + Math.PI * 1.5) * 20;

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        transformOrigin: "center bottom",
        position: "relative",
        width: 220,
        height: 200,
      }}
    >
      {/* ── LEGS ── */}
      {/* Front left */}
      <div
        style={{
          position: "absolute",
          left: 22,
          bottom: 12,
          width: 36,
          height: 50,
          borderRadius: "50% 50% 40% 40%",
          background: "#5a9e5a",
          border: "3px solid #3d7a3d",
          transformOrigin: "top center",
          transform: `rotate(${leg1}deg)`,
          zIndex: 1,
        }}
      />
      {/* Back left */}
      <div
        style={{
          position: "absolute",
          right: 22,
          bottom: 12,
          width: 36,
          height: 50,
          borderRadius: "50% 50% 40% 40%",
          background: "#5a9e5a",
          border: "3px solid #3d7a3d",
          transformOrigin: "top center",
          transform: `rotate(${leg2}deg)`,
          zIndex: 1,
        }}
      />
      {/* Front right */}
      <div
        style={{
          position: "absolute",
          left: 60,
          bottom: 10,
          width: 32,
          height: 44,
          borderRadius: "50% 50% 40% 40%",
          background: "#4d8a4d",
          border: "3px solid #3d7a3d",
          transformOrigin: "top center",
          transform: `rotate(${leg3}deg)`,
          zIndex: 1,
        }}
      />
      {/* Back right */}
      <div
        style={{
          position: "absolute",
          right: 60,
          bottom: 10,
          width: 32,
          height: 44,
          borderRadius: "50% 50% 40% 40%",
          background: "#4d8a4d",
          border: "3px solid #3d7a3d",
          transformOrigin: "top center",
          transform: `rotate(${leg4}deg)`,
          zIndex: 1,
        }}
      />

      {/* ── SHELL ── */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 10,
          transform: "translateX(-50%)",
          width: 170,
          height: 130,
          borderRadius: "50% 50% 40% 40%",
          background: "linear-gradient(160deg, #5cb85c 0%, #3d8b3d 60%, #2d6b2d 100%)",
          border: "5px solid #2a6a2a",
          zIndex: 3,
          boxShadow: "inset 0 -10px 20px rgba(0,0,0,0.2), 0 4px 12px rgba(0,0,0,0.3)",
          overflow: "hidden",
        }}
      >
        {/* Shell hex pattern lines */}
        <div style={{ position: "absolute", top: 20, left: 50, width: 70, height: 70, borderRadius: "50%", border: "4px solid rgba(255,255,255,0.15)" }} />
        <div style={{ position: "absolute", top: 8, left: 8, width: 40, height: 40, borderRadius: "50%", border: "3px solid rgba(255,255,255,0.1)" }} />
        <div style={{ position: "absolute", top: 8, right: 8, width: 40, height: 40, borderRadius: "50%", border: "3px solid rgba(255,255,255,0.1)" }} />
        <div style={{ position: "absolute", top: 40, left: "50%", transform: "translateX(-50%)", width: 80, height: 60, borderRadius: "40%", border: "3px solid rgba(255,255,255,0.12)" }} />
        {/* Shine */}
        <div style={{ position: "absolute", top: 8, left: 18, width: 40, height: 20, borderRadius: "50%", background: "rgba(255,255,255,0.18)", transform: "rotate(-20deg)" }} />
      </div>

      {/* ── HEAD ── */}
      <div
        style={{
          position: "absolute",
          left: -20 + headOut * 12,
          top: 50,
          zIndex: 4,
          opacity: headOut,
        }}
      >
        {/* Neck */}
        <div style={{ width: 30, height: 30, background: "#5a9e5a", borderRadius: "10px 10px 5px 5px", marginLeft: 6 }} />
        {/* Head */}
        <div
          style={{
            width: 60,
            height: 55,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #6db86d, #4a8a4a)",
            border: "3px solid #3d7a3d",
            position: "relative",
          }}
        >
          {/* Eye */}
          <div style={{ position: "absolute", top: 14, right: 10, width: 12, height: 14, borderRadius: "50%", background: "#1a1a1a" }}>
            <div style={{ position: "absolute", top: 2, left: 2, width: 5, height: 5, borderRadius: "50%", background: "rgba(255,255,255,0.5)" }} />
          </div>
          {/* Mouth */}
          <div style={{ position: "absolute", bottom: 12, right: 8, width: 20, height: 6, borderRadius: "0 0 10px 10px", borderBottom: "3px solid #2a5a2a" }} />
          {/* Nostril */}
          <div style={{ position: "absolute", top: 24, right: 16, width: 5, height: 5, borderRadius: "50%", background: "#3d7a3d" }} />
        </div>
      </div>
    </div>
  );
};
