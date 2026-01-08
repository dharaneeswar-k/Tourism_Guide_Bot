class ChatUI {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
    }

    addMessage(text, sender, animate = true) {
        const row = document.createElement('div');
        row.className = `msg-row ${sender}`;

        if (sender === 'ai') {
            const avatar = document.createElement('div');
            avatar.className = 'msg-avatar ai';
            avatar.innerHTML = '<i class="fa-solid fa-robot"></i>';
            row.appendChild(avatar);
        }

        const content = document.createElement('div');
        content.className = 'msg-content';

        if (typeof marked !== 'undefined') {
            content.innerHTML = marked.parse(text);
        } else {
            content.innerText = text;
        }

        row.appendChild(content);
        this.container.appendChild(row);
        this.scrollToBottom();
    }

    addImage(imageUrl, sender) {
        const row = document.createElement('div');
        row.className = `msg-row ${sender}`;

        if (sender === 'ai') {
            const avatar = document.createElement('div');
            avatar.className = 'msg-avatar ai';
            avatar.innerHTML = '<i class="fa-solid fa-robot"></i>';
            row.appendChild(avatar);
        }

        const content = document.createElement('div');
        content.className = 'msg-content media-content';
        content.style.padding = '5px'; // Minimal padding for images

        const img = document.createElement('img');
        img.src = imageUrl;
        img.style.maxWidth = '100%';
        img.style.borderRadius = '8px';
        img.style.maxHeight = '300px';
        img.style.display = 'block';

        content.appendChild(img);
        row.appendChild(content);
        this.container.appendChild(row);
        this.scrollToBottom();
    }

    showTyping() {
        const row = document.createElement('div');
        row.id = 'typing-dots';
        row.className = 'msg-row ai';
        row.innerHTML = `
            <div class="msg-avatar ai"><i class="fa-solid fa-robot"></i></div>
            <div class="msg-content" style="display:flex; gap:5px; align-items:center;">
                <span class="dot" style="width:6px; height:6px; background:white; border-radius:50%; animation:bounce 1s infinite;"></span>
                <span class="dot" style="width:6px; height:6px; background:white; border-radius:50%; animation:bounce 1s infinite 0.2s;"></span>
                <span class="dot" style="width:6px; height:6px; background:white; border-radius:50%; animation:bounce 1s infinite 0.4s;"></span>
            </div>
        `;
        this.container.appendChild(row);
        this.scrollToBottom();
    }

    hideTyping() {
        const el = document.getElementById('typing-dots');
        if (el) el.remove();
    }

    scrollToBottom() {
        this.container.scrollTop = this.container.scrollHeight;
    }
}

const chatUI = new ChatUI('chat-container');
