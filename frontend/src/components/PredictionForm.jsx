import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building, Square, Bed, Bath, Clock, Car, MapPin,
  Dumbbell, Waves, Shield, Zap, TreePine, Wifi,
  ShoppingBag, Hospital, School, Building2,
  ChevronDown, Sparkles, LayoutGrid
} from 'lucide-react';
import { useMapStore } from '../store/useMapStore';

const API = 'http://localhost:8000';

const AMENITY_FIELDS = [
  { id: 'gym',         label: 'Gym',           icon: Dumbbell,    color: '#f59e0b' },
  { id: 'pool',        label: 'Swimming Pool', icon: Waves,       color: '#06b6d4' },
  { id: 'security',    label: 'Security',      icon: Shield,      color: '#10b981' },
  { id: 'lift',        label: 'Lift',          icon: Building2,   color: '#8b5cf6' },
  { id: 'powerbackup', label: 'Power Backup',  icon: Zap,         color: '#f97316' },
  { id: 'clubhouse',   label: 'Club House',    icon: LayoutGrid,  color: '#ec4899' },
  { id: 'school',      label: 'School',        icon: School,      color: '#3b82f6' },
  { id: 'hospital',    label: 'Hospital',      icon: Hospital,    color: '#ef4444' },
  { id: 'mall',        label: 'Mall Nearby',   icon: ShoppingBag, color: '#a78bfa' },
  { id: 'garden',      label: 'Garden',        icon: TreePine,    color: '#22c55e' },
  { id: 'wifi',        label: 'WiFi',          icon: Wifi,        color: '#60a5fa' },
];

// Deterministic small offsets per amenity type so they don't overlap
const AMENITY_OFFSETS = {
  gym:         [ 0.005,  0.007],
  pool:        [-0.006,  0.004],
  security:    [ 0.008, -0.003],
  lift:        [-0.004, -0.006],
  powerbackup: [ 0.007,  0.002],
  clubhouse:   [-0.009,  0.005],
  school:      [ 0.003,  0.009],
  hospital:    [-0.007, -0.008],
  mall:        [ 0.010,  0.001],
  garden:      [-0.002,  0.008],
  wifi:        [ 0.006, -0.007],
};

const FURNISHING_OPTIONS = ['Unfurnished', 'Semi-Furnished', 'Fully Furnished'];

const initialForm = {
  city: '', location: '',
  sqft: 1200, bhk: 2, bath: 2, parking: 1, age: 3,
  gym: 0, pool: 0, security: 1, lift: 1, powerbackup: 1,
  clubhouse: 0, school: 0, hospital: 0, mall: 0, garden: 0, wifi: 0,
  furnished: 'Semi-Furnished',
};

