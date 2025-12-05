function getAllUsersArray() {
    try {
        if (window.userManager && window.userManager.users) {
            console.log('✅ Using data from userManager');
            return Object.values(window.userManager.users);
        }
        
        const usersData = localStorage.getItem('quizrush_users');
        if (usersData) {
            const parsed = JSON.parse(usersData);
            if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
                console.log('🔄 Converted localStorage object to array');
                return Object.values(parsed);
            }
            if (Array.isArray(parsed)) {
                console.log('📦 Using localStorage array');
                return parsed;
            }
        }
        
        console.log('📭 No users data found');
        return [];
        
    } catch (error) {
        console.error('Error in getAllUsersArray:', error);
        return [];
    }
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎯 QuizRush App Ready!');
    
    setTimeout(() => {
        console.log('👤 userManager status:', window.userManager ? 'Loaded' : 'Not loaded');
        console.log('👤 Current user:', window.userManager?.currentUser?.username);
        
        loadUserInfo();
        updateAllStats();
        
        setupNavLinks();
        
        setupAllButtons();
        
        hideUnwantedElements();
        
        setupPremiumAccess();
        
        centerWelcomeMessage();
        
        updateLeaderboard();
    }, 100);
});

function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    if (!notification) return;
    
    notification.className = 'notification';
    notification.classList.add(type);
    
    const icons = {
        'success': 'fas fa-check-circle',
        'error': 'fas fa-exclamation-circle',
        'warning': 'fas fa-exclamation-triangle',
        'info': 'fas fa-info-circle'
    };
    
    notification.innerHTML = `
        <div class="notification-icon">
            <i class="${icons[type] || 'fas fa-info-circle'}"></i>
        </div>
        <div class="notification-message">${message}</div>
        <button class="notification-close">&times;</button>
    `;
    
    notification.style.display = 'flex';
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.style.display = 'none';
        }, 300);
    }, 5000);
    
    const closeBtn = notification.querySelector('.notification-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.style.display = 'none';
            }, 300);
        });
    }
}

function centerWelcomeMessage() {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.textAlign = 'center';
    }
    
    const heroTitle = document.querySelector('.hero-content h1');
    if (heroTitle) {
        heroTitle.style.textAlign = 'center';
        heroTitle.style.marginLeft = 'auto';
        heroTitle.style.marginRight = 'auto';
        heroTitle.style.maxWidth = '100%';
    }
}

function hideUnwantedElements() {
    const fastestQuiz = document.getElementById('fastestQuiz');
    if (fastestQuiz) fastestQuiz.closest('.stat-item')?.remove();
    
    const achievementCount = document.getElementById('achievementCount');
    if (achievementCount) achievementCount.closest('.stat-item')?.remove();
    
    const claimButtons = document.querySelectorAll('.btn-points');
    if (claimButtons[1]) {
        claimButtons[1].closest('.points-actions')?.remove();
    }
    
    const pointsBreakdown = document.querySelector('.points-breakdown');
    if (pointsBreakdown) pointsBreakdown.remove();
    
    const pointsDashboard = document.querySelector('.points-dashboard');
    if (pointsDashboard) {
        pointsDashboard.style.gridTemplateColumns = '1fr';
        pointsDashboard.style.maxWidth = '400px';
        pointsDashboard.style.margin = '0 auto';
    }
}

function loadUserInfo() {
    try {
        const userData = localStorage.getItem('quizrush_current_user');
        if (!userData) return;
        
        const user = JSON.parse(userData);
        
        document.querySelectorAll('.username, #userName').forEach(el => {
            if (el) el.textContent = user.username || 'Pengguna';
        });
        
        console.log('✅ User loaded:', user.username);
    } catch (error) {
        console.error('❌ Error loading user:', error);
    }
}

