import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { OLIVE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card03: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const CTA_IN = 36;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const rankOpacity = interpolate(frame, [TITLE_IN - 5, TITLE_IN + 7], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [24, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const ctaOpacity = interpolate(frame, [CTA_IN, CTA_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Background image */}
      <Img
        src={staticFile("card-03.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />

      {/* OLIVE closing overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: OLIVE.overlay.closing,
        }}
      />

      {/* Bottom text zone */}
      <div
        style={{
          position: "absolute",
          bottom: 90,
          left: 72,
          right: 72,
        }}
      >
        {/* Rank badge */}
        <div
          style={{
            fontSize: 28,
            letterSpacing: "0.18em",
            color: OLIVE.colors.accent,
            marginBottom: 20,
            opacity: rankOpacity,
            fontFamily: "'Noto Sans KR', sans-serif",
            fontWeight: 400,
          }}
        >
          TOP 3
        </div>

        {/* Main title */}
        <h2
          style={{
            ...OLIVE.typography.headline,
            fontSize: 68,
            lineHeight: 1.18,
            color: "#F5F0E8",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 24,
          }}
        >
          빈티지 엘레강스
        </h2>

        {/* Body text */}
        <p
          style={{
            ...OLIVE.typography.body,
            fontSize: 36,
            lineHeight: 1.65,
            color: "rgba(240,232,213,0.88)",
            opacity: bodyOpacity,
            marginBottom: 36,
          }}
        >
          에드워디안·빅토리안 무드를 현대적으로<br />재해석한 구조미. 퍼프 소매, 빈티지 레이스,<br />그리고 effortless한 우아함
        </p>

        {/* Divider */}
        <div
          style={{
            width: 48,
            height: 1,
            background: OLIVE.colors.warm,
            marginBottom: 28,
            opacity: ctaOpacity,
          }}
        />

        {/* CTA */}
        <p
          style={{
            ...OLIVE.typography.body,
            fontSize: 34,
            lineHeight: 1.6,
            color: "rgba(240,232,213,0.75)",
            opacity: ctaOpacity,
            fontStyle: "italic",
          }}
        >
          세 스타일 중 나에게 딱 맞는<br />웨딩 룩을 찾아보세요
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
        3 / 3
      </div>
    </AbsoluteFill>
  );
};