export const PredictionForm = ({ onPredict }) => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [cities, setCities] = useState([]);
  const [locations, setLocations] = useState([]);
  const locationChangeTriggerRef = useRef(0);

  const {
    setSelectedCity,
    getCoordsForLocation,
    getCityCenter,
    addMarker,
    removeMarker,
    clearMarkers,
    cityChangeTrigger,
  } = useMapStore();

  // Load cities on mount
  useEffect(() => {
    fetch(`${API}/cities`)
      .then(r => r.json())
      .then(data => {
        setCities(data);
        if (data.length > 0) {
          setForm(f => ({ ...f, city: data[0] }));
          setSelectedCity(data[0]);
        }
      })
      .catch(() => {
        const fallback = ['Bangalore', 'Mumbai', 'Chennai'];
        setCities(fallback);
        setForm(f => ({ ...f, city: fallback[0] }));
        setSelectedCity(fallback[0]);
      });
  }, []);

  // Load locations when city changes
  useEffect(() => {
    if (!form.city) return;
    fetch(`${API}/locations?city=${encodeURIComponent(form.city)}`)
      .then(r => r.json())
      .then(data => {
        setLocations(data);
        if (data.length > 0) {
          const firstLoc = data[0];
          setForm(f => ({ ...f, location: firstLoc }));
          // Also fly to first location of new city
          flyToLocation(form.city, firstLoc);
        }
      })
      .catch(() => setLocations([]));
  }, [form.city]);

  // ── Fly map to specific locality with cinematic sequence ───────────────────
  const flyToLocation = useCallback(async (city, location) => {
    const store = useMapStore.getState();
    const coords = await store.getRealCoordsForLocation(location, city);
    const map = store._mapRef?.current;

    if (map) {
      // Cinematic fly
      map.flyTo({
        center: [coords.lng, coords.lat],
        zoom: 15,
        pitch: 62,
        bearing: -18,
        duration: 3000,
        essential: true,
        easing: t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
      });

      // Drop main location pin after arrival
      setTimeout(() => {
        store.clearMarkers();
        store.addMarker({
          id: 'main',
          type: 'property',
          lat: coords.lat,
          lng: coords.lng,
          label: location,
        });

        // Re-add any currently checked amenity markers
        const currentForm = formRef.current;
        AMENITY_FIELDS.forEach(({ id, label }) => {
          if (currentForm[id] === 1) {
            const [latOff, lngOff] = AMENITY_OFFSETS[id] || [0, 0];
            store.addMarker({
              id: `amenity-${id}`,
              type: 'amenity',
              lat: coords.lat + latOff,
              lng: coords.lng + lngOff,
              label,
            });
          }
        });
      }, 3100);
    } else {
      // Fallback: use store trigger
      store.setSelectedCity(city);
    }
  }, []);

  // Keep a ref to the latest form for use inside closures
  const formRef = useRef(form);
  useEffect(() => { formRef.current = form; }, [form]);

  // ── City change ────────────────────────────────────────────────────────────
  const handleCityChange = useCallback((value) => {
    setForm(f => ({ ...f, city: value, location: '' }));
    setSelectedCity(value);          // triggers cinematic flyTo in MapboxContainer
  }, [setSelectedCity]);

  // ── Location change → fly map ──────────────────────────────────────────────
  const handleLocationChange = useCallback((value) => {
    setForm(f => ({ ...f, location: value }));
    const city = formRef.current.city;
    flyToLocation(city, value);
  }, [flyToLocation]);

  // ── Amenity toggle → add/remove marker on map ──────────────────────────────
  const handleAmenityToggle = useCallback(async (id, checked) => {
    setForm(f => ({ ...f, [id]: checked ? 1 : 0 }));

    const store = useMapStore.getState();
    const city = formRef.current.city;
    const location = formRef.current.location;
    const coords = await store.getRealCoordsForLocation(location || city, city);
    const amenity = AMENITY_FIELDS.find(a => a.id === id);
    const [latOff, lngOff] = AMENITY_OFFSETS[id] || [0, 0];

    if (checked) {
      const targetLat = coords.lat + latOff;
      const targetLng = coords.lng + lngOff;
      
      store.addMarker({
        id: `amenity-${id}`,
        type: 'amenity',
        lat: targetLat,
        lng: targetLng,
        label: amenity?.label || id,
        color: amenity?.color,
      });

      // Fly to amenity marker for cinematic effect
      const map = store._mapRef?.current;
      if (map) {
        map.flyTo({
          center: [targetLng, targetLat],
          zoom: 16,
          pitch: 65,
          bearing: Math.random() * 40 - 20, // random tilt
          duration: 2500,
          essential: true,
        });
      }
    } else {
      store.removeMarker(`amenity-${id}`);
    }
  }, []);

  // Master change handler
  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'city') { handleCityChange(value); return; }
    if (name === 'location') { handleLocationChange(value); return; }
    if (type === 'checkbox') { handleAmenityToggle(name, checked); return; }
    setForm(f => ({ ...f, [name]: value }));
  }, [handleCityChange, handleLocationChange, handleAmenityToggle]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onPredict(formRef.current);
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto pr-1 space-y-4 min-h-0">

        {/* City */}
        <div>
          <label className="flex items-center gap-2 text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">
            <MapPin size={12} /> City
          </label>
          <div className="relative">
            <select name="city" value={form.city} onChange={handleChange} className="glass-input appearance-none pr-8">
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-3 text-white/40 pointer-events-none" />
          </div>
        </div>

        {/* Locality */}
        <div>
          <label className="flex items-center gap-2 text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">
            <Building size={12} /> Locality
          </label>
          <div className="relative">
            <select name="location" value={form.location} onChange={handleChange} className="glass-input appearance-none pr-8">
              {locations.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-3 text-white/40 pointer-events-none" />
          </div>
          {form.location && (
            <p className="text-[10px] text-primary-cyan/70 mt-1 flex items-center gap-1">
              <MapPin size={9} /> Map flying to {form.location}…
            </p>
          )}
        </div>

        {/* Core metrics */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { name: 'sqft',    label: 'Area (sqft)',     icon: Square, min: 100,  max: 10000 },
            { name: 'bhk',     label: 'Bedrooms',        icon: Bed,    min: 1,    max: 10    },
            { name: 'bath',    label: 'Bathrooms',       icon: Bath,   min: 1,    max: 8     },
            { name: 'age',     label: 'Property Age',    icon: Clock,  min: 0,    max: 50    },
            { name: 'parking', label: 'Parking',         icon: Car,    min: 0,    max: 5     },
          ].map(({ name, label, icon: Icon, min, max }) => (
            <div key={name}>
              <label className="flex items-center gap-1.5 text-xs font-medium text-white/50 mb-1.5">
                <Icon size={11} /> {label}
              </label>
              <input
                type="number" name={name} value={form[name]}
                onChange={handleChange} min={min} max={max}
                className="glass-input"
              />
            </div>
          ))}

          {/* Furnishing */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-white/50 mb-1.5">
              <Sparkles size={11} /> Furnished
            </label>
            <div className="relative">
              <select name="furnished" value={form.furnished} onChange={handleChange} className="glass-input appearance-none pr-6 text-sm">
                {FURNISHING_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
              <ChevronDown size={12} className="absolute right-2 top-3 text-white/40 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div>
          <label className="flex items-center gap-2 text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">
            <Sparkles size={12} /> Amenities & Features
            <span className="ml-auto text-[10px] text-white/30 normal-case font-normal">Shows on map ↗</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {AMENITY_FIELDS.map(({ id, label, icon: Icon, color }) => {
              const active = form[id] === 1;
              return (
                <motion.label
                  key={id}
                  whileTap={{ scale: 0.96 }}
                  className={`flex items-center gap-2 p-2.5 rounded-xl cursor-pointer transition-all border ${
                    active
                      ? 'border-opacity-50 shadow-sm'
                      : 'bg-white/[0.03] border-white/[0.06] hover:border-white/15 hover:bg-white/[0.05]'
                  }`}
                  style={active ? {
                    background: `${color}18`,
                    borderColor: `${color}55`,
                    boxShadow: `0 0 12px ${color}22`,
                  } : {}}
                >
                  <input
                    type="checkbox" name={id}
                    checked={active} onChange={handleChange}
                    className="sr-only"
                  />
                  <Icon size={13} style={{ color: active ? color : 'rgba(255,255,255,0.35)' }} />
                  <span className={`text-xs font-medium ${active ? 'text-white' : 'text-white/55'}`}>
                    {label}
                  </span>
                  {active && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="ml-auto w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: color }}
                    />
                  )}
                </motion.label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="pt-4 mt-2 border-t border-white/[0.06] flex-shrink-0">
        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: loading ? 1 : 1.02 }}
          whileTap={{ scale: loading ? 1 : 0.98 }}
          className="btn-gradient w-full py-4 text-base font-semibold flex items-center justify-center gap-3 relative overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Analyzing…</span>
              </motion.div>
            ) : (
              <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                <Sparkles size={18} />
                <span>Generate AI Prediction</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </form>
  );
};
