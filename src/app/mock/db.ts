import { MOCK_INTERVENTION_PACKAGES } from './interventionPackages';

// Default mock data (fallback if localStorage is empty)
const defaultUsers = [
  { id: 'admin-1', name: 'Administrator', email: 'admin@pulihbersama.com', phone: '081234567890', role: 'admin', password: 'password123' },
  { id: 'user-1', name: 'Demo User (Ahmad)', email: 'user@example.com', phone: '081234567891', role: 'user', password: 'password123' },
  { id: 'user-2', name: 'Budi Santoso', email: 'budi.santoso@example.com', phone: '081234567892', role: 'user', password: 'password123' },
  { id: 'user-3', name: 'Citra Kirana', email: 'citra.kirana@example.com', phone: '081234567893', role: 'user', password: 'password123' },
  { id: 'user-4', name: 'Dewi Lestari', email: 'dewi.lestari@example.com', phone: '081234567894', role: 'user', password: 'password123' },
  { id: 'user-5', name: 'Eka Pratama', email: 'eka.pratama@example.com', phone: '081234567895', role: 'user', password: 'password123' },
  { id: 'user-6', name: 'Fikri Haikal', email: 'fikri.haikal@example.com', phone: '081234567896', role: 'user', password: 'password123' },
  { id: 'user-7', name: 'Gita Savitri', email: 'gita.savitri@example.com', phone: '081234567897', role: 'user', password: 'password123' }
];

const defaultArticles = [
  {
    id: '1',
    title: 'Pentingnya Kesehatan Mental di Masa Transisi',
    summary: 'Masa transisi setelah perpisahan orang tua bisa sangat menantang bagi anak.',
    content: 'Masa transisi setelah perpisahan orang tua bisa sangat menantang bagi anak. Penting bagi mereka untuk mendapatkan dukungan yang tepat dan ruang untuk mengekspresikan emosinya tanpa merasa dihakimi.',
    image_url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop',
    category: 'Psikologi Anak',
    date: '2026-07-20'
  },
  {
    id: '2',
    title: 'Menghadapi Stres Akademik dan Keluarga',
    summary: 'Bagaimana cara menyeimbangkan beban pelajaran dan masalah di rumah.',
    content: 'Stres akademik bisa diperparah dengan situasi yang kurang kondusif di rumah. Sangat disarankan untuk membuat jadwal terpisah antara waktu belajar dan waktu bersantai agar pikiran tidak terlalu terbebani.',
    image_url: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop',
    category: 'Manajemen Stres',
    date: '2026-07-18'
  },
  {
    id: '3',
    title: 'Regulasi Emosi: Menerima Diri Sendiri',
    summary: 'Langkah pertama pemulihan adalah memvalidasi emosi yang sedang dirasakan.',
    content: 'Seringkali kita merasa harus selalu kuat. Namun mengakui kelemahan dan bersedih adalah bagian alami dari proses pemulihan. Menerima diri sendiri adalah langkah pertama menuju kedamaian.',
    image_url: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?q=80&w=800&auto=format&fit=crop',
    category: 'Emosi',
    date: '2026-07-15'
  },
  {
    id: '4',
    title: 'Membangun Komunikasi Sehat dengan Orang Tua',
    summary: 'Tips mengutarakan perasaan kepada orang tua yang sudah berpisah tanpa memicu konflik baru.',
    content: 'Menjaga komunikasi tetap terbuka namun memiliki batasan yang sehat sangat penting. Jangan takut untuk menyatakan apa yang Anda butuhkan kepada masing-masing orang tua dengan cara yang asertif.',
    image_url: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=800&auto=format&fit=crop',
    category: 'Komunikasi',
    date: '2026-07-10'
  },
  {
    id: '5',
    title: 'Pentingnya Ruang Pribadi (Safe Space)',
    summary: 'Cara menciptakan lingkungan fisik dan emosional yang aman di rumah.',
    content: 'Ketika situasi rumah terasa menegangkan, memiliki ruang pribadi yang menenangkan bisa menjadi bentuk pelarian yang positif. Ruang pribadi tidak selalu berupa kamar, bisa juga berupa aktivitas hobi yang membuat Anda nyaman.',
    image_url: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?q=80&w=800&auto=format&fit=crop',
    category: 'Lingkungan',
    date: '2026-07-05'
  }
];

