class App {
    constructor() {
        this.currentSessionId = null;
        this.currentLang = 'en';
        this.init();
    }

    async init() {
        if (!auth.isLoggedIn()) {
            window.location.href = 'login.html';
            return;
        }
        this.showApp();
    }

    showAuthModal() {
        document.getElementById('auth-overlay').classList.add('d-flex');
        document.querySelector('.app-container').classList.add('blur-when-auth');

        const showLogin = document.getElementById('switch-to-login');
        const showReg = document.getElementById('switch-to-register');
        const loginForm = document.getElementById('login-form');
        const regForm = document.getElementById('register-form');
        const errBox = document.getElementById('auth-error');

        showReg.onclick = (e) => { e.preventDefault(); loginForm.classList.add('d-none'); regForm.classList.remove('d-none'); }
        showLogin.onclick = (e) => { e.preventDefault(); regForm.classList.add('d-none'); loginForm.classList.remove('d-none'); }

        loginForm.onsubmit = async (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const pass = document.getElementById('login-password').value;
            const res = await auth.login(email, pass);
            if (res.success) {
                window.location.reload();
            } else {
                errBox.innerText = res.error;
            }
        };

        regForm.onsubmit = async (e) => {
            e.preventDefault();
            const name = document.getElementById('reg-name').value;
            const email = document.getElementById('reg-email').value;
            const pass = document.getElementById('reg-password').value;
            const res = await auth.register(name, email, pass);
            if (res.success) {
                alert("Registered! Please Login.");
                window.location.reload();
            } else {
                errBox.innerText = res.error;
            }
        };
    }

    async showApp() {
        const u = auth.getUser();
        if (u) document.getElementById('user-display-name').innerText = u.name;

        document.getElementById('logout-btn').onclick = () => auth.logout();

        this.setupEventListeners();
        await this.loadSessions();
        await this.createNewSession();
    }

