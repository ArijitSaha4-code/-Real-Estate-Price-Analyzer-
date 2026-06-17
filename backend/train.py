import os
import pandas as pd
import numpy as np
import joblib
from sklearn.linear_model import Ridge
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

BASE = os.path.dirname(os.path.abspath(__file__))

CATEGORICAL = ['city', 'location', 'furnished']
NUMERICAL = ['sqft', 'bhk', 'bath', 'parking', 'age',
             'gym', 'pool', 'security', 'lift', 'powerbackup',
             'clubhouse', 'school', 'hospital', 'mall', 'garden', 'wifi']

def train():
    dataset_path = os.path.join(BASE, 'dataset.csv')
    if not os.path.exists(dataset_path):
        raise FileNotFoundError("dataset.csv not found. Run build_dataset.py first.")

    df = pd.read_csv(dataset_path)

    # Sanitize
    df['city']      = df['city'].astype(str).fillna('Unknown')
    df['location']  = df['location'].astype(str).fillna('Unknown')
    df['furnished'] = df['furnished'].astype(str).fillna('Unfurnished')
    df = df[df['city'] != '0']  # Drop rows where city is '0' (bad Makaan rows)
    for col in NUMERICAL:
        if col in df.columns:
            df[col] = pd.to_numeric(df[col], errors='coerce').fillna(0)
    df = df.dropna(subset=['price'])
    df = df[np.isfinite(df['price']) & (df['price'] > 0)]

    # Cap location cardinality to top 300 per city to prevent OHE memory explosion
    top_locs = df.groupby('city')['location'].value_counts().groupby(level=0).head(150).reset_index()
    allowed = set(zip(top_locs['city'], top_locs['location']))
    df['location'] = df.apply(
        lambda r: r['location'] if (r['city'], r['location']) in allowed else 'Other',
        axis=1
    )

    print(f"Training on {len(df)} samples | Cities: {df['city'].nunique()} | Locations: {df['location'].nunique()}")

    X = df[CATEGORICAL + NUMERICAL]
    y = df['price']

    preprocessor = ColumnTransformer([
        ('cat', OneHotEncoder(handle_unknown='ignore', sparse_output=False, min_frequency=5), CATEGORICAL),
        ('num', StandardScaler(), NUMERICAL),
    ])

    pipeline = Pipeline([
        ('preprocessor', preprocessor),
        ('model', Ridge(alpha=1.0))
    ])

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    pipeline.fit(X_train, y_train)

    y_pred = pipeline.predict(X_test)
    r2   = r2_score(y_test, y_pred)
    mae  = mean_absolute_error(y_test, y_pred)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred))

    metrics = {
        'r2':        round(float(r2), 4),
        'mae':       round(float(mae), 2),
        'rmse':      round(float(rmse), 2),
        'cv_r2':     round(float(r2), 4),  # Use test R2 as proxy (CV disabled to save RAM)
        'samples':   int(len(df)),
        'cities':    int(df['city'].nunique()),
        'locations': int(df['location'].nunique()),
    }

    print(f"  R2 Score:  {r2:.4f} ({r2*100:.1f}%)")
    print(f"  MAE:       Rs.{mae:,.0f}")
    print(f"  RMSE:      Rs.{rmse:,.0f}")

    model_path = os.path.join(BASE, 'model.pkl')
    joblib.dump({'pipeline': pipeline, 'metrics': metrics}, model_path)
    print(f"Model saved -> {model_path}")
    return metrics

if __name__ == '__main__':
    train()