const defaultSymptoms = [
  { id: '1', code: 'G01', name: 'Sulit Tidur', text: 'Saya sulit tidur karena banyak hal yang saya pikirkan.', weight: 0.5, category: 'Gangguan Tidur & Keluhan Fisik', description: 'Sulit tidur' },
  { id: '2', code: 'G02', name: 'Cepat Lelah', text: 'Saya merasa tubuh saya cepat lelah meskipun tidak banyak aktivitas.', weight: 0.1, category: 'Gangguan Tidur & Keluhan Fisik', description: 'Cepat lelah' },
  { id: '3', code: 'G03', name: 'Perubahan Nafsu Makan', text: 'Saya mengalami perubahan nafsu makan yang signifikan.', weight: 0.1, category: 'Gangguan Tidur & Keluhan Fisik', description: 'Nafsu makan' },
  { id: '4', code: 'G04', name: 'Mimpi Buruk', text: 'Saya sering mengalami mimpi buruk dalam seminggu.', weight: 0.4, category: 'Gangguan Tidur & Keluhan Fisik', description: 'Mimpi buruk' },
  { id: '5', code: 'G05', name: 'Malas Mandi', text: 'Saya malas mandi setiap harinya.', weight: 0.2, category: 'Gangguan Tidur & Keluhan Fisik', description: 'Malas mandi' },
  { id: '6', code: 'G06', name: 'Tidak Jaga Kebersihan', text: 'Saya tidak memiliki keinginan untuk menjaga ruangan saya tetap bersih.', weight: 0.1, category: 'Gangguan Tidur & Keluhan Fisik', description: 'Tidak menjaga ruangan' },
  { id: '7', code: 'G07', name: 'Sakit Kepala & Perut', text: 'Saya sering merasa sakit kepala dan sakit perut.', weight: 0.4, category: 'Gangguan Tidur & Keluhan Fisik', description: 'Sakit kepala' },
  { id: '8', code: 'G08', name: 'Tidak Bersemangat', text: 'Saya sering tidak bersemangat dalam menjalani hari ketika bangun tidur.', weight: 0.4, category: 'Gangguan Tidur & Keluhan Fisik', description: 'Tidak bersemangat' },
  { id: '9', code: 'G09', name: 'Tertekan', text: 'Saya merasa tertekan dengan perubahan situasi di rumah.', weight: 0.5, category: 'Gangguan Emosi & Afektif', description: 'Merasa tertekan' },
  { id: '10', code: 'G10', name: 'Mudah Marah', text: 'Saya lebih mudah marah atau tersinggung dari sebelumnya.', weight: 0.2, category: 'Gangguan Emosi & Afektif', description: 'Mudah marah' },
  { id: '11', code: 'G11', name: 'Sedih', text: 'Saya sering merasa sedih tanpa alasan yang jelas sejak orang tua bercerai.', weight: 0.4, category: 'Gangguan Emosi & Afektif', description: 'Sering sedih' },
  { id: '12', code: 'G12', name: 'Menangis', text: 'Saya menangis tiba-tiba meski tidak ingin.', weight: 0.4, category: 'Gangguan Emosi & Afektif', description: 'Tiba-tiba menangis' },
  { id: '13', code: 'G13', name: 'Mudah Terganggu', text: 'Saya merasa mudah terganggu dengan masalah kecil.', weight: 0.3, category: 'Gangguan Emosi & Afektif', description: 'Mudah terganggu' },
  { id: '14', code: 'G14', name: 'Merasa Tidak Adil', text: 'Saya merasa bahwa hidup ini tidak adil bagi saya.', weight: 0.4, category: 'Gangguan Emosi & Afektif', description: 'Hidup tidak adil' },
  { id: '15', code: 'G15', name: 'Kecewa', text: 'Saya merasa kecewa dengan kehidupan saat ini.', weight: 0.5, category: 'Gangguan Emosi & Afektif', description: 'Merasa kecewa' },
  { id: '16', code: 'G16', name: 'Hidup Tidak Berarti', text: 'Saya merasa hidup saya semakin tidak berarti setelah konflik keluarga.', weight: 0.6, category: 'Gangguan Emosi & Afektif', description: 'Hidup tidak berarti' },
  { id: '17', code: 'G17', name: 'Produktivitas Menurun', text: 'Saya merasa produktivitas saya menurun sejak perceraian orang tua.', weight: 0.1, category: 'Penurunan Motivasi & Aktivitas', description: 'Produktivitas menurun' },
  { id: '18', code: 'G18', name: 'Kehilangan Minat', text: 'Saya kehilangan minat pada aktivitas yang dulu saya sukai.', weight: 0.5, category: 'Penurunan Motivasi & Aktivitas', description: 'Kehilangan minat' },
  { id: '19', code: 'G19', name: 'Menyendiri', text: 'Saya lebih sering ingin menyendiri dan menghindari komunikasi dengan orang lain.', weight: 0.4, category: 'Penurunan Motivasi & Aktivitas', description: 'Suka menyendiri' },
  { id: '20', code: 'G20', name: 'Sulit Jalani Rutinitas', text: 'Saya sering merasa sulit menjalani rutinitas harian seperti biasa.', weight: 0.3, category: 'Penurunan Motivasi & Aktivitas', description: 'Sulit rutinitas' },
  { id: '21', code: 'G21', name: 'Kehilangan Arah', text: 'Saya merasa kehilangan arah setelah perubahan dalam keluarga.', weight: 0.4, category: 'Penurunan Motivasi & Aktivitas', description: 'Kehilangan arah' },
  { id: '22', code: 'G22', name: 'Perubahan Perilaku', text: 'Saya mengalami perubahan perilaku setelah perceraian.', weight: 0.4, category: 'Penurunan Motivasi & Aktivitas', description: 'Perilaku berubah' },
  { id: '23', code: 'G23', name: 'Sulit Fokus', text: 'Saya sulit fokus setelah perceraian orang tua.', weight: 0.2, category: 'Penurunan Motivasi & Aktivitas', description: 'Sulit fokus' },
  { id: '24', code: 'G24', name: 'Tidak Peduli Kewajiban', text: 'Saya merasa tidak peduli dengan kewajiban sehari-hari.', weight: 0.2, category: 'Penurunan Motivasi & Aktivitas', description: 'Tidak peduli' },
  { id: '25', code: 'G25', name: 'Tiba-tiba Terpikir', text: 'Saya tiba - tiba terpikirkan konflik orang tua meskipun ingin melupakannya.', weight: 0.5, category: 'Kecemasan', description: 'Terbayang konflik' },
  { id: '26', code: 'G26', name: 'Khawatir Masa Depan', text: 'Saya sering merasa khawatir tentang masa depan setelah orang tua bercerai.', weight: 0.3, category: 'Kecemasan', description: 'Khawatir masa depan' },
  { id: '27', code: 'G27', name: 'Takut Ditinggalkan', text: 'Saya takut orang tua akan meninggalkan saya.', weight: 0.7, category: 'Kecemasan', description: 'Takut ditinggalkan' },
  { id: '28', code: 'G28', name: 'Overthinking', text: 'Saya sering berpikir berlebihan (overthinking) tentang konflik keluarga.', weight: 0.2, category: 'Kecemasan', description: 'Berpikir berlebihan' },
  { id: '29', code: 'G29', name: 'Takut Teringat Pertengkaran', text: 'Saya merasa takut ketika teringat pertengkaran orang tua saya.', weight: 0.5, category: 'Kecemasan', description: 'Takut pertengkaran' },
  { id: '30', code: 'G30', name: 'Menghindari Situasi', text: 'Saya menghindari tempat/situasi yang mengingatkan saya pada pertengkaran orang tua.', weight: 0.4, category: 'Kecemasan', description: 'Menghindari tempat' },
  { id: '31', code: 'G31', name: 'Gelisah Melihat Perdebatan', text: 'Saya merasa gelisah dan tidak nyaman ketika melihat atau mendengar perdebatan orang lain.', weight: 0.3, category: 'Kecemasan', description: 'Gelisah perdebatan' },
  { id: '32', code: 'G32', name: 'Mudah Kaget', text: 'Saya menjadi mudah kaget dan sangat sensitif terhadap suara keras.', weight: 0.1, category: 'Kecemasan', description: 'Mudah kaget' },
  { id: '33', code: 'G33', name: 'Gelisah Diantara Orang Tua', text: 'Saya merasa gelisah saat berada di antara kedua orang tua.', weight: 0.4, category: 'Kepercayaan Diri & Penyesuaian Sosial', description: 'Gelisah' },
  { id: '34', code: 'G34', name: 'Takut Ambil Keputusan', text: 'Saya takut mengambil keputusan karena khawatir mengecewakan salah satu orang tua.', weight: 0.4, category: 'Kepercayaan Diri & Penyesuaian Sosial', description: 'Takut ambil keputusan' },
  { id: '35', code: 'G35', name: 'Merasa Tidak Aman', text: 'Saya merasa tidak aman berada di rumah setelah perceraian.', weight: 0.6, category: 'Kepercayaan Diri & Penyesuaian Sosial', description: 'Tidak aman di rumah' },
  { id: '36', code: 'G36', name: 'Tidak Yakin Diri Sendiri', text: 'Saya lebih sering tidak yakin pada diri sendiri sejak orang tua bercerai.', weight: 0.3, category: 'Kepercayaan Diri & Penyesuaian Sosial', description: 'Tidak yakin diri sendiri' },
  { id: '37', code: 'G37', name: 'Tidak Percaya Diri', text: 'Saya merasa tidak percaya diri sejak perceraian orang tua.', weight: 0.3, category: 'Kepercayaan Diri & Penyesuaian Sosial', description: 'Tidak percaya diri' },
  { id: '38', code: 'G38', name: 'Sulit Menyesuaikan Diri', text: 'Saya sulit untuk menyesuaikan diri dengan lingkungan baru.', weight: 0.2, category: 'Kepercayaan Diri & Penyesuaian Sosial', description: 'Sulit menyesuaikan diri' },
  { id: '39', code: 'G39', name: 'Sulit Mempercayai Orang Lain', text: 'Saya sulit mempercayai orang lain setelah melihat konflik keluarga.', weight: 0.5, category: 'Kepercayaan Diri & Penyesuaian Sosial', description: 'Sulit percaya orang' },
  { id: '40', code: 'G40', name: 'Ingin Lari', text: 'Saya merasa ingin lari dari situasi ketika teringat kejadian perceraian.', weight: 0.5, category: 'Kepercayaan Diri & Penyesuaian Sosial', description: 'Ingin lari' },
];

