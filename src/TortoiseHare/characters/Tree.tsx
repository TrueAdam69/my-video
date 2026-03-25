import React from "react";

interface TreeProps {
  scale?: number;
  /** 0-1 sway amount */
  sway?: number;
}

export const Tree: React.FC<TreeProps> = ({ scale = 1, sway = 0 }) => {
  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: "center bottom", display: "inline-block" }}>
      {/* Foliage layers */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transformOrigin: "bottom center",
          transform: `rotate(${sway * 4}deg)`,
        }}
      >
        {/* Top layer */}
        <div
          style={{
            width: 150,
            height: 120,
            borderRadius: "50% 50% 40% 40%",
            background: "linear-gradient(160deg, #4CAF50, #2E7D32)",
            border: "3px solid #1B5E20",
            boxShadow: "inset 0 -15px 20px rgba(0,0,0,0.2)",
            marginBottom: -20,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ position: "absolute", top: 10, left: 20, width: 40, height: 20, borderRadius: "50%", background: "rgba(255,255,255,0.1)" }} />
        </div>
        {/* Middle layer */}
        <div
          style={{
            width: 200,
            height: 140,
            borderRadius: "50% 50% 40% 40%",
            background: "linear-gradient(160deg, #388E3C, #1B5E20)",
            border: "3px solid #1B5E20",
            boxShadow: "inset 0 -15px 20px rgba(0,0,0,0.25)",
            marginBottom: -25,
          }}
        />
        {/* Bottom layer */}
        <div
          style={{
            width: 240,
            height: 130,
            borderRadius: "50% 50% 45% 45%",
            background: "linear-gradient(160deg, #2E7D32, #1B5E20)",
            border: "3px solid #1B5E20",
          }}
        />
        {/* Trunk */}
        <div
          style={{
            width: 50,
            height: 100,
            background: "linear-gradient(180deg, #795548, #4E342E)",
            border: "3px solid #3E2723",
            borderRadius: "10px 10px 5px 5px",
            boxShadow: "inset 4px 0 8px rgba(0,0,0,0.3)",
          }}
        />
      </div>
    </div>
  );
};