function updateAllStats() {
    try {
        const userData = localStorage.getItem('quizrush_current_user');
        if (!userData) {
            console.log('⚠️ No current user found');
            return;
        }
        
        const user = JSON.parse(userData);
        console.log('👤 Updating stats for:', user.username);
        
        updateStreakDaily(user);
        
        const points = user.points || 0;
        const streak = user.streak?.current || 0;
        const quizCount = user.quizHistory?.length || 0;
        const totalStudyTime = calculateTotalStudyTime(user);
        const avgAccuracy = calculateAverageAccuracy(user);
        
        const rank = calculateAndUpdateRank(user);
        console.log('📊 Stats calculated:', { points, streak, quizCount, rank });
        
        updatePointsDisplay(points);
        updateStreakDisplay(streak);
        updateQuizCountDisplay(quizCount);
        updateStudyTimeDisplay(totalStudyTime);
        updateAccuracyDisplay(avgAccuracy);
        updateRankDisplay(rank);  // <-- Ini yang penting!
        updateLeaderboard();
        updateProgressBars(user);
        
        updateRushPlusStatus(user);
        
        console.log('✅ All stats updated!');
        
    } catch (error) {
        console.error('❌ Error updating stats:', error);
    }
}

function updateStreakDaily(user) {
    const today = new Date().toDateString();
    const lastLogin = user.lastLogin ? new Date(user.lastLogin).toDateString() : null;
    
    if (!lastLogin) {
        user.streak = { current: 1, longest: 1, lastActive: new Date().toISOString() };
        } else if (lastLogin !== today) {
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        
        if (lastLogin === yesterday) {
            user.streak.current = (user.streak.current || 0) + 1;
            user.streak.lastActive = new Date().toISOString();
            
            if (user.streak.current > (user.streak.longest || 0)) {
                user.streak.longest = user.streak.current;
            }
            
            if (user.streak.current === 3) {
                user.points = (user.points || 0) + 25;
                } else if (user.streak.current === 7) {
                user.points = (user.points || 0) + 100;
                } else if (user.streak.current % 7 === 0) {
                const bonus = 100;
                user.points = (user.points || 0) + bonus;
                }
        } else {
            user.streak.current = 1;
            user.streak.lastActive = new Date().toISOString();
        }
    }
    
    user.lastLogin = new Date().toISOString();
    saveUserData(user);
    
    return user.streak.current || 0;
}

function calculateTotalStudyTime(user) {
    if (!user.quizHistory || user.quizHistory.length === 0) return 0;
    
    const totalSeconds = user.quizHistory.reduce((total, quiz) => {
        return total + (quiz.timeSpent || 0);
    }, 0);
    
    return Math.round(totalSeconds / 60); 
}

function calculateAverageAccuracy(user) {
    if (!user.quizHistory || user.quizHistory.length === 0) return 0;
    
    const totalAccuracy = user.quizHistory.reduce((total, quiz) => {
        return total + (quiz.percentage || 0);
    }, 0);
    
    return Math.round(totalAccuracy / user.quizHistory.length);
}

function updatePointsDisplay(points) {
    document.querySelectorAll('#pointsDisplay, #welcomePoints, #pointsValue').forEach(el => {
        if (el) {
            el.textContent = points.toLocaleString();
            el.style.transform = 'scale(1.1)';
            setTimeout(() => {
                el.style.transform = 'scale(1)';
            }, 300);
        }
    });
}

function updateStreakDisplay(streak) {
    document.querySelectorAll('#welcomeStreak').forEach(el => {
        if (el) {
            el.textContent = `${streak} hari`;
            if (streak >= 7) {
                el.style.color = '#ff6b00';
            } else if (streak >= 3) {
                el.style.color = '#ff9500';
            } else {
                el.style.color = '#ffd700';
            }
        }
    });
}

function updateQuizCountDisplay(count) {
    document.querySelectorAll('#welcomeQuizzes').forEach(el => {
        if (el) el.textContent = count;
    });
}

function updateStudyTimeDisplay(minutes) {
    const element = document.getElementById('totalStudyTime');
    if (element) {
        element.textContent = `${minutes} menit`;
    }
}