    setupEventListeners() {
        document.getElementById('send-btn').addEventListener('click', () => this.handleSend());
        document.getElementById('user-input').addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); this.handleSend(); }
        });
        document.getElementById('user-input').addEventListener('input', function () {
            this.style.height = 'auto';
            this.style.height = this.scrollHeight + 'px';
        });

        document.getElementById('btn-new-chat').addEventListener('click', () => this.createNewSession());
        document.getElementById('mobile-new-chat').addEventListener('click', () => this.createNewSession());
        document.getElementById('sidebar-toggle').addEventListener('click', () => {
            document.getElementById('sidebar').classList.toggle('open');
            document.getElementById('mobile-overlay').classList.toggle('active');
        });

        document.getElementById('mobile-overlay').addEventListener('click', () => {
            document.getElementById('sidebar').classList.remove('open');
            document.getElementById('mobile-overlay').classList.remove('active');
        });


        document.getElementById('mic-btn').addEventListener('click', () => this.toggleVoice());
        document.getElementById('image-btn').addEventListener('click', () => document.getElementById('image-input').click());
        document.getElementById('image-input').addEventListener('change', (e) => this.handleImage(e));
    }

    async loadSessions() {
        try {
            const sessions = await api.getSessions();
            const list = document.getElementById('history-list');
            list.innerHTML = '';

            sessions.forEach(s => {
                const item = document.createElement('div');
                item.className = 'history-item';

                const content = document.createElement('div');
                content.className = 'history-item-content';
                content.innerText = s.title;
                content.onclick = () => this.loadSession(s.id);

                const menu = document.createElement('div');
                menu.className = 'history-menu';

                const btn = document.createElement('button');
                btn.className = 'btn-dots';
                btn.innerHTML = '<i class="fa-solid fa-ellipsis-vertical"></i>';

                const dropdown = document.createElement('div');
                dropdown.className = 'menu-dropdown';

                const delBtn = document.createElement('button');
                delBtn.className = 'btn-delete';
                delBtn.innerText = 'Delete';
                delBtn.onclick = async (e) => {
                    e.stopPropagation(); // Prevent loading session
                    if (confirm('Delete this chat?')) {
                        delBtn.innerText = 'Deleting...';
                        delBtn.disabled = true;
                        e.stopPropagation();

                        await api.deleteSession(s.id);
                        setTimeout(() => {
                            this.loadSessions();
                            if (this.currentSessionId === s.id) this.createNewSession();
                        }, 300);
                    }
                };

                btn.onclick = (e) => {
                    e.stopPropagation();
                    document.querySelectorAll('.menu-dropdown').forEach(d => {
                        if (d !== dropdown) d.classList.remove('show');
                    });
                    dropdown.classList.toggle('show');
                };

                dropdown.appendChild(delBtn);
                menu.appendChild(btn);
                menu.appendChild(dropdown);

                item.appendChild(content);
                item.appendChild(menu);
                list.appendChild(item);
            });

            document.addEventListener('click', () => {
                document.querySelectorAll('.menu-dropdown').forEach(d => d.classList.remove('show'));
            });

        } catch (e) {
            console.error("Failed to load history", e);
        }
    }

    async createNewSession() {
        this.currentSessionId = null;
        this.clearChatUI();
        this.showWelcome(true);
        document.querySelectorAll('.history-item').forEach(i => i.classList.remove('active'));
    }

    async loadSession(id) {
        this.currentSessionId = id;
        this.clearChatUI();
        this.showWelcome(false);

        const msgs = await api.getHistory(id);
        msgs.forEach(m => chatUI.addMessage(m.content, m.role === 'user' ? 'user' : 'ai', false));

        document.getElementById('sidebar').classList.remove('open');
    }

    async handleSend() {
        const input = document.getElementById('user-input');
        const text = input.value.trim();
        if (!text) return;

        input.value = '';
        input.style.height = 'auto';

        this.showWelcome(false);
        chatUI.addMessage(text, 'user');
        chatUI.showTyping();

        try {
            const data = await api.sendChat(text, this.currentSessionId);

            if (!this.currentSessionId && data.session_id) {
                this.currentSessionId = data.session_id;
            }

            chatUI.hideTyping();
            chatUI.addMessage(data.response, 'ai');

            this.currentLang = data.language_code;
            this.speak(data.response);

            this.loadSessions();

        } catch (e) {
            chatUI.hideTyping();
            chatUI.addMessage("Connection error. Please try again.", 'ai');
        }
    }

    sendParams(text) {
        document.getElementById('user-input').value = text;
        this.handleSend();
    }

    async handleImage(e) {
        if (!e.target.files.length) return;
        const file = e.target.files[0];

        this.showWelcome(false);

        const blobUrl = URL.createObjectURL(file);
        chatUI.addImage(blobUrl, 'user');

        chatUI.showTyping();

        try {
            const data = await api.uploadImage(file);
            chatUI.hideTyping();
            chatUI.addMessage(`**Analysis Result:**\n${data.description}`, 'ai');
            this.speak(data.description);
        } catch (error) {
            chatUI.hideTyping();
            chatUI.addMessage("Failed to analyze image.", 'ai');
        }
        document.getElementById('image-input').value = '';
    }

    clearChatUI() {
        const rows = document.querySelectorAll('.msg-row');
        rows.forEach(r => r.remove());
    }

    showWelcome(show) {
        const screen = document.getElementById('welcome-screen');
        if (show) screen.classList.remove('hidden');
        else screen.classList.add('hidden');
    }

    async speak(text) {
        try {
            const data = await api.getTTS(text, this.currentLang);
            if (data.audio_url) voiceHandler.playAudio(data.audio_url);
        } catch (e) { console.error(e); }
    }

    toggleVoice() {
        const btn = document.getElementById('mic-btn');
        if (voiceHandler.isListening) return;

        btn.classList.add('active');
        voiceHandler.startListening(
            (txt) => {
                document.getElementById('user-input').value = txt;
                btn.classList.remove('active');
                this.handleSend();
            },
            () => btn.classList.remove('active'),
            (err) => btn.classList.remove('active')
        );
    }


}

const app = new App();
