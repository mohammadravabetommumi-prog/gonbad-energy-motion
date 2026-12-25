import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export type Viseme = "rest" | "A" | "E" | "O" | "M";
export const getViseme = (frame: number, cues: Array<{from:number;to:number;shape:Viseme}>): Viseme =>
  cues.find((cue) => frame >= cue.from && frame < cue.to)?.shape ?? "rest";

export const CityGuide: React.FC<{speaking?: boolean; accent?: string}> = ({speaking = false, accent = "#E8B95B"}) => {
  const frame = useCurrentFrame();
  const blink = frame % 113 < 5 ? interpolate(frame % 113, [0,2,5], [1,0.08,1]) : 1;
  const mouth = speaking ? 0.12 + Math.abs(Math.sin(frame * 0.62)) * 0.48 : 0.12;
  const bob = Math.sin(frame / 13) * 3;
  return <group position={[0,bob,0]}>
    <mesh position={[0,1.35,0]} castShadow><capsuleGeometry args={[0.52,0.75,8,18]}/><meshStandardMaterial color="#14284B" roughness={0.78}/></mesh>
    <mesh position={[0,2.25,0]} castShadow><sphereGeometry args={[0.56,40,32]}/><meshStandardMaterial color="#F4EBDD" roughness={0.82}/></mesh>
    <mesh position={[0,2.66,0.02]}><sphereGeometry args={[0.57,32,12,0,Math.PI*2,0,Math.PI*0.42]}/><meshStandardMaterial color="#172238" roughness={0.9}/></mesh>
    <mesh position={[-0.22,2.3,0.49]} scale={[0.12,0.12,0.05]}><sphereGeometry args={[1,20,16]}/><meshStandardMaterial color="#2B241F"/></mesh>
    <mesh position={[0.22,2.3,0.49]} scale={[0.12,0.12,0.05]}><sphereGeometry args={[1,20,16]}/><meshStandardMaterial color="#2B241F"/></mesh>
    <mesh position={[-0.22,2.31,0.535]} scale={[0.09,0.09,0.025]}><sphereGeometry args={[1,16,12]}/><meshStandardMaterial color="#FFFFFF"/></mesh>
    <mesh position={[0.22,2.31,0.535]} scale={[0.09,0.09,0.025]}><sphereGeometry args={[1,16,12]}/><meshStandardMaterial color="#FFFFFF"/></mesh>
    <mesh position={[-0.22,2.3,0.55]} scale={[0.105,0.105*blink,0.025]}><sphereGeometry args={[1,16,12]}/><meshStandardMaterial color="#38251C"/></mesh>
    <mesh position={[0.22,2.3,0.55]} scale={[0.105,0.105*blink,0.025]}><sphereGeometry args={[1,16,12]}/><meshStandardMaterial color="#38251C"/></mesh>
    <mesh position={[0,2.12,0.54]} scale={[0.055,0.11,0.05]}><sphereGeometry args={[1,16,12]}/><meshStandardMaterial color="#D99B72"/></mesh>
    <mesh position={[0,1.98,0.54]} scale={[0.16,mouth,0.045]}><sphereGeometry args={[1,20,12]}/><meshStandardMaterial color="#542C2A"/></mesh>
    <mesh position={[0,1.91,0.57]} scale={[0.13,0.035,0.02]}><sphereGeometry args={[1,16,12]}/><meshStandardMaterial color="#F2D8CA"/></mesh>
    <mesh position={[0,1.65,0.48]}><boxGeometry args={[0.42,0.12,0.035]}/><meshStandardMaterial color={accent} metalness={0.45}/></mesh>
    <mesh position={[-0.78,1.35,0]} rotation={[0,0,-0.28]}><capsuleGeometry args={[0.12,0.72,6,12]}/><meshStandardMaterial color="#F4EBDD"/></mesh>
    <mesh position={[0.78,1.35,0]} rotation={[0,0,0.28]}><capsuleGeometry args={[0.12,0.72,6,12]}/><meshStandardMaterial color="#F4EBDD"/></mesh>
  </group>;
};
