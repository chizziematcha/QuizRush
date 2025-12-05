class AuthSystem {
    constructor() {
        this.currentUser = null;
        this.isInitialized = false;
        this.init();
    }

    async init() {
        console.log('🔐 Auth Initializing...');
        if (document.readyState === 'loading') {
            await new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve));
        }
        this.setupEventListeners();
        this.checkExistingSession();
        this.isInitialized = true;
        console.log('✅ Auth Ready');
    }

    setupEventListeners() {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        
        const registerForm = document.getElementById('registerForm');
        if (registerForm) registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        
        const tabButtons = document.querySelectorAll('.tab-btn');
        tabButtons.forEach(button => button.addEventListener('click', (e) => this.switchTab(e)));
        
        document.addEventListener('click', (e) => {
            if (e.target.closest('.toggle-password')) this.togglePasswordVisibility(e.target.closest('.toggle-password'));
        });
        
        const socialButtons = document.querySelectorAll('.btn-social');
        socialButtons.forEach(button => button.addEventListener('click', () => this.handleSocialLogin(button)));
        
        const forgotLink = document.querySelector('.forgot-link');
        if (forgotLink) forgotLink.addEventListener('click', (e) => { e.preventDefault(); this.showForgotPasswordModal(); });
        
        const closeButtons = document.querySelectorAll('.close, .modal-close');
        closeButtons.forEach(button => button.addEventListener('click', () => this.closeModal(button.closest('.modal'))));
        
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => modal.addEventListener('click', (e) => { if (e.target === modal) this.closeModal(modal); }));
    }

    checkExistingSession() {
        try {
            const storedUser = localStorage.getItem('quizrush_current_user');
            if (!storedUser) return false;
            this.currentUser = JSON.parse(storedUser);
            
            const currentPage = window.location.pathname.toLowerCase();
            const isLoginPage = currentPage.includes('index.html') || currentPage.endsWith('/') || currentPage.includes('login');
            if (isLoginPage) {
                console.log('✅ User sudah login, redirect ke dashboard...');
                setTimeout(() => window.location.href = 'home.html', 1000);
            }
            
            console.log('📊 User session ditemukan:', this.currentUser.username);
            return true;
        } catch (error) {
            console.error('❌ Error checking session:', error);
            this.clearSession();
            return false;
        }
    }

    async handleLogin(e) {
        e.preventDefault();
        const form = e.target;
        const submitButton = form.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses...';
        submitButton.disabled = true;
        
        try {
            const usernameInput = form.querySelector('#username');
            const passwordInput = form.querySelector('#password');
            const rememberInput = form.querySelector('#remember');
            const credentials = {
                username: usernameInput ? usernameInput.value.trim() : '',
                password: passwordInput ? passwordInput.value.trim() : '',
                remember: rememberInput ? rememberInput.checked : false
            };
            
            if (!credentials.username || !credentials.password) throw new Error('Username dan password harus diisi');
            const result = await this.authenticate(credentials);
            
            if (result.success) {
                this.showNotification('Login berhasil!', 'success');
                if (credentials.remember) localStorage.setItem('quizrush_remember', 'true');
                setTimeout(() => window.location.href = 'home.html', 1000);
            } else throw new Error(result.message || 'Login gagal');
        } catch (error) {
            this.showNotification(error.message, 'error');
            console.error('Login error:', error);
            form.classList.add('shake');
            setTimeout(() => form.classList.remove('shake'), 500);
        } finally {
            submitButton.innerHTML = originalButtonText;
            submitButton.disabled = false;
        }
    }

    async handleRegister(e) {
        e.preventDefault();
        const form = e.target;
        const submitButton = form.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mendaftarkan...';
        submitButton.disabled = true;
        
        try {
            const usernameInput = form.querySelector('#regUsername');
            const emailInput = form.querySelector('#regEmail');
            const passwordInput = form.querySelector('#regPassword');
            const confirmPasswordInput = form.querySelector('#regConfirmPassword');
            const gradeInput = form.querySelector('#regGrade');
            const agreeTermsInput = form.querySelector('#agreeTerms');
            const userData = {
                username: usernameInput ? usernameInput.value.trim() : '',
                email: emailInput ? emailInput.value.trim() : '',
                password: passwordInput ? passwordInput.value.trim() : '',
                confirmPassword: confirmPasswordInput ? confirmPasswordInput.value.trim() : '',
                grade: gradeInput ? gradeInput.value : '',
                agreeTerms: agreeTermsInput ? agreeTermsInput.checked : false
            };
            
            const validation = this.validateRegistration(userData);
            if (!validation.valid) throw new Error(validation.message);
            const result = await this.registerUser(userData);
            
            if (result.success) {
                this.showNotification('Pendaftaran berhasil!', 'success');
                this.switchToTab('login');
                const loginUsername = document.getElementById('username');
                if (loginUsername) loginUsername.value = userData.username;
                form.reset();
            } else throw new Error(result.message || 'Pendaftaran gagal');
        } catch (error) {
            this.showNotification(error.message, 'error');
            console.error('Registration error:', error);
        } finally {
            submitButton.innerHTML = originalButtonText;
            submitButton.disabled = false;
        }
    }

    validateRegistration(userData) {
        if (!userData.username || !userData.email || !userData.password || !userData.confirmPassword) {
            return { valid: false, message: 'Semua field harus diisi' };
        }
        if (userData.username.length < 3) return { valid: false, message: 'Username minimal 3 karakter' };
        if (!/^[a-zA-Z0-9_]+$/.test(userData.username)) return { valid: false, message: 'Username hanya boleh mengandung huruf, angka, dan underscore' };
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(userData.email)) return { valid: false, message: 'Format email tidak valid' };
        
        if (userData.password.length < 6) return { valid: false, message: 'Password minimal 6 karakter' };
        if (userData.password !== userData.confirmPassword) return { valid: false, message: 'Password tidak cocok' };
        if (!userData.agreeTerms) return { valid: false, message: 'Anda harus menyetujui syarat dan ketentuan' };
        
        return { valid: true };
    }

    async authenticate(credentials) {
        await new Promise(resolve => setTimeout(resolve, 800));
        try {
            if (window.UserDB) {
                const result = window.UserDB.login(credentials.username, credentials.password);
                if (result.success) {
                    this.currentUser = result.user;
                    this.saveSession();
                    return { success: true, user: result.user };
                } else return { success: false, message: result.message };
            }
            
            const demoAccounts = {
                'demo': { password: 'demo123', user: this.getDemoUser('demo') },
                'andi': { password: 'andi123', user: this.getDemoUser('andi') },
                'budi': { password: 'budi123', user: this.getDemoUser('budi') }
            };
            
            const account = demoAccounts[credentials.username];
            if (account && account.password === credentials.password) {
                this.currentUser = account.user;
                this.saveSession();
                return { success: true, user: account.user };
            }
            return { success: false, message: 'Username atau password salah' };
        } catch (error) {
            console.error('Authentication error:', error);
            return { success: false, message: 'Terjadi kesalahan saat login' };
        }
    }

    async registerUser(userData) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        try {
            if (window.UserDB) return window.UserDB.register(userData);
            
            const existingUsers = JSON.parse(localStorage.getItem('quizrush_users') || '[]');
            if (existingUsers.some(u => u.username === userData.username)) return { success: false, message: 'Username sudah digunakan' };
            if (existingUsers.some(u => u.email === userData.email)) return { success: false, message: 'Email sudah terdaftar' };
            
            const newUser = {
                id: `user_${Date.now()}`,
                username: userData.username,
                email: userData.email,
                password: userData.password,
                grade: parseInt(userData.grade) || 10,
                points: 0,
                streak: { current: 0, longest: 0, lastActive: null },
                achievements: [],
                redeemedItems: [],
                quizHistory: [],
                quizProgress: {},
                transactions: [],
                settings: { theme: 'light', notifications: true, sound: true, autoSave: true },
                createdAt: new Date().toISOString(),
                lastLogin: new Date().toISOString(),
                totalStudyTime: 0,
                level: 1,
                xp: 0,
                nextLevelXp: 100
            };
            
            newUser.achievements.push({
                id: 'welcome',
                title: 'Selamat Datang!',
                description: 'Bergabung dengan QuizRush',
                unlocked: true,
                unlockedAt: new Date().toISOString(),
                reward: 0
            });
            
            existingUsers.push(newUser);
            localStorage.setItem('quizrush_users', JSON.stringify(existingUsers));
            localStorage.setItem('quizrush_current_user', JSON.stringify(newUser));
            this.currentUser = newUser;
            
            return { success: true, user: newUser, message: 'Pendaftaran berhasil!' };
        } catch (error) {
            console.error('Registration error:', error);
            return { success: false, message: 'Terjadi kesalahan saat pendaftaran' };
        }
    }

    getDemoUser(username) {
        const demoUsers = {
            'demo': { id: 'demo_user_001', username: 'demo', email: 'demo@quizrush.com', grade: 10, points: 250, streak: { current: 5, longest: 10 }, achievements: [], redeemedItems: ['video-matematika-10'], quizHistory: [], level: 3, xp: 450 },
            'andi': { id: 'user_002', username: 'andi', email: 'andi@email.com', grade: 11, points: 185, streak: { current: 2, longest: 7 }, achievements: [], redeemedItems: [], quizHistory: [], level: 2, xp: 200 },
            'budi': { id: 'user_003', username: 'budi', email: 'budi@email.com', grade: 12, points: 320, streak: { current: 10, longest: 15 }, achievements: [], redeemedItems: ['video-matematika-10', 'modul-fisika-10'], quizHistory: [], level: 5, xp: 800 }
        };
        return demoUsers[username] || demoUsers.demo;
    }

    saveSession() {
        if (this.currentUser) {
            localStorage.setItem('quizrush_current_user', JSON.stringify(this.currentUser));
            localStorage.setItem('quizrush_last_login', new Date().toISOString());
        }
    }

    clearSession() {
        this.currentUser = null;
        localStorage.removeItem('quizrush_current_user');
        localStorage.removeItem('quizrush_remember');
    }

    logout() {
        this.clearSession();
        window.location.href = 'index.html';
    }

    switchTab(e) {
        e.preventDefault();
        const tab = e.target.closest('.tab-btn');
        if (!tab || tab.classList.contains('active')) return;
        const tabId = tab.getAttribute('data-tab');
        
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        tab.classList.add('active');
        
        document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
        document.getElementById(`${tabId}Form`).classList.add('active');
        
        const activeForm = document.getElementById(`${tabId}Form`);
        activeForm.style.animation = 'none';
        setTimeout(() => activeForm.style.animation = 'fadeIn 0.3s ease', 10);
    }

    switchToTab(tabName) {
        const tabButton = document.querySelector(`.tab-btn[data-tab="${tabName}"]`);
        if (tabButton) tabButton.click();
    }

    togglePasswordVisibility(button) {
        const input = button.parentElement.querySelector('input');
        const icon = button.querySelector('i');
        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    }

    handleSocialLogin(button) {
        const provider = button.classList.contains('google') ? 'google' : 'github';
        this.showNotification(`Login dengan ${provider} akan segera hadir!`, 'info');
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses...';
        button.disabled = true;
        setTimeout(() => {
            this.showNotification('Fitur login sosial sedang dalam pengembangan', 'warning');
            button.innerHTML = provider === 'google' ? '<i class="fab fa-google"></i> Google' : '<i class="fab fa-github"></i> GitHub';
            button.disabled = false;
        }, 1500);
    }

    showForgotPasswordModal() {
        const modal = document.getElementById('forgotPasswordModal');
        if (!modal) this.createForgotPasswordModal();
        else modal.style.display = 'block';
    }

    createForgotPasswordModal() {
        const modalHTML = `
            <div class="modal" id="forgotPasswordModal">
                <div class="modal-content">
                    <span class="close">&times;</span>
                    <h2>Reset Password</h2>
                    <form id="forgotPasswordForm">
                        <div class="form-group">
                            <label for="resetEmail"><i class="fas fa-envelope"></i> Email</label>
                            <input type="email" id="resetEmail" required placeholder="Masukkan email terdaftar">
                        </div>
                        <p class="modal-info">Link reset password akan dikirim ke email Anda.</p>
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-paper-plane"></i> Kirim Link Reset
                        </button>
                    </form>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        const modal = document.getElementById('forgotPasswordModal');
        const form = document.getElementById('forgotPasswordForm');
        form.addEventListener('submit', (e) => this.handleForgotPassword(e));
        modal.style.display = 'block';
    }

    async handleForgotPassword(e) {
        e.preventDefault();
        const form = e.target;
        const email = form.querySelector('#resetEmail').value.trim();
        const button = form.querySelector('button[type="submit"]');
        const originalText = button.innerHTML;
        if (!email) {
            this.showNotification('Email harus diisi', 'error');
            return;
        }
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
        button.disabled = true;
        await new Promise(resolve => setTimeout(resolve, 1500));
        this.showNotification('Link reset password telah dikirim ke email Anda', 'success');
        this.closeModal(document.getElementById('forgotPasswordModal'));
        button.innerHTML = originalText;
        button.disabled = false;
        form.reset();
    }

    closeModal(modal) {
        if (modal) modal.style.display = 'none';
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `auth-notification ${type}`;
        notification.innerHTML = `
            <div class="notification-icon">
                <i class="${this.getNotificationIcon(type)}"></i>
            </div>
            <div class="notification-message">${message}</div>
        `;
        
        if (!document.getElementById('authNotificationStyles')) {
            const style = document.createElement('style');
            style.id = 'authNotificationStyles';
            style.textContent = `
                .auth-notification { position: fixed; top: 20px; right: 20px; background: white; padding: 16px 24px; border-radius: 12px; box-shadow: 0 5px 20px rgba(0,0,0,0.15); display: flex; align-items: center; gap: 12px; max-width: 400px; transform: translateX(120%); transition: transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55); z-index: 9999; border-left: 4px solid #8A2BE2; }
                .auth-notification.show { transform: translateX(0); }
                .auth-notification.success { border-left-color: #2ED573; }
                .auth-notification.error { border-left-color: #FF4757; }
                .auth-notification.warning { border-left-color: #FFA502; }
                .auth-notification.info { border-left-color: #2D9CDB; }
                .notification-icon { font-size: 1.2rem; }
                .notification-icon i { color: inherit; }
                .auth-notification.success .notification-icon { color: #2ED573; }
                .auth-notification.error .notification-icon { color: #FF4757; }
                .auth-notification.warning .notification-icon { color: #FFA502; }
                .auth-notification.info .notification-icon { color: #2D9CDB; }
                .notification-message { flex: 1; font-size: 0.95rem; line-height: 1.4; color: #333; }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        setTimeout(() => notification.classList.add('show'), 10);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => { if (notification.parentNode) notification.parentNode.removeChild(notification); }, 300);
        }, 5000);
    }

    getNotificationIcon(type) {
        const icons = { 'success': 'fas fa-check-circle', 'error': 'fas fa-exclamation-circle', 'warning': 'fas fa-exclamation-triangle', 'info': 'fas fa-info-circle' };
        return icons[type] || 'fas fa-info-circle';
    }

    checkPasswordStrength(password) {
        if (!password) return { score: 0, text: '' };
        let score = 0;
        let feedback = [];
        if (password.length >= 8) score += 1; else feedback.push('Minimal 8 karakter');
        if (/[a-z]/.test(password)) score += 1; else feedback.push('Huruf kecil');
        if (/[A-Z]/.test(password)) score += 1; else feedback.push('Huruf besar');
        if (/\d/.test(password)) score += 1; else feedback.push('Angka');
        if (/[^A-Za-z0-9]/.test(password)) score += 1; else feedback.push('Karakter khusus');
        
        let strength = ''; let color = '';
        if (score <= 2) { strength = 'Lemah'; color = '#FF4757'; }
        else if (score === 3) { strength = 'Cukup'; color = '#FFA502'; }
        else if (score === 4) { strength = 'Kuat'; color = '#2D9CDB'; }
        else { strength = 'Sangat Kuat'; color = '#2ED573'; }
        
        return { score: score, strength: strength, color: color, feedback: feedback, maxScore: 5 };
    }

    startInactivityTimer() {
        let timeout;
        const resetTimer = () => {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                if (this.currentUser && !window.location.pathname.includes('index.html')) {
                    this.showNotification('Session berakhir karena tidak aktif', 'warning');
                    this.logout();
                }
            }, 30 * 60 * 1000);
        };
        ['click', 'mousemove', 'keypress', 'scroll'].forEach(event => document.addEventListener(event, resetTimer));
        resetTimer();
    }

    getCurrentUser() { return this.currentUser; }
    isAuthenticated() { return !!this.currentUser; }
    updateUserData(updates) {
        if (!this.currentUser) return false;
        this.currentUser = { ...this.currentUser, ...updates };
        this.saveSession();
        return true;
    }
}

document.addEventListener('DOMContentLoaded', () => { window.authSystem = new AuthSystem(); });
if (typeof module !== 'undefined' && module.exports) { module.exports = AuthSystem; }