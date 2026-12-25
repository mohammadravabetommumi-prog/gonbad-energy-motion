import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CityGuide } from "../characters/CityGuide";
import { QabusTower } from "./QabusTower";

const EnergyStream: React.FC<{index:number}> = ({index}) => {
  const frame=useCurrentFrame();
  const angle=frame*0.012+index*Math.PI/5;
  const radius=1.65+Math.sin(frame/18+index)*0.16;
  return <mesh position={[Math.cos(angle)*radius,Math.sin(angle)*radius,0]} scale={0.035+0.02*Math.sin(frame/9+index)}>
    <sphereGeometry args={[1,12,12]}/>
    <meshBasicMaterial color={index%2?"#55C8E8":"#E8B95B"}/>
  </mesh>;
};

export const EnergyHeroScene: React.FC<{mode:"tower"|"character";speaking?:boolean}> = ({mode,speaking=false}) => {
  const frame=useCurrentFrame();
  const {width,height}=useVideoConfig();
  const cameraY=interpolate(frame,[0,1650],[0.12,-0.08]);
  return <ThreeCanvas width={width} height={height} camera={{position:[0,cameraY,mode==="tower"?9:7],fov:36}} gl={{alpha:true,antialias:true}} style={{backgroundColor:"transparent"}}>
    <ambientLight intensity={0.65}/>
    <directionalLight position={[4,7,5]} intensity={2.2} color="#FFE2B0" castShadow/>
    <pointLight position={[-4,2,3]} intensity={22} color="#3AADE0"/>
    <pointLight position={[3,-1,-2]} intensity={18} color="#E8B95B"/>
    <group position={[0,mode==="tower"?-0.1:-1.2,0]} scale={mode==="tower"?1.05:0.9}>
      {mode==="tower"?<QabusTower/>:<CityGuide speaking={speaking}/>}
      {Array.from({length:10},(_,i)=><EnergyStream key={i} index={i}/>)}
    </group>
  </ThreeCanvas>;
};
