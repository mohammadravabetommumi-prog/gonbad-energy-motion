import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { EnergyHeroScene } from "../three/EnergyHeroScene";

const scenes = [
  { start: 0, end: 210, title: "شهر، در آستانه یک انتخاب", sub: "گنبدکاووس؛ خانه ما، آینده ما", tag: "۰۱ / انتخاب" },
  { start: 210, end: 480, title: "مصرف بی‌رویه، هدررفت منابع", sub: "انرژی ارزشمند است؛ بیهوده هدرش ندهیم", tag: "۰۲ / آگاهی" },
  { start: 480, end: 810, title: "یک انتخاب می‌تواند همه‌چیز را تغییر دهد", sub: "خاموشیِ چراغ اضافی، آغاز یک رفتار هوشمندانه است", tag: "۰۳ / تغییر" },
  { start: 810, end: 1290, title: "از یک خانه تا یک شهر", sub: "مدیریت مصرف، مسئولیت مشترک همه ماست", tag: "۰۴ / همراهی" },
  { start: 1290, end: 1650, title: "آینده روشن، با مصرف درست", sub: "روابط عمومی و امور بین‌الملل شهرداری و شورای اسلامی شهر گنبدکاووس", tag: "یک انتخاب، یک آینده" },
];

export const EnergyCampaign: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = scenes.find((s) => frame >= s.start && frame < s.end) ?? scenes[4];
  const local = frame - scene.start;
  const titleOpacity = interpolate(local, [8, 34, scene.end - scene.start - 25, scene.end - scene.start], [0, 1, 1, 0], { extrapolateRight: "clamp" });
  const isTower = frame >= 1290;
  const isCharacter = frame >= 210 && frame < 810;
  const cameraDrift = Math.sin(frame / 54) * 18;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, #173451 0%, #09182B 42%, #030811 100%)", color: "#F7F2E8", fontFamily: "Vazirmatn, sans-serif", overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: 0.2, backgroundImage: "linear-gradient(rgba(84,200,232,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(84,200,232,.08) 1px, transparent 1px)", backgroundSize: "72px 72px", transform: `perspective(900px) rotateX(62deg) translateY(${cameraDrift}px) scale(1.7)`, transformOrigin: "50% 65%" }} />
      <AbsoluteFill style={{ opacity: isTower ? 0.92 : isCharacter ? 0.76 : 0.35, transform: `scale(${isTower ? 1.03 : 0.94}) translateY(${isTower ? -25 : 15}px)` }}>
        <EnergyHeroScene mode={isTower ? "tower" : "character"} speaking={isCharacter} />
      </AbsoluteFill>
      {Array.from({ length: 36 }, (_, i) => {
        const x = (i * 83 + 19) % 1080;
        const y = (i * 137 + frame * (0.25 + (i % 4) * 0.08)) % 1920;
        const c = i % 3 === 0 ? "#E8B95B" : "#54C8E8";
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: i % 7 === 0 ? 5 : 2, height: i % 7 === 0 ? 5 : 2, borderRadius: 99, background: c, opacity: 0.5 + Math.sin(frame / 13 + i) * 0.2, boxShadow: `0 0 16px ${c}` }} />;
      })}
      <div style={{ position: "absolute", top: 165, left: 90, right: 90, textAlign: "right", color: "#E8B95B", fontSize: 24, letterSpacing: 2, opacity: titleOpacity }}>{scene.tag}</div>
      <div style={{ position: "absolute", left: 92, right: 92, bottom: 265, textAlign: "center", opacity: titleOpacity, transform: `translateY(${(1 - titleOpacity) * 30}px)`, textShadow: "0 5px 35px rgba(0,0,0,.7)" }}>
        <div style={{ fontSize: isTower ? 67 : 53, lineHeight: 1.55, fontWeight: 800 }}>{scene.title}</div>
        <div style={{ marginTop: 22, fontSize: 25, lineHeight: 1.8, color: "#D4E1EA" }}>{scene.sub}</div>
      </div>
      <div style={{ position: "absolute", bottom: 115, left: 90, right: 90, height: 3, background: "rgba(255,255,255,.12)" }}>
        <div style={{ width: `${(frame / 1650) * 100}%`, height: "100%", background: "linear-gradient(90deg,#54C8E8,#E8B95B)", boxShadow: "0 0 16px rgba(84,200,232,.5)" }} />
      </div>
      <div style={{ position: "absolute", bottom: 55, left: 90, right: 90, textAlign: "center", fontSize: 18, color: "rgba(255,255,255,.55)" }}>یک انتخاب، یک آینده</div>
    </AbsoluteFill>
  );
};
