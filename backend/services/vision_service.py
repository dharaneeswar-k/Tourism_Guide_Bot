import os
from google import genai
from dotenv import load_dotenv
from PIL import Image

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_VISION_KEY"))

def analyze_image_stream(image_file):
    try:
        image_bytes = image_file.read()
        
        image_file.seek(0)
        
        try:
             img = Image.open(image_file)
        except Exception as pil_err:
             print(f"PIL Validation Error: {pil_err}")
             return "Invalid image format."

        prompt = """
        Identify this monument or landmark in Tamil Nadu. 
        Provide a brief historical and cultural summary.
        Format the response with:
        **Name:** [Name]
        **Description:** [Description]
        **Location:** [Location]
        """
        
        
        response = client.models.generate_content(
            model="gemini-flash-latest",
            contents=[prompt, img]
        )
        return response.text
    except Exception as e:
        print(f"Vision API Error: {e}")
        import traceback
        traceback.print_exc()
        return f"Could not analyze the image. \nError details: {str(e)}"
