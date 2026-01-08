class API {
    constructor() {
        this.baseUrl = '/api';
    }

    async sendChat(text, session_id) {
        try {
            const user = auth.getUser();
            const userId = user ? user.user_id : null;

            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text, session_id, user_id: userId })
            });
            return await response.json();
        } catch (e) {
            console.error("API Error:", e);
            throw e;
        }
    }

    async getSessions() {
        const user = auth.getUser();
        const userId = user ? user.user_id : null;
        const res = await fetch(`/api/sessions?user_id=${userId}`);
        return await res.json();
    }

    async createSession() {
        const user = auth.getUser();
        const userId = user ? user.user_id : null;
        const res = await fetch('/api/sessions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user_id: userId })
        });
        return await res.json();
    }

    async getHistory(sessionId) {
        const res = await fetch(`/api/sessions/${sessionId}`);
        return await res.json();
    }

    async deleteSession(sessionId) {
        const res = await fetch(`/api/sessions/${sessionId}`, { method: 'DELETE' });
        return res.ok;
    }

    async getTTS(text, lang) {
        const response = await fetch('/api/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text, language: lang })
        });
        return await response.json();
    }

    async uploadImage(file) {
        const formData = new FormData();
        formData.append('image', file);
        const response = await fetch('/api/vision', {
            method: 'POST',
            body: formData
        });
        return await response.json();
    }

    async getRoute(lat, lon, destination, start_location = null) {
        const response = await fetch('/api/route', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ lat, lon, destination, start_location })
        });
        return await response.json();
    }
}

const api = new API();
