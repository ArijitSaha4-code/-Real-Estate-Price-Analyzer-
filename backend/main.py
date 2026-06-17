"""
FastAPI Backend – AI Real Estate Price Analyzer
Full production-ready API with ML prediction, analytics, and admin endpoints.
"""
import os, json, time
from typing import Optional
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException, Query, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import pandas as pd
import numpy as np
import joblib

BASE = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE, 'model.pkl')
DATASET_PATH = os.path.join(BASE, 'dataset.csv')

# ─── Global State ─────────────────────────────────────────────────────────────
_model_bundle = None
_df: Optional[pd.DataFrame] = None
_metrics: dict = {}

def load_resources():
    global _model_bundle, _df, _metrics
    if os.path.exists(MODEL_PATH):
        _model_bundle = joblib.load(MODEL_PATH)
        if isinstance(_model_bundle, dict):
            _metrics = _model_bundle.get('metrics', {})
        else:
            # Legacy model.pkl (plain pipeline)
            _model_bundle = {'pipeline': _model_bundle, 'metrics': {}}
    if os.path.exists(DATASET_PATH):
        _df = pd.read_csv(DATASET_PATH)
    print(f"Resources loaded - model: {'OK' if _model_bundle else 'MISSING'}, dataset: {len(_df) if _df is not None else 0} rows")

# ─── App ──────────────────────────────────────────────────────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    load_resources()
    yield

