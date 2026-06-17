import os
import pandas as pd

base_dir = "c:/Real Estate Price Analyzer/backend"
files = ["Makaan_Properties_Buy.csv", "Mumbai House Prices.csv", "chennai-properties.csv"]

for f in files:
    path = os.path.join(base_dir, f)
    if os.path.exists(path):
        try:
            df = pd.read_csv(path, nrows=5)
            print(f"--- {f} ---")
            print("Columns:", list(df.columns))
            print("Row 0:", df.iloc[0].to_dict())
            print("\n")
        except Exception as e:
            print(f"Error reading {f}: {e}")
