import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { OLIVE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card01: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const tagOpacity = interpolate(frame, [TITLE_IN - 5, TITLE_IN + 7], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [24, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Background image */}
      <Img
        src={staticFile("card-01.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />

      {/* OLIVE cover overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: OLIVE.overlay.cover,
        }}
      />

      {/* Top label */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 72,
          right: 72,
          opacity: tagOpacity,
        }}
      >
        <span
          style={{
            fontSize: 32,
            fontWeight: 400,
            letterSpacing: "0.18em",
            color: "rgba(240,232,213,0.75)",
            fontFamily: "'Noto Sans KR', sans-serif",
            textTransform: "uppercase" as const,
          }}
        >
          2026 Bridal Trends
        </span>
      </div>

      {/* Bottom text zone */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 72,
          right: 72,
        }}
      >
        {/* Category tag */}
        <div
          style={{
            fontSize: 30,
            letterSpacing: "0.12em",
            color: OLIVE.colors.accent,
            marginBottom: 24,
            opacity: bodyOpacity,
            fontFamily: "'Noto Sans KR', sans-serif",
            fontWeight: 400,
          }}
        >
          웨딩 스타일 가이드
        </div>

        {/* Main title */}
        <h2
          style={{
            ...OLIVE.typography.headline,
            fontSize: 76,
            lineHeight: 1.15,
            color: "#F5F0E8",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 28,
          }}
        >
          트렌디한<br />웨딩 스타일<br />TOP 3
        </h2>

        {/* Subtitle */}
        <p
          style={{
            ...OLIVE.typography.body,
            fontSize: 36,
            lineHeight: 1.6,
            color: "rgba(240,232,213,0.85)",
            opacity: bodyOpacity,
          }}
        >
          지금 가장 핫한 브라이달 트렌드를<br />한눈에 담았어요
        </p>
      </div>

      {/* Page number */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 28,
          fontWeight: 300,
          letterSpacing: 3,
          color: "rgba(240,232,213,0.4)",
          fontFamily: "'Noto Sans KR', sans-serif",
        }}
      >
        1 / 3
      </div>
    </AbsoluteFill>
  );
};
