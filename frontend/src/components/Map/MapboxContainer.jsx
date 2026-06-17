import { useEffect, useRef, useState } from 'react';
import Map, { NavigationControl, Marker, Layer } from 'react-map-gl/mapbox';
import 'mapbox-gl/dist/mapbox-gl.css';
import { useMapStore } from '../../store/useMapStore';
import { motion, AnimatePresence } from 'framer-motion';

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || '';

// 3D Building layer
const buildingLayer = {
  id: '3d-buildings',
  source: 'composite',
  'source-layer': 'building',
  filter: ['==', 'extrude', 'true'],
  type: 'fill-extrusion',
  minzoom: 14,
  paint: {
    'fill-extrusion-color': [
      'interpolate', ['linear'], ['zoom'],
      15, '#1a1a2e',
      17, '#16213e',
      20, '#0f3460'
    ],
    'fill-extrusion-height': [
      'interpolate', ['linear'], ['zoom'],
      14, 0, 14.05, ['get', 'height']
    ],
    'fill-extrusion-base': [
      'interpolate', ['linear'], ['zoom'],
      14, 0, 14.05, ['get', 'min_height']
    ],
    'fill-extrusion-opacity': 0.75,
  }
};

const MARKER_CONFIGS = {
  property: { color: '#8b5cf6', size: 28, pulseColor: 'rgba(139,92,246,0.4)' },
  cluster:  { color: '#3b82f6', size: 20, pulseColor: 'rgba(59,130,246,0.35)' },
  amenity:  { color: '#06b6d4', size: 18, pulseColor: 'rgba(6,182,212,0.35)' },
  result:   { color: '#10b981', size: 32, pulseColor: 'rgba(16,185,129,0.45)' },
};