const defaultRecommendations = [
  {
    id: '1',
    category: 'Gangguan Tidur & Keluhan Fisik',
    type: 'Video',
    title: 'Relaksasi Otot Progresif Sebelum Tidur',
    summary: 'Latihan sederhana merilekskan otot untuk membantu Anda tertidur lebih nyenyak dan mengurangi keluhan fisik.',
    thumbnail_url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop',
    link: 'https://www.youtube.com/watch?v=odADwWzHR24',
    risk_level: 'Sedang',
  },
  {
    id: '2',
    category: 'Gangguan Emosi & Afektif',
    type: 'Video',
    title: 'Manajemen Marah dan Kesedihan',
    summary: 'Panduan psikologis singkat untuk menyalurkan emosi negatif dengan cara yang sehat dan aman.',
    thumbnail_url: 'https://images.unsplash.com/photo-1518104593124-ac2e82a5eb9d?q=80&w=800&auto=format&fit=crop',
    link: 'https://www.youtube.com/watch?v=BsVq5R_F6RA',
    risk_level: 'Berat',
  },
  {
    id: '3',
    category: 'Penurunan Motivasi & Aktivitas',
    type: 'Article',
    title: 'Membangun Kembali Rutinitas Harian',
    summary: 'Strategi 5 menit sehari untuk mengembalikan semangat dan motivasi setelah melewati masa transisi keluarga.',
    thumbnail_url: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=800&auto=format&fit=crop',
    link: 'https://www.youtube.com/watch?v=z-IR48Mb3W0',
    risk_level: 'Berat',
  },
  {
    id: '4',
    category: 'Kecemasan',
    type: 'Article',
    title: 'Mengatasi Overthinking di Malam Hari',
    summary: 'Bagaimana cara menenangkan pikiran dan meredakan rasa cemas yang muncul tiba-tiba akibat trauma masa lalu.',
    thumbnail_url: 'https://images.unsplash.com/photo-1512438248247-f0f2a5a8b7f0?q=80&w=800&auto=format&fit=crop',
    link: 'https://www.youtube.com/watch?v=1',
    risk_level: 'Sedang',
  },
  {
    id: '5',
    category: 'Kepercayaan Diri & Penyesuaian Sosial',
    type: 'Video',
    title: 'Berani Tampil dan Percaya Diri',
    summary: 'Langkah praktis untuk kembali membangun kepercayaan diri dan merasa aman di lingkungan sosial baru.',
    thumbnail_url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop',
    link: 'https://www.youtube.com/watch?v=2',
    risk_level: 'Ringan',
  }
];

