import React from "react";
import { useCurrentFrame } from "remotion";

const BrickBands: React.FC = () => <group>{Array.from({length:13},(_,i)=><mesh key={i} position={[0,-1.7+i*0.27,0]}><torusGeometry args={[0.9-i*0.025,0.018,5,10]}/><meshStandardMaterial color={i%2?"#A87545":"#D7B17A"} roughness={0.82}/></mesh>)}</group>;

export const QabusTower: React.FC = () => {
  const frame=useCurrentFrame();
  return <group rotation={[0,frame*0.002,0]} position={[0,-0.3,0]}>
    <mesh position={[0,-1.35,0]} castShadow receiveShadow><cylinderGeometry args={[0.96,1.16,3.8,10,1,false]}/><meshStandardMaterial color="#B98755" roughness={0.86} bumpScale={0.025}/></mesh>
    <mesh position={[0,0.68,0]} castShadow><coneGeometry args={[0.91,1.7,10,1]}/><meshStandardMaterial color="#9B7048" roughness={0.82}/></mesh>
    <mesh position={[0,-3.3,0]}><cylinderGeometry args={[1.3,1.42,0.22,10]}/><meshStandardMaterial color="#806044"/></mesh>
    <BrickBands/>
    {Array.from({length:10},(_,i)=><mesh key={i} position={[Math.sin(i*Math.PI/5)*0.98,-1.25,Math.cos(i*Math.PI/5)*0.98]} rotation={[0,i*Math.PI/5,0]}><boxGeometry args={[0.1,2.8,0.06]}/><meshStandardMaterial color="#D6B181" roughness={0.8}/></mesh>)}
  </group>;
};
