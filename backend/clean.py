import pandas as pd
import numpy as np

def clean_data():
    print("Loading data from Bangalore.csv...")
    df = pd.read_csv('Bangalore.csv')
    
    # Required features based on prompt and what's available
    df = df.rename(columns={
        'Price': 'price',
        'Area': 'total_sqft',
        'Location': 'location',
        'No. of Bedrooms': 'bhk',
        'Gymnasium': 'gym',
        'SwimmingPool': 'pool',
        'LiftAvailable': 'lift',
        '24X7Security': 'security',
        'PowerBackup': 'power_backup',
        'CarParking': 'parking'
    })
    
    features = ['price', 'total_sqft', 'location', 'bhk', 'gym', 'pool', 'lift', 'security', 'power_backup', 'parking']
    
    # Check if these columns exist, then keep them
    existing_features = [f for f in features if f in df.columns]
    df = df[existing_features]
    
    # The dataset uses 9 for 'Not mentioned' according to Kaggle
    for col in ['gym', 'pool', 'lift', 'security', 'power_backup', 'parking']:
        if col in df.columns:
            df[col] = df[col].replace(9, 0)
        
    df = df.dropna()
    
    df.to_csv('cleaned.csv', index=False)
    print("Cleaned shape:", df.shape)
    print("Saved to cleaned.csv")

if __name__ == '__main__':
    clean_data()
