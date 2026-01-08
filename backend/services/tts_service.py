from gtts import gTTS
import os
import uuid

STATIC_AUDIO_FOLDER = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'static', 'audio')

if not os.path.exists(STATIC_AUDIO_FOLDER):
    os.makedirs(STATIC_AUDIO_FOLDER)

def text_to_speech(text, lang='ta'):
    try:
        tts = gTTS(text=text, lang=lang, slow=False)
        filename = f"speech_{uuid.uuid4()}.mp3"
        filepath = os.path.join(STATIC_AUDIO_FOLDER, filename)
        tts.save(filepath)
        
        
        return f"/static/audio/{filename}"
    except Exception as e:
        print(f"TTS Error: {e}")
        return None
