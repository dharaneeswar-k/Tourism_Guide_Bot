from flask import Blueprint, request, jsonify
from services.map_service import generate_map_html

map_bp = Blueprint('map', __name__)

@map_bp.route('/route', methods=['POST'])
def route():
    data = request.json
    user_lat = data.get('lat')
    user_lon = data.get('lon')
    destination = data.get('destination')
    
    start_name = data.get('start_location')
    
    has_coords = user_lat is not None and user_lon is not None
    if not (has_coords or start_name) or not destination:
         return jsonify({"error": "Missing location data (provide GPS or Start City)"}), 400
        
    map_html = generate_map_html(user_lat, user_lon, destination, start_name=start_name)
    
    if not map_html:
        return jsonify({"error": "Could not generate map"}), 500
        
    return jsonify({
        "map_html": map_html
    })

@map_bp.route('/route-data', methods=['POST'])
def route_data():
    data = request.json
    user_lat = data.get('lat')
    user_lon = data.get('lon')
    destination = data.get('destination')
    start_name = data.get('start_location')
    
    if not ((user_lat and user_lon) or start_name) or not destination:
         return jsonify({"error": "Missing location data"}), 400
         
    from services.map_service import get_route_data
    result = get_route_data(user_lat, user_lon, destination, start_name)
    
    if "error" in result:
        return jsonify(result), 400
        
    return jsonify(result)