function updateAccuracyDisplay(accuracy) {
    const element = document.getElementById('avgAccuracy');
    if (element) {
        element.textContent = `${accuracy}%`;
        if (accuracy >= 80) {
            element.style.color = '#2ED573';
        } else if (accuracy >= 60) {
            element.style.color = '#FFA502';
        } else {
            element.style.color = '#FF4757';
        }
    }
}

function updateRankDisplay(rank) {
    const element = document.getElementById('welcomeRank');
    if (element && rank) {
        element.textContent = `#${rank}`;
        
        if (rank <= 3) {
            element.style.color = '#FFD700';
            element.innerHTML = `<i class="fas fa-crown"></i> #${rank}`;
        } else if (rank <= 10) {
            element.style.color = '#C0C0C0';
            element.innerHTML = `<i class="fas fa-medal"></i> #${rank}`;
        } else if (rank <= 50) {
            element.style.color = '#CD7F32';
            element.innerHTML = `<i class="fas fa-award"></i> #${rank}`;
        } else {
            element.style.color = '#8A2BE2';
            element.innerHTML = `#${rank}`;
        }
        
        element.style.transform = 'scale(1.2)';
        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, 300);
        
        console.log('🎯 Rank display updated:', rank);
    }
}

function getSafeUsersArray() {
    const users = getAllUsersArray();
    return Array.isArray(users) ? users : [];
}
function calculateAndUpdateRank(user) {
    try {
        console.log('🥇 Calculating rank for:', user.username);
        
        const allUsers = getAllUsersArray();
        console.log('👥 Total users for rank calculation:', allUsers.length);
        
        if (allUsers.length === 0) {
            console.log('📭 No users found, returning -');
            return '-';
        }
        
        console.log('📊 All users with points:');
        allUsers.forEach((u, i) => {
            console.log(`  ${i + 1}. ${u.username}: ${u.points || 0} points`);
        });
        
        const sortedUsers = [...allUsers].sort((a, b) => {
            const pointsA = a.points || 0;
            const pointsB = b.points || 0;
            return pointsB - pointsA;
        });
        
        console.log('📈 Sorted users:');
        sortedUsers.forEach((u, i) => {
            console.log(`  Rank ${i + 1}: ${u.username} - ${u.points || 0} pts`);
        });
        
        let userIndex = -1;
        
        if (user.id) {
            userIndex = sortedUsers.findIndex(u => u.id === user.id);
        }
        
        if (userIndex === -1 && user.username) {
            userIndex = sortedUsers.findIndex(u => u.username === user.username);
        }
        
        if (userIndex === -1 && user.email) {
            userIndex = sortedUsers.findIndex(u => u.email === user.email);
        }
        
        console.log('🔍 User found at index:', userIndex);
        
        const rank = userIndex !== -1 ? userIndex + 1 : '-';
        console.log('✅ Final rank:', rank);
        
        return rank;
        
    } catch (error) {
        console.error('❌ Error calculating rank:', error);
        return '-';
    }
}

function getSafeUsersArray() {
    const users = getAllUsersArray();
    return Array.isArray(users) ? users : [];
}

