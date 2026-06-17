import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bath, Bed, Home, MapPin, Square, Trees, X } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

const thumbs = [
  { label: 'Front', icon: Home, color: '#00b4ff' },
  { label: 'Living', icon: Square, color: '#a855f7' },
  { label: 'Garden', icon: Trees, color: '#00ff88' },
  { label: 'Suite', icon: Bed, color: '#f8b84e' },
];

const tags = [
  ['New Roof', 'text-neonBlue border-neonBlue/35 bg-neonBlue/10'],
  ['Freshly Painted', 'text-neonPurple border-neonPurple/35 bg-neonPurple/10'],
  ['New Appliances', 'text-neonGreen border-neonGreen/35 bg-neonGreen/10'],
  ['Corner Lot', 'text-amber-300 border-amber-300/35 bg-amber-300/10'],
  ['Updated Kitchen', 'text-neonBlue border-neonBlue/35 bg-neonBlue/10'],
  ['Hardwood Floors', 'text-neonPurple border-neonPurple/35 bg-neonPurple/10'],
  ['Central AC', 'text-neonGreen border-neonGreen/35 bg-neonGreen/10'],
];

const breakdown = [
  ['Location', 7200000, 72],
  ['Sqft', 13916000, 92],
  ['Beds', 5400000, 54],
  ['Baths', 1200000, 22],
];

function formatINR(value) {
  if (!Number.isFinite(value)) return 'Rs 0';
  if (value >= 10000000) return `Rs ${(value / 10000000).toFixed(2)}Cr`;
  return `Rs ${(value / 100000).toFixed(2)}L`;
}

function WireHouse() {
  return (
    <group position={[0, -0.55, 0]} rotation={[0, -0.55, 0]}>
      <mesh position={[0, 0.58, 0]}>
        <boxGeometry args={[2.2, 1.16, 1.85]} />
        <meshStandardMaterial color="#06101f" emissive="#00b4ff" emissiveIntensity={0.28} wireframe />
      </mesh>
      <mesh position={[0, 1.36, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[1.6, 1, 4]} />
        <meshStandardMaterial color="#00b4ff" emissive="#00b4ff" emissiveIntensity={0.32} wireframe />
      </mesh>
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[1.55, 1.55, 0.02, 48]} />
        <meshBasicMaterial color="#00b4ff" transparent opacity={0.18} />
      </mesh>
    </group>
  );
}

export default function PropertyModal({ isOpen, onClose, property }) {
  const [activeThumb, setActiveThumb] = useState(0);
  const details = property || {
    price: 28300000,
    pricePerSqft: 2888,
    address: '14 Indiranagar Cross, Bangalore, KA',
    beds: 3,
    baths: 1,
    sqft: 980,
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] grid place-items-center p-4">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={onClose}
            aria-label="Close property detail overlay"
          />

          <motion.article
            initial={{ opacity: 0, scale: 0.96, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 22 }}
            className="glass-panel relative max-h-[92vh] w-[min(860px,96vw)] overflow-y-auto rounded-xl p-5 custom-scrollbar"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-black/35 text-white transition hover:bg-white/10"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative grid h-56 place-items-center overflow-hidden rounded-lg border border-neonBlue/20 bg-[radial-gradient(circle_at_center,rgba(0,180,255,.18),transparent_55%),linear-gradient(135deg,rgba(0,180,255,.08),rgba(168,85,247,.08))]">
              <Canvas camera={{ position: [3.6, 2.6, 4.2], fov: 42 }}>
                <ambientLight intensity={0.6} />
                <directionalLight position={[5, 5, 5]} intensity={1.2} color="#00b4ff" />
                <WireHouse />
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.6} />
              </Canvas>
              <div className="absolute bottom-3 left-4 font-mono text-xs font-bold uppercase tracking-[0.18em] text-neonBlue">
                3D Model Preview - Click to rotate
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto py-4 custom-scrollbar">
              {thumbs.map((thumb, index) => {
                const Icon = thumb.icon;
                return (
                  <button
                    key={thumb.label}
                    onClick={() => setActiveThumb(index)}
                    className={`grid h-20 w-32 shrink-0 place-items-center rounded-lg border bg-gradient-to-br from-white/[.08] to-white/[.02] transition ${
                      activeThumb === index ? 'border-neonBlue shadow-[0_0_20px_rgba(0,180,255,.4)]' : 'border-white/10 hover:border-white/25'
                    }`}
                    title={thumb.label}
                  >
                    <Icon className="h-8 w-8" style={{ color: thumb.color }} />
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="font-mono text-4xl font-black text-neonBlue text-glow-blue">{formatINR(details.price)}</h2>
              <span className="font-mono text-sm text-textMuted">- Rs {details.pricePerSqft.toLocaleString('en-IN')}/sqft</span>
            </div>

            <div className="mt-2 flex items-center gap-2 text-sm text-slate-300">
              <MapPin className="h-4 w-4 text-neonBlue" />
              {details.address}
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                ['Beds', details.beds, Bed, 'text-neonBlue'],
                ['Baths', details.baths, Bath, 'text-neonPurple'],
                ['Sqft', details.sqft, Square, 'text-neonGreen'],
              ].map(([label, value, Icon, color]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/[.04] p-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <Icon className={`h-4 w-4 ${color}`} />
                    <strong className="font-mono text-2xl text-white">{value}</strong>
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-textMuted">{label}</div>
                </div>
              ))}
            </div>

            <section className="mt-5">
              <h3 className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-textMuted">About</h3>
              <div className="flex flex-wrap gap-2">
                {tags.map(([label, className]) => (
                  <span key={label} className={`rounded-full border px-3 py-1.5 text-xs font-bold ${className}`}>{label}</span>
                ))}
              </div>
            </section>

            <section className="mt-5">
              <h3 className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-textMuted">Regression Prediction Breakdown</h3>
              <div className="grid gap-3 md:grid-cols-2">
                {breakdown.map(([label, value, width]) => (
                  <div key={label}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="text-slate-200">{label}</span>
                      <span className="font-mono text-textMuted">{formatINR(value)}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <span className="block h-full rounded-full bg-gradient-to-r from-neonBlue to-neonPurple shadow-[0_0_16px_rgba(0,180,255,.42)]" style={{ width: `${width}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <footer className="mt-6 flex justify-end gap-3">
              <button onClick={onClose} className="rounded-md border border-white/10 px-5 py-3 font-semibold text-white transition hover:bg-white/5">
                Cancel
              </button>
              <button className="rounded-md bg-gradient-to-r from-neonBlue to-neonPurple px-5 py-3 font-bold text-white shadow-[0_0_24px_rgba(0,180,255,.28)] transition hover:-translate-y-0.5">
                Create Dashboard
              </button>
            </footer>
          </motion.article>
        </div>
      )}
    </AnimatePresence>
  );
}