const defaultDiagnosisResults = [
  {
    id: 'diag-1',
    userId: 'user-1',
    date: '2026-07-20T10:00:00.000Z',
    created_at: '2026-07-20T10:00:00.000Z',
    dominantCategory: 'Gangguan Emosi & Afektif',
    overallRisk: 'Berat',
    results: [
      { category: 'Gangguan Tidur & Keluhan Fisik', score: 0.40, percentage: 40 },
      { category: 'Gangguan Emosi & Afektif', score: 0.85, percentage: 85 },
      { category: 'Penurunan Motivasi & Aktivitas', score: 0.20, percentage: 20 },
      { category: 'Kecemasan', score: 0.60, percentage: 60 },
      { category: 'Kepercayaan Diri & Penyesuaian Sosial', score: 0.35, percentage: 35 }
    ],
    recommendations: []
  },
  {
    id: 'diag-2',
    userId: 'user-2',
    date: '2026-07-21T14:30:00.000Z',
    created_at: '2026-07-21T14:30:00.000Z',
    dominantCategory: 'Kecemasan',
    overallRisk: 'Sedang',
    results: [
      { category: 'Gangguan Tidur & Keluhan Fisik', score: 0.30, percentage: 30 },
      { category: 'Gangguan Emosi & Afektif', score: 0.25, percentage: 25 },
      { category: 'Penurunan Motivasi & Aktivitas', score: 0.40, percentage: 40 },
      { category: 'Kecemasan', score: 0.70, percentage: 70 },
      { category: 'Kepercayaan Diri & Penyesuaian Sosial', score: 0.15, percentage: 15 }
    ],
    recommendations: []
  },
  {
    id: 'diag-3',
    userId: 'user-3',
    date: '2026-07-22T09:15:00.000Z',
    created_at: '2026-07-22T09:15:00.000Z',
    dominantCategory: 'Gangguan Tidur & Keluhan Fisik',
    overallRisk: 'Ringan',
    results: [
      { category: 'Gangguan Tidur & Keluhan Fisik', score: 0.50, percentage: 50 },
      { category: 'Gangguan Emosi & Afektif', score: 0.10, percentage: 10 },
      { category: 'Penurunan Motivasi & Aktivitas', score: 0.05, percentage: 5 },
      { category: 'Kecemasan', score: 0.20, percentage: 20 },
      { category: 'Kepercayaan Diri & Penyesuaian Sosial', score: 0.25, percentage: 25 }
    ],
    recommendations: []
  },
  {
    id: 'diag-4',
    userId: 'user-4',
    date: '2026-07-22T16:45:00.000Z',
    created_at: '2026-07-22T16:45:00.000Z',
    dominantCategory: 'Kepercayaan Diri & Penyesuaian Sosial',
    overallRisk: 'Sedang',
    results: [
      { category: 'Gangguan Tidur & Keluhan Fisik', score: 0.40, percentage: 40 },
      { category: 'Gangguan Emosi & Afektif', score: 0.50, percentage: 50 },
      { category: 'Penurunan Motivasi & Aktivitas', score: 0.30, percentage: 30 },
      { category: 'Kecemasan', score: 0.60, percentage: 60 },
      { category: 'Kepercayaan Diri & Penyesuaian Sosial', score: 0.75, percentage: 75 }
    ],
    recommendations: []
  },
  {
    id: 'diag-5',
    userId: 'user-5',
    date: '2026-07-23T08:20:00.000Z',
    created_at: '2026-07-23T08:20:00.000Z',
    dominantCategory: 'Gangguan Emosi & Afektif',
    overallRisk: 'Berat',
    results: [
      { category: 'Gangguan Tidur & Keluhan Fisik', score: 0.70, percentage: 70 },
      { category: 'Gangguan Emosi & Afektif', score: 0.90, percentage: 90 },
      { category: 'Penurunan Motivasi & Aktivitas', score: 0.55, percentage: 55 },
      { category: 'Kecemasan', score: 0.80, percentage: 80 },
      { category: 'Kepercayaan Diri & Penyesuaian Sosial', score: 0.65, percentage: 65 }
    ],
    recommendations: []
  },
  {
    id: 'diag-6',
    userId: 'user-6',
    date: '2026-07-15T11:20:00.000Z',
    created_at: '2026-07-15T11:20:00.000Z',
    dominantCategory: 'Penurunan Motivasi & Aktivitas',
    overallRisk: 'Sedang',
    results: [
      { category: 'Gangguan Tidur & Keluhan Fisik', score: 0.10, percentage: 10 },
      { category: 'Gangguan Emosi & Afektif', score: 0.20, percentage: 20 },
      { category: 'Penurunan Motivasi & Aktivitas', score: 0.65, percentage: 65 },
      { category: 'Kecemasan', score: 0.45, percentage: 45 },
      { category: 'Kepercayaan Diri & Penyesuaian Sosial', score: 0.30, percentage: 30 }
    ],
    recommendations: []
  },
  {
    id: 'diag-7',
    userId: 'user-7',
    date: '2026-07-16T13:40:00.000Z',
    created_at: '2026-07-16T13:40:00.000Z',
    dominantCategory: 'Kecemasan',
    overallRisk: 'Berat',
    results: [
      { category: 'Gangguan Tidur & Keluhan Fisik', score: 0.55, percentage: 55 },
      { category: 'Gangguan Emosi & Afektif', score: 0.40, percentage: 40 },
      { category: 'Penurunan Motivasi & Aktivitas', score: 0.50, percentage: 50 },
      { category: 'Kecemasan', score: 0.88, percentage: 88 },
      { category: 'Kepercayaan Diri & Penyesuaian Sosial', score: 0.60, percentage: 60 }
    ],
    recommendations: []
  },
  {
    id: 'diag-8',
    userId: 'user-1',
    date: '2026-08-01T09:10:00.000Z',
    created_at: '2026-08-01T09:10:00.000Z',
    dominantCategory: 'Kepercayaan Diri & Penyesuaian Sosial',
    overallRisk: 'Ringan',
    results: [
      { category: 'Gangguan Tidur & Keluhan Fisik', score: 0.15, percentage: 15 },
      { category: 'Gangguan Emosi & Afektif', score: 0.10, percentage: 10 },
      { category: 'Penurunan Motivasi & Aktivitas', score: 0.25, percentage: 25 },
      { category: 'Kecemasan', score: 0.20, percentage: 20 },
      { category: 'Kepercayaan Diri & Penyesuaian Sosial', score: 0.45, percentage: 45 }
    ],
    recommendations: []
  },
  {
    id: 'diag-9',
    userId: 'user-2',
    date: '2026-08-05T15:20:00.000Z',
    created_at: '2026-08-05T15:20:00.000Z',
    dominantCategory: 'Gangguan Tidur & Keluhan Fisik',
    overallRisk: 'Sedang',
    results: [
      { category: 'Gangguan Tidur & Keluhan Fisik', score: 0.68, percentage: 68 },
      { category: 'Gangguan Emosi & Afektif', score: 0.40, percentage: 40 },
      { category: 'Penurunan Motivasi & Aktivitas', score: 0.35, percentage: 35 },
      { category: 'Kecemasan', score: 0.50, percentage: 50 },
      { category: 'Kepercayaan Diri & Penyesuaian Sosial', score: 0.25, percentage: 25 }
    ],
    recommendations: []
  },
  {
    id: 'diag-10',
    userId: 'user-3',
    date: '2026-08-10T10:00:00.000Z',
    created_at: '2026-08-10T10:00:00.000Z',
    dominantCategory: 'Penurunan Motivasi & Aktivitas',
    overallRisk: 'Berat',
    results: [
      { category: 'Gangguan Tidur & Keluhan Fisik', score: 0.60, percentage: 60 },
      { category: 'Gangguan Emosi & Afektif', score: 0.70, percentage: 70 },
      { category: 'Penurunan Motivasi & Aktivitas', score: 0.95, percentage: 95 },
      { category: 'Kecemasan', score: 0.55, percentage: 55 },
      { category: 'Kepercayaan Diri & Penyesuaian Sosial', score: 0.80, percentage: 80 }
    ],
    recommendations: []
  }
];