function updateLeaderboard() {
    console.log('🏆 updateLeaderboard() called');
    
    const leaderboardList = document.getElementById('leaderboardList');
    if (!leaderboardList) {
        console.error('❌ Element #leaderboardList not found!');
        return;
    }
    
    try {
        if (window.userManager && typeof window.userManager.getLeaderboardTop5 === 'function') {
            console.log('🎯 Using userManager.getLeaderboardTop5()');
            const top5 = window.userManager.getLeaderboardTop5();
            console.log('📊 Top 5 from userManager:', top5);
            
            if (top5 && top5.length > 0) {
                renderLeaderboard(top5);
                return;
            }
        }
        
        console.log('🔧 Calculating leaderboard manually');
        const allUsers = getAllUsersArray();
        console.log('👥 Total users:', allUsers.length);
        
        if (allUsers.length === 0) {
            leaderboardList.innerHTML = `
                <div style="text-align: center; padding: 40px; color: #666;">
                    <i class="fas fa-trophy" style="font-size: 48px; margin-bottom: 20px; opacity: 0.5;"></i>
                    <h4 style="color: #8A2BE2; margin-bottom: 10px;">Leaderboard Kosong</h4>
                    <p>Belum ada pengguna yang mengumpulkan poin</p>
                    <p style="font-size: 14px; margin-top: 10px;">
                        <i class="fas fa-lightbulb"></i> 
                        Jadilah yang pertama dengan mengerjakan quiz!
                    </p>
                </div>
            `;
            return;
        }
        
        const sortedUsers = [...allUsers].sort((a, b) => {
            return (b.points || 0) - (a.points || 0);
        }).slice(0, 5);
        
        console.log('📈 Sorted top 5:', sortedUsers);
        renderLeaderboard(sortedUsers);
        
    } catch (error) {
        console.error('❌ Leaderboard error:', error);
        const leaderboardList = document.getElementById('leaderboardList');
        if (leaderboardList) {
            leaderboardList.innerHTML = `
                <div style="text-align: center; padding: 20px; color: #FF4757;">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>Gagal memuat leaderboard</p>
                    <button onclick="updateLeaderboard()" 
                            style="margin-top: 10px; padding: 8px 16px; 
                                   background: #8A2BE2; color: white; 
                                   border: none; border-radius: 5px; 
                                   cursor: pointer;">
                        Coba Lagi
                    </button>
                </div>
            `;
        }
    }
    
    function renderLeaderboard(users) {
        let html = '';
        
        users.forEach((user, index) => {
            const isCurrentUser = window.userManager && 
                                 window.userManager.currentUser && 
                                 window.userManager.currentUser.username === user.username;
            
            html += `
                <div class="leaderboard-item ${isCurrentUser ? 'current-user' : ''}" 
                     style="display: flex; align-items: center; justify-content: space-between; 
                            padding: 12px 16px; margin-bottom: 8px; 
                            background: ${isCurrentUser ? '#e8f4ff' : (index % 2 === 0 ? '#f8f9ff' : 'white')}; 
                            border-radius: 10px; border: ${isCurrentUser ? '2px solid #8A2BE2' : '1px solid #eee'};">
                    
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <!-- Rank Badge -->
                        <div style="width: 36px; height: 36px; 
                                    background: ${index < 3 ? ['#FFD700', '#C0C0C0', '#CD7F32'][index] : '#8A2BE2'}; 
                                    color: white; border-radius: 8px; 
                                    display: flex; align-items: center; justify-content: center; 
                                    font-weight: bold; font-size: 16px;">
                            ${index + 1}
                        </div>
                        
                        <!-- User Info -->
                        <div>
                            <div style="font-weight: bold; font-size: 16px; color: #333;">
                                ${user.username || 'User'}
                                ${isCurrentUser ? ' <span style="color: #8A2BE2; font-size: 12px;">(Anda)</span>' : ''}
                            </div>
                            <div style="font-size: 13px; color: #666;">
                                <i class="fas fa-graduation-cap"></i> Kelas ${user.grade || 10}
                            </div>
                        </div>
                    </div>
                    
                    <!-- Points -->
                    <div style="font-weight: bold; font-size: 18px; color: #8A2BE2;">
                        <i class="fas fa-coins"></i> ${(user.points || 0).toLocaleString()}
                    </div>
                </div>
            `;
        });
        
        leaderboardList.innerHTML = html;
        console.log('✅ Leaderboard rendered with REAL data!');
    }
}

function updateProgressBars(user) {}

