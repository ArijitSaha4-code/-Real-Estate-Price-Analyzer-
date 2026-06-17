import { create } from 'zustand';

// ── Location coordinates (hash-based, spread around Indian cities) ────────────
const CITY_CENTERS = {
  'Bangalore': { lat: 12.9716, lng: 77.5946 },
  'Mumbai': { lat: 19.0760, lng: 72.8777 },
  'Delhi': { lat: 28.7041, lng: 77.1025 },
  'Chennai': { lat: 13.0827, lng: 80.2707 },
  'Hyderabad': { lat: 17.3850, lng: 78.4867 },
  'Pune': { lat: 18.5204, lng: 73.8567 },
  'Kolkata': { lat: 22.5726, lng: 88.3639 },
  'Ahmedabad': { lat: 23.0225, lng: 72.5714 },
};

const DEFAULT_CENTER = { lat: 20.5937, lng: 78.9629 }; // India center

export const getCoordsForLocation = (locationName, cityName = '') => {
  const cityBase = CITY_CENTERS[cityName] || CITY_CENTERS[locationName];
  if (cityBase) {
    // Spread localities around the city center
    let hash = 0;
    for (let i = 0; i < locationName.length; i++) {
      hash = locationName.charCodeAt(i) + ((hash << 5) - hash);
    }
    const latOff = ((Math.abs(hash) % 200) / 200) * 0.12 - 0.06;
    const lngOff = ((Math.abs(hash >> 4) % 200) / 200) * 0.12 - 0.06;
    return { lat: cityBase.lat + latOff, lng: cityBase.lng + lngOff };
  }
  return DEFAULT_CENTER;
};

export const getCityCenter = (cityName) => CITY_CENTERS[cityName] || DEFAULT_CENTER;

export const getRealCoordsForLocation = async (locationName, cityName = '') => {
  const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;
  if (MAPBOX_TOKEN) {
    try {
      const query = encodeURIComponent(`${locationName}, ${cityName}, India`);
      const res = await fetch(`https://api.mapbox.com/geocoding/v5/mapbox.places/${query}.json?access_token=${MAPBOX_TOKEN}&limit=1`);
      const data = await res.json();
      if (data.features && data.features.length > 0) {
        const [lng, lat] = data.features[0].center;
        return { lat, lng };
      }
    } catch (err) {
      console.warn("Geocoding failed, falling back to hash", err);
    }
  }
  return getCoordsForLocation(locationName, cityName);
};

export const useMapStore = create((set, get) => ({
  viewState: {
    longitude: DEFAULT_CENTER.lng,
    latitude: DEFAULT_CENTER.lat,
    zoom: 5,
    pitch: 45,
    bearing: -10,
  },
  selectedCity: '',
  selectedLocation: '',
  markers: [],
  locationsList: [],
  cityList: [],
  cityChangeTrigger: 0,
  isPredicting: false,
  _mapRef: null,   // holds the raw mapbox-gl Map instance

  setViewState: (s) => set((st) => ({ viewState: { ...st.viewState, ...s } })),
  setLocationsList: (list) => set({ locationsList: list }),
  setCityList: (list) => set({ cityList: list }),
  setIsPredicting: (v) => set({ isPredicting: v }),
  setMapRef: (ref) => set({ _mapRef: ref }),

  setSelectedCity: (city) => set({
    selectedCity: city,
    cityChangeTrigger: Date.now(),
  }),

  setSelectedLocation: (loc) => set({ selectedLocation: loc }),

  addMarker: (marker) => set((st) => ({
    markers: [...st.markers.filter(m => m.id !== marker.id), marker]
  })),
  removeMarker: (id) => set((st) => ({
    markers: st.markers.filter(m => m.id !== id)
  })),
  clearMarkers: () => set({ markers: [] }),

  getCoordsForLocation,
  getRealCoordsForLocation,
  getCityCenter,
  CITY_CENTERS,
}));
