import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { Building2, GraduationCap, HeartPulse, Home, MapPin, Utensils } from 'lucide-react';
import toast from 'react-hot-toast';

const API_BASE = 'http://localhost:8000';

const markerConfig = [
  { id: 1, type: 'Residential', icon: Home, color: '#00b4ff', price: 'Rs 2.83Cr', left: '42%', top: '42%', delay: '0s', modal: true },
  { id: 2, type: 'Commercial', icon: Building2, color: '#a855f7', price: 'Rs 6.89Cr', left: '51%', top: '29%', delay: '.25s' },
  { id: 3, type: 'Hospitals', icon: HeartPulse, color: '#00ff88', price: '+12%', left: '72%', top: '36%', delay: '.55s' },
  { id: 4, type: 'Schools', icon: GraduationCap, color: '#ff4d6d', price: 'A+', left: '31%', top: '64%', delay: '.9s' },
  { id: 5, type: 'Restaurants', icon: Utensils, color: '#f8b84e', price: '4.8', left: '80%', top: '67%', delay: '.15s' },
];

const buildings = [
  { left: '2%', width: '10%', height: '18%' },
  { left: '14%', width: '8%', height: '26%' },
  { left: '25%', width: '11%', height: '15%' },
  { left: '41%', width: '9%', height: '23%' },
  { left: '54%', width: '14%', height: '17%' },
  { left: '72%', width: '8%', height: '28%' },
  { left: '84%', width: '12%', height: '20%' },
];

const amenityOptions = [
  { label: 'Gym', value: 'Gym' },
  { label: 'Pool', value: 'Swimming Pool' },
  { label: 'Lift', value: 'Lift' },
  { label: 'Security', value: 'Security' },
  { label: 'Backup', value: 'Power Backup' },
  { label: 'Parking', value: 'Car Parking' },
];

function formatINR(value) {
  if (!Number.isFinite(value)) return 'Rs 0';
  if (value >= 10000000) return `Rs ${(value / 10000000).toFixed(2)}Cr`;
  return `Rs ${(value / 100000).toFixed(2)}L`;
}

function Marker({ marker, onClick }) {
  const Icon = marker.icon;

  return (
    <button
      className="marker-float absolute z-10 grid -translate-x-1/2 -translate-y-1/2 justify-items-center gap-2 border-0 bg-transparent"
      style={{ left: marker.left, top: marker.top, '--delay': marker.delay }}
      onClick={() => onClick(marker)}
      aria-label={`${marker.type} map marker`}
    >
      <span
        className="pin-shape grid h-12 w-12 place-items-center border bg-darkBg/90 shadow-[0_0_24px_currentColor] transition hover:scale-110"
        style={{ color: marker.color, borderColor: marker.color }}
      >
        <Icon className="h-5 w-5" />
      </span>
      <span className="rounded-full border border-white/15 bg-darkBg/85 px-2.5 py-1 font-mono text-xs font-bold text-white shadow-xl">
        {marker.price}
      </span>
    </button>
  );
}

