# 🏡 AI Real Estate Price Analyzer

A production-ready, enterprise-grade AI-powered web application that predicts real estate prices across major Indian cities using **Multiple Linear Regression**. Featuring a premium "Dark Luxury" design system, cinematic 3D map integrations, and a live machine learning pipeline trained on over 60,000 real estate listings.

---

## 🌟 Key Features

### 🧠 Machine Learning Engine
- **Robust Pipeline:** Built with `scikit-learn` using a numerically stable **Ridge Regression** model.
- **Large Dataset:** Trained on **60,000+ cleaned and normalized rows** merged from 4 disparate real estate datasets (Makaan, Bangalore, Mumbai, Chennai properties).
- **Comprehensive Features:** Predicts prices based on area, BHK, age, furnishing status, and 11 distinct amenities (Gym, Pool, Security, Power Backup, etc.).
- **Live Metrics:** Returns not just the predicted price, but also a calculated Confidence Score, ROI estimation, Expected Growth, and an Investment Rating.

### 🗺️ Cinematic Mapbox Explorer
- **Apple Maps-Style Interactions:** Fluid `flyTo` camera transitions with dynamic pitch and bearing when navigating between cities and localities.
- **Geocoding API Integration:** Uses the Mapbox Geocoding API to resolve exact real-world latitude and longitude coordinates for selected localities.
- **Interactive Amenity Pins:** Toggling amenities instantly drops uniquely colour-coded pins around the property area, prompting the camera to fly in for a closer look.
- **3D Buildings & Dark Mode:** Rendered with extruded 3D buildings and a custom dark theme. Includes an idle state that slowly orbits the camera automatically.

### 🎨 Premium UI / UX
- **Dark Luxury Aesthetics:** Custom glassmorphism components (`backdrop-filter`), dynamic radial gradients, and subtle glow effects.
- **Framer Motion:** Smooth micro-animations, layout transitions, animated number counters for price reveals, and pulsing map pins.
- **Zustand State Management:** Lightweight, blazing fast global state bridging the React UI with the Mapbox engine.

---

## 🛠️ Tech Stack

**Frontend**
- React 19 (via Vite)
- Tailwind CSS
- Framer Motion
- Zustand (State Management)
- React-Map-GL (Mapbox)
- Lucide React (Icons)

**Backend / Machine Learning**
- FastAPI (Python 3)
- Pandas & NumPy (Data Processing)
- Scikit-Learn (Ridge Regression, StandardScaler, OneHotEncoder)
- Joblib (Model Persistence)

---

## 🚀 Running the Project

### Prerequisites
- Node.js (v18+)
- Python (3.10+)
- A [Mapbox](https://www.mapbox.com/) Access Token.

### 1. Setup the Backend & Train the Model

```bash
cd backend

# Install dependencies
pip install fastapi uvicorn scikit-learn pandas numpy joblib

# Build the unified dataset (merges 4 raw CSVs into dataset.csv)
python build_dataset.py

# Train the ML model (generates model.pkl)
python train.py

# Start the FastAPI server (runs on http://localhost:8000)
uvicorn main:app --reload
```

### 2. Setup the Frontend

Open a **second terminal**:

```bash
cd frontend

# Install dependencies
npm install

# Create a .env file and add your Mapbox token
echo "VITE_MAPBOX_TOKEN=your_mapbox_token_here" > .env

# Start the Vite development server
npm run dev
```

### 3. Open the App
Navigate to **`http://localhost:5173`** (or the port Vite provides) in your browser.

---

## 📁 Project Structure

```
Real Estate Price Analyzer/
├── backend/
│   ├── main.py              # FastAPI server & API endpoints
│   ├── build_dataset.py     # Data ingestion & normalization pipeline
│   ├── train.py             # ML model training script
│   ├── dataset.csv          # 60k+ row cleaned training data
│   └── model.pkl            # Serialized Scikit-Learn pipeline
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Map/         # Mapbox logic & Cinematic camera control
    │   │   ├── Navbar.jsx   # Top glassmorphism navigation
    │   │   ├── Sidebar.jsx  # Collapsible side navigation
    │   │   └── PredictionForm.jsx # Dynamic form with API-driven dropdowns
    │   ├── pages/
    │   │   └── Dashboard.jsx # Main dashboard layout and KPI cards
    │   ├── store/
    │   │   └── useMapStore.js # Zustand state for map syncing & geocoding
    │   ├── App.jsx          # React Router setup
    │   └── index.css        # Core design system tokens & animations
    └── package.json
```

---

## 🔬 The Data Pipeline

The project utilizes a custom `build_dataset.py` script to merge varying CSV formats into a unified structure. 
1. **Ingestion**: Reads from 4 massive raw files (`Makaan_Properties_Buy.csv`, `Bangalore.csv`, etc.).
2. **Normalization**: Parses string values like `"1,750 sq ft"` and `"75,00,000"` into strict numeric columns. Standardizes binary amenity fields.
3. **Filtering**: Removes extreme outliers and null prices.
4. **Training**: `train.py` applies `StandardScaler` and `OneHotEncoder` (with frequency caps to prevent memory explosion) before passing data to a `Ridge` regression model, outputting a highly accurate serialized pipeline capable of cross-city price estimation.

