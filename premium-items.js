const PremiumItems = {
    videos: [
        {
            id: 'v-m10',
            name: 'Video Matematika 10',
            desc: 'Video lengkap Matematika Kelas 10',
            cat: 'matematika',
            grade: 10,
            cost: 120,
            icon: 'fas fa-play-circle',
            diff: 'Mudah',
            dur: '5 jam',
            features: ['Pembahasan lengkap', 'Contoh soal', 'Tips trik', 'Latihan soal', 'Kuis'],
            instructor: 'Dr. Andi Wijaya',
            rating: 4.8,
            students: 1250,
            released: '2024-01-15'
        },
        {
            id: 'v-m11',
            name: 'Video Matematika 11',
            desc: 'Master Matematika Kelas 11',
            cat: 'matematika',
            grade: 11,
            cost: 150,
            icon: 'fas fa-play-circle',
            diff: 'Menengah',
            dur: '6 jam',
            features: ['Turunan & Integral', 'Trigonometri', 'Matriks', 'Statistika', 'Bank soal'],
            instructor: 'Prof. Budi Santoso',
            rating: 4.9,
            students: 980,
            released: '2024-02-10'
        },
        {
            id: 'v-m12',
            name: 'Video Matematika 12',
            desc: 'Persiapan UTBK Matematika',
            cat: 'matematika',
            grade: 12,
            cost: 180,
            icon: 'fas fa-play-circle',
            diff: 'Sulit',
            dur: '8 jam',
            features: ['Kalkulus', 'Persamaan diferensial', 'Geometri', 'Soal UTBK', 'Simulasi'],
            instructor: 'Dr. Cici Amelia',
            rating: 4.7,
            students: 2100,
            released: '2024-01-05'
        }
    ],

    moduls: [
        {
            id: 'm-m10',
            name: 'Modul Matematika 10',
            desc: 'E-book matematika kelas 10',
            cat: 'matematika',
            grade: 10,
            cost: 150,
            icon: 'fas fa-book',
            diff: 'Mudah',
            pages: 250,
            format: 'PDF',
            size: '45 MB',
            features: ['Ringkasan', 'Rumus', 'Contoh soal', 'Latihan', 'Kunci'],
            author: 'Tim QuizRush',
            edition: '2024'
        },
        {
            id: 'm-m11',
            name: 'Modul Matematika 11',
            desc: 'Panduan matematika kelas 11',
            cat: 'matematika',
            grade: 11,
            cost: 180,
            icon: 'fas fa-book',
            diff: 'Menengah',
            pages: 300,
            format: 'PDF',
            size: '55 MB',
            features: ['Materi lengkap', 'Tips', 'Soal UTBK', 'Pembahasan', 'Tryout'],
            author: 'Tim QuizRush',
            edition: '2024'
        },
        {
            id: 'm-m12',
            name: 'Modul Matematika 12',
            desc: 'Persiapan UN & UTBK',
            cat: 'matematika',
            grade: 12,
            cost: 200,
            icon: 'fas fa-book',
            diff: 'Sulit',
            pages: 350,
            format: 'PDF',
            size: '65 MB',
            features: ['Ringkasan', 'Bank soal', 'Strategi', 'Prediksi', 'Pembahasan'],
            author: 'Tim QuizRush',
            edition: '2024'
        }
    ],

    tools: [
        {
            id: 't-calc',
            name: 'Kalkulator Scientific',
            desc: 'Kalkulator dengan graphing',
            cat: 'tools',
            grade: 'all',
            cost: 200,
            icon: 'fas fa-calculator',
            diff: 'All',
            platform: 'Web',
            features: ['Graphing', 'Equation solver', 'Matrix', 'Statistics', 'Unit converter'],
            compat: 'All browsers'
        },
        {
            id: 't-table',
            name: 'Tabel Periodik',
            desc: 'Tabel periodik interaktif',
            cat: 'tools',
            grade: 'all',
            cost: 150,
            icon: 'fas fa-atom',
            diff: 'All',
            platform: 'Web',
            features: ['Info unsur', 'Visualisasi', 'Trend', 'Simulasi', 'Quiz'],
            compat: 'All browsers'
        }
    ],

    badges: [
        {
            id: 'badge-quiz',
            name: 'Quiz Master',
            desc: 'Selesaikan 50 quiz',
            cat: 'badges',
            grade: 'all',
            cost: 300,
            icon: 'fas fa-crown',
            diff: 'Prestasi',
            rarity: 'Legendary',
            features: ['Tampil profil', 'Warna username', 'Border', 'Animation'],
            req: '50 quizzes'
        },
        {
            id: 'badge-streak',
            name: 'Streak King',
            desc: 'Streak 30 hari',
            cat: 'badges',
            grade: 'all',
            cost: 250,
            icon: 'fas fa-fire',
            diff: 'Prestasi',
            rarity: 'Epic',
            features: ['Fire effect', 'Title', 'Highlight', 'Multiplier'],
            req: '30-day streak'
        }
    ],

    bundles: [
        {
            id: 'bun-math',
            name: 'Paket Matematika',
            desc: 'Semua materi matematika',
            cat: 'bundles',
            grade: 'all',
            cost: 800,
            icon: 'fas fa-box-open',
            diff: 'All',
            save: '40%',
            includes: ['Video 10-12', 'Modul 10-12', 'Formula', 'Equation', 'Badge'],
            popular: true
        },
        {
            id: 'bun-science',
            name: 'Paket Sains',
            desc: 'Semua materi sains',
            cat: 'bundles',
            grade: 'all',
            cost: 1200,
            icon: 'fas fa-box-open',
            diff: 'All',
            save: '35%',
            includes: ['Video Fis/Kim/Bio', 'Modul', 'Periodic Table', 'Virtual Lab', 'Badge'],
            popular: true
        }
    ]
};

PremiumItems.getByCategory = function(category) {
    return this[category] || [];
};

PremiumItems.getById = function(itemId) {
    for (const category in this) {
        if (Array.isArray(this[category])) {
            const item = this[category].find(item => item.id === itemId);
            if (item) return item;
        }
    }
    return null;
};

PremiumItems.getBySubject = function(subject) {
    const items = [];
    for (const category in this) {
        if (Array.isArray(this[category])) {
            this[category].forEach(item => {
                if (item.cat === subject) {
                    items.push(item);
                }
            });
        }
    }
    return items;
};

PremiumItems.getByGrade = function(grade) {
    const items = [];
    for (const category in this) {
        if (Array.isArray(this[category])) {
            this[category].forEach(item => {
                if (item.grade === grade || item.grade === 'all') {
                    items.push(item);
                }
            });
        }
    }
    return items;
};

PremiumItems.search = function(query) {
    const results = [];
    const searchTerm = query.toLowerCase();
    
    for (const category in this) {
        if (Array.isArray(this[category])) {
            this[category].forEach(item => {
                if (item.name.toLowerCase().includes(searchTerm) || 
                    item.desc.toLowerCase().includes(searchTerm)) {
                    results.push(item);
                }
            });
        }
    }
    
    return results;
};

PremiumItems.total = function() {
    let count = 0;
    for (const category in this) {
        if (Array.isArray(this[category])) {
            count += this[category].length;
        }
    }
    return count;
};

if (typeof window !== 'undefined') window.PremiumItems = PremiumItems;
if (typeof module !== 'undefined' && module.exports) module.exports = PremiumItems;

console.log('Premium Items loaded:', PremiumItems.total(), 'items');