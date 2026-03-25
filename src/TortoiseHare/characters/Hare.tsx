import React from "react";

interface HareProps {
  scale?: number;
  /** leg swing phase in radians (animated externally) */
  legAngle?: number;
  /** ear droop 0-1 (0=upright, 1=drooped for sleeping) */
  earDroop?: number;
  /** whether eyes are closed (sleeping) */
  sleeping?: boolean;
  /** body tilt in degrees */
  tilt?: number;
}

export const Hare: React.FC<HareProps> = ({
  scale = 1,
  legAngle = 0,
  earDroop = 0,
  sleeping = false,
  tilt = 0,
}) => {
  const frontLegRot = Math.sin(legAngle) * 40;
  const backLegRot = -Math.sin(legAngle) * 40;
  const earLeftRot = earDroop * 70;
  const earRightRot = earDroop * -70;

  return (
    <div
      style={{
        transform: `scale(${scale}) rotate(${tilt}deg)`,
        transformOrigin: "center bottom",
        position: "relative",
        width: 200,
        height: 320,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* ── EARS ── */}
      <div style={{ display: "flex", gap: 14, marginBottom: -10, zIndex: 2, position: "relative" }}>
        {/* Left ear */}
        <div
          style={{
            width: 28,
            height: 110,
            borderRadius: 20,
            background: "linear-gradient(180deg, #f0f0f0 60%, #e8c8c8)",
            border: "3px solid #ccc",
            transformOrigin: "bottom center",
            transform: `rotate(${-8 + earLeftRot}deg)`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ position: "absolute", top: 10, left: 5, right: 5, bottom: 20, borderRadius: 14, background: "#FFB6C1", opacity: 0.7 }} />
        </div>
        {/* Right ear */}
        <div
          style={{
            width: 28,
            height: 110,
            borderRadius: 20,
            background: "linear-gradient(180deg, #f0f0f0 60%, #e8c8c8)",
            border: "3px solid #ccc",
            transformOrigin: "bottom center",
            transform: `rotate(${8 + earRightRot}deg)`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ position: "absolute", top: 10, left: 5, right: 5, bottom: 20, borderRadius: 14, background: "#FFB6C1", opacity: 0.7 }} />
        </div>
      </div>

      {/* ── HEAD ── */}
      <div
        style={{
          width: 110,
          height: 100,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #f5f5f5, #e8e8e8)",
          border: "4px solid #d0d0d0",
          position: "relative",
          zIndex: 3,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Eyes */}
        <div style={{ position: "absolute", top: 28, left: 20, display: "flex", gap: 24 }}>
          {sleeping ? (
            <>
              <div style={{ width: 20, height: 4, borderRadius: 2, background: "#555", transform: "rotate(-8deg)" }} />
              <div style={{ width: 20, height: 4, borderRadius: 2, background: "#555", transform: "rotate(8deg)" }} />
            </>
          ) : (
            <>
              <div style={{ width: 14, height: 16, borderRadius: "50%", background: "#2a2a2a", boxShadow: "2px 2px 0 rgba(255,255,255,0.4)" }} />
              <div style={{ width: 14, height: 16, borderRadius: "50%", background: "#2a2a2a", boxShadow: "2px 2px 0 rgba(255,255,255,0.4)" }} />
            </>
          )}
        </div>
        {/* Nose */}
        <div style={{ position: "absolute", bottom: 22, left: "50%", transform: "translateX(-50%)", width: 12, height: 9, borderRadius: "50%", background: "#FFB6C1" }} />
        {/* Mouth */}
        <div style={{ position: "absolute", bottom: 14, left: "50%", transform: "translateX(-50%)", fontSize: 10, color: "#888" }}>‿</div>
        {/* Cheek flush */}
        <div style={{ position: "absolute", bottom: 24, left: 12, width: 18, height: 10, borderRadius: "50%", background: "rgba(255,150,150,0.35)" }} />
        <div style={{ position: "absolute", bottom: 24, right: 12, width: 18, height: 10, borderRadius: "50%", background: "rgba(255,150,150,0.35)" }} />
      </div>

      {/* ── BODY ── */}
      <div
        style={{
          width: 130,
          height: 130,
          borderRadius: "45% 45% 55% 55%",
          background: "linear-gradient(160deg, #f5f5f5, #ddd)",
          border: "4px solid #c8c8c8",
          marginTop: -8,
          zIndex: 2,
          position: "relative",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: 8,
        }}
      >
        {/* Belly */}
        <div style={{ width: 70, height: 55, borderRadius: "50%", background: "rgba(255,255,255,0.5)" }} />
      </div>

      {/* ── TAIL ── */}
      <div
        style={{
          position: "absolute",
          right: 28,
          bottom: 60,
          width: 28,
          height: 28,
          borderRadius: "50%",
          background: "white",
          boxShadow: "0 0 6px rgba(0,0,0,0.15)",
          zIndex: 1,
        }}
      />

      {/* ── LEGS ── */}
      <div style={{ display: "flex", gap: 20, marginTop: -4, zIndex: 2, position: "relative" }}>
        {/* Front left leg */}
        <div
          style={{
            width: 28,
            height: 55,
            borderRadius: 14,
            background: "#e0e0e0",
            border: "3px solid #ccc",
            transformOrigin: "top center",
            transform: `rotate(${frontLegRot}deg)`,
          }}
        />
        {/* Front right leg */}
        <div
          style={{
            width: 28,
            height: 55,
            borderRadius: 14,
            background: "#e0e0e0",
            border: "3px solid #ccc",
            transformOrigin: "top center",
            transform: `rotate(${-frontLegRot}deg)`,
          }}
        />
        {/* Back left leg */}
        <div
          style={{
            width: 28,
            height: 55,
            borderRadius: 14,
            background: "#d8d8d8",
            border: "3px solid #ccc",
            transformOrigin: "top center",
            transform: `rotate(${backLegRot}deg)`,
          }}
        />
        {/* Back right leg */}
        <div
          style={{
            width: 28,
            height: 55,
            borderRadius: 14,
            background: "#d8d8d8",
            border: "3px solid #ccc",
            transformOrigin: "top center",
            transform: `rotate(${-backLegRot}deg)`,
          }}
        />
      </div>
    </div>
  );
};
