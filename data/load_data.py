import json
import requests
import sys
from pathlib import Path

# Configuration
API_BASE_URL = "http://localhost:8000"
DATA_FILE = Path(__file__).parent / "sample_tourism_data.json"

def load_data():
    """Load sample tourism data into the database"""
    
    try:
        with open(DATA_FILE, 'r') as f:
            data = json.load(f)
        
        print("Loading sample tourism data...")
        
        # Load destinations
        print("\n📍 Loading destinations...")
        destination_map = {}
        for dest in data.get("destinations", []):
            try:
                response = requests.post(
                    f"{API_BASE_URL}/destinations",
                    json=dest,
                    timeout=5
                )
                if response.status_code == 200:
                    result = response.json()
                    destination_map[dest['name']] = result.get('id', len(destination_map) + 1)
                    print(f"  ✅ Created destination: {dest['name']}")
            except Exception as e:
                print(f"  ❌ Error creating destination {dest['name']}: {e}")
        
        # Load tours
        print("\n🎫 Loading tours...")
        for tour in data.get("tours", []):
            try:
                response = requests.post(
                    f"{API_BASE_URL}/tours",
                    json=tour,
                    timeout=5
                )
                if response.status_code == 200:
                    print(f"  ✅ Created tour: {tour['title']}")
            except Exception as e:
                print(f"  ❌ Error creating tour {tour['title']}: {e}")
        
        # Load hotels
        print("\n🏨 Loading hotels...")
        for hotel in data.get("hotels", []):
            try:
                response = requests.post(
                    f"{API_BASE_URL}/hotels",
                    json=hotel,
                    timeout=5
                )
                if response.status_code == 200:
                    print(f"  ✅ Created hotel: {hotel['name']}")
            except Exception as e:
                print(f"  ❌ Error creating hotel {hotel['name']}: {e}")
        
        print("\n✨ Data loading complete!")
        
    except FileNotFoundError:
        print(f"Error: Data file not found at {DATA_FILE}")
        sys.exit(1)
    except Exception as e:
        print(f"Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    load_data()
