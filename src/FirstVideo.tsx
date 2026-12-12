import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const FirstVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const intro = spring({ frame, fps, config: { damping: 14, stiffness: 90 } });
  const titleY = interpolate(intro, [0, 1], [90, 0]);
  const titleOpacity = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: "clamp" });
  const glow = 0.45 + Math.sin(frame / 18) * 0.12;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #07111f 0%, #102b46 52%, #25184a 100%)",
        color: "white",
        fontFamily: "Arial, Helvetica, sans-serif",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden"
      }}
    >
      <div style={{
        position: "absolute", width: 720, height: 720, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(39,170,255,0.28), transparent 68%)",
        transform: `scale(${0.85 + glow * 0.3})`
      }} />
      <div style={{
        position: "absolute", width: 520, height: 520, border: "1px solid rgba(150,220,255,0.18)",
        borderRadius: "50%", transform: `rotate(${frame * 0.18}deg) scale(${0.9 + intro * 0.1})`
      }} />
      <div style={{
        position: "absolute", width: 390, height: 390, border: "1px solid rgba(190,170,255,0.2)",
        borderRadius: "50%", transform: `rotate(-${frame * 0.24}deg)`
      }} />
      <div style={{ textAlign: "center", opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
        <div style={{
          fontSize: 22, letterSpacing: 12, textTransform: "uppercase",
          color: "#8dd8ff", marginBottom: 28
        }}>A new beginning</div>
        <div style={{
          fontSize: 112, fontWeight: 800, letterSpacing: -5,
          textShadow: "0 8px 50px rgba(42,174,255,0.28)"
        }}>MY FIRST VIDEO</div>
        <div style={{
          width: 180, height: 4, margin: "34px auto",
          background: "linear-gradient(90deg, #48d5ff, #a78bfa)",
          transform: `scaleX(${interpolate(intro, [0, 1], [0, 1])})`
        }} />
        <div style={{ fontSize: 28, color: "#c4d8ed", letterSpacing: 3 }}>
          MADE WITH REMOTION
        </div>
      </div>
      <div style={{
        position: "absolute", bottom: 74, fontSize: 18, letterSpacing: 5,
        color: "rgba(220,240,255,0.55)"
      }}>1920 × 1080  •  30 FPS  •  10 SECONDS</div>
    </AbsoluteFill>
  );
};
