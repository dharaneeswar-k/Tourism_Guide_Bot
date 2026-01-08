from flask import Flask, send_from_directory
from flask_cors import CORS
import os
from dotenv import load_dotenv

env_path = os.path.join(os.path.dirname(__file__), '.env')
load_dotenv(env_path)

from routes.chat_routes import chat_bp
from routes.vision_routes import vision_bp
from routes.voice_routes import voice_bp
from routes.map_routes import map_bp
from routes.auth_routes import auth_bp  # New

app = Flask(__name__, static_folder="../frontend", template_folder="../frontend")
CORS(app) 

app.register_blueprint(chat_bp, url_prefix='/api')
app.register_blueprint(vision_bp, url_prefix='/api')
app.register_blueprint(voice_bp, url_prefix='/api')
app.register_blueprint(map_bp, url_prefix='/api')
app.register_blueprint(auth_bp, url_prefix='/api/auth') # New

@app.route('/')
def index():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/static/audio/<path:filename>')
def serve_audio(filename):
    audio_dir = os.path.join(os.path.dirname(__file__), 'static', 'audio')
    return send_from_directory(audio_dir, filename)

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory(app.static_folder, path)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