app = FastAPI(title="AI Real Estate Price Analyzer", version="2.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Schemas ──────────────────────────────────────────────────────────────────
class PredictRequest(BaseModel):
    city: str = "Bangalore"
    location: str = "Whitefield"
    sqft: float = 1500
    bhk: int = 3
    bath: int = 2
    parking: int = 1
    age: int = 5
    gym: int = 0
    pool: int = 0
    security: int = 1
    lift: int = 1
    powerbackup: int = 1
    clubhouse: int = 0
    school: int = 0
    hospital: int = 0
    mall: int = 0
    garden: int = 0
    wifi: int = 0
    furnished: str = "Semi-Furnished"

def fmt_price(p: float) -> str:
    if p >= 10_000_000:
        return f"₹{p/10_000_000:.2f} Cr"
    elif p >= 100_000:
        return f"₹{p/100_000:.2f} L"
    return f"₹{p:,.0f}"

# ─── Predict ──────────────────────────────────────────────────────────────────
@app.post("/predict")
async def predict_price(req: PredictRequest):
    load_resources()
    if _model_bundle is None:
        raise HTTPException(503, "Model not loaded. Run python train.py first.")

    pipeline = _model_bundle['pipeline']
    input_df = pd.DataFrame([req.model_dump()])

    try:
        predicted = float(pipeline.predict(input_df)[0])
    except Exception as e:
        raise HTTPException(500, f"Prediction error: {e}")

    # Confidence based on R² from training
    r2 = _metrics.get('r2', 0.7)
    confidence = round(min(98, max(55, r2 * 100 + np.random.uniform(-3, 3))), 1)

    # Investment rating based on city and amenity score
    amenity_score = sum([req.gym, req.pool, req.security, req.lift, req.powerbackup,
                         req.clubhouse, req.school, req.hospital, req.mall, req.garden])
    if amenity_score >= 6:
        investment = "Excellent"
    elif amenity_score >= 4:
        investment = "Good"
    elif amenity_score >= 2:
        investment = "Average"
    else:
        investment = "Below Average"

    # Growth forecast
    city_growth = {"Mumbai": 12.4, "Bangalore": 10.8, "Delhi": 9.2, "Chennai": 8.5, "Hyderabad": 11.1}
    growth = city_growth.get(req.city, 8.0) + (amenity_score * 0.3)

    return {
        "predicted_price": fmt_price(predicted),
        "raw_price": round(predicted, 2),
        "price_per_sqft": fmt_price(predicted / req.sqft) if req.sqft > 0 else "N/A",
        "confidence": confidence,
        "range_low": fmt_price(predicted * 0.90),
        "range_high": fmt_price(predicted * 1.10),
        "range_low_raw": round(predicted * 0.90, 2),
        "range_high_raw": round(predicted * 1.10, 2),
        "investment_rating": investment,
        "expected_growth": round(growth, 1),
        "roi_score": round(amenity_score * 10 + r2 * 30, 1),
        "model_accuracy": round(r2 * 100, 1),
    }

# ─── Stats ────────────────────────────────────────────────────────────────────
@app.get("/stats")
async def get_stats():
    load_resources()
    if _df is None:
        return {}

    r2 = _metrics.get('r2', 0)
    return {
        "average_price": fmt_price(float(_df['price'].mean())),
        "average_price_raw": float(_df['price'].mean()),
        "max_price": fmt_price(float(_df['price'].max())),
        "min_price": fmt_price(float(_df['price'].min())),
        "total_listings": int(len(_df)),
        "cities_covered": int(_df['city'].nunique()),
        "model_accuracy": round(r2 * 100, 1),
        "mae": fmt_price(_metrics.get('mae', 0)),
        "rmse": fmt_price(_metrics.get('rmse', 0)),
        "cv_r2": round(_metrics.get('cv_r2', 0) * 100, 1),
        "avg_sqft": round(float(_df['sqft'].mean()), 0),
        "avg_bhk": round(float(_df['bhk'].mean()), 1),
    }

# ─── Locations ────────────────────────────────────────────────────────────────
@app.get("/locations")
async def get_locations(city: str = ""):
    load_resources()
    if _df is None:
        return []
    filtered = _df[_df['city'].str.lower() == city.lower()] if city else _df
    locs = filtered['location'].dropna().unique().tolist()
    return sorted([str(l) for l in locs])[:200]

@app.get("/cities")
async def get_cities():
    load_resources()
    if _df is None:
        return []
    return sorted(_df['city'].dropna().unique().tolist())

# ─── Analytics ────────────────────────────────────────────────────────────────
@app.get("/analytics")
async def get_analytics():
    load_resources()
    if _df is None:
        return {}

    # City avg price bar chart
    city_avg = _df.groupby('city')['price'].mean().sort_values(ascending=False).head(8)
    bar_data = [{"name": k, "avgPrice": round(v/100_000, 1), "label": fmt_price(v)}
                for k, v in city_avg.items()]

    # BHK distribution pie
    bhk_dist = _df['bhk'].value_counts().head(5)
    pie_data = [{"name": f"{k} BHK", "value": int(v)} for k, v in bhk_dist.items()]

    # Price trend (simulated monthly with actual mean as base)
    base = float(_df['price'].mean())
    months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
    trend_data = [{"month": m, "price": round(base * (0.88 + i*0.02 + np.random.uniform(-0.01,0.01))/100_000, 1)}
                  for i, m in enumerate(months)]

    # Amenity analysis
    amenities = ['gym','pool','security','lift','powerbackup','clubhouse','school','hospital','mall','garden','wifi']
    amenity_data = [{"name": a.capitalize(), "pct": round(float(_df[a].mean() * 100), 1)}
                    for a in amenities if a in _df.columns]

    # City scatter
    city_scatter = []
    for city, grp in _df.groupby('city'):
        city_scatter.append({
            "city": city,
            "avgSqft": round(float(grp['sqft'].mean())),
            "avgPrice": round(float(grp['price'].mean())/100_000, 1),
            "count": int(len(grp))
        })

    return {
        "bar_data": bar_data,
        "pie_data": pie_data,
        "trend_data": trend_data,
        "amenity_data": amenity_data,
        "city_scatter": city_scatter,
    }

# ─── Properties ───────────────────────────────────────────────────────────────
@app.get("/properties")
async def get_properties(
    page: int = 1,
    limit: int = 12,
    search: str = "",
    city: str = "",
    min_price: float = 0,
    max_price: float = 9_999_999_999,
    bhk: int = 0,
):
    load_resources()
    if _df is None:
        return {"data": [], "total": 0}

    filtered = _df.copy()
    if search:
        filtered = filtered[filtered['location'].str.contains(search, case=False, na=False)]
    if city:
        filtered = filtered[filtered['city'].str.lower() == city.lower()]
    if bhk > 0:
        filtered = filtered[filtered['bhk'] == bhk]
    filtered = filtered[(filtered['price'] >= min_price) & (filtered['price'] <= max_price)]

    total = len(filtered)
    start = (page - 1) * limit
    page_data = filtered.iloc[start:start+limit]

    results = []
    for _, row in page_data.iterrows():
        p = float(row['price'])
        results.append({
            "id": int(row.name),
            "city": str(row.get('city', 'Unknown')),
            "location": str(row['location']),
            "sqft": int(row['sqft']),
            "bhk": int(row['bhk']),
            "bath": int(row.get('bath', 2)),
            "price": fmt_price(p),
            "raw_price": p,
            "price_per_sqft": fmt_price(p / row['sqft']) if row['sqft'] > 0 else "N/A",
            "amenities": {
                "gym": bool(row.get('gym')), "pool": bool(row.get('pool')),
                "security": bool(row.get('security')), "lift": bool(row.get('lift')),
                "parking": bool(row.get('parking')),
            },
            "status": np.random.choice(["High Demand", "Stable", "Hot Area", "New Listing"]),
            "roi": f"+{round(np.random.uniform(5, 15), 1)}%",
        })

    return {"data": results, "total": total, "page": page, "limit": limit}

# ─── Admin – Retrain ──────────────────────────────────────────────────────────
@app.post("/admin/train")
async def trigger_train(background_tasks: BackgroundTasks):
    def do_train():
        try:
            from build_dataset import build_unified_dataset
            build_unified_dataset()
            from train import train
            train()
            load_resources()
        except Exception as e:
            print(f"Training failed: {e}")
    background_tasks.add_task(do_train)
    return {"status": "Training started in background. Check /stats for updated metrics."}

@app.get("/admin/metrics")
async def get_metrics():
    return _metrics or {"error": "Model not loaded"}

@app.get("/health")
async def health():
    return {
        "status": "ok",
        "model_loaded": _model_bundle is not None,
        "dataset_rows": int(len(_df)) if _df is not None else 0,
        "metrics": _metrics
    }
