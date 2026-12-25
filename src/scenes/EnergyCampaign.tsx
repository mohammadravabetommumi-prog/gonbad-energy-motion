import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const navy = "#071426";
const gold = "#E8B95B";
const cyan = "#54C8E8";

const scenes = [
  { start: 0, end: 210, title: "شهر، در آستانه یک انتخاب", sub: "گنبدکاووس؛ خانه ما، آینده ما", tag: "۰۱ / انتخاب" },
  { start: 210, end: 480, title: "مصرف بی‌رویه، هدررفت منابع", sub: "انرژی ارزشمند است؛ بیهوده هدرش ندهیم", tag: "۰۲ / آگاهی" },
  { start: 480, end: 810, title: "یک انتخاب می‌تواند همه‌چیز را تغییر دهد", sub: "خاموشیِ چراغ اضافی، آغاز یک رفتار هوشمندانه است", tag: "۰۳ / تغییر" },
  { start: 810, end: 1290, title: "از یک خانه تا یک شهر", sub: "مدیریت مصرف، مسئولیت مشترک همه ماست", tag: "۰۴ / همراهی" },
  { start: 1290, end: 1650, title: "آینده روشن، با مصرف درست", sub: "روابط عمومی و امور بین‌الملل شهرداری و شورای اسلامی شهر گنبدکاووس", tag: "یک انتخاب، یک آینده" },
];

export const EnergyCampaign: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = scenes.find((s) => frame >= s.start && frame < s.end) ?? scenes[4];
  const local = frame - scene.start;
  const progress = interpolate(local, [0, 40], [0, 1], { extrapolateRight: "clamp" });
  const drift = Math.sin(frame / 53) * 22;
  const pulse = 0.45 + Math.sin(frame / 13) * 0.12;
  const finalScene = frame >= 1290;
  const titleOpacity = interpolate(local, [8, 34, scene.end - scene.start - 25, scene.end - scene.start], [0, 1, 1, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, #173451 0%, #09182B 42%, #030811 100%)", color: "#F7F2E8", fontFamily: "Vazirmatn, sans-serif", overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: 0.28, backgroundImage: "linear-gradient(rgba(84,200,232,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(84,200,232,.08) 1px, transparent 1px)", backgroundSize: "72px 72px", transform: `perspective(900px) rotateX(62deg) translateY(${drift}px) scale(1.7)`, transformOrigin: "50% 65%" }} />
      {Array.from({ length: 42 }, (_, i) => {
        const x = (i * 83 + 19) % 1080;
        const y = (i * 137 + frame * (0.25 + (i % 4) * 0.08)) % 1920;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: i % 7 === 0 ? 5 : 2, height: i % 7 === 0 ? 5 : 2, borderRadius: 99, background: i % 3 === 0 ? gold : cyan, opacity: pulse, boxShadow: `0 0 16px ${i % 3 === 0 ? gold : cyan}` }} />;
      })}
      <div style={{ position: "absolute", width: 820, height: 820, border: "1px solid rgba(84,200,232,.22)", borderRadius: "50%", left: 130, top: 430, transform: `scale(${0.88 + progress * 0.12}) rotate(${frame * 0.04}deg)`, boxShadow: "0 0 90px rgba(49,160,211,.13), inset 0 0 80px rgba(49,160,211,.08)" }} />
      <div style={{ position: "absolute", width: 600, height: 600, border: "1px solid rgba(232,185,91,.28)", borderRadius: "50%", left: 240, top: 540, transform: `rotate(${-frame * 0.07}deg)` }} />
      {finalScene ? (
        <div style={{ position: "absolute", left: 330, top: 330, width: 420, height: 650, display: "flex", justifyContent: "center", alignItems: "center", opacity: 0.9 }}>
          <div style={{ width: 180, height: 520, background: "linear-gradient(90deg,#6E4B2D,#D5A76A 48%,#805A35)", clipPath: "polygon(42% 0,58% 0,100% 100%,0 100%)", filter: "drop-shadow(0 0 35px rgba(232,185,91,.25))" }} />
          <div style={{ position: "absolute", top: -50, width: 70, height: 100, background: "linear-gradient(90deg,#8C6844,#E7C28A,#8C6844)", clipPath: "polygon(50% 0,100% 100%,0 100%)" }} />
        </div>
      ) : (
        <div style={{ position: "absolute", top: 520, left: 130, width: 820, height: 720, borderRadius: 28, border: "1px solid rgba(255,255,255,.13)", background: "linear-gradient(145deg,rgba(30,65,88,.8),rgba(4,13,26,.86))", boxShadow: "0 40px 120px rgba(0,0,0,.4)", transform: `translateY(${drift * 0.3}px)` }}>
          <div style={{ position: "absolute", left: 60, right: 60, top: 100, height: 2, background: `linear-gradient(90deg,transparent,${cyan},transparent)`, opacity: pulse }} />
          <div style={{ position: "absolute", left: 90, top: 180, width: 250, height: 350, borderRadius: 14, background: "linear-gradient(145deg,#244C63,#0B1C2C)", border: "1px solid rgba(84,200,232,.3)" }} />
          <div style={{ position: "absolute", right: 90, top: 180, width: 250, height: 350, borderRadius: 14, background: "linear-gradient(145deg,#263B4B,#101D2A)", border: "1px solid rgba(232,185,91,.25)" }} />
          <div style={{ position: "absolute", left: 145, top: 250, width: 140, height: 210, background: "linear-gradient(180deg,#E8C47A,#8D5A2D)", opacity: frame > 480 ? 0.12 : 0.85, filter: "blur(2px)" }} />
          <div style={{ position: "absolute", right: 145, top: 250, width: 140, height: 210, background: "linear-gradient(180deg,#72D7F2,#1A5E8B)", opacity: 0.55 }} />
          <div style={{ position: "absolute", left: 360, top: 570, width: 100, height: 4, background: gold, boxShadow: `0 0 24px ${gold}`, transform: `scaleX(${0.3 + pulse})` }} />
        </div>
      )}
      <div style={{ position: "absolute", top: 170, left: 90, right: 90, textAlign: "right", color: gold, fontSize: 24, letterSpacing: 4, opacity: titleOpacity }}>{scene.tag}</div>
      <div style={{ position: "absolute", left: 100, right: 100, bottom: 300, textAlign: "center", opacity: titleOpacity, transform: `translateY(${(1 - titleOpacity) * 30}px)` }}>
        <div style={{ fontSize: finalScene ? 70 : 56, lineHeight: 1.55, fontWeight: 800, textShadow: "0 5px 35px rgba(0,0,0,.55)" }}>{scene.title}</div>
        <div style={{ marginTop: 26, fontSize: 27, lineHeight: 1.8, color: "#D4E1EA" }}>{scene.sub}</div>
      </div>
      <div style={{ position: "absolute", bottom: 115, left: 90, right: 90, height: 3, background: "rgba(255,255,255,.12)" }}>
        <div style={{ width: `${(frame / 1650) * 100}%`, height: "100%", background: `linear-gradient(90deg,${cyan},${gold})`, boxShadow: "0 0 16px rgba(84,200,232,.5)" }} />
      </div>
      <div style={{ position: "absolute", bottom: 55, left: 90, right: 90, textAlign: "center", fontSize: 18, color: "rgba(255,255,255,.55)" }}>یک انتخاب، یک آینده</div>
    </AbsoluteFill>
  );
};
