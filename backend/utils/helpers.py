from deep_translator import GoogleTranslator
import os

def translate_text(text, target_lang):
    try:
        if not text:
            return ""
        if target_lang == 'en':
             return GoogleTranslator(source='auto', target='en').translate(text)
        else:
             return GoogleTranslator(source='auto', target=target_lang).translate(text)
    except Exception as e:
        print(f"Translation error: {e}")
        return text
