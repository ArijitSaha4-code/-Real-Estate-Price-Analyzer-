"""
Unified Data Pipeline: Merges all 4 datasets into a single normalized training CSV.
"""
import os
import pandas as pd
import numpy as np

BASE = os.path.dirname(os.path.abspath(__file__))

def _str_col(series, default='Unknown'):
    """Convert a Series to plain Python strings, handling ArrowStringArray."""
    return series.fillna(default).astype(object).astype(str).str.strip()

def normalize_price_to_inr(price, unit):
    try:
        p = float(price)
        u = str(unit).strip().lower()
        if u == 'cr': return p * 10_000_000
        if u in ('l', 'lac', 'lacs', 'lakh'): return p * 100_000
        if u == 'k': return p * 1_000
        return p
    except:
        return np.nan

def load_bangalore():
    path = os.path.join(BASE, 'Bangalore.csv')
    if not os.path.exists(path): return pd.DataFrame()
    df = pd.read_csv(path)
    df.columns = df.columns.str.strip()
    n = len(df)
    out = pd.DataFrame({
        'city':        ['Bangalore'] * n,
        'location':    _str_col(df['Location']).tolist(),
        'sqft':        pd.to_numeric(df['Area'], errors='coerce').tolist(),
        'bhk':         pd.to_numeric(df['No. of Bedrooms'], errors='coerce').tolist(),
        'bath':        np.maximum(1, pd.to_numeric(df['No. of Bedrooms'], errors='coerce').fillna(2) - 1).tolist(),
        'parking':     pd.to_numeric(df.get('CarParking', pd.Series([0]*n)), errors='coerce').fillna(0).replace(9,0).clip(0,1).tolist(),
        'gym':         pd.to_numeric(df.get('Gymnasium', pd.Series([0]*n)), errors='coerce').fillna(0).replace(9,0).clip(0,1).tolist(),
        'pool':        pd.to_numeric(df.get('SwimmingPool', pd.Series([0]*n)), errors='coerce').fillna(0).replace(9,0).clip(0,1).tolist(),
        'security':    pd.to_numeric(df.get('24X7Security', pd.Series([0]*n)), errors='coerce').fillna(0).replace(9,0).clip(0,1).tolist(),
        'lift':        pd.to_numeric(df.get('LiftAvailable', pd.Series([0]*n)), errors='coerce').fillna(0).replace(9,0).clip(0,1).tolist(),
        'powerbackup': pd.to_numeric(df.get('PowerBackup', pd.Series([0]*n)), errors='coerce').fillna(0).replace(9,0).clip(0,1).tolist(),
        'clubhouse':   pd.to_numeric(df.get('ClubHouse', pd.Series([0]*n)), errors='coerce').fillna(0).replace(9,0).clip(0,1).tolist(),
        'school':      pd.to_numeric(df.get('School', pd.Series([0]*n)), errors='coerce').fillna(0).replace(9,0).clip(0,1).tolist(),
        'hospital':    pd.to_numeric(df.get('Hospital', pd.Series([0]*n)), errors='coerce').fillna(0).replace(9,0).clip(0,1).tolist(),
        'mall':        pd.to_numeric(df.get('ShoppingMall', pd.Series([0]*n)), errors='coerce').fillna(0).replace(9,0).clip(0,1).tolist(),
        'garden':      pd.to_numeric(df.get('LandscapedGardens', pd.Series([0]*n)), errors='coerce').fillna(0).replace(9,0).clip(0,1).tolist(),
        'wifi':        pd.to_numeric(df.get('Wifi', pd.Series([0]*n)), errors='coerce').fillna(0).replace(9,0).clip(0,1).tolist(),
        'furnished':   ['Unfurnished'] * n,
        'age':         [5] * n,
        'price':       pd.to_numeric(df['Price'], errors='coerce').tolist(),
    })
    print(f"Bangalore: {len(out)} rows")
    return out

def load_mumbai():
    path = os.path.join(BASE, 'Mumbai House Prices.csv')
    if not os.path.exists(path): return pd.DataFrame()
    df = pd.read_csv(path)
    n = len(df)
    price = [normalize_price_to_inr(p, u) for p, u in zip(df['price'].tolist(), df['price_unit'].fillna('L').tolist())]
    age_map = {'New': 0, 'Old': 10}
    out = pd.DataFrame({
        'city':        ['Mumbai'] * n,
        'location':    _str_col(df['locality']).tolist(),
        'sqft':        pd.to_numeric(df['area'], errors='coerce').tolist(),
        'bhk':         pd.to_numeric(df['bhk'], errors='coerce').tolist(),
        'bath':        np.maximum(1, pd.to_numeric(df['bhk'], errors='coerce').fillna(2) - 1).tolist(),
        'parking':     [1] * n,
        'gym':         [0] * n,
        'pool':        [0] * n,
        'security':    [1] * n,
        'lift':        [1] * n,
        'powerbackup': [1] * n,
        'clubhouse':   [0] * n,
        'school':      [0] * n,
        'hospital':    [0] * n,
        'mall':        [0] * n,
        'garden':      [0] * n,
        'wifi':        [0] * n,
        'furnished':   _str_col(df['type'], 'Unfurnished').tolist(),
        'age':         [age_map.get(str(a), 5) for a in df['age'].fillna('New').tolist()],
        'price':       price,
    })
    print(f"Mumbai: {len(out)} rows")
    return out

