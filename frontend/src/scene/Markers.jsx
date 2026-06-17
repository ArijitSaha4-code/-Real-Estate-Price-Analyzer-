import React, { useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { MapPin, X } from 'lucide-react';

function Marker({ position, data }) {
  const [open, setOpen] = useState(false);
  const meshRef = useRef();

  useFrame((state) => {
    // Floating animation
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.5;
    }
  });

  return (
    <group position={position} ref={meshRef}>
      {/* 3D Pin */}
      <mesh 
        onClick={(e) => { e.stopPropagation(); setOpen(true); }}
        onPointerOver={() => document.body.style.cursor = 'pointer'}
        onPointerOut={() => document.body.style.cursor = 'auto'}
      >
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#FF3EBF" emissive="#FF3EBF" emissiveIntensity={2} />
      </mesh>

      {/* HTML Overlay Card */}
      {open && (
        <Html center position={[0, 3, 0]} zIndexRange={[100, 0]}>
          <div className="glass-panel w-64 p-4 rounded-xl shadow-2xl relative animate-fade-in-up text-left">
            <button 
              onClick={(e) => { e.stopPropagation(); setOpen(false); }}
              className="absolute top-2 right-2 text-text-muted hover:text-white"
            >
              <X size={16} />
            </button>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="text-accent" size={16} />
              <h4 className="font-bold text-text-main text-sm">{data.name}</h4>
            </div>
            <div className="text-xs text-text-muted mb-3">{data.location}</div>
            
            <div className="grid grid-cols-2 gap-2 text-xs mb-3">
              <div className="bg-white/5 rounded p-2">
                <div className="text-text-muted mb-1 uppercase tracking-wider text-[9px]">Price</div>
                <div className="font-bold text-primary">{data.price}</div>
              </div>
              <div className="bg-white/5 rounded p-2">
                <div className="text-text-muted mb-1 uppercase tracking-wider text-[9px]">Confidence</div>
                <div className="font-bold text-accent">{data.confidence}</div>
              </div>
            </div>

            <div className="flex justify-between text-[10px] text-text-muted border-t border-white/10 pt-2">
              <span>{data.area} sqft</span>
              <span>{data.beds} Bed • {data.baths} Bath</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

export default function Markers() {
  const markerData = [
    { position: [10, 15, -15], data: { name: 'Skyline Penthouse', location: 'Downtown Sector', price: '₹ 4.2 Cr', confidence: '98%', area: 3200, beds: 4, baths: 4 } },
    { position: [-20, 10, 10], data: { name: 'Tech Park Hub', location: 'IT Corridor', price: '₹ 1.8 Cr', confidence: '92%', area: 1500, beds: 3, baths: 2 } },
    { position: [25, 8, 20], data: { name: 'Lakeview Villas', location: 'Residential Zone', price: '₹ 2.5 Cr', confidence: '89%', area: 2400, beds: 4, baths: 3 } },
  ];

  return (
    <group>
      {markerData.map((m, i) => (
        <Marker key={i} position={m.position} data={m.data} />
      ))}
    </group>
  );
}
