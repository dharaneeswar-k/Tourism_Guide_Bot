import os
import json
from google import genai
from dotenv import load_dotenv

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def generate_ai_response(user_text: str, context_history: list = None) -> dict:
    """
    Generates a response and detects the language automatically.
    Returns a dict: { "response": str, "language_code": str }
    """
    try:
        system_persona = """
        You are an elite AI Heritage Guide for Tamil Nadu.
        
        RULES:
        1. ANALYZE the language of the user's input.
        2. RESPOND IN THE SAME LANGUAGE (Tamil or English).
        3. IF Tamil: Use formal yet accessible Tamil.
        4. IF English: Use professional, engaging English.
        5. OUTPUT FORMAT: strict JSON only. No markdown formatting around it.
        
        JSON STRUCTURE:
        {
            "response": "Your actual response text here...",
            "language_code": "ta" (if response is Tamil) OR "en" (if response is English)
        }
        """
        
        messages = f"System: {system_persona}\n"
        
        if context_history:
            for msg in context_history[-5:]: # Keep last 5 turns context
                 messages += f"{msg['role']}: {msg['content']}\n"
        
        messages += f"User: {user_text}\n"

        response = client.models.generate_content(
            model="gemini-3-flash-preview",
            contents=messages,
            config={
                'response_mime_type': 'application/json'
            }
        )
        
        try:
            return json.loads(response.text)
        except json.JSONDecodeError:
            return {
                "response": response.text,
                "language_code": "en" 
            }
            
    except Exception as e:
        if "429" in str(e) or "RESOURCE_EXHAUSTED" in str(e):
             print(f"Gemini Option C Triggered: {e}")
             return {
                "response": "Based on historical records, this heritage site is an important cultural landmark of Tamil Nadu, known for its architectural brilliance and historical significance. (Demo Fallback Mode)",
                "language_code": "en"
             }
        
        print(f"Gemini API Error: {e}")
        return {
            "response": "I encountered a connection error. Please try again.",
            "language_code": "en"
        }