// Helper to initialize and fetch data from localStorage
export const getDbData = (key: string, defaultValue: any) => {
  try {
    const stored = localStorage.getItem(`pb_mock_v5_${key}`);
    if (stored) return JSON.parse(stored);

    // If not exists, save default value to localStorage
    localStorage.setItem(`pb_mock_v5_${key}`, JSON.stringify(defaultValue));
    return defaultValue;
  } catch (error) {
    return defaultValue;
  }
};

export const saveDbData = (key: string, value: any) => {
  localStorage.setItem(`pb_mock_v5_${key}`, JSON.stringify(value));
};

// Database Access Objects
export const mockDB = {
  get users() { return getDbData('users', defaultUsers); },
  set users(val) { saveDbData('users', val); },

  get articles() { return getDbData('articles', defaultArticles); },
  set articles(val) { saveDbData('articles', val); },

  get symptoms() { return getDbData('symptoms', defaultSymptoms); },
  set symptoms(val) { saveDbData('symptoms', val); },

  get recommendations() { return getDbData('recommendations', defaultRecommendations); },
  set recommendations(val) { saveDbData('recommendations', val); },

  get diagnosisResults() { return getDbData('diagnosisResults', defaultDiagnosisResults); },
  set diagnosisResults(val) { saveDbData('diagnosisResults', val); },
};

// Mock Authentication Token Helper
export const generateMockToken = (userId: string) => `mock_token_${userId}_${Date.now()}`;
export const verifyMockToken = (token: string) => {
  if (!token.startsWith('mock_token_')) return null;
  const parts = token.split('_');
  return parts[2] || null; // Return userId
};