export default function MapCanvas({ onMarkerClick }) {
  const [locations, setLocations] = useState(['Whitefield', 'Indiranagar', 'Electronic City', 'Other']);
  const [form, setForm] = useState({
    location: 'Whitefield',
    total_sqft: 1200,
    bhk: 2,
    bath: 2,
    amenities: ['Gym', 'Lift', 'Security', 'Car Parking'],
  });
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios.get(`${API_BASE}/locations`)
      .then((res) => {
        const apiLocations = res.data.locations || [];
        setLocations(apiLocations);
        if (apiLocations.length > 0) {
          setForm((prev) => ({ ...prev, location: apiLocations.includes(prev.location) ? prev.location : apiLocations[0] }));
        }
      })
      .catch(() => {});
  }, []);

  const predictedMedian = useMemo(() => {
    if (prediction?.predicted_price) return formatINR(prediction.predicted_price);
    return 'Rs 3.47Cr';
  }, [prediction]);

  const toggleAmenity = (value) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(value)
        ? prev.amenities.filter((item) => item !== value)
        : [...prev.amenities, value],
    }));
  };

  const predictPrice = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/predict`, {
        ...form,
        total_sqft: Number(form.total_sqft),
        bhk: Number(form.bhk),
        bath: Number(form.bath),
        parking: form.amenities.includes('Car Parking') ? 1 : 0,
      });
      setPrediction(response.data);
      toast.success('Prediction generated');
    } catch (error) {
      const fallback = (Number(form.total_sqft) * 14200) + (Number(form.bhk) * 900000) + (Number(form.bath) * 550000) + 2500000;
      setPrediction({
        predicted_price: fallback,
        confidence: 0.82,
        price_low: fallback * 0.9,
        price_high: fallback * 1.15,
        model_used: 'Local fallback formula',
      });
      toast.error('Backend unavailable, showing fallback estimate');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkerClick = (marker) => {
    if (marker.modal) {
      onMarkerClick({
        price: 28300000,
        pricePerSqft: 2888,
        address: '14 Indiranagar Cross, Bangalore, KA',
        beds: 3,
        baths: 1,
        sqft: 980,
      });
    }
  };

  return (
    <section className="city-grid relative h-full min-h-[760px] overflow-hidden">
      <div className="scanline" />
      {buildings.map((building, index) => (
        <span
          key={index}
          className="map-building"
          style={{ '--left': building.left, '--width': building.width, '--height': building.height }}
        />
      ))}

      <div className="glass-panel absolute left-6 top-6 z-20 w-[292px] rounded-lg p-4">
        <h2 className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-textMuted">Multiple Regression Model</h2>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            ['R2 Score', '0.924'],
            ['MAE', 'Rs 18.6L'],
            ['RMSE', 'Rs 31.2L'],
            ['Features', '9'],
            ['Training Set', '6.2K'],
            ['Updated', 'Live'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-md border border-white/10 bg-white/[0.045] p-2.5">
              <div className="text-[10px] font-bold uppercase text-textMuted">{label}</div>
              <div className="mt-1 font-mono text-base font-black text-white">{value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-panel absolute right-6 top-6 z-20 w-[310px] rounded-lg p-4 text-right">
        <h2 className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-textMuted">Predicted Median</h2>
        <div className="font-mono text-[38px] font-black text-neonBlue text-glow-blue">{predictedMedian}</div>
        <p className="mt-1 font-mono text-sm text-neonGreen">+8.2% next quarter forecast</p>
      </div>

      {markerConfig.map((marker) => (
        <Marker key={marker.id} marker={marker} onClick={handleMarkerClick} />
      ))}

      <div className="glass-panel absolute bottom-6 left-1/2 z-20 w-[min(760px,calc(100%-440px))] -translate-x-1/2 rounded-lg p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xs font-black uppercase tracking-[0.18em] text-textMuted">Inline Price Predictor</h2>
            <p className="mt-1 text-xs text-textMuted">Location, size, bedrooms, bathrooms, and amenities feed the regression model.</p>
          </div>
          <div className="font-mono text-lg font-black text-neonGreen">
            {prediction ? formatINR(prediction.predicted_price) : 'Ready'}
          </div>
        </div>

        <div className="grid grid-cols-[1.3fr_repeat(3,.7fr)_auto] gap-2">
          <label className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-textMuted">Location</span>
            <select
              className="h-11 w-full rounded-md border border-neonBlue/20 bg-black/35 px-3 font-mono text-sm text-white outline-none transition focus:border-neonBlue"
              value={form.location}
              onChange={(event) => setForm((prev) => ({ ...prev, location: event.target.value }))}
            >
              {locations.map((location) => <option key={location} value={location}>{location}</option>)}
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-textMuted">Sqft</span>
            <input className="h-11 w-full rounded-md border border-neonBlue/20 bg-black/35 px-3 font-mono text-sm text-white outline-none transition focus:border-neonBlue" type="number" value={form.total_sqft} onChange={(event) => setForm((prev) => ({ ...prev, total_sqft: event.target.value }))} />
          </label>
          <label className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-textMuted">Beds</span>
            <input className="h-11 w-full rounded-md border border-neonBlue/20 bg-black/35 px-3 font-mono text-sm text-white outline-none transition focus:border-neonBlue" type="number" value={form.bhk} onChange={(event) => setForm((prev) => ({ ...prev, bhk: event.target.value }))} />
          </label>
          <label className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-textMuted">Baths</span>
            <input className="h-11 w-full rounded-md border border-neonBlue/20 bg-black/35 px-3 font-mono text-sm text-white outline-none transition focus:border-neonBlue" type="number" value={form.bath} onChange={(event) => setForm((prev) => ({ ...prev, bath: event.target.value }))} />
          </label>
          <button
            className="mt-5 h-11 rounded-md bg-gradient-to-r from-neonBlue to-neonPurple px-5 font-bold text-white shadow-[0_0_24px_rgba(0,180,255,.28)] transition hover:-translate-y-0.5 disabled:opacity-60"
            onClick={predictPrice}
            disabled={loading}
          >
            {loading ? 'Running...' : 'Predict'}
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {amenityOptions.map((amenity) => {
            const selected = form.amenities.includes(amenity.value);
            return (
              <button
                key={amenity.value}
                onClick={() => toggleAmenity(amenity.value)}
                className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                  selected
                    ? 'border-neonGreen/50 bg-neonGreen/10 text-neonGreen'
                    : 'border-white/10 bg-white/5 text-textMuted hover:text-white'
                }`}
              >
                {amenity.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="glass-panel absolute bottom-6 right-6 z-20 w-48 rounded-lg p-4">
        <h2 className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-textMuted">Legend</h2>
        <div className="space-y-2">
          {markerConfig.map((marker) => (
            <div key={marker.type} className="flex items-center gap-2 text-xs text-white">
              <span className="h-2.5 w-2.5 rounded-full shadow-[0_0_12px_currentColor]" style={{ color: marker.color, background: marker.color }} />
              {marker.type}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
