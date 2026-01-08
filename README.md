# AI-Powered Multilingual Heritage Tourism Guide for Tamil Nadu

## Project Overview
This project is an advanced AI-powered web application designed to act as a personal heritage tourism guide for Tamil Nadu. It leverages Generative AI, Computer Vision, and Speech technologies to provide an interactive, multilingual experience for tourists. Users can chat with the AI, upload photos of monuments for instant identification, and get navigation routes to heritage sites.

## Features
- **Multilingual AI Chat**: Interactive chat interface supporting Tamil and English.
- **Monument Recognition (Vision)**: Upload photos of temples or monuments to get instant historical details.
- **Voice Interaction**: Speak to the bot and hear responses in the selected language.
- **Smart Navigation**: Integrated maps to generate routes from the user's location to the destination.
- **Responsive Design**: Mobile-first UI resembling modern chat applications.

## Technical Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (No Frameworks).
- **Backend**: Python 3, Flask.
- **AI Core**: Google Gemini Pro (Text), Gemini Pro Vision (Images).
- **Services**: 
    - `gTTS` (Google Text-to-Speech) for audio.
    - `Deep Translator` for language processing.
    - `Folium` & `OpenRouteService` for mapping.

## Setup Instructions

### Prerequisites
- Python 3.8 or higher installed.
- API Keys for:
    - Google Gemini (Text & Vision)
    - OpenRouteService (Maps)

### Installation
1.  **Clone/Open the project folder.**
2.  **Install Dependencies**:
    ```bash
    pip install -r backend/requirements.txt
    ```
3.  **Configure Environment**:
    - Rename `backend/.env.example` to `backend/.env`.
    - Open `.env` and paste your API keys:
      ```env
      GEMINI_API_KEY=your_key_here
      GEMINI_VISION_KEY=your_key_here
      OPENROUTE_API_KEY=your_key_here
      ```

### Running the Application
**Windows**:
Double-click `run.bat` script.

**Linux/Mac**:
Run `./run.sh` in the terminal.

**Manual Start**:
```bash
cd backend
python app.py
```
Open your browser and navigate to: `http://localhost:5000`

## How It Works (College Explanation)
1.  **Chat System**: The frontend captures user input (text or voice) and sends it to the Flask backend. The backend uses `Deep Translator` to standardize input to English, processes it with `Gemini AI`, and translates the response back to the user's preferred language.
2.  **Vision System**: When an image is uploaded, it is streamed to the `Gemini Vision API`, which analyzes the visual features to identify landmarks and returns a structured description.
3.  **Voice System**: The application uses the Web Speech API for speech-to-text in the browser. For text-to-speech, the backend converts the AI's response into an audio file using `gTTS`, which is then played back by the browser.
4.  **Navigation**: The backend uses `GeoPy` to convert place names into coordinates and `OpenRouteService` to calculate driving paths. `Folium` is then used to generate an interactive HTML map layer.

## Note for Evaluators
This project demonstrates the integration of multiple modern API services into a cohesive full-stack application without relying on heavy frontend frameworks, ensuring a lightweight and explainable codebase.