function setupPremiumAccess() {
    document.querySelectorAll('.btn-premium').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const userData = localStorage.getItem('quizrush_current_user');
            if (!userData) {
                showNotification('Silakan login terlebih dahulu!', 'error');
                return;
            }
            
            const user = JSON.parse(userData);
            const card = this.closest('.premium-card');
            const priceText = card.querySelector('.premium-price span')?.textContent;
            const price = parseInt(priceText) || 0;
            const itemName = card.querySelector('h3')?.textContent || 'item';
            
            if (user.points >= price) {
                if (confirm(`Tukarkan ${price} poin untuk ${itemName}?`)) {
                    user.points -= price;
                    
                    if (!user.redeemedItems) user.redeemedItems = [];
                    const itemId = `${itemName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;
                    user.redeemedItems.push({
                        id: itemId,
                        name: itemName,
                        price: price,
                        redeemedAt: new Date().toISOString()
                    });
                    
                    saveUserData(user);
                    updatePointsDisplay(user.points);
                    showNotification(`✅ Berhasil menukar ${itemName}!`, 'success');
                    
                    this.disabled = true;
                    this.innerHTML = '<i class="fas fa-check"></i> Sudah Ditebus';
                    this.style.background = '#2ED573';
                    
                }
            } else {
                showNotification(`Poin tidak cukup! Butuh ${price} poin, kamu punya ${user.points} poin.`, 'error');
            }
        });
    });
}

function updateRushPlusStatus(user) {
    document.querySelectorAll('.premium-card').forEach(card => {
        const priceText = card.querySelector('.premium-price span')?.textContent;
        const price = parseInt(priceText) || 0;
        const button = card.querySelector('.btn-premium');
        
        if (button && !button.disabled) {
            if (user.points >= price) {
                button.style.background = 'linear-gradient(135deg, var(--primary), var(--primary-dark))';
                button.disabled = false;
            } else {
                button.style.background = '#ccc';
                button.disabled = true;
                button.title = `Butuh ${price} poin`;
            }
        }
    });
}

function getSafeUsersArray() {
    const users = getAllUsersArray();
    return Array.isArray(users) ? users : [];
}
function saveUserData(user) {
    try {
        localStorage.setItem('quizrush_current_user', JSON.stringify(user));
        
        const allUsers = JSON.parse(localStorage.getItem('quizrush_users') || '[]');
        const userIndex = allUsers.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
            allUsers[userIndex] = user;
            localStorage.setItem('quizrush_users', JSON.stringify(allUsers));
        }
        
        return true;
    } catch (error) {
        console.error('Error saving user data:', error);
        return false;
    }
}

function setupNavLinks() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    window.addEventListener('scroll', updateActiveNav);
    
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

function setupAllButtons() {
    document.querySelectorAll('.grade-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const subjectCard = this.closest('[data-subject]');
            if (!subjectCard) return;
            
            const subject = subjectCard.getAttribute('data-subject');
            const grade = this.getAttribute('data-grade');
            
            const userData = localStorage.getItem('quizrush_current_user');
            if (!userData) {
                showNotification('Silakan login terlebih dahulu!', 'error');
                window.location.href = 'index.html';
                return;
            }
            window.location.href = `quiz.html?subject=${subject}&grade=${grade}`;
        });
    });
    
    const startLearningBtn = document.querySelector('.start-learning');
    if (startLearningBtn) {
        startLearningBtn.addEventListener('click', function() {
            document.querySelector('#rushquiz').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    const leaderboardBtn = document.querySelector('.see-leaderboard');
    if (leaderboardBtn) {
        leaderboardBtn.addEventListener('click', function() {
            document.querySelector('#rushpoints').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Yakin ingin logout?')) {
                localStorage.removeItem('quizrush_current_user');
                window.location.href = 'index.html';
            }
        });
    }
}

setInterval(() => {
    updateAllStats();
}, 30000);

document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        updateAllStats();
    }
});

window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
        updateAllStats();
    }
});

window.updatePoints = function(pointsToAdd) {
    const userData = localStorage.getItem('quizrush_current_user');
    if (!userData) return;
    
    const user = JSON.parse(userData);
    user.points = (user.points || 0) + pointsToAdd;
    saveUserData(user);
    
    updatePointsDisplay(user.points);
    showNotification(`+${pointsToAdd} poin! 🎉`, 'success');
};

window.startQuiz = function(subject, grade) {
    const userData = localStorage.getItem('quizrush_current_user');
    if (!userData) {
        showNotification('Silakan login dulu!', 'error');
        window.location.href = 'index.html';
        return;
    }
    
    window.location.href = `quiz.html?subject=${subject}&grade=${grade}`;
};