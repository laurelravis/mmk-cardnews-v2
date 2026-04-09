import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { OLIVE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card02: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const BODY2_IN = 36;
  const FADE_OUT = 15;

  const imgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [20, 0], { extrapolateRight: "clamp" });
  const body1Opacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const body2Opacity = interpolate(frame, [BODY2_IN, BODY2_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", opacity: fadeOut }}>
      {/* Image zone — top 55% */}
      <div style={{ width: "100%", height: "55%", overflow: "hidden", position: "relative" }}>
        <Img
          src={staticFile("card-02.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: imgOpacity }}
        />
        {/* Subtle overlay on image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(64,48,32,0.05) 0%, rgba(64,48,32,0.3) 100%)",
          }}
        />
      </div>

      {/* Text zone — bottom 45% */}
      <div
        style={{
          width: "100%",
          flex: 1,
          background: OLIVE.colors.background,
          padding: "48px 72px 88px 72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* TOP 1 */}
        <div style={{ marginBottom: 32, opacity: titleOpacity, transform: `translateY(${titleY}px)` }}>
          <div
            style={{
              fontSize: 28,
              letterSpacing: "0.14em",
              color: OLIVE.colors.rust,
              marginBottom: 10,
              fontFamily: "'Noto Sans KR', sans-serif",
              fontWeight: 400,
            }}
          >
            TOP 1
          </div>
          <h2
            style={{
              ...OLIVE.typography.headline,
              fontSize: 52,
              lineHeight: 1.2,
              color: OLIVE.colors.primary,
              marginBottom: 12,
            }}
          >
            코르셋 엘레강스
          </h2>
          <p
            style={{
              ...OLIVE.typography.body,
              fontSize: 34,
              lineHeight: 1.6,
              color: "#5A4A3A",
              opacity: body1Opacity,
            }}
          >
            드롭 웨이스트 코르셋이 만드는<br />완벽한 실루엣. 타이트한 상체와<br />흘러내리는 스커트의 아름다운 대비
          </p>
        </div>

        {/* Divider */}
        <div
          style={{
            width: 48,
            height: 1,
            background: OLIVE.colors.warm,
            marginBottom: 28,
            opacity: body2Opacity,
          }}
        />

        {/* TOP 2 */}
        <div style={{ opacity: body2Opacity }}>
          <div
            style={{
              fontSize: 28,
              letterSpacing: "0.14em",
              color: OLIVE.colors.rust,
              marginBottom: 10,
              fontFamily: "'Noto Sans KR', sans-serif",
              fontWeight: 400,
            }}
          >
            TOP 2
          </div>
          <h2
            style={{
              ...OLIVE.typography.headline,
              fontSize: 52,
              lineHeight: 1.2,
              color: OLIVE.colors.primary,
              marginBottom: 10,
            }}
          >
            플로럴 판타지
          </h2>
          <p
            style={{
              ...OLIVE.typography.body,
              fontSize: 34,
              lineHeight: 1.6,
              color: "#5A4A3A",
            }}
          >
            드레스 위에 피어난 예술.<br />3D 플로럴과 섬세한 자수가<br />만들어내는 낭만
          </p>
        </div>

        {/* Page number */}
        <div
          style={{
            position: "absolute",
            bottom: 32,
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: 28,
            fontWeight: 300,
            letterSpacing: 3,
            color: "rgba(139,123,107,0.4)",
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          2 / 3
        </div>
      </div>
    </AbsoluteFill>
  );
};
