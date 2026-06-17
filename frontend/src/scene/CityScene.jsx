import React, { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, PerformanceMonitor, BakeShadows, Environment } from '@react-three/drei';
import Platform from './Platform';
import Buildings from './Buildings';
import Markers from './Markers';
import Effects from './Effects';

export default function CityScene() {
  const [dpr, setDpr] = useState(1.5); // Dynamic resolution for FPS optimization

  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        shadows
        dpr={dpr}
        gl={{ antialias: false, powerPreference: "high-performance", alpha: false }}
        camera={{ position: [40, 35, 40], fov: 40 }}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} />
        <color attach="background" args={['#03050c']} />
        
        {/* Fog for depth */}
        <fog attach="fog" args={['#03050c', 50, 150]} />

        {/* Ambient & Directional Lighting */}
        <ambientLight intensity={0.4} color="#8B5CF6" />
        <directionalLight 
          position={[50, 100, -50]} 
          intensity={1.2} 
          color="#00D4FF" 
          castShadow 
          shadow-mapSize={[1024, 1024]}
          shadow-camera-far={200}
          shadow-camera-left={-50}
          shadow-camera-right={50}
          shadow-camera-top={50}
          shadow-camera-bottom={-50}
        />
        <pointLight position={[-30, 20, 30]} intensity={1.5} color="#FF3EBF" distance={100} />

        <Suspense fallback={null}>
          <group position={[0, -5, 0]}>
            <Platform />
            <Buildings />
            <Markers />
          </group>
          <Effects />
          <Environment preset="city" />
          <BakeShadows />
        </Suspense>

        <OrbitControls 
          makeDefault 
          autoRotate 
          autoRotateSpeed={0.5} 
          enablePan={false}
          maxPolarAngle={Math.PI / 2.2} // Prevent looking from below
          minDistance={30}
          maxDistance={100}
        />
      </Canvas>

      {/* Map Overlay Labels (2D DOM elements floating over 3D) */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-8">
        <div className="self-end text-right">
          <div className="text-white/40 text-xs tracking-widest font-mono">SECTOR 04</div>
          <div className="text-primary font-bold tracking-widest">DOWNTOWN CORRIDOR</div>
        </div>
      </div>
    </div>
  );
}
