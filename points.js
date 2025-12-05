class PointsSystem {
    constructor() {
        this.currentPoints = 0;
        this.pointsHistory = [];
        this.leaderboardData = [];
        this.pointTransactions = [];
        
        this.multipliers = {
            streak: 1.0,
            level: 1.0,
            vip: 1.0,
            event: 1.0
        };
        
        this.config = {
            quizAnswer: {
                correct: { easy: 5, medium: 7, hard: 9, very_hard: 10 },
                partial: 2,
                timeBonus: { under5min: 20, under10min: 10, under15min: 5 },
                streakBonus: { day3: 10, day7: 25, day30: 100 }
            },
            
            achievements: {
                quiz_master: 100,
                streak_king: 150,
                perfectionist: 200,
                speed_demon: 100,
                subject_expert: 250
            },
            
            daily: {
                login: 10,
                firstQuiz: 25,
                threeQuizzes: 50,
                perfectDay: 100
            },
            
            levelUp: {
                base: 50,
                multiplier: 1.5
            },
            
            events: {
                weekend: { multiplier: 1.2 },
                holiday: { multiplier: 1.5 },
                birthday: { bonus: 500 }
            }
        };
        
        this.init();
    }

    async init() {
        console.log('💰 Points System Initializing...');
        
        await this.loadUserPoints();
        await this.loadPointsHistory();
        await this.loadLeaderboard();
        
        this.setupAutoRefresh();
        this.checkDailyBonuses();
        
        console.log('✅ Points System Ready');
        console.log(`📊 Current Points: ${this.currentPoints.toLocaleString()}`);
    }

    async loadUserPoints() {
        try {
            if (window.UserDB && window.UserDB.currentUser) {
                this.currentPoints = window.UserDB.currentUser.points || 0;
                return;
            }
            
            if (window.authSystem && window.authSystem.currentUser) {
                this.currentPoints = window.authSystem.currentUser.points || 0;
                return;
            }
            
            const storedUser = localStorage.getItem('quizrush_current_user');
            if (storedUser) {
                const user = JSON.parse(storedUser);
                this.currentPoints = user.points || 0;
            }
        } catch (error) {
            console.error('Error loading user points:', error);
            this.currentPoints = 0;
        }
    }

    async loadPointsHistory() {
        try {
            if (window.UserDB && window.UserDB.currentUser) {
                this.pointTransactions = window.UserDB.currentUser.transactions || [];
            } else {
                const storedHistory = localStorage.getItem('quizrush_points_history');
                if (storedHistory) {
                    this.pointTransactions = JSON.parse(storedHistory);
                }
            }
            
            this.pointsHistory = this.processTransactionsForHistory();
            
        } catch (error) {
            console.error('Error loading points history:', error);
            this.pointTransactions = [];
            this.pointsHistory = [];
        }
    }

    processTransactionsForHistory() {
        return this.pointTransactions.map(transaction => ({
            id: transaction.id,
            type: transaction.type,
            amount: transaction.amount,
            description: transaction.description,
            timestamp: transaction.timestamp,
            balanceAfter: transaction.balanceAfter,
            source: transaction.source,
            icon: this.getTransactionIcon(transaction),
            color: this.getTransactionColor(transaction)
        }));
    }

    getTransactionIcon(transaction) {
        const icons = {
            'earn': 'fas fa-coins',
            'spend': 'fas fa-shopping-cart',
            'bonus': 'fas fa-gift',
            'quiz': 'fas fa-brain',
            'achievement': 'fas fa-trophy',
            'streak': 'fas fa-fire',
            'level': 'fas fa-chart-line',
            'redeem': 'fas fa-exchange-alt',
            'system': 'fas fa-cog',
            'welcome': 'fas fa-hand-wave'
        };
        
        return icons[transaction.source] || icons[transaction.type] || 'fas fa-coins';
    }

    getTransactionColor(transaction) {
        if (transaction.amount > 0) return '#2ED573';
        if (transaction.amount < 0) return '#FF4757';
        return '#2D9CDB';
    }

    async loadLeaderboard() {
        try {
            if (window.UserDB && window.UserDB.getLeaderboard) {
                this.leaderboardData = window.UserDB.getLeaderboard(20);
                return;
            }
            
            const users = JSON.parse(localStorage.getItem('quizrush_users') || '[]');
            
            this.leaderboardData = users
                .sort((a, b) => (b.points || 0) - (a.points || 0))
                .slice(0, 20)
                .map((user, index) => ({
                    rank: index + 1,
                    username: user.username,
                    points: user.points || 0,
                    level: user.level || 1,
                    grade: user.grade || 10,
                    quizCount: user.quizHistory?.length || 0,
                    avatar: user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.username)}&background=8A2BE2&color=fff`
                }));
                
        } catch (error) {
            console.error('Error loading leaderboard:', error);
            this.leaderboardData = [];
        }
    }

    setupAutoRefresh() {
        setInterval(() => {
            this.refreshPoints();
        }, 60000);
        
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) {
                this.refreshPoints();
            }
        });
    }

    async refreshPoints() {
        await this.loadUserPoints();
        await this.loadPointsHistory();
        await this.loadLeaderboard();
        
        this.updatePointsDisplay();
        this.updateLeaderboardDisplay();
    }

    checkDailyBonuses() {
        const today = new Date().toDateString();
        const lastBonusDate = localStorage.getItem('quizrush_last_bonus_date');
        
        if (lastBonusDate !== today) {
            this.addPoints(
                10,
                'daily',
                'Bonus login harian',
                { isBonus: true, auto: true }
            );
            
            localStorage.setItem('quizrush_last_bonus_date', today);
        }
    }

    async addPoints(amount, source = 'system', description = '', metadata = {}) {
        console.log(`Adding ${amount} points: ${description}`);
        
        const multipliedAmount = this.applyMultipliers(amount, source, metadata);
        
        const transaction = {
            id: `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            type: multipliedAmount > 0 ? 'earn' : 'spend',
            amount: multipliedAmount,
            source: source,
            description: description,
            timestamp: new Date().toISOString(),
            balanceAfter: this.currentPoints + multipliedAmount,
            metadata: metadata
        };
        
        const oldPoints = this.currentPoints;
        this.currentPoints += multipliedAmount;
        
        this.pointTransactions.unshift(transaction);
        this.pointsHistory = this.processTransactionsForHistory();
        
        if (window.UserDB && window.UserDB.currentUser) {
            window.UserDB.addPoints(
                window.UserDB.currentUser.id,
                multipliedAmount,
                source,
                description
            );
        }
        
        this.saveToLocalStorage();
        this.updatePointsDisplay();
        this.animatePointsChange(oldPoints, this.currentPoints);
        
        if (Math.abs(multipliedAmount) >= 50) {
            this.showPointsNotification(multipliedAmount, description);
        }
        
        this.checkPointsAchievements();
        
        return {
            success: true,
            transaction: transaction,
            oldPoints: oldPoints,
            newPoints: this.currentPoints,
            added: multipliedAmount
        };
    }

    applyMultipliers(baseAmount, source, metadata) {
        let finalAmount = baseAmount;
        
        if (this.multipliers.streak > 1.0) {
            finalAmount = Math.round(finalAmount * this.multipliers.streak);
        }
        
        if (this.multipliers.level > 1.0) {
            finalAmount = Math.round(finalAmount * this.multipliers.level);
        }
        
        if (this.multipliers.vip > 1.0) {
            finalAmount = Math.round(finalAmount * this.multipliers.vip);
        }
        
        if (this.multipliers.event > 1.0) {
            finalAmount = Math.round(finalAmount * this.multipliers.event);
        }
        
        if (finalAmount > 0 && finalAmount < 1) {
            finalAmount = 1;
        }
        
        return Math.round(finalAmount);
    }

    async spendPoints(amount, source = 'redeem', description = '', metadata = {}) {
        if (amount <= 0) {
            return { success: false, error: 'Amount must be positive' };
        }
        
        if (this.currentPoints < amount) {
            return { 
                success: false, 
                error: 'Insufficient points',
                currentPoints: this.currentPoints,
                required: amount
            };
        }
        
        const result = await this.addPoints(
            -amount,
            source,
            description,
            { ...metadata, isSpending: true }
        );
        
        return result;
    }

    calculateQuizPoints(quizResults) {
        if (!quizResults) return 0;
        
        let totalPoints = 0;
        
        quizResults.questions?.forEach((question, index) => {
            if (question.isCorrect) {
                const difficulty = question.difficulty || 'medium';
                const basePoints = this.config.quizAnswer.correct[difficulty] || 5;
                totalPoints += basePoints;
            }
        });
        
        const timeSpent = quizResults.timeSpent || 0;
        if (timeSpent <= 300) {
            totalPoints += this.config.quizAnswer.timeBonus.under5min;
        } else if (timeSpent <= 600) {
            totalPoints += this.config.quizAnswer.timeBonus.under10min;
        } else if (timeSpent <= 900) {
            totalPoints += this.config.quizAnswer.timeBonus.under15min;
        }
        
        const streak = this.getCurrentStreak();
        if (streak >= 30) {
            totalPoints += this.config.quizAnswer.streakBonus.day30;
        } else if (streak >= 7) {
            totalPoints += this.config.quizAnswer.streakBonus.day7;
        } else if (streak >= 3) {
            totalPoints += this.config.quizAnswer.streakBonus.day3;
        }
        
        if (quizResults.score === quizResults.totalQuestions) {
            totalPoints += 100;
        }
        
        return totalPoints;
    }

    getCurrentStreak() {
        try {
            if (window.UserDB && window.UserDB.currentUser) {
                return window.UserDB.currentUser.streak?.current || 0;
            }
            
            if (window.authSystem && window.authSystem.currentUser) {
                return window.authSystem.currentUser.streak?.current || 0;
            }
            
            const storedUser = localStorage.getItem('quizrush_current_user');
            if (storedUser) {
                const user = JSON.parse(storedUser);
                return user.streak?.current || 0;
            }
        } catch (error) {
            console.error('Error getting streak:', error);
        }
        
        return 0;
    }

    checkPointsAchievements() {
        const achievements = [];
        
        const milestones = [100, 500, 1000, 5000, 10000, 50000, 100000];
        
        milestones.forEach(milestone => {
            if (this.currentPoints >= milestone && 
                !this.hasAchievement(`points_${milestone}`)) {
                
                achievements.push({
                    id: `points_${milestone}`,
                    title: `${milestone.toLocaleString()} Poin!`,
                    description: `Kumpulkan ${milestone.toLocaleString()} poin`,
                    reward: Math.min(milestone / 10, 1000),
                    category: 'points'
                });
            }
        });
        
        const today = new Date().toDateString();
        const dailyPoints = this.getTodaysPoints();
        
        if (dailyPoints >= 100 && !this.hasAchievement('daily_100')) {
            achievements.push({
                id: 'daily_100',
                title: 'Poin Harian 100+',
                description: 'Dapatkan 100 poin dalam satu hari',
                reward: 50,
                category: 'daily'
            });
        }
        
        achievements.forEach(achievement => {
            this.unlockAchievement(achievement);
        });
    }

    getTodaysPoints() {
        const today = new Date().toDateString();
        
        return this.pointTransactions
            .filter(tx => {
                const txDate = new Date(tx.timestamp).toDateString();
                return txDate === today && tx.amount > 0;
            })
            .reduce((sum, tx) => sum + tx.amount, 0);
    }

    hasAchievement(achievementId) {
        try {
            if (window.UserDB && window.UserDB.currentUser) {
                return window.UserDB.currentUser.achievements?.some(
                    a => a.id === achievementId
                ) || false;
            }
            
            const storedUser = localStorage.getItem('quizrush_current_user');
            if (storedUser) {
                const user = JSON.parse(storedUser);
                return user.achievements?.some(a => a.id === achievementId) || false;
            }
        } catch (error) {
            console.error('Error checking achievement:', error);
        }
        
        return false;
    }

    async unlockAchievement(achievement) {
        console.log(`Unlocking achievement: ${achievement.title}`);
        
        if (achievement.reward > 0) {
            await this.addPoints(
                achievement.reward,
                'achievement',
                `Pencapaian: ${achievement.title}`,
                { achievementId: achievement.id }
            );
        }
        
        this.showAchievementNotification(achievement);
        this.saveAchievement(achievement);
    }

    saveAchievement(achievement) {
        try {
            const achievementRecord = {
                id: achievement.id,
                title: achievement.title,
                description: achievement.description,
                unlocked: true,
                unlockedAt: new Date().toISOString(),
                reward: achievement.reward,
                category: achievement.category
            };
            
            if (window.UserDB && window.UserDB.currentUser) {
                if (!window.UserDB.currentUser.achievements) {
                    window.UserDB.currentUser.achievements = [];
                }
                
                if (!window.UserDB.currentUser.achievements.some(a => a.id === achievement.id)) {
                    window.UserDB.currentUser.achievements.push(achievementRecord);
                    window.UserDB.saveUsers();
                }
            }
            
            const storedUser = localStorage.getItem('quizrush_current_user');
            if (storedUser) {
                const user = JSON.parse(storedUser);
                if (!user.achievements) user.achievements = [];
                
                if (!user.achievements.some(a => a.id === achievement.id)) {
                    user.achievements.push(achievementRecord);
                    localStorage.setItem('quizrush_current_user', JSON.stringify(user));
                }
            }
            
        } catch (error) {
            console.error('Error saving achievement:', error);
        }
    }

    updatePointsDisplay() {
        const pointsElements = document.querySelectorAll('[data-points-display]');
        pointsElements.forEach(element => {
            const format = element.getAttribute('data-points-format') || 'number';
            
            switch(format) {
                case 'number':
                    element.textContent = this.currentPoints.toLocaleString();
                    break;
                case 'with-label':
                    element.textContent = `${this.currentPoints.toLocaleString()} Poin`;
                    break;
                case 'short':
                    element.textContent = this.formatPointsShort(this.currentPoints);
                    break;
                default:
                    element.textContent = this.currentPoints.toLocaleString();
            }
            
            element.classList.add('points-updated');
            setTimeout(() => {
                element.classList.remove('points-updated');
            }, 1000);
        });
        
        const specificIds = ['user-points', 'navPoints', 'homePoints', 'pointsTotal'];
        specificIds.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = this.currentPoints.toLocaleString();
            }
        });
    }

    formatPointsShort(points) {
        if (points >= 1000000) {
            return (points / 1000000).toFixed(1) + 'M';
        }
        if (points >= 1000) {
            return (points / 1000).toFixed(1) + 'K';
        }
        return points.toString();
    }

    animatePointsChange(oldPoints, newPoints) {
        if (oldPoints === newPoints) return;
        
        const difference = newPoints - oldPoints;
        const isPositive = difference > 0;
        
        const floatAnim = document.createElement('div');
        floatAnim.className = `points-float ${isPositive ? 'positive' : 'negative'}`;
        floatAnim.textContent = `${isPositive ? '+' : ''}${difference}`;
        floatAnim.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: ${Math.min(Math.abs(difference) / 10 + 2, 5)}rem;
            font-weight: bold;
            color: ${isPositive ? '#2ED573' : '#FF4757'};
            text-shadow: 0 0 10px rgba(0,0,0,0.3);
            z-index: 9999;
            pointer-events: none;
            opacity: 0;
            animation: floatPoints 2s ease-out forwards;
        `;
        
        document.body.appendChild(floatAnim);
        
        setTimeout(() => {
            floatAnim.remove();
        }, 2000);
        
        if (!document.getElementById('pointsAnimationStyles')) {
            const style = document.createElement('style');
            style.id = 'pointsAnimationStyles';
            style.textContent = `
                @keyframes floatPoints {
                    0% {
                        opacity: 0;
                        transform: translate(-50%, -50%) scale(0.5);
                    }
                    20% {
                        opacity: 1;
                        transform: translate(-50%, -50%) scale(1.2);
                    }
                    100% {
                        opacity: 0;
                        transform: translate(-50%, -150px) scale(1);
                    }
                }
                
                .points-updated {
                    animation: pulsePoints 1s ease;
                }
                
                @keyframes pulsePoints {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.2); }
                    100% { transform: scale(1); }
                }
            `;
            document.head.appendChild(style);
        }
    }

    updateLeaderboardDisplay() {
        const leaderboardContainer = document.getElementById('leaderboard');
        if (!leaderboardContainer) return;
        
        let html = '';
        
        this.leaderboardData.forEach((user, index) => {
            const rankClass = index < 3 ? `rank-${index + 1}` : '';
            const isCurrentUser = this.isCurrentUser(user.username);
            
            html += `
                <div class="leaderboard-item ${rankClass} ${isCurrentUser ? 'current-user' : ''}">
                    <div class="leaderboard-rank">${user.rank}</div>
                    <div class="leaderboard-user">
                        <img src="${user.avatar}" alt="${user.username}" class="leaderboard-avatar">
                        <div class="leaderboard-user-info">
                            <div class="leaderboard-username">
                                ${user.username}
                                ${isCurrentUser ? '<span class="you-badge">(Anda)</span>' : ''}
                            </div>
                            <div class="leaderboard-user-stats">
                                <span class="stat-item">
                                    <i class="fas fa-graduation-cap"></i> Kelas ${user.grade}
                                </span>
                                <span class="stat-item">
                                    <i class="fas fa-trophy"></i> Level ${user.level}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div class="leaderboard-points">
                        <i class="fas fa-coins"></i>
                        ${user.points.toLocaleString()}
                    </div>
                </div>
            `;
        });
        
        leaderboardContainer.innerHTML = html;
    }

    isCurrentUser(username) {
        try {
            if (window.UserDB && window.UserDB.currentUser) {
                return window.UserDB.currentUser.username === username;
            }
            
            if (window.authSystem && window.authSystem.currentUser) {
                return window.authSystem.currentUser.username === username;
            }
            
            const storedUser = localStorage.getItem('quizrush_current_user');
            if (storedUser) {
                const user = JSON.parse(storedUser);
                return user.username === username;
            }
        } catch (error) {
            console.error('Error checking current user:', error);
        }
        
        return false;
    }

    showPointsNotification(amount, description) {
        const notification = document.createElement('div');
        notification.className = `points-notification ${amount > 0 ? 'positive' : 'negative'}`;
        notification.innerHTML = `
            <div class="notification-icon">
                <i class="fas fa-${amount > 0 ? 'coins' : 'shopping-cart'}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-title">
                    ${amount > 0 ? 'Poin Bertambah!' : 'Poin Digunakan!'}
                </div>
                <div class="notification-message">
                    ${description}
                </div>
                <div class="notification-points">
                    ${amount > 0 ? '+' : ''}${amount} poin
                </div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    showAchievementNotification(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-badge">
                <i class="fas fa-trophy"></i>
            </div>
            <div class="achievement-content">
                <h4>🎉 Pencapaian Terbuka!</h4>
                <h3>${achievement.title}</h3>
                <p>${achievement.description}</p>
                ${achievement.reward > 0 ? `
                    <div class="achievement-reward">
                        <i class="fas fa-coins"></i>
                        <span>+${achievement.reward} Poin</span>
                    </div>
                ` : ''}
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 7000);
    }

    saveToLocalStorage() {
        try {
            localStorage.setItem('quizrush_points_transactions', JSON.stringify(this.pointTransactions));
            
            const storedUser = localStorage.getItem('quizrush_current_user');
            if (storedUser) {
                const user = JSON.parse(storedUser);
                user.points = this.currentPoints;
                localStorage.setItem('quizrush_current_user', JSON.stringify(user));
            }
            
            localStorage.setItem('quizrush_leaderboard_cache', JSON.stringify({
                data: this.leaderboardData,
                timestamp: new Date().toISOString()
            }));
            
        } catch (error) {
            console.error('Error saving points data:', error);
        }
    }

    getPointsHistory(filter = {}) {
        let history = [...this.pointsHistory];
        
        if (filter.source) {
            history = history.filter(item => item.source === filter.source);
        }
        
        if (filter.type) {
            history = history.filter(item => item.type === filter.type);
        }
        
        if (filter.startDate) {
            const start = new Date(filter.startDate);
            history = history.filter(item => new Date(item.timestamp) >= start);
        }
        
        if (filter.endDate) {
            const end = new Date(filter.endDate);
            history = history.filter(item => new Date(item.timestamp) <= end);
        }
        
        if (filter.limit) {
            history = history.slice(0, filter.limit);
        }
        
        return history;
    }

    getPointsSummary() {
        const today = new Date().toDateString();
        const thisWeek = this.getStartOfWeek();
        const thisMonth = new Date().getMonth();
        
        const summary = {
            total: this.currentPoints,
            today: {
                earned: 0,
                spent: 0,
                net: 0
            },
            week: {
                earned: 0,
                spent: 0,
                net: 0
            },
            month: {
                earned: 0,
                spent: 0,
                net: 0
            },
            bySource: {},
            topSources: []
        };
        
        this.pointTransactions.forEach(tx => {
            const txDate = new Date(tx.timestamp);
            
            if (txDate.toDateString() === today) {
                if (tx.amount > 0) summary.today.earned += tx.amount;
                else summary.today.spent += Math.abs(tx.amount);
            }
            
            if (txDate >= thisWeek) {
                if (tx.amount > 0) summary.week.earned += tx.amount;
                else summary.week.spent += Math.abs(tx.amount);
            }
            
            if (txDate.getMonth() === thisMonth) {
                if (tx.amount > 0) summary.month.earned += tx.amount;
                else summary.month.spent += Math.abs(tx.amount);
            }
            
            const source = tx.source;
            if (!summary.bySource[source]) {
                summary.bySource[source] = { earned: 0, spent: 0 };
            }
            
            if (tx.amount > 0) {
                summary.bySource[source].earned += tx.amount;
            } else {
                summary.bySource[source].spent += Math.abs(tx.amount);
            }
        });
        
        summary.today.net = summary.today.earned - summary.today.spent;
        summary.week.net = summary.week.earned - summary.week.spent;
        summary.month.net = summary.month.earned - summary.month.spent;
        
        summary.topSources = Object.entries(summary.bySource)
            .map(([source, data]) => ({
                source,
                earned: data.earned,
                spent: data.spent,
                total: data.earned - data.spent
            }))
            .sort((a, b) => b.total - a.total)
            .slice(0, 5);
        
        return summary;
    }

    getStartOfWeek() {
        const now = new Date();
        const day = now.getDay();
        const diff = now.getDate() - day + (day === 0 ? -6 : 1);
        return new Date(now.setDate(diff));
    }

    exportPointsData() {
        const exportData = {
            points: this.currentPoints,
            transactions: this.pointTransactions,
            summary: this.getPointsSummary(),
            exportedAt: new Date().toISOString()
        };
        
        return JSON.stringify(exportData, null, 2);
    }

    destroy() {
        this.saveToLocalStorage();
    }
}

if (typeof window !== 'undefined') {
    window.pointsSystem = new PointsSystem();
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = PointsSystem;
}