function PulsingMarker({ type = 'property', label, delay = 0, markerColor }) {
  const cfg = MARKER_CONFIGS[type] || MARKER_CONFIGS.property;
  const color = markerColor || cfg.color;
  const pulseColor = markerColor ? `${markerColor}55` : cfg.pulseColor;
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0, opacity: 0, y: -15 }}
      transition={{ delay, duration: 0.5, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.25 }}
      className="relative flex flex-col items-center cursor-pointer group"
      style={{ zIndex: type === 'property' ? 30 : 20 }}
    >
      {/* Expanding ring */}
      <motion.div
        className="absolute rounded-full"
        style={{ background: pulseColor, width: cfg.size, height: cfg.size }}
        animate={{ scale: [1, 2.2], opacity: [0.5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
      />
      {/* Second ring */}
      <motion.div
        className="absolute rounded-full"
        style={{ background: pulseColor, width: cfg.size, height: cfg.size }}
        animate={{ scale: [1, 1.8], opacity: [0.3, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 0.5 }}
      />
      {/* Core pin */}
      <div
        className="relative rounded-full border-2 border-white/20 flex items-center justify-center shadow-lg z-10"
        style={{
          width: cfg.size,
          height: cfg.size,
          background: `radial-gradient(circle at 35% 35%, ${color}ee, ${color}99)`,
          boxShadow: `0 0 20px ${color}66, 0 4px 12px rgba(0,0,0,0.5)`,
        }}
      >
        <div className="w-2 h-2 rounded-full bg-white/90" />
      </div>
      {/* Needle */}
      <div
        className="w-0.5 h-3 -mt-0.5 z-10"
        style={{ background: `linear-gradient(to bottom, ${color}, transparent)` }}
      />
      {/* Tooltip */}
      {label && (
        <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-30">
          <div className="glass-panel px-3 py-1.5 text-xs font-semibold whitespace-nowrap" style={{ borderRadius: 10 }}>
            {label}
          </div>
        </div>
      )}
    </motion.div>
  );
}

export const MapboxContainer = ({ predictionResult }) => {
  const mapRef = useRef(null);
  const idleRef = useRef(null);
  const orbitRef = useRef(null);
  const animatingRef = useRef(false);
  const [mapLoaded, setMapLoaded] = useState(false);

  const {
    viewState, setViewState,
    markers, addMarker, clearMarkers,
    selectedCity, selectedLocation,
    getCoordsForLocation, getRealCoordsForLocation, getCityCenter,
    cityChangeTrigger,
    setMapRef,
  } = useMapStore();

  const stopOrbit = () => {
    if (idleRef.current) clearTimeout(idleRef.current);
    if (orbitRef.current) clearInterval(orbitRef.current);
  };

  const startIdleOrbit = () => {
    stopOrbit();
    idleRef.current = setTimeout(() => {
      if (!mapRef.current || animatingRef.current) return;
      let bearing = mapRef.current.getBearing();
      orbitRef.current = setInterval(() => {
        if (!mapRef.current || animatingRef.current) return;
        bearing += 3;
        mapRef.current.easeTo({ bearing, duration: 10000 });
      }, 10000);
    }, 12000);
  };

  useEffect(() => {
    startIdleOrbit();
    return () => stopOrbit();
  }, []);

  // Register map instance in store for external access
  const handleMapLoad = () => {
    setMapLoaded(true);
    if (mapRef.current) setMapRef(mapRef.current);
  };

  // ── City change → cinematic flyTo ─────────────────────────────────────────
  useEffect(() => {
    if (!mapRef.current || !selectedCity || !mapLoaded || cityChangeTrigger === 0) return;

    animatingRef.current = true;
    stopOrbit();
    clearMarkers();

    const city = selectedCity;
    const loc = selectedLocation || city;
    const coords = selectedLocation
      ? getCoordsForLocation(loc, city)
      : getCityCenter(city);

    const map = mapRef.current;

    // Step 1: Zoom out from current position
    map.easeTo({ zoom: Math.max(4, map.getZoom() - 2), duration: 600, easing: t => t });

    // Step 2-5: Fly to destination
    setTimeout(() => {
      map.flyTo({
        center: [coords.lng, coords.lat],
        zoom: selectedLocation ? 14.5 : 12.5,
        pitch: 60,
        bearing: -15,
        duration: 3500,
        essential: true,
        easing: t => t < 0.5 ? 2*t*t : -1+(4-2*t)*t, // ease-in-out
      });
    }, 700);

    // Step 6-10: After arrival, spawn markers sequentially
    setTimeout(() => {
      // Main marker
      addMarker({ id: 'main', type: 'property', lat: coords.lat, lng: coords.lng, label: loc });

      // Cluster markers (nearby properties)
      const clusterOffsets = [
        [0.006, 0.004], [-0.005, 0.007], [0.008, -0.003],
        [-0.007, -0.005], [0.003, 0.009]
      ];
      clusterOffsets.forEach(([dLat, dLng], i) => {
        setTimeout(() => {
          addMarker({
            id: `cluster-${i}`,
            type: 'cluster',
            lat: coords.lat + dLat,
            lng: coords.lng + dLng,
            label: '',
          });
        }, i * 150 + 100);
      });

      animatingRef.current = false;
      startIdleOrbit();
    }, 4300);

  }, [cityChangeTrigger]);

  // ── After prediction → fly to result marker ─────────────────────────────────
  useEffect(() => {
    if (!predictionResult || !mapRef.current || !mapLoaded) return;
    
    const executeFlySequence = async () => {
      const city = selectedCity;
      const loc = selectedLocation || city;
      const coords = await getRealCoordsForLocation(loc, city);

      animatingRef.current = true;
      stopOrbit();

      // Map dims then flies to result
      setTimeout(() => {
        if (mapRef.current) {
          mapRef.current.flyTo({
            center: [coords.lng, coords.lat],
            zoom: 15.5,
            pitch: 65,
            bearing: -25,
            duration: 2500,
            essential: true,
          });
        }
      }, 400);

      setTimeout(() => {
        addMarker({
          id: 'result',
          type: 'result',
          lat: coords.lat,
          lng: coords.lng,
          label: predictionResult.predicted_price,
        });
        animatingRef.current = false;
        startIdleOrbit();
      }, 3100);
    };

    executeFlySequence();

  }, [predictionResult]);

  if (!MAPBOX_TOKEN) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center glass-panel text-red-400 p-8 text-center">
        <div className="text-4xl mb-4">🗺️</div>
        <h3 className="text-xl font-bold mb-2">Mapbox Token Missing</h3>
        <p className="text-sm text-white/60">Add VITE_MAPBOX_TOKEN to your .env file</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative rounded-3xl overflow-hidden">
      <Map
        ref={mapRef}
        {...viewState}
        onMove={e => setViewState(e.viewState)}
        onLoad={handleMapLoad}
        mapStyle="mapbox://styles/mapbox/dark-v11"
        mapboxAccessToken={MAPBOX_TOKEN}
        attributionControl={false}
        antialias
      >
        <Layer {...buildingLayer} />
        <NavigationControl position="bottom-right" visualizePitch />

        <AnimatePresence>
          {markers.map((m, i) => (
            <Marker
              key={m.id || i}
              longitude={m.lng}
              latitude={m.lat}
              anchor="bottom"
            >
              <PulsingMarker
                type={m.type}
                label={m.label}
                markerColor={m.color}
                delay={m.type === 'cluster' ? i * 0.12 : 0}
              />
            </Marker>
          ))}
        </AnimatePresence>
      </Map>

      {/* Map gradient overlay for depth */}
      <div className="absolute inset-0 pointer-events-none rounded-3xl" style={{
        background: 'linear-gradient(to bottom, rgba(5,8,22,0.15) 0%, transparent 30%, transparent 70%, rgba(5,8,22,0.3) 100%)',
      }} />
    </div>
  );
};
