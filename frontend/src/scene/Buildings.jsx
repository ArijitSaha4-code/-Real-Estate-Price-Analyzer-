import React, { useMemo, useState } from 'react';
import { Edges } from '@react-three/drei';
import { useSpring, a } from '@react-spring/three';

function Building({ position, size }) {
  const [hovered, setHovered] = useState(false);
  const { scale, color } = useSpring({
    scale: hovered ? [1, 1.1, 1] : [1, 1, 1],
    color: hovered ? '#8B5CF6' : '#0c1526',
    config: { mass: 1, tension: 280, friction: 60 }
  });

  return (
    <a.mesh 
      position={position} 
      scale={scale} 
      castShadow 
      receiveShadow
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
    >
      <boxGeometry args={size} />
      <a.meshStandardMaterial color={color} roughness={0.2} metalness={0.8} envMapIntensity={1} />
      {/* Neon Edges */}
      <Edges scale={1.001} threshold={15} color={hovered ? '#FF3EBF' : '#00D4FF'} />
    </a.mesh>
  );
}

export default function Buildings() {
  // Generate random buildings
  const buildings = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 80; i++) {
      const x = (Math.random() - 0.5) * 80;
      const z = (Math.random() - 0.5) * 80;
      
      // Leave space for the cross highways
      if (Math.abs(x) < 4 || Math.abs(z) < 4) continue;

      const width = 2 + Math.random() * 4;
      const depth = 2 + Math.random() * 4;
      const height = 2 + Math.random() * (Math.abs(x) + Math.abs(z) < 30 ? 20 : 8); // Taller in center

      arr.push({
        id: i,
        position: [x, height / 2, z],
        size: [width, height, depth]
      });
    }
    return arr;
  }, []);

  return (
    <group>
      {buildings.map(b => (
        <Building key={b.id} position={b.position} size={b.size} />
      ))}
    </group>
  );
}
