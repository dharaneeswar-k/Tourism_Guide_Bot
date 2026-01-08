class VoiceHandler {
    constructor(language = 'ta-IN') {
        this.recognition = null;
        this.isListening = false;
        this.language = language;
        this.validBrowser = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;

        if (this.validBrowser) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = language; // 'ta-IN' or 'en-US'
        }
    }

    setLanguage(langCode) {
        this.language = langCode == 'ta' ? 'ta-IN' : 'en-US';
        if (this.recognition) {
            this.recognition.lang = this.language;
        }
    }

    startListening(onResult, onEnd, onError) {
        if (!this.validBrowser) {
            alert("Speech recognition not supported in this browser.");
            return;
        }

        if (this.isListening) {
            this.recognition.stop();
            return;
        }

        this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            onResult(transcript);
        };

        this.recognition.onerror = (event) => {
            console.error("Speech Error:", event.error);
            if (onError) onError(event.error);
        };

        this.recognition.onend = () => {
            this.isListening = false;
            if (onEnd) onEnd();
        };

        this.recognition.start();
        this.isListening = true;
    }

    playAudio(url) {
        const audio = new Audio(url);
        audio.play().catch(e => console.log("Audio play failed (interaction needed?):", e));
    }
}

const voiceHandler = new VoiceHandler();
