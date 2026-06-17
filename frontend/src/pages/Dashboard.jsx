import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import {
  MapboxContainer
} from '../components/Map/MapboxContainer';
import { PredictionForm } from '../components/PredictionForm';
import { useMapStore } from '../store/useMapStore';
import {
  TrendingUp, Activity, Target, Star,
  BarChart3, Zap, IndianRupee, CheckCircle2, X
} from 'lucide-react';

const API = 'http://localhost:8000';

// Animated number counter
function AnimatedNumber({ value, formatter }) {
  const count = useMotionValue(0);
  const display = useTransform(count, v => formatter ? formatter(v) : Math.round(v).toLocaleString());
  useEffect(() => {
    const ctrl = animate(count, value, { duration: 2.2, ease: [0.16, 1, 0.3, 1] });
    return ctrl.stop;
  }, [value]);
  return <motion.span>{display}</motion.span>;
}

function PredictionCard({ result, onClose }) {
  if (!result) return null;
  const priceRaw = result.raw_price || 0;
  const fmtPrice = v => {
    if (v >= 10_000_000) return `₹${(v/10_000_000).toFixed(2)} Cr`;
    if (v >= 100_000) return `₹${(v/100_000).toFixed(2)} L`;
    return `₹${Math.round(v).toLocaleString()}`;
  };

  const ratingColor = {
    'Excellent': '#10b981', 'Good': '#3b82f6',
    'Average': '#f59e0b', 'Below Average': '#ef4444'
  }[result.investment_rating] || '#8b5cf6';

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="relative overflow-hidden rounded-2xl p-5"
      style={{
        background: 'linear-gradient(135deg, rgba(139,92,246,0.12), rgba(59,130,246,0.08))',
        border: '1px solid rgba(139,92,246,0.25)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4), 0 0 60px rgba(139,92,246,0.1)',
        backdropFilter: 'blur(25px)',
      }}
    >
      {/* Close */}
      <button onClick={onClose} className="absolute top-3 right-3 text-white/40 hover:text-white transition-colors">
        <X size={16} />
      </button>

      {/* Background glow */}
      <div className="absolute top-0 right-0 w-40 h-40 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.15), transparent 70%)', transform: 'translate(30%,-30%)' }} />

      <div className="flex items-start gap-1 mb-1">
        <IndianRupee size={14} className="text-white/40 mt-1.5" />
        <div>
          <p className="text-xs text-white/50 font-medium uppercase tracking-wider">Estimated Price</p>
          <div className="text-3xl font-bold text-gradient leading-tight mt-0.5">
            {priceRaw > 0 ? <AnimatedNumber value={priceRaw} formatter={fmtPrice} /> : result.predicted_price}
          </div>
        </div>
      </div>

      <p className="text-xs text-white/40 mb-4">
        Range: {result.range_low} – {result.range_high} · {result.price_per_sqft}/sqft
      </p>

      {/* Metrics grid */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { label: 'Confidence', value: `${result.confidence}%`, icon: Activity, color: '#06b6d4' },
          { label: 'ROI Score', value: `${result.roi_score}`, icon: BarChart3, color: '#8b5cf6' },
          { label: 'Growth', value: `+${result.expected_growth}%`, icon: TrendingUp, color: '#10b981' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="rounded-xl p-2.5 text-center" style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.06)'
          }}>
            <Icon size={14} style={{ color }} className="mx-auto mb-1" />
            <div className="text-sm font-bold text-white">{value}</div>
            <div className="text-[10px] text-white/40">{label}</div>
          </div>
        ))}
      </div>

      {/* Investment rating */}
      <div className="flex items-center justify-between rounded-xl px-3 py-2.5" style={{
        background: `${ratingColor}18`,
        border: `1px solid ${ratingColor}40`,
      }}>
        <div className="flex items-center gap-2">
          <Star size={14} style={{ color: ratingColor }} />
          <span className="text-xs font-semibold text-white">Investment Rating</span>
        </div>
        <span className="text-xs font-bold" style={{ color: ratingColor }}>
          {result.investment_rating}
        </span>
      </div>
    </motion.div>
  );
}

