const QuizData = {
    matematika: {
        10: [
            {
                id: 1,
                question: "Berapakah hasil dari 2x + 3y jika x = 5 dan y = 7?",
                options: ["31", "29", "35", "37"],
                correct: 0,
                explanation: "Substitusi nilai: 2(5) + 3(7) = 10 + 21 = 31",
                points: 5,
                difficulty: "easy",
                category: "aljabar"
            },
            {
                id: 2,
                question: "Bentuk sederhana dari (3x²)(4x³) adalah...",
                options: ["7x⁵", "12x⁵", "12x⁶", "7x⁶"],
                correct: 1,
                explanation: "3 × 4 = 12 dan x² × x³ = x⁵, jadi 12x⁵",
                points: 5,
                difficulty: "easy",
                category: "aljabar"
            },
            {
                id: 3,
                question: "Nilai dari √144 adalah...",
                options: ["11", "12", "13", "14"],
                correct: 1,
                explanation: "12 × 12 = 144, jadi √144 = 12",
                points: 5,
                difficulty: "easy",
                category: "bilangan"
            },
            {
                id: 4,
                question: "Pecahan 3/4 jika diubah menjadi desimal adalah...",
                options: ["0.25", "0.5", "0.75", "0.8"],
                correct: 2,
                explanation: "3 ÷ 4 = 0.75",
                points: 5,
                difficulty: "easy",
                category: "bilangan"
            },
            {
                id: 5,
                question: "Hasil dari 7² + 8² adalah...",
                options: ["113", "114", "115", "116"],
                correct: 0,
                explanation: "7² = 49, 8² = 64, 49 + 64 = 113",
                points: 5,
                difficulty: "easy",
                category: "bilangan"
            },
            {
                id: 6,
                question: "Jika a = 3 dan b = 4, maka a² + b² = ...",
                options: ["7", "12", "25", "49"],
                correct: 2,
                explanation: "3² + 4² = 9 + 16 = 25",
                points: 6,
                difficulty: "medium",
                category: "aljabar"
            },
            {
                id: 7,
                question: "Penyelesaian dari persamaan 2x - 6 = 10 adalah...",
                options: ["x = 2", "x = 4", "x = 6", "x = 8"],
                correct: 3,
                explanation: "2x - 6 = 10 → 2x = 16 → x = 8",
                points: 6,
                difficulty: "medium",
                category: "persamaan"
            },
            {
                id: 8,
                question: "Bentuk sederhana dari 3(2x - 5) + 4(x + 2) adalah...",
                options: ["10x - 7", "10x + 7", "10x - 23", "10x + 23"],
                correct: 0,
                explanation: "3(2x-5) = 6x-15, 4(x+2) = 4x+8, total = 10x-7",
                points: 6,
                difficulty: "medium",
                category: "aljabar"
            },
            {
                id: 9,
                question: "Nilai dari log₁₀100 adalah...",
                options: ["1", "2", "3", "4"],
                correct: 1,
                explanation: "10² = 100, jadi log₁₀100 = 2",
                points: 6,
                difficulty: "medium",
                category: "logaritma"
            },
            {
                id: 10,
                question: "Jika sebuah segitiga memiliki alas 8 cm dan tinggi 6 cm, luasnya adalah...",
                options: ["24 cm²", "28 cm²", "32 cm²", "48 cm²"],
                correct: 0,
                explanation: "Luas = ½ × alas × tinggi = ½ × 8 × 6 = 24 cm²",
                points: 7,
                difficulty: "medium",
                category: "geometri"
            },
            {
                id: 11,
                question: "Faktorisasi dari x² - 9 adalah...",
                options: ["(x-3)(x-3)", "(x+3)(x+3)", "(x-3)(x+3)", "(x-9)(x+1)"],
                correct: 2,
                explanation: "x² - 9 = (x-3)(x+3) karena 3² = 9",
                points: 7,
                difficulty: "medium",
                category: "aljabar"
            },
            {
                id: 12,
                question: "Hasil dari ∫(3x² + 2x) dx adalah...",
                options: ["x³ + x² + C", "x³ + 2x² + C", "3x³ + x² + C", "x³ + 2x + C"],
                correct: 0,
                explanation: "∫3x² dx = x³, ∫2x dx = x², ditambah konstanta C",
                points: 8,
                difficulty: "hard",
                category: "kalkulus"
            },
            {
                id: 13,
                question: "Turunan dari f(x) = 5x³ - 3x² + 2x - 1 adalah...",
                options: ["15x² - 6x + 2", "15x² + 6x + 2", "15x² - 6x - 2", "15x² + 6x - 2"],
                correct: 0,
                explanation: "f'(x) = 3×5x² - 2×3x + 2 = 15x² - 6x + 2",
                points: 8,
                difficulty: "hard",
                category: "kalkulus"
            },
            {
                id: 14,
                question: "Nilai maksimum dari fungsi f(x) = -x² + 4x + 5 adalah...",
                options: ["5", "7", "9", "11"],
                correct: 2,
                explanation: "x = -b/2a = -4/(2×-1) = 2, f(2) = -4 + 8 + 5 = 9",
                points: 9,
                difficulty: "hard",
                category: "fungsi"
            },
            {
                id: 15,
                question: "Diketahui cos θ = 3/5. Nilai sin θ adalah...",
                options: ["3/5", "4/5", "5/3", "5/4"],
                correct: 1,
                explanation: "sin²θ = 1 - cos²θ = 1 - 9/25 = 16/25, sin θ = 4/5",
                points: 10,
                difficulty: "hard",
                category: "trigonometri"
            }
        ],
        
        11: [
            {
                id: 1,
                question: "Turunan dari f(x) = 3x² + 2x - 5 adalah...",
                options: ["6x + 2", "3x + 2", "6x - 5", "3x² + 2"],
                correct: 0,
                explanation: "Turunan dari 3x² adalah 6x, dari 2x adalah 2, dari konstanta adalah 0",
                points: 5,
                difficulty: "easy",
                category: "kalkulus"
            },
            {
                id: 2,
                question: "Jika log 2 = 0.301, maka log 20 = ...",
                options: ["1.301", "1.401", "1.501", "1.601"],
                correct: 0,
                explanation: "log 20 = log(2×10) = log 2 + log 10 = 0.301 + 1 = 1.301",
                points: 6,
                difficulty: "medium",
                category: "logaritma"
            },
            {
                id: 3,
                question: "Penyelesaian dari persamaan eksponensial 2^(x+1) = 16 adalah...",
                options: ["x = 1", "x = 2", "x = 3", "x = 4"],
                correct: 2,
                explanation: "16 = 2⁴, jadi x+1 = 4 → x = 3",
                points: 6,
                difficulty: "medium",
                category: "eksponensial"
            },
            {
                id: 4,
                question: "Rumus suku ke-n barisan aritmatika 3, 7, 11, 15, ... adalah...",
                options: ["4n - 1", "4n + 1", "3n + 4", "3n - 1"],
                correct: 0,
                explanation: "a = 3, b = 4, Un = a + (n-1)b = 3 + 4(n-1) = 4n - 1",
                points: 7,
                difficulty: "medium",
                category: "barisan"
            },
            {
                id: 5,
                question: "Nilai limit dari (x² - 4)/(x - 2) saat x mendekati 2 adalah...",
                options: ["0", "2", "4", "Tidak terdefinisi"],
                correct: 2,
                explanation: "Faktorisasi: (x-2)(x+2)/(x-2) = x+2, untuk x=2 hasilnya 4",
                points: 7,
                difficulty: "medium",
                category: "limit"
            },
            {
                id: 6,
                question: "Turunan kedua dari f(x) = 4x³ - 3x² + 2x adalah...",
                options: ["24x - 6", "12x² - 6x + 2", "24x² - 6x", "12x - 6"],
                correct: 0,
                explanation: "f'(x) = 12x² - 6x + 2, f''(x) = 24x - 6",
                points: 8,
                difficulty: "hard",
                category: "kalkulus"
            },
            {
                id: 7,
                question: "Integral dari ∫(e^x + 2x) dx adalah...",
                options: ["e^x + x² + C", "e^x + 2x² + C", "e^x + x²", "e^x + 2x"],
                correct: 0,
                explanation: "∫e^x dx = e^x, ∫2x dx = x², ditambah konstanta C",
                points: 8,
                difficulty: "hard",
                category: "integral"
            },
            {
                id: 8,
                question: "Jika sin θ = 0.6 dan θ di kuadran I, maka cos θ = ...",
                options: ["0.4", "0.6", "0.8", "1.0"],
                correct: 2,
                explanation: "cos²θ = 1 - sin²θ = 1 - 0.36 = 0.64, cos θ = 0.8",
                points: 8,
                difficulty: "hard",
                category: "trigonometri"
            },
            {
                id: 9,
                question: "Matriks A = [[1,2],[3,4]]. Determinan matriks A adalah...",
                options: ["-2", "-1", "1", "2"],
                correct: 0,
                explanation: "det(A) = (1×4) - (2×3) = 4 - 6 = -2",
                points: 9,
                difficulty: "hard",
                category: "matriks"
            },
            {
                id: 10,
                question: "Persamaan garis singgung kurva y = x² di titik (2,4) adalah...",
                options: ["y = 4x - 4", "y = 4x - 2", "y = 2x - 4", "y = 2x + 4"],
                correct: 0,
                explanation: "y' = 2x, di x=2, m=4, y-4=4(x-2) → y=4x-4",
                points: 9,
                difficulty: "hard",
                category: "turunan"
            },
            {
                id: 11,
                question: "Nilai dari sin 75° cos 15° + cos 75° sin 15° adalah...",
                options: ["sin 60°", "sin 90°", "cos 60°", "1"],
                correct: 1,
                explanation: "Rumus sin(A+B) = sin A cos B + cos A sin B = sin(75+15) = sin 90° = 1",
                points: 10,
                difficulty: "very hard",
                category: "trigonometri"
            },
            {
                id: 12,
                question: "Volume benda putar dari y = x², 0 ≤ x ≤ 2 diputar mengelilingi sumbu x adalah...",
                options: ["32π/5", "16π/5", "8π/5", "4π/5"],
                correct: 0,
                explanation: "V = π∫(x²)² dx = π∫x⁴ dx = π[x⁵/5] = π(32/5)",
                points: 10,
                difficulty: "very hard",
                category: "integral"
            },
            {
                id: 13,
                question: "Jika z = 3 + 4i, maka modulus dari z adalah...",
                options: ["3", "4", "5", "7"],
                correct: 2,
                explanation: "|z| = √(3² + 4²) = √(9+16) = √25 = 5",
                points: 10,
                difficulty: "very hard",
                category: "bilangan kompleks"
            },
            {
                id: 14,
                question: "Diketahui vektor a = (2,3) dan b = (4,1). Hasil dari a · b adalah...",
                options: ["8", "11", "12", "15"],
                correct: 1,
                explanation: "a·b = (2×4) + (3×1) = 8 + 3 = 11",
                points: 10,
                difficulty: "very hard",
                category: "vektor"
            },
            {
                id: 15,
                question: "Penyelesaian persamaan diferensial dy/dx = 2x adalah...",
                options: ["y = x²", "y = x² + C", "y = 2x + C", "y = x² + 2x"],
                correct: 1,
                explanation: "∫dy = ∫2x dx → y = x² + C",
                points: 10,
                difficulty: "very hard",
                category: "diferensial"
            }
        ],
        
        12: [
            {
                id: 1,
                question: "Nilai dari ∫(2x) dx dari 0 sampai 3 adalah...",
                options: ["6", "9", "12", "18"],
                correct: 1,
                explanation: "∫2x dx = x², dari 0 sampai 3: 3² - 0² = 9",
                points: 5,
                difficulty: "easy",
                category: "integral"
            },
            {
                id: 2,
                question: "Turunan dari y = e^(3x) adalah...",
                options: ["3e^(3x)", "e^(3x)", "3e^(2x)", "e^(2x)"],
                correct: 0,
                explanation: "d/dx e^(3x) = 3e^(3x)",
                points: 6,
                difficulty: "medium",
                category: "turunan"
            },
            {
                id: 3,
                question: "Nilai maksimum lokal dari f(x) = x³ - 3x + 2 terjadi di x = ...",
                options: ["-1", "0", "1", "2"],
                correct: 0,
                explanation: "f'(x)=3x²-3=0 → x=±1, f''(-1)=-6<0 (maksimum)",
                points: 7,
                difficulty: "medium",
                category: "turunan"
            },
            {
                id: 4,
                question: "Integral tak tentu dari ∫(1/x) dx adalah...",
                options: ["ln x + C", "1/x² + C", "x ln x + C", "ln(x²) + C"],
                correct: 0,
                explanation: "∫(1/x) dx = ln|x| + C",
                points: 7,
                difficulty: "medium",
                category: "integral"
            },
            {
                id: 5,
                question: "Jika A dan B adalah matriks 2x2, maka (AB)⁻¹ = ...",
                options: ["A⁻¹B⁻¹", "B⁻¹A⁻¹", "AB", "BA"],
                correct: 1,
                explanation: "(AB)⁻¹ = B⁻¹A⁻¹",
                points: 8,
                difficulty: "hard",
                category: "matriks"
            },
            {
                id: 6,
                question: "Nilai dari limit saat x→∞ dari (3x²+2)/(x²+1) adalah...",
                options: ["0", "1", "2", "3"],
                correct: 3,
                explanation: "Bagi pembilang dan penyebut dengan x²: (3+2/x²)/(1+1/x²)→3/1=3",
                points: 8,
                difficulty: "hard",
                category: "limit"
            },
            {
                id: 7,
                question: "Jika f(x) = sin(x)cos(x), maka f'(x) = ...",
                options: ["cos²x - sin²x", "sin²x - cos²x", "2sinx cosx", "cos²x + sin²x"],
                correct: 0,
                explanation: "f'(x) = cosx·cosx + sinx·(-sinx) = cos²x - sin²x",
                points: 9,
                difficulty: "hard",
                category: "turunan"
            },
            {
                id: 8,
                question: "Luas daerah antara kurva y = x² dan y = x dari x=0 sampai x=1 adalah...",
                options: ["1/3", "1/6", "1/2", "2/3"],
                correct: 1,
                explanation: "∫₀¹ (x - x²) dx = [x²/2 - x³/3]₀¹ = 1/2 - 1/3 = 1/6",
                points: 9,
                difficulty: "very hard",
                category: "integral"
            },
            {
                id: 9,
                question: "Solusi umum persamaan diferensial dy/dx = y adalah...",
                options: ["y = Ce^x", "y = Cx", "y = Ce^(-x)", "y = Cx²"],
                correct: 0,
                explanation: "dy/y = dx → ln y = x + C → y = e^(x+C) = Ce^x",
                points: 10,
                difficulty: "very hard",
                category: "diferensial"
            },
            {
                id: 10,
                question: "Transformasi Laplace dari f(t) = e^(at) adalah...",
                options: ["1/(s-a)", "1/(s+a)", "a/(s²+a²)", "s/(s²+a²)"],
                correct: 0,
                explanation: "L{e^(at)} = ∫₀^∞ e^(at)e^(-st) dt = 1/(s-a)",
                points: 10,
                difficulty: "very hard",
                category: "transformasi"
            },
            {
                id: 11,
                question: "Jika z₁ = 2+3i dan z₂ = 1-2i, maka z₁·z₂ = ...",
                options: ["8-i", "8+i", "4-7i", "4+7i"],
                correct: 0,
                explanation: "(2+3i)(1-2i)=2-4i+3i-6i²=2-i+6=8-i",
                points: 10,
                difficulty: "very hard",
                category: "kompleks"
            },
            {
                id: 12,
                question: "Nilai eigen dari matriks [[2,1],[1,2]] adalah...",
                options: ["1 dan 3", "2 dan 4", "1 dan 2", "3 dan 4"],
                correct: 0,
                explanation: "det(A-λI)=λ²-4λ+3=0 → λ=1,3",
                points: 10,
                difficulty: "very hard",
                category: "matriks"
            },
            {
                id: 13,
                question: "Turunan parsial ∂/∂x dari f(x,y) = x²y + sin(xy) adalah...",
                options: ["2xy + y cos(xy)", "x² + x cos(xy)", "2xy + x cos(xy)", "2xy + cos(xy)"],
                correct: 0,
                explanation: "∂/∂x (x²y)=2xy, ∂/∂x sin(xy)=y cos(xy)",
                points: 10,
                difficulty: "very hard",
                category: "turunan parsial"
            },
            {
                id: 14,
                question: "Integral lipat dua ∫∫ x dA di daerah 0≤x≤1, 0≤y≤2 adalah...",
                options: ["1", "2", "3", "4"],
                correct: 0,
                explanation: "∫₀²∫₀¹ x dx dy = ∫₀² [x²/2]₀¹ dy = ∫₀² (1/2) dy = 1",
                points: 10,
                difficulty: "very hard",
                category: "integral lipat"
            },
            {
                id: 15,
                question: "Solusi persamaan diferensial y'' + 4y = 0 adalah...",
                options: ["y = A cos2x + B sin2x", "y = Ae^(2x) + Be^(-2x)", "y = A cosh2x + B sinh2x", "y = A + Bx"],
                correct: 0,
                explanation: "Persamaan karakteristik: r²+4=0 → r=±2i, solusi: y = A cos2x + B sin2x",
                points: 10,
                difficulty: "very hard",
                category: "diferensial"
            }
        ]
    },

    fisika: {
        10: [
            {
                id: 1,
                question: "Satuan SI untuk gaya adalah...",
                options: ["Joule", "Newton", "Watt", "Pascal"],
                correct: 1,
                explanation: "Gaya diukur dalam Newton (N)",
                points: 5,
                difficulty: "easy",
                category: "mekanika"
            },
            {
                id: 2,
                question: "Hukum Newton I menjelaskan tentang...",
                options: ["Aksi-reaksi", "Percepatan", "Kelembaman", "Gravitasi"],
                correct: 2,
                explanation: "Hukum I Newton: benda cenderung mempertahankan keadaan (inersia)",
                points: 5,
                difficulty: "easy",
                category: "mekanika"
            },
            {
                id: 3,
                question: "Rumus untuk menghitung kecepatan adalah...",
                options: ["v = s/t", "v = a/t", "v = F/m", "v = p/m"],
                correct: 0,
                explanation: "Kecepatan = jarak/waktu",
                points: 5,
                difficulty: "easy",
                category: "kinematika"
            },
            {
                id: 4,
                question: "Besaran yang memiliki arah dan nilai disebut...",
                options: ["Skalar", "Vektor", "Konstanta", "Variabel"],
                correct: 1,
                explanation: "Vektor memiliki besar dan arah",
                points: 5,
                difficulty: "easy",
                category: "pengukuran"
            },
            {
                id: 5,
                question: "Alat untuk mengukur massa adalah...",
                options: ["Termometer", "Neraca", "Stopwatch", "Meteran"],
                correct: 1,
                explanation: "Neraca digunakan untuk mengukur massa",
                points: 5,
                difficulty: "easy",
                category: "pengukuran"
            },
            {
                id: 6,
                question: "Jika benda bergerak dengan kecepatan konstan, percepatannya adalah...",
                options: ["Positif", "Negatif", "Nol", "Berubah-ubah"],
                correct: 2,
                explanation: "Kecepatan konstan berarti tidak ada perubahan kecepatan → a = 0",
                points: 6,
                difficulty: "medium",
                category: "kinematika"
            },
            {
                id: 7,
                question: "Usaha yang dilakukan gaya 10 N untuk memindahkan benda sejauh 5 m adalah...",
                options: ["2 J", "5 J", "10 J", "50 J"],
                correct: 3,
                explanation: "W = F × s = 10 × 5 = 50 Joule",
                points: 6,
                difficulty: "medium",
                category: "energi"
            },
            {
                id: 8,
                question: "Momentum didefinisikan sebagai...",
                options: ["m × v", "F × t", "m × a", "F × s"],
                correct: 0,
                explanation: "Momentum = massa × kecepatan",
                points: 6,
                difficulty: "medium",
                category: "mekanika"
            },
            {
                id: 9,
                question: "Tekanan hidrostatis pada kedalaman h dirumuskan...",
                options: ["P = ρgh", "P = F/A", "P = mgh", "P = ρVg"],
                correct: 0,
                explanation: "P = ρgh, dengan ρ=massa jenis, g=gravitasi, h=kedalaman",
                points: 7,
                difficulty: "medium",
                category: "fluida"
            },
            {
                id: 10,
                question: "Energi kinetik benda bermassa 2 kg yang bergerak 3 m/s adalah...",
                options: ["6 J", "9 J", "12 J", "18 J"],
                correct: 1,
                explanation: "EK = ½ × m × v² = ½ × 2 × 9 = 9 Joule",
                points: 7,
                difficulty: "medium",
                category: "energi"
            },
            {
                id: 11,
                question: "Hukum kekekalan energi menyatakan bahwa energi...",
                options: ["Bisa diciptakan", "Bisa dimusnahkan", "Tidak bisa diciptakan/dimusnahkan", "Selalu berkurang"],
                correct: 2,
                explanation: "Energi tidak dapat diciptakan atau dimusnahkan, hanya berubah bentuk",
                points: 8,
                difficulty: "hard",
                category: "energi"
            },
            {
                id: 12,
                question: "Frekuensi getaran 50 Hz memiliki periode...",
                options: ["0.02 s", "0.05 s", "0.2 s", "0.5 s"],
                correct: 0,
                explanation: "T = 1/f = 1/50 = 0.02 s",
                points: 8,
                difficulty: "hard",
                category: "getaran"
            },
            {
                id: 13,
                question: "Cepat rambat gelombang dengan frekuensi 100 Hz dan panjang gelombang 2 m adalah...",
                options: ["50 m/s", "100 m/s", "200 m/s", "400 m/s"],
                correct: 2,
                explanation: "v = f × λ = 100 × 2 = 200 m/s",
                points: 9,
                difficulty: "hard",
                category: "gelombang"
            },
            {
                id: 14,
                question: "Efisiensi mesin Carnot antara suhu 400K dan 300K adalah...",
                options: ["25%", "30%", "40%", "50%"],
                correct: 0,
                explanation: "η = 1 - (T₂/T₁) = 1 - (300/400) = 0.25 = 25%",
                points: 10,
                difficulty: "very hard",
                category: "termodinamika"
            },
            {
                id: 15,
                question: "Intensitas bunyi berkurang dengan kuadrat jarak, ini adalah...",
                options: ["Hukum Ohm", "Hukum Pascal", "Hukum Coulomb", "Hukum Kuadrat Terbalik"],
                correct: 3,
                explanation: "Intensitas ∝ 1/r² (hukum kuadrat terbalik)",
                points: 10,
                difficulty: "very hard",
                category: "gelombang"
            }
        ],
        
        11: [
            {
                id: 1,
                question: "Besarnya muatan listrik elektron adalah...",
                options: ["+1.6×10⁻¹⁹ C", "-1.6×10⁻¹⁹ C", "+9.1×10⁻³¹ C", "-9.1×10⁻³¹ C"],
                correct: 1,
                explanation: "Elektron bermuatan negatif: -1.6×10⁻¹⁹ Coulomb",
                points: 5,
                difficulty: "easy",
                category: "listrik"
            },
            {
                id: 2,
                question: "Hukum Ohm: V = ...",
                options: ["I/R", "R/I", "I×R", "I²R"],
                correct: 2,
                explanation: "V = I × R (tegangan = arus × hambatan)",
                points: 5,
                difficulty: "easy",
                category: "listrik"
            },
            {
                id: 3,
                question: "Medan magnet di sekitar kawat lurus berarus berbentuk...",
                options: ["Lingkaran", "Garis lurus", "Elips", "Spiral"],
                correct: 0,
                explanation: "Medan magnet membentuk lingkaran konsentris mengelilingi kawat",
                points: 6,
                difficulty: "medium",
                category: "magnet"
            },
            {
                id: 4,
                question: "Induksi Faraday menghasilkan...",
                options: ["Arus searah", "Arus bolak-balik", "Medan listrik", "Gaya gerak listrik"],
                correct: 3,
                explanation: "Perubahan fluks magnetik menghasilkan GGL induksi",
                points: 6,
                difficulty: "medium",
                category: "induksi"
            },
            {
                id: 5,
                question: "Cahaya merambat paling cepat di...",
                options: ["Udara", "Air", "Kaca", "Vakum"],
                correct: 3,
                explanation: "Cahaya merambat paling cepat di vakum: 3×10⁸ m/s",
                points: 6,
                difficulty: "medium",
                category: "optik"
            },
            {
                id: 6,
                question: "Pembiasan cahaya dijelaskan oleh hukum...",
                options: ["Snellius", "Hooke", "Archimedes", "Pascal"],
                correct: 0,
                explanation: "Hukum Snellius: n₁ sin θ₁ = n₂ sin θ₂",
                points: 7,
                difficulty: "medium",
                category: "optik"
            },
            {
                id: 7,
                question: "Energi foton dirumuskan E = ...",
                options: ["hf", "hλ", "f/λ", "λ/f"],
                correct: 0,
                explanation: "E = hf, dengan h=konstanta Planck, f=frekuensi",
                points: 7,
                difficulty: "medium",
                category: "kuantum"
            },
            {
                id: 8,
                question: "Efek fotolistrik membuktikan bahwa cahaya bersifat...",
                options: ["Gelombang", "Partikel", "Medan", "Arus"],
                correct: 1,
                explanation: "Efek fotolistrik menunjukkan sifat partikel cahaya (foton)",
                points: 8,
                difficulty: "hard",
                category: "kuantum"
            },
            {
                id: 9,
                question: "Konstanta Planck bernilai...",
                options: ["6.63×10⁻³⁴ Js", "3×10⁸ m/s", "9.8 m/s²", "1.6×10⁻¹⁹ C"],
                correct: 0,
                explanation: "h = 6.63×10⁻³⁴ Joule·detik",
                points: 8,
                difficulty: "hard",
                category: "kuantum"
            },
            {
                id: 10,
                question: "Panjang gelombang de Broglie untuk partikel bermassa m dan kecepatan v adalah...",
                options: ["h/mv", "mv/h", "hv/m", "m/hv"],
                correct: 0,
                explanation: "λ = h/p = h/(mv)",
                points: 9,
                difficulty: "hard",
                category: "kuantum"
            },
            {
                id: 11,
                question: "Prinsip ketidakpastian Heisenberg menyatakan...",
                options: ["Δx Δp ≥ h/4π", "E = mc²", "F = ma", "V = IR"],
                correct: 0,
                explanation: "Δx Δp ≥ ħ/2 dengan ħ = h/2π",
                points: 9,
                difficulty: "very hard",
                category: "kuantum"
            },
            {
                id: 12,
                question: "Radioaktivitas ditemukan oleh...",
                options: ["Curie", "Rutherford", "Becquerel", "Einstein"],
                correct: 2,
                explanation: "Henri Becquerel menemukan radioaktivitas pada 1896",
                points: 9,
                difficulty: "very hard",
                category: "nuklir"
            },
            {
                id: 13,
                question: "Waktu paruh adalah waktu yang dibutuhkan untuk aktivitas radioaktif menjadi...",
                options: ["1/2", "1/4", "1/8", "1/16"],
                correct: 0,
                explanation: "Waktu paruh: waktu untuk aktivitas menjadi setengahnya",
                points: 10,
                difficulty: "very hard",
                category: "nuklir"
            },
            {
                id: 14,
                question: "Reaksi fusi nuklir terjadi pada...",
                options: ["Bom atom", "Reaktor nuklir", "Matahari", "Sinar-X"],
                correct: 2,
                explanation: "Matahari menghasilkan energi melalui reaksi fusi hidrogen",
                points: 10,
                difficulty: "very hard",
                category: "nuklir"
            },
            {
                id: 15,
                question: "Persamaan relativitas Einstein yang terkenal adalah...",
                options: ["E = hf", "F = ma", "E = mc²", "V = IR"],
                correct: 2,
                explanation: "E = mc² (energi = massa × kuadrat kecepatan cahaya)",
                points: 10,
                difficulty: "very hard",
                category: "relativitas"
            }
        ],
        
        12: [
            {
                id: 1,
                question: "Gelombang elektromagnetik tidak memerlukan...",
                options: ["Medium", "Energi", "Frekuensi", "Panjang gelombang"],
                correct: 0,
                explanation: "Gelombang EM dapat merambat di vakum tanpa medium",
                points: 5,
                difficulty: "easy",
                category: "gelombang"
            },
            {
                id: 2,
                question: "Spektrum gelombang EM dengan panjang gelombang terpendek adalah...",
                options: ["Radio", "Inframerah", "Sinar-X", "Gelombang mikro"],
                correct: 2,
                explanation: "Sinar-X memiliki panjang gelombang sangat pendek",
                points: 6,
                difficulty: "medium",
                category: "gelombang"
            },
            {
                id: 3,
                question: "Interferensi konstruktif terjadi ketika beda fase...",
                options: ["0°", "90°", "180°", "270°"],
                correct: 0,
                explanation: "Beda fase 0° atau kelipatan 360° menghasilkan interferensi konstruktif",
                points: 7,
                difficulty: "medium",
                category: "optik"
            },
            {
                id: 4,
                question: "Difraksi adalah...",
                options: ["Pembelokan gelombang", "Perpaduan gelombang", "Pemantulan gelombang", "Penyerapan gelombang"],
                correct: 0,
                explanation: "Difraksi = pembelokan gelombang ketika melewati celah",
                points: 7,
                difficulty: "medium",
                category: "optik"
            },
            {
                id: 5,
                question: "Polarisasi hanya terjadi pada gelombang...",
                options: ["Longitudinal", "Transversal", "Mekanik", "Suara"],
                correct: 1,
                explanation: "Hanya gelombang transversal yang dapat dipolarisasi",
                points: 8,
                difficulty: "hard",
                category: "optik"
            },
            {
                id: 6,
                question: "Fisika modern dimulai dengan teori...",
                options: ["Relativitas", "Kuantum", "Elektromagnetik", "Termodinamika"],
                correct: 1,
                explanation: "Fisika modern dimulai dengan teori kuantum Planck",
                points: 8,
                difficulty: "hard",
                category: "kuantum"
            },
            {
                id: 7,
                question: "Dualisme gelombang-partikel dikemukakan oleh...",
                options: ["Einstein", "de Broglie", "Schrödinger", "Heisenberg"],
                correct: 1,
                explanation: "Louis de Broglie mengusulkan dualisme gelombang-partikel",
                points: 9,
                difficulty: "hard",
                category: "kuantum"
            },
            {
                id: 8,
                question: "Persamaan Schrödinger digunakan untuk...",
                options: ["Menghitung energi", "Memprediksi posisi partikel", "Menggambarkan gelombang partikel", "Semua benar"],
                correct: 3,
                explanation: "Persamaan Schrödinger fundamental dalam mekanika kuantum",
                points: 9,
                difficulty: "very hard",
                category: "kuantum"
            },
            {
                id: 9,
                question: "Prinsip ekuivalensi Einstein menyatakan...",
                options: ["Massa gravitasi = massa inersia", "E = mc²", "Relativitas khusus", "Dilatasi waktu"],
                correct: 0,
                explanation: "Prinsip ekuivalensi: efek gravitasi setara dengan percepatan",
                points: 10,
                difficulty: "very hard",
                category: "relativitas"
            },
            {
                id: 10,
                question: "Dilatasi waktu terjadi ketika...",
                options: ["Kecepatan mendekati c", "Medan gravitasi kuat", "Dalam ruang hampa", "Suhu sangat rendah"],
                correct: 0,
                explanation: "Waktu berjalan lebih lambat pada kecepatan mendekati cahaya",
                points: 10,
                difficulty: "very hard",
                category: "relativitas"
            },
            {
                id: 11,
                question: "Lubang hitam memiliki...",
                options: ["Massa tak terhingga", "Gravitasi tak terhingga", "Kerapatan tak terhingga", "Semua benar"],
                correct: 2,
                explanation: "Lubang hitam memiliki kerapatan tak terhingga (singularitas)",
                points: 10,
                difficulty: "very hard",
                category: "astrofisika"
            },
            {
                id: 12,
                question: "Big Bang adalah teori tentang...",
                options: ["Awal alam semesta", "Akhir alam semesta", "Pembentukan bintang", "Evolusi galaksi"],
                correct: 0,
                explanation: "Big Bang menjelaskan awal pengembangan alam semesta",
                points: 10,
                difficulty: "very hard",
                category: "kosmologi"
            },
            {
                id: 13,
                question: "Material superkonduktor memiliki hambatan...",
                options: ["Sangat tinggi", "Sangat rendah", "Nol", "Negatif"],
                correct: 2,
                explanation: "Superkonduktor memiliki hambatan nol pada suhu kritis",
                points: 10,
                difficulty: "very hard",
                category: "material"
            },
            {
                id: 14,
                question: "Nanoteknologi bekerja pada skala...",
                options: ["Meter", "Sentimeter", "Milimeter", "Nanometer"],
                correct: 3,
                explanation: "Nanoteknologi: 1-100 nanometer (10⁻⁹ meter)",
                points: 10,
                difficulty: "very hard",
                category: "teknologi"
            },
            {
                id: 15,
                question: "Fisika partikel mempelajari...",
                options: ["Partikel dasar", "Partikel makro", "Partikel gas", "Partikel cair"],
                correct: 0,
                explanation: "Fisika partikel mempelajari partikel dasar penyusun materi",
                points: 10,
                difficulty: "very hard",
                category: "partikel"
            }
        ]
    },

    kimia: {
        10: [
            {
                id: 1,
                question: "Unsur dengan nomor atom 6 adalah...",
                options: ["Karbon", "Nitrogen", "Oksigen", "Hidrogen"],
                correct: 0,
                explanation: "Karbon memiliki nomor atom 6",
                points: 5,
                difficulty: "easy",
                category: "unsur"
            },
            {
                id: 2,
                question: "Rumus kimia air adalah...",
                options: ["H₂O", "CO₂", "NaCl", "CH₄"],
                correct: 0,
                explanation: "Air = H₂O (dua hidrogen, satu oksigen)",
                points: 5,
                difficulty: "easy",
                category: "senyawa"
            },
            {
                id: 3,
                question: "pH larutan netral adalah...",
                options: ["0", "7", "14", "10"],
                correct: 1,
                explanation: "pH 7 menunjukkan larutan netral",
                points: 5,
                difficulty: "easy",
                category: "asam-basa"
            },
            {
                id: 4,
                question: "Logam yang cair pada suhu kamar adalah...",
                options: ["Emas", "Perak", "Raksa", "Tembaga"],
                correct: 2,
                explanation: "Raksa (Hg) berwujud cair pada suhu kamar",
                points: 6,
                difficulty: "medium",
                category: "unsur"
            },
            {
                id: 5,
                question: "Reaksi pembakaran selalu menghasilkan...",
                options: ["Air", "CO₂", "Cahaya", "Panas"],
                correct: 3,
                explanation: "Pembakaran selalu eksotermik (melepaskan panas)",
                points: 6,
                difficulty: "medium",
                category: "reaksi"
            },
            {
                id: 6,
                question: "Elektron valensi atom oksigen adalah...",
                options: ["2", "4", "6", "8"],
                correct: 2,
                explanation: "Oksigen (nomor atom 8) memiliki 6 elektron valensi",
                points: 7,
                difficulty: "medium",
                category: "struktur atom"
            },
            {
                id: 7,
                question: "Ikatan kovalen terjadi karena...",
                options: ["Pemindahan elektron", "Pemakaian elektron bersama", "Gaya tarik ion", "Gaya Van der Waals"],
                correct: 1,
                explanation: "Kovalen: pemakaian bersama pasangan elektron",
                points: 7,
                difficulty: "medium",
                category: "ikatan"
            },
            {
                id: 8,
                question: "Hukum kekekalan massa dikemukakan oleh...",
                options: ["Lavoisier", "Dalton", "Avogadro", "Mendeleev"],
                correct: 0,
                explanation: "Antoine Lavoisier: massa total reaktan = massa total produk",
                points: 8,
                difficulty: "hard",
                category: "stoikiometri"
            },
            {
                id: 9,
                question: "Mol adalah satuan untuk...",
                options: ["Massa", "Volume", "Jumlah partikel", "Konsentrasi"],
                correct: 2,
                explanation: "Mol mengukur jumlah partikel (6.022×10²³ partikel)",
                points: 8,
                difficulty: "hard",
                category: "stoikiometri"
            },
            {
                id: 10,
                question: "Larutan dengan [H⁺] = 1×10⁻³ M memiliki pH...",
                options: ["1", "2", "3", "4"],
                correct: 2,
                explanation: "pH = -log[H⁺] = -log(10⁻³) = 3",
                points: 8,
                difficulty: "hard",
                category: "asam-basa"
            },
            {
                id: 11,
                question: "Katalis berfungsi untuk...",
                options: ["Meningkatkan suhu", "Mengubah produk", "Mempercepat reaksi", "Menghentikan reaksi"],
                correct: 2,
                explanation: "Katalis mempercepat reaksi tanpa ikut bereaksi",
                points: 9,
                difficulty: "hard",
                category: "kinetika"
            },
            {
                id: 12,
                question: "Entalpi reaksi eksoterm bernilai...",
                options: ["Positif", "Negatif", "Nol", "Tak terhingga"],
                correct: 1,
                explanation: "Eksoterm: ΔH < 0 (melepaskan panas)",
                points: 9,
                difficulty: "very hard",
                category: "termodinamika"
            },
            {
                id: 13,
                question: "Kesetimbangan dinamis berarti...",
                options: ["Reaksi berhenti", "Laju maju = laju balik", "Tidak ada perubahan", "Suhu konstan"],
                correct: 1,
                explanation: "Kesetimbangan: laju reaksi maju = laju reaksi balik",
                points: 10,
                difficulty: "very hard",
                category: "kesetimbangan"
            },
            {
                id: 14,
                question: "Prinsip Le Chatelier menjelaskan...",
                options: ["Arah pergeseran kesetimbangan", "Laju reaksi", "Energi aktivasi", "Entalpi"],
                correct: 0,
                explanation: "Jika sistem kesetimbangan diganggu, sistem akan mengatasi gangguan",
                points: 10,
                difficulty: "very hard",
                category: "kesetimbangan"
            },
            {
                id: 15,
                question: "Sel elektrokimia mengubah...",
                options: ["Energi kimia → listrik", "Listrik → kimia", "Panah → listrik", "Listrik → panas"],
                correct: 0,
                explanation: "Sel volta/elektrokimia: energi kimia menjadi listrik",
                points: 10,
                difficulty: "very hard",
                category: "elektrokimia"
            }
        ]
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = QuizData;
}

QuizData.getQuiz = function(subject, grade) {
    if (this[subject] && this[subject][grade]) {
        return this[subject][grade];
    }
    return null;
};

QuizData.getTotalQuestions = function(subject, grade) {
    const quiz = this.getQuiz(subject, grade);
    return quiz ? quiz.length : 0;
};

QuizData.getTotalPoints = function(subject, grade) {
    const quiz = this.getQuiz(subject, grade);
    if (!quiz) return 0;
    
    return quiz.reduce((total, question) => total + question.points, 0);
};

QuizData.getMaxPossiblePoints = function() {
    let total = 0;
    for (const subject in this) {
        if (typeof this[subject] === 'object') {
            for (const grade in this[subject]) {
                if (Array.isArray(this[subject][grade])) {
                    total += this.getTotalPoints(subject, parseInt(grade));
                }
            }
        }
    }
    return total;
};

QuizData.shuffleQuestions = function(questions) {
    return questions
        .map(q => ({...q, sort: Math.random()}))
        .sort((a, b) => a.sort - b.sort)
        .map(({sort, ...rest}) => rest);
};

QuizData.getRandomQuestions = function(subject, grade, count = 15) {
    const allQuestions = this.getQuiz(subject, grade);
    if (!allQuestions) return [];
    
    return this.shuffleQuestions(allQuestions).slice(0, count);
};

console.log('Quiz Data Loaded:');
console.log(`- Total Subjects: ${Object.keys(QuizData).length}`);
console.log(`- Total Questions: ${Object.values(QuizData).reduce((total, subject) => {
    return total + Object.values(subject).reduce((subTotal, grade) => {
        return subTotal + (Array.isArray(grade) ? grade.length : 0);
    }, 0);
}, 0)}`);
console.log(`- Max Possible Points: ${QuizData.getMaxPossiblePoints()}`);

window.QuizData = QuizData;