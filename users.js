class UserManager {
    constructor() {
        this.currentUser = null;
        this.usersKey = 'quizrush_users';
        this.currentUserKey = 'quizrush_current_user';
        this.init();
    }

    init() {
        this.loadUsers();
        this.loadCurrentUser();
        this.setupAutoSave();
    }

    loadUsers() {
        const usersJSON = localStorage.getItem(this.usersKey);
        if (usersJSON) {
            try {
                this.users = JSON.parse(usersJSON);
            } catch (e) {
                console.error('Error parsing users:', e);
                this.users = {};
                this.users['chizziematcha'] = this.createDefaultUser('chizziematcha');
                this.saveUsers();
            }
        } else {
            this.users = {};
            this.users['chizziematcha'] = this.createDefaultUser('chizziematcha');
            this.saveUsers();
        }
    }

    saveUsers() {
        localStorage.setItem(this.usersKey, JSON.stringify(this.users));
    }

    loadCurrentUser() {
        const userJSON = localStorage.getItem(this.currentUserKey);
        if (userJSON) {
            try {
                this.currentUser = JSON.parse(userJSON);
                if (this.users[this.currentUser.username]) {
                    const master = this.users[this.currentUser.username];
                    this.currentUser.points = master.points;
                    this.currentUser.rank = master.rank;
                    this.currentUser.dailyStreak = master.dailyStreak;
                    this.currentUser.quizzesCompleted = master.quizzesCompleted;
                    this.currentUser.totalStudyTime = master.totalStudyTime;
                    this.currentUser.averageAccuracy = master.averageAccuracy;
                    this.saveCurrentUser();
                }
            } catch (e) {
                console.error('Error parsing current user:', e);
                this.currentUser = null;
            }
        }
    }

    saveCurrentUser() {
        if (this.currentUser) {
            localStorage.setItem(this.currentUserKey, JSON.stringify(this.currentUser));
            if (this.users[this.currentUser.username]) {
                this.users[this.currentUser.username] = {
                    ...this.users[this.currentUser.username],
                    points: this.currentUser.points,
                    rank: this.currentUser.rank,
                    dailyStreak: this.currentUser.dailyStreak,
                    quizzesCompleted: this.currentUser.quizzesCompleted,
                    totalStudyTime: this.currentUser.totalStudyTime,
                    averageAccuracy: this.currentUser.averageAccuracy,
                    lastActive: new Date().toISOString()
                };
                this.saveUsers();
            }
        }
    }

    createDefaultUser(username) {
        return {
            username: username,
            password: 'default123',
            points: 1250,
            rank: 15,
            dailyStreak: 7,
            quizzesCompleted: 42,
            totalStudyTime: 3560,
            averageAccuracy: 78.5,
            joinDate: new Date().toISOString(),
            lastActive: new Date().toISOString(),
            achievements: [],
            quizHistory: []
        };
    }

    register(username, password) {
        if (this.users[username]) {
            return { success: false, message: 'Username sudah terdaftar' };
        }

        this.users[username] = {
            username: username,
            password: password,
            points: 0,
            rank: 999,
            dailyStreak: 0,
            quizzesCompleted: 0,
            totalStudyTime: 0,
            averageAccuracy: 0,
            joinDate: new Date().toISOString(),
            lastActive: new Date().toISOString(),
            achievements: [],
            quizHistory: []
        };

        this.saveUsers();
        return { success: true, message: 'Registrasi berhasil!' };
    }

    login(username, password) {
        const user = this.users[username];
        if (!user) return { success: false, message: 'User tidak ditemukan' };
        if (user.password !== password) return { success: false, message: 'Password salah' };

        this.updateDailyStreak(user);
        this.currentUser = { ...user };
        this.saveCurrentUser();
        
        return { 
            success: true, 
            message: 'Login berhasil!',
            user: this.currentUser
        };
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem(this.currentUserKey);
        return { success: true, message: 'Logout berhasil' };
    }

    updateDailyStreak(user) {
        const lastActive = new Date(user.lastActive);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        lastActive.setHours(0, 0, 0, 0);
        today.setHours(0, 0, 0, 0);
        yesterday.setHours(0, 0, 0, 0);

        if (lastActive.getTime() === yesterday.getTime()) {
            user.dailyStreak += 1;
        } else if (lastActive.getTime() < yesterday.getTime()) {
            user.dailyStreak = 1;
        }

        user.lastActive = new Date().toISOString();
    }

    updateAfterQuiz(quizResult) {
        if (!this.currentUser) {
            console.error('No user logged in');
            return;
        }

        const user = this.currentUser;
        user.points += quizResult.pointsEarned || 0;
        user.quizzesCompleted += 1;
        user.totalStudyTime += quizResult.durationMinutes || 0;

        const newAccuracy = quizResult.accuracy || 0;
        if (user.quizzesCompleted > 1) {
            user.averageAccuracy = ((user.averageAccuracy * (user.quizzesCompleted - 1)) + newAccuracy) / user.quizzesCompleted;
        } else {
            user.averageAccuracy = newAccuracy;
        }

        user.rank = this.calculateRank(user.points);
        user.quizHistory.unshift({
            date: new Date().toISOString(),
            quizId: quizResult.quizId,
            quizName: quizResult.quizName,
            score: quizResult.score,
            accuracy: newAccuracy,
            pointsEarned: quizResult.pointsEarned,
            duration: quizResult.durationMinutes
        });

        if (user.quizHistory.length > 50) {
            user.quizHistory = user.quizHistory.slice(0, 50);
        }

        this.checkAchievements(user);
        this.saveCurrentUser();
        this.updateLeaderboard();
        return user;
    }

    calculateRank(points) {
        if (points >= 5000) return 1;
        if (points >= 4000) return 2;
        if (points >= 3000) return 3;
        if (points >= 2000) return 10;
        if (points >= 1000) return 15;
        if (points >= 500) return 20;
        if (points >= 100) return 50;
        return 999;
    }

    checkAchievements(user) {
        const achievements = [];
        
        if (user.quizzesCompleted >= 10 && !user.achievements.includes('quiz_master_10')) {
            achievements.push('quiz_master_10');
            user.points += 100;
        }
        
        if (user.dailyStreak >= 7 && !user.achievements.includes('weekly_streak')) {
            achievements.push('weekly_streak');
            user.points += 200;
        }
        
        if (user.averageAccuracy >= 90 && !user.achievements.includes('accuracy_king')) {
            achievements.push('accuracy_king');
            user.points += 300;
        }

        if (achievements.length > 0) {
            user.achievements = [...user.achievements, ...achievements];
            return achievements;
        }
        
        return [];
    }

    updateLeaderboard() {
        const leaderboardKey = 'quizrush_leaderboard';
        let leaderboard = JSON.parse(localStorage.getItem(leaderboardKey)) || [];
        const userIndex = leaderboard.findIndex(u => u.username === this.currentUser.username);
        
        const userData = {
            username: this.currentUser.username,
            points: this.currentUser.points,
            rank: this.currentUser.rank,
            quizzesCompleted: this.currentUser.quizzesCompleted,
            averageAccuracy: this.currentUser.averageAccuracy
        };

        if (userIndex !== -1) {
            leaderboard[userIndex] = userData;
        } else {
            leaderboard.push(userData);
        }

        leaderboard.sort((a, b) => b.points - a.points);
        leaderboard.forEach((user, index) => user.rank = index + 1);
        leaderboard = leaderboard.slice(0, 100);
        localStorage.setItem(leaderboardKey, JSON.stringify(leaderboard));
        return leaderboard.slice(0, 5);
    }

    getLeaderboardTop5() {
    try {
        console.log('🎯 getLeaderboardTop5() called');
        
        const leaderboardKey = 'quizrush_leaderboard';
        const leaderboard = JSON.parse(localStorage.getItem(leaderboardKey)) || [];
        
        const realLeaderboard = leaderboard.filter(user => 
            user && 
            user.username && 
            !['ChizzieMatcha', 'QuizMaster', 'StudyBuddy', 'MathWizard', 'ScienceGeek']
                .includes(user.username)
        );
        
        if (realLeaderboard.length >= 5) {
            console.log('✅ Using filtered leaderboard data');
            return realLeaderboard.slice(0, 5);
        }
        
        console.log('🔧 Calculating from actual users');
        const usersArray = Object.values(this.users);
        
        const realUsers = usersArray.filter(user => 
            user && 
            user.username && 
            typeof user.points === 'number'
        );
        
        if (realUsers.length === 0) {
            console.log('📭 No real users found');
            return []; 
        }
        
        const sorted = [...realUsers].sort((a, b) => 
            (b.points || 0) - (a.points || 0)
        ).slice(0, 5);
        
        console.log('📊 Calculated top 5:', sorted.map(u => u.username));
        return sorted;
        
    } catch (error) {
        console.error('❌ Error in getLeaderboardTop5:', error);
        return []; 
    }
}

    getUserStats() {
        if (!this.currentUser) return null;
        return {
            username: this.currentUser.username,
            points: this.currentUser.points,
            rank: this.currentUser.rank,
            dailyStreak: this.currentUser.dailyStreak,
            quizzesCompleted: this.currentUser.quizzesCompleted,
            totalStudyTime: this.currentUser.totalStudyTime,
            averageAccuracy: this.currentUser.averageAccuracy.toFixed(1),
            joinDate: this.currentUser.joinDate,
            achievements: this.currentUser.achievements
        };
    }

    getTotalStudyTimeFormatted() {
        if (!this.currentUser) return "0 jam";
        const hours = Math.floor(this.currentUser.totalStudyTime / 60);
        const minutes = this.currentUser.totalStudyTime % 60;
        if (hours === 0) return `${minutes} menit`;
        if (minutes === 0) return `${hours} jam`;
        return `${hours} jam ${minutes} menit`;
    }

    setupAutoSave() {
        setInterval(() => {
            if (this.currentUser) this.saveCurrentUser();
        }, 30000);

        window.addEventListener('beforeunload', () => {
            this.saveCurrentUser();
        });
    }

    resetUserData(username) {
        if (this.users[username]) {
            this.users[username] = this.createDefaultUser(username);
            this.saveUsers();
            
            if (this.currentUser && this.currentUser.username === username) {
                this.currentUser = { ...this.users[username] };
                this.saveCurrentUser();
            }
            
            return { success: true, message: 'Data user telah direset' };
        }
        return { success: false, message: 'User tidak ditemukan' };
    }

    printDebugInfo() {
        console.log('=== QUIZRUSH USER DEBUG INFO ===');
        console.log('Current User:', this.currentUser);
        console.log('Total Users:', Object.keys(this.users).length);
        console.log('Leaderboard Top 5:', this.getLeaderboardTop5());
        console.log('==============================');
    }
}

window.userManager = new UserManager();

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { UserManager };
}