def load_chennai():
    path = os.path.join(BASE, 'chennai-properties.csv')
    if not os.path.exists(path): return pd.DataFrame()
    df = pd.read_csv(path)
    n = len(df)
    price = (pd.to_numeric(df['price_lakhs'], errors='coerce') * 100_000).tolist()
    out = pd.DataFrame({
        'city':        ['Chennai'] * n,
        'location':    _str_col(df['location']).tolist(),
        'sqft':        pd.to_numeric(df['area_sqft'], errors='coerce').tolist(),
        'bhk':         pd.to_numeric(df['bhk'], errors='coerce').tolist(),
        'bath':        np.maximum(1, pd.to_numeric(df['bhk'], errors='coerce').fillna(2) - 1).tolist(),
        'parking':     [1] * n,
        'gym':         [0] * n,
        'pool':        [0] * n,
        'security':    [1] * n,
        'lift':        [0] * n,
        'powerbackup': [0] * n,
        'clubhouse':   [0] * n,
        'school':      [0] * n,
        'hospital':    [0] * n,
        'mall':        [0] * n,
        'garden':      [0] * n,
        'wifi':        [0] * n,
        'furnished':   ['Unfurnished'] * n,
        'age':         [5] * n,
        'price':       price,
    })
    print(f"Chennai: {len(out)} rows")
    return out

def load_makaan():
    path = os.path.join(BASE, 'Makaan_Properties_Buy.csv')
    if not os.path.exists(path): return pd.DataFrame()
    df = pd.read_csv(path, encoding='latin-1', low_memory=False)
    n = len(df)
    # Parse Size: '1,750 sq ft' -> 1750.0
    sqft = pd.to_numeric(
        df['Size'].astype(str).str.replace(',', '', regex=False).str.extract(r'(\d+\.?\d*)')[0],
        errors='coerce'
    )
    # Parse Price: '75,00,000' -> 7500000
    price = pd.to_numeric(
        df['Price'].astype(str).str.replace(',', '', regex=False),
        errors='coerce'
    )
    bhk = pd.to_numeric(df['No_of_BHK'], errors='coerce')
    lift = pd.to_numeric(df['is_Apartment'].fillna(0), errors='coerce').fillna(0).clip(0,1)
    age = [{'1': 3, '0': 0}.get(str(x), 5) for x in df['is_ready_to_move'].fillna(5).tolist()]
    furn = _str_col(df['is_furnished'], 'Unfurnished').tolist()
    city = _str_col(df['City_name'], 'Unknown').tolist()
    loc  = _str_col(df['Locality_Name'], 'Unknown').tolist()
    out = pd.DataFrame({
        'city':        city,
        'location':    loc,
        'sqft':        sqft.tolist(),
        'bhk':         bhk.tolist(),
        'bath':        np.maximum(1, bhk.fillna(2) - 1).tolist(),
        'parking':     [1] * n,
        'gym':         [0] * n,
        'pool':        [0] * n,
        'security':    [1] * n,
        'lift':        lift.tolist(),
        'powerbackup': [0] * n,
        'clubhouse':   [0] * n,
        'school':      [0] * n,
        'hospital':    [0] * n,
        'mall':        [0] * n,
        'garden':      [0] * n,
        'wifi':        [0] * n,
        'furnished':   furn,
        'age':         age,
        'price':       price.tolist(),
    })
    print(f"Makaan: {len(out)} rows | Top cities: {out['city'].value_counts().head(3).to_dict()}")
    return out

def build_unified_dataset():
    print("Building unified dataset from all sources...")
    dfs = []
    for fn in [load_bangalore, load_mumbai, load_chennai, load_makaan]:
        try:
            d = fn()
            if len(d) > 0:
                dfs.append(d)
        except Exception as e:
            print(f"Loader error ({fn.__name__}): {e}")
            import traceback; traceback.print_exc()

    df = pd.concat(dfs, ignore_index=True)
    print(f"Total merged: {len(df)} rows")

    # All string columns must stay as plain str
    for col in ['city', 'location', 'furnished']:
        df[col] = df[col].astype(object).astype(str).str.strip()

    # Clean bad string values
    df.loc[df['city'].isin(['0', 'nan', '', 'None']), 'city'] = 'Unknown'
    df.loc[df['location'].isin(['0', 'nan', '', 'None']), 'location'] = 'Unknown'
    df.loc[df['furnished'].isin(['0', 'nan', '', 'None']), 'furnished'] = 'Unfurnished'

    # Numeric cleanup (numeric cols only)
    for col in ['sqft', 'bhk', 'bath', 'parking', 'age', 'gym', 'pool', 'security',
                'lift', 'powerbackup', 'clubhouse', 'school', 'hospital', 'mall', 'garden', 'wifi', 'price']:
        df[col] = pd.to_numeric(df[col], errors='coerce')

    df = df.dropna(subset=['price', 'sqft', 'bhk'])
    df = df[df['price'].between(100_000, 900_000_000)]
    df = df[df['sqft'].between(100, 50_000)]
    df = df[df['bhk'].between(1, 15)]
    df = df[np.isfinite(df['price']) & np.isfinite(df['sqft'])]
    df = df.drop_duplicates(subset=['city', 'location', 'sqft', 'bhk', 'price'])

    # Fill numeric NAs with 0
    num_cols = ['bath', 'parking', 'age', 'gym', 'pool', 'security', 'lift',
                'powerbackup', 'clubhouse', 'school', 'hospital', 'mall', 'garden', 'wifi']
    for col in num_cols:
        df[col] = df[col].fillna(0).clip(0, 1 if col != 'bath' and col != 'parking' and col != 'age' else 999)

    out_path = os.path.join(BASE, 'dataset.csv')
    df.to_csv(out_path, index=False)
    print(f"\nDone! Saved {len(df)} rows to dataset.csv")
    print(f"Cities: {df['city'].value_counts().head(8).to_dict()}")
    return df

if __name__ == '__main__':
    build_unified_dataset()
