from flask import Blueprint, request, jsonify
from services.vision_service import analyze_image_stream
import os

vision_bp = Blueprint('vision', __name__)

@vision_bp.route('/vision', methods=['POST'])
def vision():
    if 'image' not in request.files:
        return jsonify({"error": "No image file provided"}), 400
        
    image = request.files['image']
    if image.filename == '':
        return jsonify({"error": "No selected file"}), 400

    
    description = analyze_image_stream(image)
    
    return jsonify({
        "description": description
    })
