import os
import pandas as pd
import json

def extract_all_locations():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    all_files = [f for f in os.listdir(base_dir) if f.endswith('.csv')]
    
    locations = set()
    
    for f in all_files:
        filepath = os.path.join(base_dir, f)
        print(f"Reading {f}...")
        try:
            # Only read the first few columns or try to find location columns
            # to avoid loading massive files entirely into memory if possible, 
            # but chunking is safer.
            for chunk in pd.read_csv(filepath, chunksize=100000, low_memory=False, encoding='utf-8', on_bad_lines='skip'):
                cols = [c.lower().strip() for c in chunk.columns]
                chunk.columns = cols
                
                # Check potential location columns
                loc_col = None
                for c in ['location', 'locality', 'locality_name', 'city_name', 'region']:
                    if c in cols:
                        loc_col = c
                        break
                
                if loc_col:
                    locs = chunk[loc_col].dropna().astype(str).unique()
                    for loc in locs:
                        locations.add(loc)
        except Exception as e:
            try:
                for chunk in pd.read_csv(filepath, chunksize=100000, low_memory=False, encoding='latin1', on_bad_lines='skip'):
                    cols = [c.lower().strip() for c in chunk.columns]
                    chunk.columns = cols
                    loc_col = None
                    for c in ['location', 'locality', 'locality_name', 'city_name', 'region']:
                        if c in cols:
                            loc_col = c
                            break
                    if loc_col:
                        locs = chunk[loc_col].dropna().astype(str).unique()
                        for loc in locs:
                            locations.add(loc)
            except Exception as e2:
                print(f"Error reading {f}: {e2}")

    locations_list = sorted(list(locations))
    out_path = os.path.join(base_dir, 'locations.json')
    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(locations_list, f)
    
    print(f"Extracted {len(locations_list)} unique locations to locations.json")

if __name__ == "__main__":
    extract_all_locations()