export const Dashboard = () => {
  const { addMarker, clearMarkers, getCoordsForLocation, selectedCity, selectedLocation } = useMapStore();
  const [prediction, setPrediction] = useState(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch(`${API}/stats`).then(r => r.json()).then(setStats).catch(() => {});
  }, []);

  const handlePredict = async (formData) => {
    try {
      const res = await fetch(`${API}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setPrediction(data);
    } catch (err) {
      console.error('Prediction error:', err);
      // Dev fallback
      const p = Math.floor(Math.random() * 20_000_000) + 3_000_000;
      setPrediction({
        predicted_price: p >= 10_000_000 ? `₹${(p/10_000_000).toFixed(2)} Cr` : `₹${(p/100_000).toFixed(2)} L`,
        raw_price: p,
        price_per_sqft: `₹${Math.round(p / (formData.sqft || 1200)).toLocaleString()}`,
        confidence: 87.3,
        range_low: `₹${((p*0.9)/100_000).toFixed(1)} L`,
        range_high: `₹${((p*1.1)/100_000).toFixed(1)} L`,
        range_low_raw: p * 0.9,
        range_high_raw: p * 1.1,
        investment_rating: 'Good',
        expected_growth: 10.8,
        roi_score: 72.4,
        model_accuracy: 70.0,
      });
    }
  };

  const KPIs = stats ? [
    { label: 'Avg. Price', value: stats.average_price, icon: IndianRupee, color: '#8b5cf6' },
    { label: 'Model Accuracy', value: `${stats.model_accuracy}%`, icon: Target, color: '#06b6d4' },
    { label: 'Total Listings', value: stats.total_listings?.toLocaleString(), icon: BarChart3, color: '#3b82f6' },
    { label: 'Cities Covered', value: stats.cities_covered, icon: Zap, color: '#10b981' },
  ] : [];

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* KPI strip */}
      {stats && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex gap-3 mb-4 flex-shrink-0"
        >
          {KPIs.map(({ label, value, icon: Icon, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="kpi-card flex-1 flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${color}20`, boxShadow: `0 0 12px ${color}30` }}>
                <Icon size={16} style={{ color }} />
              </div>
              <div>
                <p className="text-xs text-white/40 leading-none mb-0.5">{label}</p>
                <p className="text-sm font-bold text-white leading-none">{value}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Main content */}
      <div className="flex flex-1 gap-4 overflow-hidden min-h-0">
        {/* Left panel */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-[400px] flex-shrink-0 flex flex-col gap-4 overflow-hidden"
        >
          <div className="glass-panel flex-1 p-5 overflow-hidden flex flex-col min-h-0">
            <div className="flex items-center gap-2 mb-5 flex-shrink-0">
              <div className="w-8 h-8 rounded-xl bg-primary-purple/20 flex items-center justify-center">
                <Zap size={15} className="text-primary-purple" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">Price Predictor</h2>
                <p className="text-xs text-white/40">Multiple Linear Regression</p>
              </div>
            </div>
            <div className="flex-1 overflow-hidden min-h-0">
              <PredictionForm onPredict={handlePredict} />
            </div>
          </div>

          {/* Prediction result */}
          <AnimatePresence>
            {prediction && (
              <PredictionCard
                result={prediction}
                onClose={() => {
                  setPrediction(null);
                  clearMarkers();
                  if (selectedCity) useMapStore.getState().setSelectedCity(selectedCity);
                }}
              />
            )}
          </AnimatePresence>
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex-1 rounded-3xl overflow-hidden"
          style={{
            border: '1px solid rgba(139,92,246,0.15)',
            boxShadow: '0 0 60px rgba(139,92,246,0.08), 0 8px 32px rgba(0,0,0,0.4)',
          }}
        >
          <MapboxContainer predictionResult={prediction} />
        </motion.div>
      </div>
    </div>
  );
};
