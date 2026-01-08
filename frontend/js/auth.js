class Auth {
    constructor() {
        this.user = JSON.parse(localStorage.getItem('tn_user')) || null;
    }

    isLoggedIn() {
        return !!this.user;
    }

    getUser() {
        return this.user;
    }

    async login(email, password) {
        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();

            if (res.ok) {
                this.user = data; // {token, user_id, name}
                localStorage.setItem('tn_user', JSON.stringify(data));
                return { success: true };
            } else {
                return { success: false, error: data.error };
            }
        } catch (e) {
            return { success: false, error: "Network error" };
        }
    }

    async register(name, email, password) {
        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });
            const data = await res.json();

            if (res.ok) {
                return { success: true };
            } else {
                return { success: false, error: data.error };
            }
        } catch (e) {
            return { success: false, error: "Network error" };
        }
    }

    logout() {
        this.user = null;
        localStorage.removeItem('tn_user');
        window.location.reload();
    }
    setupLoginUI() {
        const loginForm = document.getElementById('login-form');
        const regForm = document.getElementById('register-form');
        const viewLogin = document.getElementById('view-login');
        const viewReg = document.getElementById('view-register');
        const toReg = document.getElementById('go-to-register');
        const toLogin = document.getElementById('go-to-login');
        const errBox = document.getElementById('auth-error');

        toReg.onclick = (e) => {
            e.preventDefault();
            viewLogin.classList.add('d-none');
            viewReg.classList.remove('d-none');
        };
        toLogin.onclick = (e) => {
            e.preventDefault();
            viewReg.classList.add('d-none');
            viewLogin.classList.remove('d-none');
        };

        loginForm.onsubmit = async (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const pass = document.getElementById('login-password').value;

            const btn = loginForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Signing In...';
            btn.disabled = true;

            const res = await this.login(email, pass);
            if (res.success) {
                window.location.href = 'index.html';
            } else {
                errBox.innerText = res.error;
                errBox.classList.remove('d-none');
                btn.innerText = originalText;
                btn.disabled = false;
            }
        };

        regForm.onsubmit = async (e) => {
            e.preventDefault();
            const name = document.getElementById('reg-name').value;
            const email = document.getElementById('reg-email').value;
            const pass = document.getElementById('reg-password').value;

            const btn = regForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Creating Account...';
            btn.disabled = true;

            const res = await this.register(name, email, pass);
            if (res.success) {
                alert("Account created! Please Login.");
                window.location.reload();
            } else {
                errBox.innerText = res.error;
                errBox.classList.remove('d-none');
                btn.innerText = originalText;
                btn.disabled = false;
            }
        };
    }
}

const auth = new Auth();
