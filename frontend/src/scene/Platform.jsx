import React from 'react';
import { Grid } from '@react-three/drei';

export default function Platform() {
  return (
    <group>
      {/* Base Solid Platform */}
      <mesh receiveShadow position={[0, -0.5, 0]}>
        <boxGeometry args={[100, 1, 100]} />
        <meshStandardMaterial color="#0c1526" roughness={0.8} metalness={0.2} />
      </mesh>

      {/* Decorative Outer Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[48, 50, 64]} />
        <meshBasicMaterial color="#00D4FF" transparent opacity={0.15} />
      </mesh>

      {/* Neon Grid Overlay */}
      <Grid 
        position={[0, 0.02, 0]} 
        args={[100, 100]} 
        cellSize={2} 
        cellThickness={1} 
        cellColor="#00D4FF" 
        sectionSize={10} 
        sectionThickness={1.5} 
        sectionColor="#8B5CF6" 
        fadeDistance={80} 
        fadeStrength={1}
      />

      {/* Pink Glowing Highways */}
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[100, 2]} />
        <meshBasicMaterial color="#FF3EBF" transparent opacity={0.3} />
      </mesh>
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
        <planeGeometry args={[100, 2]} />
        <meshBasicMaterial color="#00D4FF" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}
