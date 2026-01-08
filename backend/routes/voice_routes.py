from flask import Blueprint, request, jsonify
from services.tts_service import text_to_speech

voice_bp = Blueprint('voice', __name__)

@voice_bp.route('/tts', methods=['POST'])
def tts():
    data = request.json
    text = data.get('text')
    lang = data.get('language', 'ta')
    
    if not text:
        return jsonify({"error": "No text provided"}), 400
        
    audio_url = text_to_speech(text, lang)
    
    if not audio_url:
        return jsonify({"error": "TTS failed"}), 500
        
    return jsonify({
        "audio_url": audio_url
    })
