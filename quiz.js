class QuizSystem {
    constructor() {
        this.currentQuiz = null;
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.quizTimer = null;
        this.timeLeft = 0;
        this.quizStartTime = null;
        this.quizPaused = false;
        this.quizCompleted = false;
        this.settings = {
            shuffleQuestions: true,
            shuffleOptions: true,
            showTimer: true,
            showPoints: true,
            autoSave: true,
            confirmSubmit: true,
            soundEffects: true
        };
        this.loadSettings();
        this.init();
    }

    init() {
        console.log('🧠 Quiz System Initializing...');
        this.loadSavedProgress();
        this.setupEventListeners();
        this.setupKeyboardShortcuts();
        console.log('✅ Quiz System Ready');
    }

    loadSettings() {
        try {
            const savedSettings = localStorage.getItem('quizrush_quiz_settings');
            if (savedSettings) this.settings = { ...this.settings, ...JSON.parse(savedSettings) };
        } catch (error) {
            console.error('Error loading quiz settings:', error);
        }
    }

    saveSettings() {
        try {
            localStorage.setItem('quizrush_quiz_settings', JSON.stringify(this.settings));
        } catch (error) {
            console.error('Error saving quiz settings:', error);
        }
    }

    loadSavedProgress() {
        try {
            const savedProgress = localStorage.getItem('quizrush_current_quiz');
            if (savedProgress) {
                const progress = JSON.parse(savedProgress);
                const savedTime = new Date(progress.timestamp);
                const currentTime = new Date();
                const hoursDiff = Math.abs(currentTime - savedTime) / 36e5;
                if (hoursDiff < 24) {
                    this.currentQuiz = progress.quiz;
                    this.currentQuestionIndex = progress.currentQuestionIndex;
                    this.userAnswers = progress.userAnswers;
                    this.timeLeft = progress.timeLeft || 900;
                    console.log('Loaded saved quiz progress');
                    return true;
                } else localStorage.removeItem('quizrush_current_quiz');
            }
        } catch (error) {
            console.error('Error loading saved progress:', error);
        }
        return false;
    }

    saveProgress() {
        if (!this.currentQuiz || !this.settings.autoSave) return;
        try {
            const progress = {
                quiz: this.currentQuiz,
                currentQuestionIndex: this.currentQuestionIndex,
                userAnswers: this.userAnswers,
                timeLeft: this.timeLeft,
                timestamp: new Date().toISOString()
            };
            localStorage.setItem('quizrush_current_quiz', JSON.stringify(progress));
        } catch (error) {
            console.error('Error saving quiz progress:', error);
        }
    }

    clearProgress() {
        localStorage.removeItem('quizrush_current_quiz');
        this.currentQuiz = null;
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.timeLeft = 0;
        this.quizCompleted = false;
    }

    setupEventListeners() {}

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (!this.currentQuiz || e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
            if (e.key >= '1' && e.key <= '4') {
                const optionIndex = parseInt(e.key) - 1;
                if (optionIndex < this.getCurrentQuestion().options.length) this.selectAnswer(optionIndex);
            }
            switch(e.key) {
                case 'ArrowLeft': this.previousQuestion(); break;
                case 'ArrowRight': this.nextQuestion(); break;
                case ' ': e.preventDefault(); this.togglePause(); break;
                case 'Escape': if (this.quizPaused) this.togglePause(); break;
            }
        });
    }

    startQuiz(subject, grade, options = {}) {
        console.log(`Starting quiz: ${subject} - Grade ${grade}`);
        let questions = [];
        if (window.QuizData && window.QuizData.getQuiz) questions = window.QuizData.getQuiz(subject, grade) || [];
        if (questions.length === 0) throw new Error(`No questions found for ${subject} grade ${grade}`);
        
        if (this.settings.shuffleQuestions) questions = this.shuffleArray([...questions]);
        if (this.settings.shuffleOptions) {
            questions = questions.map(q => ({
                ...q,
                options: this.shuffleArray([...q.options]),
                correct: q.correct
            }));
        }
        
        this.currentQuiz = {
            subject: subject,
            grade: grade,
            questions: questions,
            totalQuestions: questions.length,
            totalPoints: questions.reduce((sum, q) => sum + q.points, 0),
            startTime: new Date().toISOString(),
            settings: { ...this.settings }
        };
        
        this.currentQuestionIndex = 0;
        this.userAnswers = new Array(questions.length).fill(null);
        this.timeLeft = options.timeLimit || 900;
        this.quizStartTime = Date.now();
        this.quizCompleted = false;
        this.quizPaused = false;
        this.startTimer();
        this.saveProgress();
        this.playSound('start');
        return this.currentQuiz;
    }

    getCurrentQuestion() {
        if (!this.currentQuiz || !this.currentQuiz.questions[this.currentQuestionIndex]) return null;
        return this.currentQuiz.questions[this.currentQuestionIndex];
    }

    getQuestion(index) {
        if (!this.currentQuiz || index < 0 || index >= this.currentQuiz.questions.length) return null;
        return this.currentQuiz.questions[index];
    }

    getAnsweredCount() {
        return this.userAnswers.filter(answer => answer !== null).length;
    }

    getUnansweredCount() {
        return this.userAnswers.filter(answer => answer === null).length;
    }

    getProgressPercentage() {
        if (!this.currentQuiz) return 0;
        return Math.round((this.getAnsweredCount() / this.currentQuiz.totalQuestions) * 100);
    }

    selectAnswer(answerIndex) {
        if (!this.currentQuiz || this.quizCompleted || this.quizPaused) return false;
        const question = this.getCurrentQuestion();
        if (!question || answerIndex < 0 || answerIndex >= question.options.length) return false;
        this.userAnswers[this.currentQuestionIndex] = answerIndex;
        this.playSound('select');
        if (this.settings.autoSave) this.saveProgress();
        return true;
    }

    clearAnswer() {
        if (!this.currentQuiz) return false;
        this.userAnswers[this.currentQuestionIndex] = null;
        this.saveProgress();
        this.playSound('clear');
        return true;
    }

    markForReview() {
        if (!this.currentQuiz) return false;
        const question = this.getCurrentQuestion();
        question.review = !question.review;
        this.playSound(question.review ? 'mark' : 'unmark');
        return question.review;
    }

    goToQuestion(index) {
        if (!this.currentQuiz || index < 0 || index >= this.currentQuiz.questions.length) return false;
        this.currentQuestionIndex = index;
        this.playSound('navigate');
        return true;
    }

    previousQuestion() {
        if (!this.currentQuiz || this.currentQuestionIndex === 0) return false;
        this.currentQuestionIndex--;
        this.playSound('navigate');
        return true;
    }

    nextQuestion() {
        if (!this.currentQuiz || this.currentQuestionIndex === this.currentQuiz.questions.length - 1) return false;
        this.currentQuestionIndex++;
        this.playSound('navigate');
        return true;
    }

    startTimer() {
        if (this.quizTimer) clearInterval(this.quizTimer);
        this.quizTimer = setInterval(() => {
            if (!this.quizPaused && !this.quizCompleted) {
                this.timeLeft--;
                this.updateTimerDisplay();
                this.checkTimeWarnings();
                if (this.timeLeft <= 0) this.timeUp();
            }
        }, 1000);
        this.updateTimerDisplay();
    }

    updateTimerDisplay() {
        const timerElement = document.getElementById('quiz-timer');
        if (!timerElement) return;
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        timerElement.classList.remove('warning', 'danger');
        if (this.timeLeft <= 300) timerElement.classList.add('warning');
        if (this.timeLeft <= 60) timerElement.classList.add('danger');
    }

    checkTimeWarnings() {
        if (!this.settings.soundEffects) return;
        if (this.timeLeft === 300 || this.timeLeft === 60) this.playSound('warning');
        if (this.timeLeft <= 10 && this.timeLeft > 0) this.playSound('tick');
    }

    timeUp() {
        clearInterval(this.quizTimer);
        this.quizTimer = null;
        this.quizCompleted = true;
        this.playSound('timeup');
        setTimeout(() => this.submitQuiz(), 1000);
    }

    togglePause() {
        this.quizPaused = !this.quizPaused;
        if (this.quizPaused) {
            clearInterval(this.quizTimer);
            this.playSound('pause');
        } else {
            this.startTimer();
            this.playSound('resume');
        }
        return this.quizPaused;
    }

    addTime(seconds) {
        this.timeLeft += seconds;
        this.updateTimerDisplay();
        this.playSound('timeadd');
    }

    async submitQuiz(force = false) {
        if (!this.currentQuiz || this.quizCompleted) return null;
        if (this.settings.confirmSubmit && !force) {
            const confirmed = await this.showConfirmation();
            if (!confirmed) return null;
        }
        if (this.quizTimer) {
            clearInterval(this.quizTimer);
            this.quizTimer = null;
        }
        this.quizCompleted = true;
        const results = this.calculateResults();
        this.clearProgress();
        this.playSound('complete');
        this.saveQuizResults(results);
        return results;
    }

    async showConfirmation() {
        const unanswered = this.getUnansweredCount();
        const reviewCount = this.currentQuiz.questions.filter(q => q.review).length;
        return new Promise((resolve) => {
            const modal = document.createElement('div');
            modal.className = 'quiz-confirmation-modal';
            modal.innerHTML = `
                <div class="confirmation-content">
                    <h3><i class="fas fa-check-circle"></i> Submit Quiz?</h3>
                    <div class="confirmation-stats">
                        ${unanswered > 0 ? `
                            <div class="stat-item warning">
                                <i class="fas fa-exclamation-triangle"></i>
                                <span>${unanswered} soal belum dijawab</span>
                            </div>
                        ` : ''}
                        ${reviewCount > 0 ? `
                            <div class="stat-item info">
                                <i class="fas fa-flag"></i>
                                <span>${reviewCount} soal ditandai review</span>
                            </div>
                        ` : ''}
                        <div class="stat-item">
                            <i class="fas fa-clock"></i>
                            <span>Sisa waktu: ${Math.floor(this.timeLeft / 60)}:${(this.timeLeft % 60).toString().padStart(2, '0')}</span>
                        </div>
                    </div>
                    <p>Setelah disubmit, Anda tidak dapat mengubah jawaban.</p>
                    <div class="confirmation-actions">
                        <button class="btn btn-secondary" id="cancelSubmit">Kembali ke Quiz</button>
                        <button class="btn btn-primary" id="confirmSubmit">Ya, Submit Sekarang</button>
                    </div>
                </div>
            `;
            modal.style.cssText = `
                position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(0,0,0,0.5); display: flex; align-items: center;
                justify-content: center; z-index: 9999; animation: fadeIn 0.3s ease;
            `;
            document.body.appendChild(modal);
            
            if (!document.getElementById('confirmationModalStyles')) {
                const style = document.createElement('style');
                style.id = 'confirmationModalStyles';
                style.textContent = `
                    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                    .confirmation-content { background: white; border-radius: 16px; padding: 24px; max-width: 400px; width: 90%; box-shadow: 0 10px 30px rgba(0,0,0,0.2); animation: slideUp 0.3s ease; }
                    @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
                    .confirmation-content h3 { color: #333; margin-bottom: 20px; display: flex; align-items: center; gap: 10px; }
                    .confirmation-stats { background: #f8f9fa; border-radius: 12px; padding: 16px; margin-bottom: 20px; }
                    .stat-item { display: flex; align-items: center; gap: 10px; padding: 8px 0; color: #666; }
                    .stat-item.warning { color: #FFA502; }
                    .stat-item.info { color: #2D9CDB; }
                    .confirmation-actions { display: flex; gap: 12px; margin-top: 20px; }
                    .confirmation-actions .btn { flex: 1; }
                `;
                document.head.appendChild(style);
            }
            
            document.getElementById('cancelSubmit').addEventListener('click', () => { modal.remove(); resolve(false); });
            document.getElementById('confirmSubmit').addEventListener('click', () => { modal.remove(); resolve(true); });
            modal.addEventListener('click', (e) => { if (e.target === modal) { modal.remove(); resolve(false); } });
        });
    }

    calculateResults() {
        if (!this.currentQuiz) return null;
        let score = 0;
        let totalPoints = 0;
        let correctAnswers = [];
        let incorrectAnswers = [];
        let unanswered = [];
        
        this.currentQuiz.questions.forEach((question, index) => {
            const userAnswer = this.userAnswers[index];
            totalPoints += question.points;
            if (userAnswer === null) unanswered.push(index);
            else if (userAnswer === question.correct) {
                score += question.points;
                correctAnswers.push(index);
            } else incorrectAnswers.push(index);
        });
        
        const timeSpent = Math.floor((Date.now() - this.quizStartTime) / 1000);
        const accuracy = this.currentQuiz.totalQuestions > 0 ? Math.round((correctAnswers.length / this.currentQuiz.totalQuestions) * 100) : 0;
        const speed = timeSpent > 0 ? Math.round((this.currentQuiz.totalQuestions / (timeSpent / 60)) * 10) / 10 : 0;
        const basePoints = score;
        const timeBonus = this.calculateTimeBonus(timeSpent);
        const streakBonus = this.calculateStreakBonus();
        const perfectBonus = correctAnswers.length === this.currentQuiz.totalQuestions ? 100 : 0;
        const totalEarned = basePoints + timeBonus + streakBonus + perfectBonus;
        
        return {
            quizId: `quiz_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            subject: this.currentQuiz.subject,
            grade: this.currentQuiz.grade,
            score: correctAnswers.length,
            totalQuestions: this.currentQuiz.totalQuestions,
            totalPoints: totalPoints,
            pointsEarned: totalEarned,
            timeSpent: timeSpent,
            accuracy: accuracy,
            speed: speed,
            correctAnswers: correctAnswers,
            incorrectAnswers: incorrectAnswers,
            unanswered: unanswered,
            completedAt: new Date().toISOString(),
            details: { basePoints: basePoints, timeBonus: timeBonus, streakBonus: streakBonus, perfectBonus: perfectBonus },
            questions: this.currentQuiz.questions.map((q, i) => ({
                ...q,
                userAnswer: this.userAnswers[i],
                isCorrect: this.userAnswers[i] === q.correct
            }))
        };
    }

    calculateTimeBonus(timeSpent) {
        const maxTime = 900;
        const maxBonus = 50;
        if (timeSpent <= 300) return maxBonus;
        else if (timeSpent <= 600) return Math.round(maxBonus * 0.7);
        else if (timeSpent <= 900) return Math.round(maxBonus * 0.3);
        return 0;
    }

    calculateStreakBonus() {
        let streak = 0;
        if (window.authSystem && window.authSystem.currentUser) streak = window.authSystem.currentUser.streak?.current || 0;
        else if (window.UserDB && window.UserDB.currentUser) streak = window.UserDB.currentUser.streak?.current || 0;
        if (streak >= 7) return 50;
        if (streak >= 3) return 25;
        return 0;
    }

    saveQuizResults(results) {
        if (!results) return;
        if (window.UserDB) {
            const userId = window.UserDB.currentUser?.id;
            if (userId) window.UserDB.addQuizResult(userId, results);
        }
        try {
            const quizHistory = JSON.parse(localStorage.getItem('quizrush_quiz_history') || '[]');
            quizHistory.unshift(results);
            if (quizHistory.length > 100) quizHistory.pop();
            localStorage.setItem('quizrush_quiz_history', JSON.stringify(quizHistory));
        } catch (error) {
            console.error('Error saving quiz history:', error);
        }
    }

    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    playSound(soundName) {
        if (!this.settings.soundEffects) return;
        const sounds = {
            'start': { freq: 523.25, duration: 200 },
            'select': { freq: 659.25, duration: 100 },
            'correct': { freq: 783.99, duration: 200 },
            'incorrect': { freq: 392.00, duration: 300 },
            'navigate': { freq: 440.00, duration: 50 },
            'mark': { freq: 554.37, duration: 150 },
            'unmark': { freq: 493.88, duration: 150 },
            'pause': { freq: 349.23, duration: 300 },
            'resume': { freq: 523.25, duration: 200 },
            'timeup': { freq: 311.13, duration: 500 },
            'warning': { freq: 622.25, duration: 500 },
            'tick': { freq: 1000, duration: 50 },
            'timeadd': { freq: 659.25, duration: 300 },
            'complete': { freq: 783.99, duration: 500 }
        };
        const sound = sounds[soundName];
        if (!sound) return;
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.value = sound.freq;
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + sound.duration / 1000);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + sound.duration / 1000);
    }

    getQuestionAnalysis(questionIndex) {
        if (!this.currentQuiz || questionIndex < 0 || questionIndex >= this.currentQuiz.questions.length) return null;
        const question = this.currentQuiz.questions[questionIndex];
        const userAnswer = this.userAnswers[questionIndex];
        const isCorrect = userAnswer === question.correct;
        return {
            question: question.question,
            options: question.options,
            correctAnswer: question.correct,
            correctOption: question.options[question.correct],
            userAnswer: userAnswer,
            userOption: userAnswer !== null ? question.options[userAnswer] : null,
            isCorrect: isCorrect,
            points: question.points,
            pointsEarned: isCorrect ? question.points : 0,
            explanation: question.explanation,
            difficulty: question.difficulty,
            category: question.category,
            timeSpent: this.getQuestionTime(questionIndex)
        };
    }

    getQuestionTime(questionIndex) { return 0; }

    getQuizAnalysis() {
        if (!this.currentQuiz) return null;
        const results = this.calculateResults();
        if (!results) return null;
        const analysis = {
            overall: {
                score: results.score,
                totalQuestions: results.totalQuestions,
                accuracy: results.accuracy,
                timeSpent: results.timeSpent,
                speed: results.speed,
                pointsEarned: results.pointsEarned
            },
            byDifficulty: {
                easy: { correct: 0, total: 0 },
                medium: { correct: 0, total: 0 },
                hard: { correct: 0, total: 0 },
                very_hard: { correct: 0, total: 0 }
            },
            byCategory: {},
            questions: []
        };
        
        this.currentQuiz.questions.forEach((question, index) => {
            const isCorrect = this.userAnswers[index] === question.correct;
            const difficulty = question.difficulty || 'medium';
            if (!analysis.byDifficulty[difficulty]) analysis.byDifficulty[difficulty] = { correct: 0, total: 0 };
            analysis.byDifficulty[difficulty].total++;
            if (isCorrect) analysis.byDifficulty[difficulty].correct++;
            
            const category = question.category || 'uncategorized';
            if (!analysis.byCategory[category]) analysis.byCategory[category] = { correct: 0, total: 0 };
            analysis.byCategory[category].total++;
            if (isCorrect) analysis.byCategory[category].correct++;
            
            analysis.questions.push({
                index: index,
                question: question.question,
                difficulty: difficulty,
                category: category,
                isCorrect: isCorrect,
                points: question.points,
                userAnswer: this.userAnswers[index],
                correctAnswer: question.correct
            });
        });
        return analysis;
    }

    exportQuizData() {
        if (!this.currentQuiz) return null;
        const exportData = {
            quiz: this.currentQuiz,
            userAnswers: this.userAnswers,
            currentQuestionIndex: this.currentQuestionIndex,
            timeLeft: this.timeLeft,
            timestamp: new Date().toISOString()
        };
        return JSON.stringify(exportData, null, 2);
    }

    importQuizData(jsonString) {
        try {
            const importData = JSON.parse(jsonString);
            if (!importData.quiz || !importData.userAnswers) throw new Error('Invalid quiz data format');
            this.currentQuiz = importData.quiz;
            this.userAnswers = importData.userAnswers;
            this.currentQuestionIndex = importData.currentQuestionIndex || 0;
            this.timeLeft = importData.timeLeft || 900;
            if (this.timeLeft > 0 && !this.quizCompleted) this.startTimer();
            return true;
        } catch (error) {
            console.error('Error importing quiz data:', error);
            return false;
        }
    }

    destroy() {
        if (this.quizTimer) {
            clearInterval(this.quizTimer);
            this.quizTimer = null;
        }
        this.currentQuiz = null;
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.quizCompleted = false;
        this.quizPaused = false;
    }
}

if (typeof window !== 'undefined') window.quizSystem = new QuizSystem();
if (typeof module !== 'undefined' && module.exports) module.exports = QuizSystem;