import folium
import openrouteservice
from geopy.geocoders import Nominatim
import os
from dotenv import load_dotenv

load_dotenv()

ORS_API_KEY = os.getenv("ORS_API_KEY")
geolocator = Nominatim(user_agent="tamil_nadu_tourism_guide")

def get_coordinates(place_name):
    try:
        location = geolocator.geocode(f"{place_name}, Tamil Nadu, India")
        if location:
            return location.latitude, location.longitude
        return None, None
    except Exception as e:
        print(f"Geocoding Error: {e}")
        return None, None

def generate_map_html(user_lat, user_lon, destination_name, start_name=None):
    try:
        if start_name and (user_lat is None or user_lon is None):
            user_lat, user_lon = get_coordinates(start_name)
            if not user_lat:
                return None
        
        dest_lat, dest_lon = get_coordinates(destination_name)
        if not dest_lat:
            return None
        
        m = folium.Map(location=[user_lat, user_lon], zoom_start=10)
        
        folium.Marker(
            [user_lat, user_lon], 
            popup=start_name if start_name else "Your Location",
            icon=folium.Icon(color='blue', icon='user')
        ).add_to(m)
        
        folium.Marker(
            [dest_lat, dest_lon], 
            popup=destination_name,
            icon=folium.Icon(color='red', icon='info-sign')
        ).add_to(m)
        
        try:
            import requests
            url = f"http://router.project-osrm.org/route/v1/driving/{user_lon},{user_lat};{dest_lon},{dest_lat}?overview=full&geometries=geojson"
            response = requests.get(url, timeout=5)
            
            if response.status_code == 200:
                data = response.json()
                if "routes" in data and len(data["routes"]) > 0:
                    route_geom = data["routes"][0]["geometry"]
                    folium.GeoJson(route_geom, name='route', style_function=lambda x: {'color': 'blue', 'weight': 5}).add_to(m)
                    
                    duration = data["routes"][0].get("duration", 0) / 60 # minutes
                    distance = data["routes"][0].get("distance", 0) / 1000 # km
                    folium.Marker(
                        [dest_lat, dest_lon],
                        popup=f"{destination_name}\n({distance:.1f} km, {duration:.0f} min)",
                        icon=folium.Icon(color='red', icon='info-sign')
                    ).add_to(m)
                else:
                    raise Exception("OSRM returned no routes")
            else:
                 raise Exception(f"OSRM API Failed: {response.status_code}")

        except Exception as e:
            print(f"Routing Error (OSRM Fallback): {e}")
            folium.PolyLine([ [user_lat, user_lon], [dest_lat, dest_lon] ], color="red").add_to(m)

        return m._repr_html_()
    except Exception as e:
        import traceback
        traceback.print_exc()
        print(f"Map Generation CRITICAL Error: {e}")
        return None

def get_route_data(user_lat, user_lon, destination_name, start_name=None):
    """
    Returns raw JSON data for the frontend to render:
    {
        "geometry": geojson_dict,
        "distance_km": float,
        "duration_min": float,
        "dest_coords": [lat, lon]
    }
    """
    try:
        if start_name and (user_lat is None or user_lon is None):
            user_lat, user_lon = get_coordinates(start_name)
            if not user_lat: return {"error": "Start location not found"}
        
        dest_lat, dest_lon = get_coordinates(destination_name)
        if not dest_lat: return {"error": "Destination not found"}

        import requests
        url = f"http://router.project-osrm.org/route/v1/driving/{user_lon},{user_lat};{dest_lon},{dest_lat}?overview=full&geometries=geojson"
        response = requests.get(url, timeout=5)
        
        if response.status_code != 200:
            return {"error": "Routing service unavailable"}
            
        data = response.json()
        if "routes" not in data or len(data["routes"]) == 0:
             return {"error": "No route found"}
             
        route = data["routes"][0]
        
        return {
            "geometry": route["geometry"],
            "distance_km": route["distance"] / 1000,
            "duration_min": route["duration"] / 60,
            "start_coords": [user_lat, user_lon],
            "dest_coords": [dest_lat, dest_lon]
        }
    except Exception as e:
        print(f"Route Data Error: {e}")
        return {"error": str(e)}
